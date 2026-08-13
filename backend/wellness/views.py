from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth.models import User
from .models import UserProfile, HealthProfile, UserConsent, ThemePreference, Medication, MedicalDocument
from .serializers import (UserSerializer, UserProfileSerializer, HealthProfileSerializer, 
                          UserConsentSerializer, ThemePreferenceSerializer, MedicationSerializer,
                          MedicalDocumentSerializer)

from .ai import generate_ai_insight
from .utils import process_document_to_qdrant

class RegisterView(APIView):
    permission_classes = [AllowAny]
    def post(self, request):
        username = request.data.get('username')
        password = request.data.get('password')
        email = request.data.get('email', '')
        
        if User.objects.filter(username=username).exists():
            return Response({"error": "Username already taken"}, status=400)
            
        user = User.objects.create_user(username=username, password=password, email=email)
        # Create core related models for new user
        UserProfile.objects.create(user=user, username=username)
        HealthProfile.objects.create(user=user)
        ThemePreference.objects.create(user=user)
        # Setup default consents
        for p in ['PROFILE_BASIC', 'LAB_RESULTS', 'CARE_PLANS', 'MEDICATIONS', 'WEARABLES', 'AI_PROCESSING']:
            UserConsent.objects.create(user=user, consent_type=p, granted=p=='PROFILE_BASIC')
            
        return Response({"message": "User registered successfully"}, status=201)

class LoginView(APIView):
    permission_classes = [AllowAny]
    def post(self, request):
        username = request.data.get('username')
        password = request.data.get('password')
        user = authenticate(username=username, password=password)
        if user:
            refresh = RefreshToken.for_user(user)
            return Response({
                'refresh': str(refresh),
                'access': str(refresh.access_token),
                'user': UserSerializer(user).data
            })
        return Response({"error": "Invalid Credentials"}, status=401)


class ConsentView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        consents = UserConsent.objects.filter(user=request.user)
        serializer = UserConsentSerializer(consents, many=True)
        return Response(serializer.data)

    def put(self, request):
        data = request.data
        if not isinstance(data, list):
            return Response({"error": "Expected a list of consent objects"}, status=400)
        
        updated = []
        for item in data:
            c_type = item.get('consent_type')
            granted = item.get('granted', False)
            consent, created = UserConsent.objects.get_or_create(user=request.user, consent_type=c_type)
            consent.granted = granted
            consent.save()
            updated.append(consent)
        
        return Response(UserConsentSerializer(updated, many=True).data)

def get_user_consents(user):
    consents = UserConsent.objects.filter(user=user)
    return {c.consent_type: c.granted for c in consents}

class MedicationView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        meds = Medication.objects.filter(user=request.user)
        serializer = MedicationSerializer(meds, many=True)
        return Response(serializer.data)

from ai.vector_store import upsert_insight, delete_insight, delete_user_type_insights, init_collection

def sync_medications_to_long_term_memory(user):
    """
    Overwrites the user's medication history in the AI's long-term memory 
    with the current active snapshot from the database.
    This prevents the AI from hallucinating old/deleted medications.
    """
    init_collection() # Ensure collection exists

    # 1. Erase all old medication memories for this user
    delete_user_type_insights(user.id, entry_type='medication')
    
    # 2. Fetch current live medications from the ground-truth table
    meds = Medication.objects.filter(user=user)
    
    # 3. Add fresh memory entries
    for med in meds:
        from ai.embeddings import embed
        text_snippet = f"Currently taking {med.name}, Dosage: {med.dosage}, Schedule: {med.schedule}."
        vector = embed(text_snippet)
        
        # We prefix the ID so it doesn't collide with document IDs
        qdrant_id = 9000000 + med.id 
        payload = {
            "user_id": user.id,
            "username": user.username,
            "type": "medication",
            "text": text_snippet,
            "med_name": med.name
        }
        upsert_insight(qdrant_id, vector, payload)

class MedicationView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        medications = Medication.objects.filter(user=request.user)
        serializer = MedicationSerializer(medications, many=True)
        return Response(serializer.data)

    def post(self, request):
        data = request.data.copy()
        data['user'] = request.user.id
        serializer = MedicationSerializer(data=data)
        if serializer.is_valid():
            serializer.save()
            # Deep Sync long-term memory
            sync_medications_to_long_term_memory(request.user)
            return Response(serializer.data, status=201)
        return Response(serializer.errors, status=400)

class MedicationDetailView(APIView):
    permission_classes = [IsAuthenticated]
    
    def get_object(self, pk, user):
        try:
            return Medication.objects.get(pk=pk, user=user)
        except Medication.DoesNotExist:
            return None

    def put(self, request, pk):
        med = self.get_object(pk, request.user)
        if not med:
            return Response(status=404)
        
        data = request.data.copy()
        data['user'] = request.user.id
        serializer = MedicationSerializer(med, data=data)
        if serializer.is_valid():
            serializer.save()
            sync_medications_to_long_term_memory(request.user)
            return Response(serializer.data)
        return Response(serializer.errors, status=400)

    def delete(self, request, pk):
        med = self.get_object(pk, request.user)
        if med:
            med.delete()
            # Resync memory immediately so the AI knows it's deleted
            sync_medications_to_long_term_memory(request.user)
        return Response(status=204)

