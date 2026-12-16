
from rest_framework.permissions import BasePermission
from doctors.models import Doctor


# Patient Permission
class IsPatient(BasePermission):

    def has_permission(self, request, view):
        return (
            request.user.is_authenticated
            and request.user.role == 'patient'
        )


# Doctor Permission
class IsDoctor(BasePermission):

    def has_permission(self, request, view):
        return (
            request.user.is_authenticated
            and request.user.role == 'doctor'
        )


# Approved Doctor Permission
class IsApprovedDoctor(BasePermission):

    def has_permission(self, request, view):

        if not request.user.is_authenticated:
            return False

        if request.user.role != 'doctor':
            return False

        try:
            doctor = Doctor.objects.get(user=request.user)

        except Doctor.DoesNotExist:
            return False

        return doctor.status == 'approved'
