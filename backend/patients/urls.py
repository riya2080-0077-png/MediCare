
from django.urls import path
from . import views

urlpatterns = [
    path('profile/', views.patient_profile, name='patient-profile'),
    path('dashboard-stats/', views.patient_dashboard_stats, name='patient-dashboard-stats'),
]
