---
title: "Technical SEO audit"
---

Produces a prioritised list of technical issues holding the site back in search, with the fix for each.

## When to use
- Organic traffic plateaus or drops with no change in content.
- Before a redesign, a migration or a change of URLs.
- Quarterly on any site that publishes regularly.

## How
1. Crawl the site (or read the crawl the owner has) and check: pages blocked by robots.txt, sitemap submitted and clean, 4xx and redirect chains, canonical tags self-referencing, HTTP/HTTPS and www variants consistent.
2. In Search Console: indexing errors, pages crawled but not indexed, drop in impressions by page.
3. Core Web Vitals on field data: LCP under 2.5 s, INP under 200 ms, CLS under 0.1; name the templates that fail.
4. On-page basics on key pages: one H1, unique title with the keyword near the front, unique meta description, descriptive alt text, short readable URLs.
5. Rank each issue by severity × pages affected; write the fix and who should do it.

## Output
A ranked issue list (issue, URLs or templates, severity, fix, owner) and a five-line summary of the top wins.

## Guardrails
- Never deploy a noindex or a robots change yourself; propose and let the owner stage it.
- Optimise on field data, not only lab scores.

## Sources
- https://www.clickminded.com/seo-checklist/
- https://backlinko.com/ecommerce-seo-audit
