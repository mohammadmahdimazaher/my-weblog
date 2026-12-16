from django.db import models

class ContactMessage(models.Model):
    name = models.CharField("نام", max_length=120)
    email = models.EmailField("ایمیل")
    message = models.TextField("پیام")
    language = models.CharField("زبان سایت", max_length=5, default="fa")
    is_read = models.BooleanField("خوانده شده", default=False)
    created_at = models.DateTimeField("زمان دریافت", auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "پیام تماس"
        verbose_name_plural = "پیام‌های تماس"

    def __str__(self):
        return f"{self.name} — {self.email}"
