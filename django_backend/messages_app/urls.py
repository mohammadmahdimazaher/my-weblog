from django.urls import path
from .views import create_contact_message

urlpatterns = [path("messages/", create_contact_message, name="create_contact_message")]
