from ai.embeddings import embed
from ai.vector_store import search_insights
from ai.llm import generate_response
from .models import UserProfile, Medication

def build_ai_context(user, consents):
    context = []
    
    # 1. Profile Data
    if consents.get("PROFILE_BASIC"):
        try:
            profile = UserProfile.objects.get(user=user)
            context.append(f"Patient Profile: Age {profile.age}, Gender {profile.gender}, Blood Type {profile.blood_type}, Height {profile.height}.")
        except:
            context.append("Profile data requested but not found.")

    # 2. Live Medications (The Ground Truth)
    if consents.get("MEDICATIONS"):
        meds = Medication.objects.filter(user=user)
        if meds.exists():
            med_list = ", ".join([f"{m.name} ({m.dosage})" for m in meds])
            context.append(f"CURRENT LIVE MEDICATIONS (Ground Truth): {med_list}.")
        else:
            context.append("No active medications in live database.")

    # 3. RAG Step (Historical Documents)
    if consents.get("LAB_RESULTS") or consents.get("CARE_PLANS"):
        search_query_text = "Summarize health status from documents"
        query_vector = embed(search_query_text)
        hits = search_insights(query_vector, limit=3)

        if hits:
            context.append("\nHISTORICAL INFORMATION FROM DOCUMENTS (May be outdated):")
            for hit in hits:
                # Filter by correct user AND exclude medication type logs 
                if hit.payload.get('user_id') == user.id and hit.payload.get('type') != 'medication':
                    context.append(f"- Document {hit.payload.get('filename')}: {hit.payload.get('text')}")

    # 4. Clinical Logic Based on User Requirements
    # PraxiaOne MUST flag dangerous interactions based on real active DB tables ONLY.
    anomalies = []
    import re
    # Scan live medications for severe limits
    for med in Medication.objects.filter(user=user):
        nums = re.findall(r'\d+', med.dosage)
        if nums:
            dosage_val = int(nums[0])
            # User's Custom Safety Rule: Red if > 100mg, Green if < 500mg
            # We will use 100mg as the strict Red line for flag logic
            if dosage_val > 100:
                anomalies.append(f"WARNING: High dosage alert for {med.name} ({med.dosage}). User threshold of 100mg exceeded.")
            elif 'vitamin c' in med.name.lower():
                # Explicitly mark Vitamin C as safe for LLM
                context.append(f"Note: {med.name} {med.dosage} is within the daily wellness threshold.")
                
    has_current_risk = len(anomalies) > 0
    if anomalies:
        context.append("\nURGENT SAFETY ALERTS:")
        context.extend(anomalies)

    return "\n".join(context), has_current_risk

def build_prompt(context, consented_scopes):
    pass

def generate_ai_insight(user, consents):
    if not consents.get("AI_PROCESSING"):
        return {"error": "AI processing consent not granted"}

    context, has_current_risk = build_ai_context(user, consents)
    consented_scopes = [k for k, v in consents.items() if v]

    # Pre-check for danger in background to override LLM confusion
    is_danger = has_current_risk
    
    prompt = f"""
[SYSTEM: CLINICAL RISK AUDITOR]
STRICT INSTRUCTIONS:
1. USE ONLY ENGLISH.
2. SOURCE PRIORITY: Always prioritize 'CURRENT LIVE MEDICATIONS' as the ground truth. 
3. DELETED DATA: If a medication (like Vitamin D) is mentioned in HISTORICAL documents but is NOT in the 'CURRENT LIVE MEDICATIONS' list, it has been DELETED. You MUST ignore it and NOT report it as a current risk.
4. THRESHOLDS: Only flag a Verdict as 'DANGEROUS' if a CURRENT medication exceeds 100mg.
5. Vitamin C at 10mg is perfectly STABLE.
6. IF THE 'CURRENT LIVE MEDICATIONS' ARE SAFE, THE VERDICT MUST BE 'STABLE'. IGNORE DOCUMENT HISTORY FOR THE VERDICT.

PATIENT DATA:
{context}

CONSENTED SCOPES: {', '.join(consented_scopes)}

OUTPUT FORMAT:
Final Verdict: [DANGEROUS / NEEDS ATTENTION / STABLE]
Summary: (Max 2 sentences. If data was deleted, mention that the profile is now clear.)
Anomaly Report: (Only current logical risks)
Wellness Guidance: (Brief)
"""

    if is_danger:
        prompt += "\nNOTICE: User threshold exceeded. Set Verdict to DANGEROUS."

    text = generate_response(prompt)
    
    # Final safety fallback: If backend detected danger but LLM still said Stable or Attention, force correct it.
    if is_danger:
         lines = text.split('\n')
         # Force the first line to be DANGEROUS
         if "DANGEROUS" not in lines[0].upper():
             lines[0] = "Final Verdict: DANGEROUS"
             text = "\n".join(lines)
         
         # Prepend a system safety alert if the LLM was too vague
         if "LETHAL" not in text.upper():
             text = "CRITICAL SAFETY OVERRIDE: A life-threatening dosage anomaly has been detected in your records. Please review the report below immediately.\n\n" + text
    
    return {
        "insight": text,
        "used_data": consented_scopes
    }
