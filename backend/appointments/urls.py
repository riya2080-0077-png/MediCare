
from django.urls import path
from . import views

urlpatterns = [
    path('book/', views.book_appointment, name='book-appointment'),
    path('my-appointments/', views.my_appointments, name='my-appointments'),
    path('<int:appointment_id>/cancel/', views.cancel_appointment, name='cancel-appointment'),
    path('doctor-appointments/', views.doctor_appointments, name='doctor-appointments'),
    path('<int:appointment_id>/confirm/', views.confirm_appointment, name='confirm-appointment'),
    path('<int:appointment_id>/reject/', views.reject_appointment, name='reject-appointment'),
    path('doctor-dashboard-stats/', views.doctor_dashboard_stats, name='doctor-dashboard-stats'),
     path('doctor-availability/', views.doctor_availability, name='doctor-availability'),
]
