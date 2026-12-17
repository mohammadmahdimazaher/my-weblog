# MMD. — Personal Digital Space

A Persian-first, bilingual (Persian / English) personal website built with plain HTML, CSS, and JavaScript.

## Features

- Persian RTL homepage and English LTR homepage at `/en/`
- Dedicated, crawlable article pages in both languages
- Localized page titles, meta descriptions, Open Graph and Twitter metadata
- Person, WebSite, and Article structured data (JSON-LD)
- Crawlable language-switch links and semantic article links
- Responsive layout, dark/light themes, portfolio media, and contact form

## Run locally

Open `index.html` with VS Code Live Server. Open `en/index.html` for the English homepage. Article pages are available under `articles/` and `en/articles/`.

## Project structure

```text
.
├── index.html
├── en/
│   ├── index.html
│   └── articles/
├── articles/
├── assets/
│   └── images/
├── style.css
├── script.js
├── robots.txt
└── django_backend/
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

This frontend is static and needs no build step. Choose a static host, configure the correct publish directory, connect the final domain, and verify that both locale routes and all article URLs resolve directly.

## Notes

- Theme preference is stored in the visitor's browser.
- The contact form's delivery depends on the configured backend/service and must be tested on the production origin.
- `robots.txt` is a crawler hint, not an access-control or security mechanism. Protect private/admin endpoints separately.
