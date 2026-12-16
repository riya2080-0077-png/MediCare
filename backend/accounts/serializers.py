
from rest_framework import serializers
from .models import User
from patients.models import Patient


class RegisterSerializer(serializers.ModelSerializer):

    password = serializers.CharField(write_only=True)
    phone = serializers.CharField(max_length=15)

    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'phone']

    def create(self, validated_data):

        phone = validated_data.pop('phone')

        user = User.objects.create_user(**validated_data)

        Patient.objects.create(
            user=user,
            phone=phone
        )

        return user


# Login Serializer

class LoginSerializer(serializers.Serializer):

    username = serializers.CharField()
    password = serializers.CharField(write_only=True)
