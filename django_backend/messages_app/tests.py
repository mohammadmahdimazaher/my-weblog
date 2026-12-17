import json

from django.core.cache import cache
from django.test import Client, TestCase, override_settings
from django.urls import reverse

from .models import ContactMessage


@override_settings(ALLOWED_HOSTS=["testserver"])
class ContactApiTests(TestCase):
    def setUp(self):
        cache.clear()
        self.client = Client(enforce_csrf_checks=True)
        self.csrf_url = reverse("csrf_token")
        self.messages_url = reverse("create_contact_message")

    def csrf_headers(self):
        response = self.client.get(self.csrf_url)
        self.assertEqual(response.status_code, 200)
        token = response.cookies["csrftoken"].value
        return {"HTTP_X_CSRFTOKEN": token}

    def post_json(self, payload, **extra):
        return self.client.post(
            self.messages_url,
            data=json.dumps(payload),
            content_type="application/json",
            **extra,
        )

    def valid_payload(self):
        return {
            "name": "Test User",
            "email": "test@example.com",
            "message": "A test contact message.",
            "language": "en",
        }

    def test_contact_post_requires_csrf_token(self):
        response = self.post_json(self.valid_payload())
        self.assertEqual(response.status_code, 403)
        self.assertEqual(ContactMessage.objects.count(), 0)

    def test_valid_contact_message_is_saved_with_csrf(self):
        headers = self.csrf_headers()
        response = self.post_json(self.valid_payload(), **headers)
        self.assertEqual(response.status_code, 201)
        self.assertTrue(response.json()["ok"])
        self.assertEqual(ContactMessage.objects.count(), 1)

    def test_invalid_email_is_rejected(self):
        headers = self.csrf_headers()
        payload = self.valid_payload()
        payload["email"] = "not-an-email"
        response = self.post_json(payload, **headers)
        self.assertEqual(response.status_code, 400)
        self.assertEqual(ContactMessage.objects.count(), 0)

    def test_oversized_payload_is_rejected(self):
        headers = self.csrf_headers()
        response = self.client.post(
            self.messages_url,
            data=" " * 20001,
            content_type="application/json",
            **headers,
        )
        self.assertEqual(response.status_code, 413)

    def test_malformed_attempts_are_rate_limited(self):
        headers = self.csrf_headers()
        statuses = [
            self.post_json({"invalid": True}, **headers).status_code
            for _ in range(6)
        ]
        self.assertEqual(statuses, [400, 400, 400, 400, 400, 429])
