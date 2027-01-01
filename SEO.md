# Mafrench Google SEO — updated Stage 453 (Build 453)

Primary URL: https://mafrench-online.pages.dev/
(Google site name: Mafrench-Online. The old mf-french.pages.dev link still resolves historically but is not the primary URL and must not be sent or submitted.)

## Implemented
- First visit defaults to light mode; only an explicitly saved dark choice starts dark. System dark preference is ignored on first entry.
- Arabic search-focused title, description, keywords, canonical, hreflang, Open Graph and Twitter metadata.
- JSON-LD graph: WebSite, WebPage, Course, FAQPage and author Person.
- Static Arabic landing content on the homepage for crawlers and no-JS visitors.
- Twelve indexable static landing pages for learning French, A1–C2, grammar, vocabulary, pronunciation, library and DELF/DALF.
- `robots.txt` allows crawling and points to the expanded `sitemap.xml`.

## Owner step still required for Google Search Console
Indexing and ranking cannot be guaranteed by code alone. To request indexing and monitor Google:
1. Open Google Search Console with the site owner's Google account.
2. Add a URL-prefix property for `https://mafrench-online.pages.dev/` (done and verified 2027-01-01).
3. Choose HTML tag verification and send Muse only the verification meta tag content value, or complete verification directly.
4. After verification, submit `https://mafrench-online.pages.dev/sitemap.xml` in Sitemaps (submitted; Google fetch/indexing still pending, retry scheduled 2027-01-02).
5. Use URL Inspection on the homepage and request indexing.
6. Share the public link from the owner's social profiles so Google and people can discover it.

Do not paste passwords or API tokens in chat. A Search Console HTML verification token is public site metadata, not a password.

## Stage 52 (build 55) re-validation
All 13 sitemap URLs match real pages; titles/descriptions/canonicals
unique; JSON-LD valid; landing OG image dimensions/type and Twitter
alt added; 404 is noindex. Search Console steps above still apply.
