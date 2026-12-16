
from rest_framework import serializers
from .models import Doctor
from accounts.models import User


class DoctorRegistrationSerializer(serializers.ModelSerializer):

    username = serializers.CharField(write_only=True)
    email = serializers.EmailField(write_only=True)
    password = serializers.CharField(write_only=True)

    class Meta:
        model = Doctor
        fields = [
            'username',
            'email',
            'password',
            'name',
            'specialization',
            'qualification',
            'experience',
            'consultation_fee',
        ]

    def create(self, validated_data):

        username = validated_data.pop('username')
        email = validated_data.pop('email')
        password = validated_data.pop('password')

        user = User.objects.create_user(
            username=username,
            email=email,
            password=password,
            role='doctor'
        )

        doctor = Doctor.objects.create(
            user=user,
            status='pending',
            **validated_data
        )

        return doctor
