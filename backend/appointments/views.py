
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework import status

from .serializers import (
    AppointmentBookingSerializer,
    MyAppointmentSerializer,
    DoctorAppointmentSerializer
)

from patients.models import Patient
from doctors.models import Doctor
from appointments.models import Appointment

from accounts.permissions import IsApprovedDoctor, IsPatient


# Appointment Booking API
@api_view(['POST'])
@permission_classes([IsPatient])
def book_appointment(request):

    try:
        patient = Patient.objects.get(user=request.user)

    except Patient.DoesNotExist:
        return Response(
            {'error': 'Patient profile not found.'},
            status=status.HTTP_404_NOT_FOUND
        )

    serializer = AppointmentBookingSerializer(data=request.data)

    if serializer.is_valid():

        doctor = serializer.validated_data['doctor']

        if doctor.status != 'approved' or not doctor.available:
            return Response(
                {'error': 'This doctor is not available for appointments.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        serializer.save(patient=patient)

        return Response(
            {'message': 'Appointment booked successfully!'},
            status=status.HTTP_201_CREATED
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


# Patient My Appointments API with Status Filter, Search and Sorting
@api_view(['GET'])
@permission_classes([IsPatient])
def my_appointments(request):

    try:
        patient = Patient.objects.get(user=request.user)

    except Patient.DoesNotExist:
        return Response(
            {'error': 'Patient profile not found.'},
            status=status.HTTP_404_NOT_FOUND
        )

    appointments = Appointment.objects.filter(patient=patient)

    # Appointment Sorting
    sort_order = request.query_params.get('sort', 'latest')

    if sort_order == 'latest':
        appointments = appointments.order_by('-created_at')

    elif sort_order == 'oldest':
        appointments = appointments.order_by('created_at')

    else:
        return Response(
            {'error': 'Invalid sort value. Choose latest or oldest.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    # Status Filter
    appointment_status = request.query_params.get('status')

    if appointment_status:

        valid_statuses = [
            'pending',
            'confirmed',
            'cancelled',
            'rejected'
        ]

        if appointment_status not in valid_statuses:
            return Response(
                {
                    'error': 'Invalid status. Choose pending, confirmed, cancelled, or rejected.'
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        appointments = appointments.filter(
            status=appointment_status
        )

    # Doctor Name Search
    search_query = request.query_params.get('search')

    if search_query:
        appointments = appointments.filter(
            doctor__name__icontains=search_query
        )

    serializer = MyAppointmentSerializer(
        appointments,
        many=True
    )

    return Response(
        serializer.data,
        status=status.HTTP_200_OK
    )


# Appointment Cancellation API
@api_view(['DELETE'])
@permission_classes([IsPatient])
def cancel_appointment(request, appointment_id):

    try:
        patient = Patient.objects.get(user=request.user)

        appointment = Appointment.objects.get(
            id=appointment_id,
            patient=patient
        )

    except Patient.DoesNotExist:
        return Response(
            {'error': 'Patient profile not found.'},
            status=status.HTTP_404_NOT_FOUND
        )

    except Appointment.DoesNotExist:
        return Response(
            {'error': 'Appointment not found.'},
            status=status.HTTP_404_NOT_FOUND
        )

    if appointment.status == 'cancelled':
        return Response(
            {'error': 'Appointment is already cancelled.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    appointment.status = 'cancelled'
    appointment.save()

    return Response(
        {'message': 'Appointment cancelled successfully!'},
        status=status.HTTP_200_OK
    )



# Doctor My Appointments API with Status Filter, Search and Sorting
@api_view(['GET'])
@permission_classes([IsApprovedDoctor])
def doctor_appointments(request):

    try:
        doctor = Doctor.objects.get(user=request.user)

    except Doctor.DoesNotExist:
        return Response(
            {'error': 'Doctor profile not found.'},
            status=status.HTTP_404_NOT_FOUND
        )

    appointments = Appointment.objects.filter(doctor=doctor)

    # Appointment Sorting
    sort_order = request.query_params.get('sort', 'latest')

    if sort_order == 'latest':
        appointments = appointments.order_by('-created_at')

    elif sort_order == 'oldest':
        appointments = appointments.order_by('created_at')

    else:
        return Response(
            {'error': 'Invalid sort value. Choose latest or oldest.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    # Appointment Status Filter
    appointment_status = request.query_params.get('status')

    if appointment_status:

        valid_statuses = [
            'pending',
            'confirmed',
            'cancelled',
            'rejected'
        ]

        if appointment_status not in valid_statuses:
            return Response(
                {'error': 'Invalid status. Choose pending, confirmed, cancelled, or rejected.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        appointments = appointments.filter(
            status=appointment_status
        )

    # Patient Name Search
    search_query = request.query_params.get('search')

    if search_query:
        appointments = appointments.filter(
            patient__user__username__icontains=search_query
        )

    serializer = DoctorAppointmentSerializer(
        appointments,
        many=True
    )

    return Response(
        serializer.data,
        status=status.HTTP_200_OK
    )



# Doctor Confirm Appointment API
@api_view(['PATCH'])
@permission_classes([IsApprovedDoctor])
def confirm_appointment(request, appointment_id):

    try:
        doctor = Doctor.objects.get(user=request.user)

        appointment = Appointment.objects.get(
            id=appointment_id,
            doctor=doctor
        )

    except Doctor.DoesNotExist:
        return Response(
            {'error': 'Doctor profile not found.'},
            status=status.HTTP_404_NOT_FOUND
        )

    except Appointment.DoesNotExist:
        return Response(
            {'error': 'Appointment not found.'},
            status=status.HTTP_404_NOT_FOUND
        )

    if appointment.status == 'cancelled':
        return Response(
            {'error': 'Cancelled appointment cannot be confirmed.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    if appointment.status == 'confirmed':
        return Response(
            {'error': 'Appointment is already confirmed.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    appointment.status = 'confirmed'
    appointment.save()

    return Response(
        {'message': 'Appointment confirmed successfully!'},
        status=status.HTTP_200_OK
    )


# Doctor Reject Appointment API
@api_view(['PATCH'])
@permission_classes([IsApprovedDoctor])
def reject_appointment(request, appointment_id):

    try:
        doctor = Doctor.objects.get(user=request.user)

        appointment = Appointment.objects.get(
            id=appointment_id,
            doctor=doctor
        )

    except Doctor.DoesNotExist:
        return Response(
            {'error': 'Doctor profile not found.'},
            status=status.HTTP_404_NOT_FOUND
        )

    except Appointment.DoesNotExist:
        return Response(
            {'error': 'Appointment not found.'},
            status=status.HTTP_404_NOT_FOUND
        )

    if appointment.status == 'cancelled':
        return Response(
            {'error': 'Cancelled appointment cannot be rejected.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    if appointment.status == 'confirmed':
        return Response(
            {'error': 'Confirmed appointment cannot be rejected.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    if appointment.status == 'rejected':
        return Response(
            {'error': 'Appointment is already rejected.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    appointment.status = 'rejected'
    appointment.save()

    return Response(
        {'message': 'Appointment rejected successfully!'},
        status=status.HTTP_200_OK
    )


# Doctor Dashboard Statistics API
@api_view(['GET'])
@permission_classes([IsApprovedDoctor])
def doctor_dashboard_stats(request):

    try:
        doctor = Doctor.objects.get(user=request.user)

    except Doctor.DoesNotExist:
        return Response(
            {'error': 'Doctor profile not found.'},
            status=status.HTTP_404_NOT_FOUND
        )

    appointments = Appointment.objects.filter(doctor=doctor)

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


# Doctor Availability API
@api_view(['GET'])
@permission_classes([IsPatient])
def doctor_availability(request):

    doctor_id = request.query_params.get('doctor')
    appointment_date = request.query_params.get('date')

    if not doctor_id or not appointment_date:
        return Response(
            {'error': 'Please provide doctor ID and appointment date.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    try:
        doctor = Doctor.objects.get(
            id=doctor_id,
            status='approved',
            available=True
        )

    except Doctor.DoesNotExist:
        return Response(
            {'error': 'Doctor not found or unavailable.'},
            status=status.HTTP_404_NOT_FOUND
        )

    booked_appointments = Appointment.objects.filter(
        doctor=doctor,
        appointment_date=appointment_date,
        status__in=['pending', 'confirmed']
    ).values_list('appointment_time', flat=True)

    booked_slots = [
        appointment_time.strftime('%H:%M')
        for appointment_time in booked_appointments
    ]

    return Response(
        {
            'doctor': doctor.name,
            'date': appointment_date,
            'booked_slots': booked_slots
        },
        status=status.HTTP_200_OK
    )
