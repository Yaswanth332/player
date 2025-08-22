from rest_framework import viewsets
from django.contrib.auth import get_user_model
from .serializers import UserSerializer

User = get_user_model()

class UserViewSet(viewsets.ModelViewSet):
    """
    A viewset for viewing and editing user instances.
    Provides:
    - list (GET /users/)
    - create (POST /users/)
    - retrieve (GET /users/{id}/)
    - update (PUT/PATCH /users/{id}/)
    - delete (DELETE /users/{id}/)
    """
    queryset = User.objects.all()
    serializer_class = UserSerializer
