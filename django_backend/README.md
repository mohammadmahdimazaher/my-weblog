# MMD Weblog Django message backend

Local development backend for the static MMD weblog.

1. Install: `py -m pip install -r requirements.txt`
2. Migrate: `py manage.py migrate`
3. Create the private admin account: `py manage.py createsuperuser`
4. Run: `py manage.py runserver 127.0.0.1:8000`
5. Admin: `http://127.0.0.1:8000/admin/`

The SQLite database is local and is intentionally excluded from Git. Before public deployment, set a private SECRET_KEY, DEBUG=False, configure ALLOWED_HOSTS, HTTPS, and trusted CSRF/CORS origins.
