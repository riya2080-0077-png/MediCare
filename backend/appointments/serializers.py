
from rest_framework import serializers
from django.utils import timezone
from .models import Appointment


# Appointment Booking Serializer
class AppointmentBookingSerializer(serializers.ModelSerializer):

    class Meta:
        model = Appointment
        fields = [
            'doctor',
            'appointment_date',
            'appointment_time',
            'reason'
        ]

    # Appointment Validation
    def validate(self, data):

        appointment_date = data.get('appointment_date')
        appointment_time = data.get('appointment_time')
        doctor = data.get('doctor')

        today = timezone.localdate()
        current_time = timezone.localtime().time()

        # Check past appointment
        if appointment_date < today:
            raise serializers.ValidationError(
                "You cannot book an appointment for a past date."
            )

        if appointment_date == today and appointment_time <= current_time:
            raise serializers.ValidationError(
                "You cannot book an appointment for a past time."
            )

        # Check duplicate appointment
        existing_appointment = Appointment.objects.filter(
            doctor=doctor,
            appointment_date=appointment_date,
            appointment_time=appointment_time,
            status__in=['pending', 'confirmed']
        ).exists()

        if existing_appointment:
            raise serializers.ValidationError(
                "This doctor already has an appointment at this date and time. Please choose another time."
            )

        return data


# Patient Appointment List Serializer
class MyAppointmentSerializer(serializers.ModelSerializer):

    doctor_name = serializers.CharField(
        source='doctor.name',
        read_only=True
    )

    doctor_specialization = serializers.CharField(
        source='doctor.specialization',
        read_only=True
    )

    class Meta:
        model = Appointment
        fields = [
            'id',
            'doctor_name',
            'doctor_specialization',
            'appointment_date',
            'appointment_time',
            'reason',
            'status',
        ]


# Doctor Appointment List Serializer
class DoctorAppointmentSerializer(serializers.ModelSerializer):

    patient_name = serializers.CharField(
        source='patient.user.username',
        read_only=True
    )

    patient_phone = serializers.CharField(
        source='patient.phone',
        read_only=True
    )

    class Meta:
        model = Appointment
        fields = [
            'id',
            'patient_name',
            'patient_phone',
            'appointment_date',
            'appointment_time',
            'reason',
            'status',
        ]
