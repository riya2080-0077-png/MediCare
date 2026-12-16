
from rest_framework.decorators import api_view, permission_classes

from rest_framework.response import Response
from rest_framework import status
from appointments.models import Appointment
from patients.models import Patient
from accounts.permissions import IsPatient


@api_view(['GET'])
@permission_classes([IsPatient])
def patient_profile(request):

    user = request.user
    patient = user.patient_profile

    return Response(
        {
            'username': user.username,
            'email': user.email,
            'phone': patient.phone,
            'address': patient.address,
            'date_of_birth': patient.date_of_birth
        },
        status=status.HTTP_200_OK
    )



# Patient Dashboard Statistics API, total appointments, pending, confirmed, rejected, cancelled

@api_view(['GET'])
@permission_classes([IsPatient])
def patient_dashboard_stats(request):

    try:
        patient = Patient.objects.get(user=request.user)

    except Patient.DoesNotExist:
        return Response(
            {'error': 'Patient profile not found.'},
            status=status.HTTP_404_NOT_FOUND
        )

    appointments = Appointment.objects.filter(patient=patient)

    return Response(
        {
            'total_appointments': appointments.count(),
            'pending_appointments': appointments.filter(status='pending').count(),
            'confirmed_appointments': appointments.filter(status='confirmed').count(),
            'rejected_appointments': appointments.filter(status='rejected').count(),
            'cancelled_appointments': appointments.filter(status='cancelled').count()
        },
        status=status.HTTP_200_OK
    )
