from django.db import migrations, models


class Migration(migrations.Migration):
    initial = True

    dependencies = []

    operations = [
        migrations.CreateModel(
            name="ContactMessage",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("name", models.CharField(max_length=120, verbose_name="نام")),
                ("email", models.EmailField(max_length=254, verbose_name="ایمیل")),
                ("message", models.TextField(verbose_name="پیام")),
                ("language", models.CharField(default="fa", max_length=5, verbose_name="زبان سایت")),
                ("is_read", models.BooleanField(default=False, verbose_name="خوانده شده")),
                ("created_at", models.DateTimeField(auto_now_add=True, verbose_name="زمان دریافت")),
            ],
            options={
                "verbose_name": "پیام تماس",
                "verbose_name_plural": "پیام‌های تماس",
                "ordering": ["-created_at"],
            },
        ),
    ]
