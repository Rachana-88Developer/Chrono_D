from rest_framework.permissions import BasePermission

class HasRole(BasePermission):
    allowed_roles = []

    def has_permission(self, request, view):
        if not request.user or not request.user.is_authenticated:
            return False
        try:
            return request.user.userrole.role.name in self.allowed_roles
        except:
            return False

class IsPatient(HasRole):
    allowed_roles = ["PATIENT"]

class IsProvider(HasRole):
    allowed_roles = ["PROVIDER"]

class IsAdmin(HasRole):
    allowed_roles = ["ADMIN"]

class IsSupport(HasRole):
    allowed_roles = ["SUPPORT"]
