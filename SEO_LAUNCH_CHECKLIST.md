# SEO production launch checklist

## Implemented in the repository
- [x] Persian and English homepage routes with localized document language and direction.
- [x] Unique title and meta description for both homepages.
- [x] Open Graph and Twitter metadata for homepage and article pages.
- [x] Person and WebSite structured data on homepages.
- [x] Article structured data on six dedicated article pages.
- [x] Crawlable anchor links from both homepages to their locale-specific article pages.
- [x] Dedicated Persian and English versions of each starter article.
- [x] Baseline robots.txt directives.

## Must be completed after the production domain is chosen
- [ ] Add an absolute canonical URL to every indexable page.
- [ ] Add reciprocal absolute hreflang URLs (`fa`, `en`, and `x-default` where appropriate) to every localized pair.
- [ ] Generate sitemap.xml containing only canonical, indexable production URLs.
- [ ] Add the sitemap URL to robots.txt.
- [ ] Choose one preferred host (www or non-www) and enforce HTTPS plus a single redirect path.
- [ ] Configure Google Search Console, verify the domain, submit the sitemap, and inspect representative URLs.
- [ ] Validate JSON-LD with Google's Rich Results Test and Schema.org Validator.
- [ ] Test 200/301/404 status codes, direct article loading, canonical/hreflang consistency, and mobile rendering.
- [ ] Measure Core Web Vitals on the live site and optimize images, fonts, caching, and compression based on field data.
- [ ] Replace starter article copy with final reviewed writing and add real publication/update dates only when known.
- [ ] Add a suitable original social-sharing image and descriptive alt text for editorial images.

## Important boundaries
- Search rankings are not guaranteed by metadata or structured data.
- robots.txt does not secure private pages or APIs.
- Do not publish placeholder canonical URLs or a sitemap with guessed origins.
