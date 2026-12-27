---
name: "website-launch-checklist"
description: "Audit and fix a website against a 20-point pre-launch checklist (legal pages, secrets, HTTPS, SEO, social previews, performance, a11y, 404, forms, spam, analytics, CTA). Use for \"ready to launch\", \"checklist avant mise en ligne\", \"audit my site\"."
---

# Website launch checklist

Twenty checks every public website should pass before launch. Works on any stack (plain HTML, React, Next.js, Vue, Astro, Spring Boot templates, etc.).

## How to run it

1. **Detect the stack** from the repo (package.json, framework config, build tool, hosting config such as vercel.json, netlify.toml, nginx conf). If a live URL is given, also check the deployed site.
2. **Audit all 20 items** below. For each, record: status (OK / MISSING / PARTIAL / N/A), evidence (file:line or URL), and the fix.
3. **Report** as one table, ordered by severity: security and legal first, then SEO and performance, then UX.
4. **Ask before fixing.** Then fix in small commits, one item per change. Never invent legal text as final: generate a clearly marked template the user must review.
5. **Re-check** each fixed item and show the evidence.

Mark an item N/A only with a reason (example: no forms on the site, so 17 and 18 are N/A).

## The 20 checks

### Legal and trust

**1. Privacy policy page**
- Check: a reachable page (e.g. /privacy) linked from the footer, describing what data is collected, why, by whom (including third parties like analytics), retention, and how to contact or request deletion.
- For EU users: GDPR applies. In France, also add "Mentions legales" (publisher identity, host).
- Fix: create the page from a template with placeholders, link it in the footer.

**2. Terms and conditions page**
- Check: /terms page linked from the footer, required if the site sells, has accounts, or hosts user content.
- Fix: template with placeholders, footer link.

**5. Cookie consent banner**
- Check: if any non-essential cookie or tracker exists (analytics, ads, embeds), a banner must block them until the user accepts, with an equally visible "Refuse" option, and a way to change the choice later.
- Fix: lightweight consent script or a library; load analytics only after consent. If only strictly necessary cookies are used, note that no banner is needed.

### Security

**3. Secrets off the frontend**
- Check: grep the client bundle and source for API keys, tokens, private URLs: patterns like `sk_`, `AKIA`, `secret`, `apiKey`, `Bearer`, `password`, `.env` values exposed via `NEXT_PUBLIC_`, `VITE_`, `REACT_APP_`. Check that `.env` is in `.gitignore` and not in git history.
- Fix: move calls needing secrets to a server route or serverless function; rotate any key that was ever exposed (tell the user, do not rotate yourself).

**4. Force HTTPS**
- Check: http:// redirects to https:// with a 301, valid certificate, no mixed content (http:// assets on https pages). Optional: HSTS header.
- Fix: hosting setting or server redirect rule; replace hardcoded http:// asset URLs.

### SEO and sharing

**6. Meta titles and descriptions**
- Check: every page has a unique `<title>` (about 50 to 60 chars) and `<meta name="description">` (about 150 to 160 chars), plus `<html lang>` and a canonical URL.
- Fix: add per-page metadata through the framework's head API.

**7. Social preview image**
- Check: Open Graph tags (`og:title`, `og:description`, `og:image`, `og:url`) and `twitter:card` = `summary_large_image`. Image 1200x630, absolute URL, under about 1 MB.
- Fix: add tags and an image; test with a preview debugger.

**8. Favicon**
- Check: favicon.ico or SVG icon, apple-touch-icon (180x180), optional web manifest icons.
- Fix: add the files and `<link rel="icon">` tags.

**9. Sitemap and robots.txt**
- Check: /sitemap.xml lists public pages with absolute URLs; /robots.txt exists, does not block the whole site by accident, and references the sitemap.
- Fix: generate both (framework plugin or static files).

**10. Alt text on images**
- Check: every meaningful `<img>` has descriptive `alt`; decorative images use `alt=""`.
- Fix: add alt text describing the content or purpose, not "image of".

### Performance

**11. Compress images**
- Check: no image heavier than needed (flag > 300 KB), modern formats (WebP or AVIF), explicit width and height, `loading="lazy"` below the fold, responsive `srcset` where relevant.
- Fix: convert and resize, use the framework image component if one exists.

**12. Page load speed**
- Check: run Lighthouse or PageSpeed Insights (mobile). Targets: LCP < 2.5 s, CLS < 0.1, INP < 200 ms. Look for render-blocking scripts, huge JS bundles, unused fonts.
- Fix: the top 3 opportunities from the report, in order of impact.

### Accessibility and UX

**13. Color contrast**
- Check: WCAG AA, at least 4.5:1 for normal text, 3:1 for large text and UI elements. Check buttons, placeholders, text on images, both themes if dark mode exists.
- Fix: adjust tokens or colors, not individual elements one by one.

**14. Mobile friendly**
- Check: `<meta name="viewport" content="width=device-width, initial-scale=1">`, no horizontal scroll at 375 px, tap targets at least 44x44 px, readable font size (16 px base), menus usable on touch.
- Fix: responsive CSS; test at 375, 768 and 1280 px.

**15. Custom 404 page**
- Check: an unknown URL returns HTTP status 404 (not 200) and shows a branded page with a link home and to the main sections.
- Fix: framework 404 route or server error page config.

**16. Broken links**
- Check: crawl internal links and check external ones; no 4xx or 5xx, no links to localhost or staging domains, anchors point to existing ids.
- Fix: correct or remove each broken link; list them with the page where they appear.

### Forms

**17. Form validation**
- Check: client side (required fields, input types, clear inline error messages, labels tied to inputs) AND server side validation (never trust the client). Success and error states visible.
- Fix: add both layers; keep error messages specific.

**18. Spam protection**
- Check: public forms have at least one of: honeypot field, rate limiting, CAPTCHA (Turnstile, hCaptcha, reCAPTCHA), server side checks.
- Fix: start with honeypot plus rate limit; add a CAPTCHA only if spam continues.

### Growth

**19. Analytics**
- Check: an analytics tool is installed and receives page views, respecting item 5 (load after consent, or use a cookieless tool such as Plausible or Umami that may not need consent).
- Fix: install, verify one real event arrives, document what is tracked in the privacy policy.

**20. One clear call to action**
- Check: each key page has one primary action, visible above the fold on mobile, with an explicit verb ("Book a demo", "Create my account"), visually stronger than secondary actions.
- Fix: pick the primary goal with the user, then make one CTA dominant per page.

## Report format

| # | Check | Status | Evidence | Fix |
|---|-------|--------|----------|-----|

Then a short summary: number of items OK, the blocking items to fix before launch (1 to 5 and any security issue), and the rest grouped as "before launch" or "soon after".

## Rules

- Evidence for every status: a file path with line, a command output, or a URL with what it returned. No status from assumption.
- Never paste real secrets in the report; show the file and the key name only.
- Legal pages are templates to be reviewed by the user, not legal advice.
- Do not install heavy dependencies for a check that a few lines of code or a free online tool can do.