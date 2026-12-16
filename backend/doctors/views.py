
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework import status

from accounts.permissions import IsDoctor
from .serializers import DoctorRegistrationSerializer
from .models import Doctor


# Doctor Registration API
@api_view(['POST'])
def register_doctor(request):

    serializer = DoctorRegistrationSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()

        return Response(
            {
                'message': 'Doctor registration submitted successfully! Waiting for admin approval.'
            },
            status=status.HTTP_201_CREATED
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


# Doctor List API
@api_view(['GET'])
def doctor_list(request):

    doctors = Doctor.objects.filter(
        status='approved',
        available=True
    )

    doctor_data = []

    for doctor in doctors:
        doctor_data.append({
            'name': doctor.name,
            'specialization': doctor.specialization,
            'qualification': doctor.qualification,
            'experience': doctor.experience,
            'consultation_fee': doctor.consultation_fee
        })

    return Response(
        doctor_data,
        status=status.HTTP_200_OK
    )


# Doctor Profile API
@api_view(['GET'])
@permission_classes([IsDoctor])
def doctor_profile(request):

    try:
        doctor = Doctor.objects.get(user=request.user)

    except Doctor.DoesNotExist:
        return Response(
            {'error': 'Doctor profile not found.'},
            status=status.HTTP_404_NOT_FOUND
        )

    return Response(
        {
            'name': doctor.name,
            'specialization': doctor.specialization,
            'qualification': doctor.qualification,
            'experience': doctor.experience,
            'consultation_fee': doctor.consultation_fee,
            'available': doctor.available,
            'status': doctor.status
        },
        status=status.HTTP_200_OK
    )
