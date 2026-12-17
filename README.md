# MMD. — Personal Digital Space

A Persian-first, bilingual (Persian / English) personal website built with plain HTML, CSS, and JavaScript, with a Django contact-message API.

## Features

- Persian RTL homepage and English LTR homepage at `/en/`
- Dedicated, crawlable article pages in both languages
- Localized page titles, meta descriptions, Open Graph and Twitter metadata
- Person, WebSite, and Article structured data (JSON-LD)
- Crawlable language-switch links and semantic article links
- Responsive layout, dark/light themes, portfolio media, and contact form
- Django contact API with CSRF protection, input validation, and basic per-IP throttling

## Run the frontend locally

Open `index.html` with VS Code Live Server. Open `en/index.html` for the English homepage. Article pages are available under `articles/` and `en/articles/`.

## Run the Django backend locally (Windows CMD)

From the repository root:

```bat
cd django_backend
py -m venv .venv
.venv\Scripts\activate
py -m pip install -r requirements.txt
set DJANGO_DEBUG=True
set DJANGO_SECRET_KEY=local-development-only-change-this
py manage.py migrate
py manage.py check
py manage.py runserver
```

Keep the backend running at `http://127.0.0.1:8000`. Run the frontend through Live Server on port 5500 or 5501 (the only default local origins allowed by the CORS middleware).

The frontend first requests `/api/csrf/`, then submits the contact form with the CSRF cookie and token. If you use another Live Server port, add that exact origin to `DJANGO_CORS_ALLOWED_ORIGINS` and `DJANGO_CSRF_TRUSTED_ORIGINS`.

## Environment variables

Set these in the hosting environment; never commit real secrets:

| Variable | Purpose |
| --- | --- |
| `DJANGO_DEBUG` | Defaults to `False`; use `True` only for local development. |
| `DJANGO_SECRET_KEY` | Required when `DEBUG=False`; use a long, random secret. |
| `DJANGO_ALLOWED_HOSTS` | Comma-separated backend hostnames. |
| `DJANGO_CSRF_TRUSTED_ORIGINS` | Comma-separated trusted frontend origins including scheme. |
| `DJANGO_CORS_ALLOWED_ORIGINS` | Comma-separated exact frontend origins allowed to call the API. |
| `DJANGO_ADMIN_URL` | Optional custom admin route; defaults to `admin/`. |
| `DJANGO_SECURE_SSL_REDIRECT` | Defaults to `True` when `DEBUG=False`; disable only behind a correctly configured TLS-terminating proxy. |
| `DJANGO_HSTS_SECONDS` | Defaults to `0`; enable after HTTPS is confirmed on the production domain. |

The contact endpoint uses Django's local-memory cache for a basic per-IP rate limit. Replace it with a shared cache (for example Redis) when deploying multiple application workers.

## Project structure

```text
.
├── index.html
├── en/
│   ├── index.html
│   └── articles/
├── articles/
├── assets/
│   ├── images/
│   └── videos/
├── style.css
├── script.js
├── robots.txt
└── django_backend/
    ├── config/
    └── messages_app/
        └── migrations/
```

## SEO launch requirements

The repository includes page-level metadata, structured data, dedicated article URLs, and baseline crawler directives. The following items intentionally remain for the production-domain stage:

1. Set absolute canonical URLs and reciprocal `hreflang` links for every Persian/English page.
2. Generate and publish an absolute-URL `sitemap.xml`, then reference it from `robots.txt`.
3. Configure Google Search Console and submit the sitemap after the domain is live.
4. Verify rendered HTML, HTTP status codes, redirects, structured data, mobile usability, and Core Web Vitals on the production host.
5. Review and replace the starter article copy with final first-person writing before launch.

See [SEO_LAUNCH_CHECKLIST.md](SEO_LAUNCH_CHECKLIST.md) for the release checklist.

## Deployment

The frontend is static and needs no build step. The Django API must be deployed separately or behind a reverse proxy. Configure exact CORS and CSRF trusted origins, a production secret key, allowed hosts, HTTPS, a shared cache for rate limiting, database backups, and a persistent production database before accepting public messages.

## Security notes

- `.env`, local virtual environments, and SQLite databases are excluded by `.gitignore`.
- `robots.txt` is a crawler hint, not an access-control or security mechanism. Protect private/admin endpoints separately.
- The contact form uses CSRF protection; do not reintroduce `csrf_exempt`.
- Never use the development secret key or `DEBUG=True` in production.
- Run the automated Django checks in GitHub Actions for every push and pull request.
