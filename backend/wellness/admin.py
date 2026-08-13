from django.contrib import admin
from .models import UserProfile, Medication, MedicalDocument

@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display = ('username', 'age', 'gender', 'blood_type', 'height')
    search_fields = ('username',)

@admin.register(Medication)
class MedicationAdmin(admin.ModelAdmin):
    list_display = ('name', 'dosage', 'schedule', 'user')
    list_filter = ('user',)

@admin.register(MedicalDocument)
class MedicalDocumentAdmin(admin.ModelAdmin):
    list_display = ('doc_type', 'file', 'user', 'uploaded_at')
    list_filter = ('doc_type', 'user')
