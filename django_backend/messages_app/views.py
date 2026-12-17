import json

from django.core.cache import cache
from django.core.exceptions import ValidationError
from django.core.validators import validate_email
from django.http import JsonResponse
from django.views.decorators.csrf import ensure_csrf_cookie
from django.views.decorators.http import require_GET, require_POST

from .models import ContactMessage


@require_GET
@ensure_csrf_cookie
def csrf_token(request):
    """Issue the CSRF cookie required by the cross-port local frontend."""
    return JsonResponse({"ok": True})


@require_POST
def create_contact_message(request):
    if len(request.body) > 20000:
        return JsonResponse({"ok": False, "error": "پیام بیش از حد بزرگ است."}, status=413)

    # Basic per-IP abuse protection. Use a shared cache in multi-worker production.
    client_ip = request.META.get("REMOTE_ADDR", "unknown")
    throttle_key = f"contact-message:{client_ip}"
    attempts = cache.get(throttle_key, 0)
    if attempts >= 5:
        return JsonResponse(
            {"ok": False, "error": "تعداد درخواست‌ها زیاد است. کمی بعد دوباره تلاش کنید."},
            status=429,
        )
    # Count every attempt, including malformed submissions, to prevent easy bypass.
    cache.set(throttle_key, attempts + 1, timeout=600)

    try:
        data = json.loads(request.body.decode("utf-8"))
    except (UnicodeDecodeError, json.JSONDecodeError):
        return JsonResponse({"ok": False, "error": "درخواست نامعتبر است."}, status=400)

    if not isinstance(data, dict):
        return JsonResponse({"ok": False, "error": "درخواست نامعتبر است."}, status=400)

    name = str(data.get("name", "")).strip()
    email = str(data.get("email", "")).strip()
    message = str(data.get("message", "")).strip()
    language = str(data.get("language", "fa")).lower()
    if language not in {"fa", "en"}:
        language = "fa"

    if not name or len(name) > 120 or not message or len(message) > 10000:
        return JsonResponse({"ok": False, "error": "نام و پیام معتبر وارد کنید."}, status=400)
    try:
        validate_email(email)
    except ValidationError:
        return JsonResponse({"ok": False, "error": "ایمیل معتبر وارد کنید."}, status=400)

    ContactMessage.objects.create(name=name, email=email, message=message, language=language)
    return JsonResponse({"ok": True, "message": "پیام شما با موفقیت ثبت شد."}, status=201)
