from django.urls import path
from .views import create_contact_message, csrf_token

urlpatterns = [
    path("csrf/", csrf_token, name="csrf_token"),
    path("messages/", create_contact_message, name="create_contact_message"),
]
