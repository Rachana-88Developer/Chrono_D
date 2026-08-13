from django.urls import path
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)
from .views import (
    AIInsightView, DashboardView, HealthCheck, ProfileView, 
    MedicationView, MedicationDetailView, DocumentUploadView, RegisterView, UserMeView
)

urlpatterns = [
    path('auth/register/', RegisterView.as_view(), name='register'),
    path('auth/login/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('auth/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('auth/me/', UserMeView.as_view(), name='user_me'),
    
    path('insight/', AIInsightView.as_view(), name='ai_insight'),
    path('dashboard/', DashboardView.as_view(), name='dashboard'),
    path('health/', HealthCheck.as_view(), name='health_check'),
    path('profile/', ProfileView.as_view(), name='profile'),
    path('meds/', MedicationView.as_view(), name='medications'),
    path('meds/<int:pk>/', MedicationDetailView.as_view(), name='medication-detail'),
    path('upload/', DocumentUploadView.as_view(), name='document_upload'),
]