class DocumentUploadView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        docs = MedicalDocument.objects.filter(user=request.user)
        doc_type = request.query_params.get('type')
        if doc_type:
            docs = docs.filter(doc_type=doc_type)
        serializer = MedicalDocumentSerializer(docs, many=True)
        return Response(serializer.data)

    def post(self, request):
        file_obj = request.FILES.get('file')
        doc_type = request.data.get('doc_type')
        
        if not file_obj:
            return Response({"error": "No file uploaded"}, status=400)
            
        doc = MedicalDocument.objects.create(
            user=request.user,
            file=file_obj,
            doc_type=doc_type
        )
        
        # Process document (extract text & vectorize)
        try:
            process_document_to_qdrant(doc)
        except Exception as e:
            print(f"Failed to process document: {e}")
        
        return Response({
            "id": doc.id,
            "file": doc.file.url,
            "doc_type": doc.doc_type,
            "status": "Success"
        }, status=201)

class ProfileView(APIView):
    permission_classes = [IsAuthenticated] 

    def get(self, request):
        profile, created = UserProfile.objects.get_or_create(
            user=request.user,
            defaults={'username': request.user.username}
        )
        # Ensure health profile exists 
        HealthProfile.objects.get_or_create(user=request.user)
        serializer = UserProfileSerializer(profile)
        return Response(serializer.data)

    def put(self, request):
        profile = UserProfile.objects.get(user=request.user)
        serializer = UserProfileSerializer(profile, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=400)


class ThemeView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        pref, created = ThemePreference.objects.get_or_create(user=request.user)
        return Response({"theme": pref.theme})

    def put(self, request):
        pref, created = ThemePreference.objects.get_or_create(user=request.user)
        theme = request.data.get('theme')
        if theme:
            pref.theme = theme
            pref.save()
        return Response({"theme": pref.theme})


class AIInsightView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        consents = get_user_consents(request.user)
        
        if not consents.get("AI_PROCESSING"):
            return Response({
                "insight": "AI processing is disabled. Please enable it in Settings / Consents to receive personalized analytics.",
                "used_data": []
            })
            
        try:
            # Generate the personalized insight via PraxiaOne AI Core
            result = generate_ai_insight(request.user, consents)
            if "error" in result:
                return Response({"insight": result["error"]}, status=400)
                
            return Response(result)
        except Exception as e:
            return Response({"error": str(e)}, status=500)

class DashboardView(APIView):
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        # Quick summary stats
        med_count = Medication.objects.filter(user=request.user).count()
        
        # Build feed
        recent_docs = MedicalDocument.objects.filter(user=request.user).order_by('-uploaded_at')[:3]
        recent_meds = Medication.objects.filter(user=request.user).order_by('-created_at')[:3]
        
        # Combine medications and documents into a feed
        feed = []
        for doc in recent_docs:
            feed.append({
                "text": f"{doc.doc_type.replace('_', ' ').capitalize()} uploaded: {doc.file.name.split('/')[-1]}",
                "date": doc.uploaded_at
            })
        for med in recent_meds:
            feed.append({
                "text": f"New medication: {med.name} ({med.dosage})",
                "date": med.created_at
            })
            
        # Sort feed by date
        feed.sort(key=lambda x: x['date'], reverse=True)
        feed_text = [item['text'] for item in feed[:5]]

        # Logic for vitals/risk
        vitals_status = "Stable"
        risk_level = "Low"
        
        meds = Medication.objects.filter(user=request.user)
        for med in meds:
            import re
            numbers = re.findall(r'\d+', med.dosage)
            if not numbers: continue
            
            med_name_lower = med.name.lower()
            med_dosage_lower = med.dosage.lower()
            dosage_val = int(numbers[0])

            # Clinical Rule: Vitamin D should not be measured in massive 'mg' doses
            if 'vitamin d' in med_name_lower and 'mg' in med_dosage_lower:
                risk_level = "High Risk"
                vitals_status = "Action Needed"
                break
            
            # Clinical Rule: High Vitamin C is usually okay, skip risk flag
            if 'vitamin c' in med_name_lower:
                continue

            if dosage_val > 5000:
                risk_level = "High Risk"
                vitals_status = "Needs Review"
                break

        return Response({
            "vitals": vitals_status,
            "medications": f"{med_count} Active",
            "labs_pending": "0 Pending",
            "risk_level": risk_level,
            "feed": feed_text if feed_text else ["No recent activity"]
        })

class HealthCheck(APIView):
    permission_classes = [AllowAny]
    def get(self, request):
        return Response({"status": "ok"})
