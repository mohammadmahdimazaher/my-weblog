import os

from django.http import HttpResponse


def _allowed_origins():
    configured = os.environ.get(
        "DJANGO_CORS_ALLOWED_ORIGINS",
        "http://127.0.0.1:5501,http://localhost:5501,http://127.0.0.1:5500,http://localhost:5500",
    )
    return {origin.strip().rstrip("/") for origin in configured.split(",") if origin.strip()}


class LocalCorsMiddleware:
    """Allow only explicitly configured frontend origins."""

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        origin = request.headers.get("Origin", "").rstrip("/")
        allowed_origins = _allowed_origins()
        if request.method == "OPTIONS" and origin in allowed_origins:
            response = HttpResponse(status=204)
        else:
            response = self.get_response(request)

        if origin in allowed_origins:
            response["Access-Control-Allow-Origin"] = origin
            response["Access-Control-Allow-Credentials"] = "true"
            response["Vary"] = "Origin"
            response["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
            response["Access-Control-Allow-Headers"] = "Content-Type, X-CSRFToken"
        return response
