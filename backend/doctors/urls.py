from django.urls import path
from . import views

urlpatterns = [
    path('register/', views.register_doctor, name='register-doctor'),
     path('', views.doctor_list, name='doctor-list'),
     path('profile/', views.doctor_profile, name='doctor-profile'),
]
