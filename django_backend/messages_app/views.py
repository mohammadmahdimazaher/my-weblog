import json
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_POST
from django.core.validators import validate_email
from django.core.exceptions import ValidationError
from .models import ContactMessage

@csrf_exempt
@require_POST
def create_contact_message(request):
    if len(request.body) > 20000:
        return JsonResponse({"ok": False, "error": "پیام بیش از حد بزرگ است."}, status=413)
    try:
        data = json.loads(request.body.decode("utf-8"))
    except (UnicodeDecodeError, json.JSONDecodeError):
        return JsonResponse({"ok": False, "error": "درخواست نامعتبر است."}, status=400)
    name = str(data.get("name", "")).strip()
    email = str(data.get("email", "")).strip()
    message = str(data.get("message", "")).strip()
    language = str(data.get("language", "fa"))[:5]
    if not name or len(name) > 120 or not message or len(message) > 10000:
        return JsonResponse({"ok": False, "error": "نام و پیام معتبر وارد کنید."}, status=400)
    try:
        validate_email(email)
    except ValidationError:
        return JsonResponse({"ok": False, "error": "ایمیل معتبر وارد کنید."}, status=400)
    ContactMessage.objects.create(name=name, email=email, message=message, language=language)
    return JsonResponse({"ok": True, "message": "پیام شما با موفقیت ثبت شد."}, status=201)
