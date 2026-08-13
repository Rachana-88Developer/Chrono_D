from django.db import models
from django.contrib.auth.models import User

class Role(models.Model):
    name = models.CharField(max_length=30, unique=True)

    def __str__(self):
        return self.name

class UserRole(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    role = models.ForeignKey(Role, on_delete=models.PROTECT)

    def __str__(self):
        return f"{self.user.username} -> {self.role.name}"

class ThemePreference(models.Model):
    user = models.ForeignKey(User, null=True, on_delete=models.CASCADE)
    theme = models.CharField(max_length=20, default='classic')

    def __str__(self):
        return f"{self.user.username if self.user else 'Guest'} -> {self.theme}"

class UserConsent(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    consent_type = models.CharField(max_length=50) # PROFILE_BASIC, LAB_RESULTS, etc.
    granted = models.BooleanField(default=False)
    granted_at = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = ("user", "consent_type")

    def __str__(self):
        return f"{self.user.username} -> {self.consent_type} ({'Granted' if self.granted else 'Denied'})"

class HealthProfile(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    conditions = models.TextField(blank=True)
    medications = models.TextField(blank=True)
    consent_given = models.BooleanField(default=False)

    def __str__(self):
        return f"Health Profile for {self.user.username}"

class UserProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    username = models.CharField(max_length=150) # As requested to be in the 'login' table
    age = models.IntegerField(null=True, blank=True)
    gender = models.CharField(max_length=20, blank=True)
    blood_type = models.CharField(max_length=10, blank=True)
    height = models.CharField(max_length=20, blank=True)

    class Meta:
        db_table = 'login' # Explicitly naming the database table 'login' as requested

    def __str__(self):
        return f"Profile for {self.username}"

class Medication(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='medications')
    name = models.CharField(max_length=200)
    dosage = models.CharField(max_length=100)
    schedule = models.CharField(max_length=100)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} for {self.user.username}"

class MedicalDocument(models.Model):
    DOC_TYPES = (
        ('CARE_PLAN', 'Care Plan'),
        ('LAB_RESULT', 'Lab Result'),
    )
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='documents')
    file = models.FileField(upload_to='medical_docs/')
    doc_type = models.CharField(max_length=20, choices=DOC_TYPES)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.doc_type} - {self.file.name}"
