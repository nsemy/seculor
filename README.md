# Seculor — Cybersecurity Consulting Website

Official website for **Seculor**, a cybersecurity consulting firm based in Québec. The site presents services, methodology, and contact information in both **French and English**.

🌐 [seculor.ca](https://seculor.ca)

---

## About

Seculor helps organizations build a solid cybersecurity posture through three core services: incident response planning, vulnerability management, and security governance. This website serves as the firm's public-facing presence and lead generation point.

---

## Features

- **Bilingual (FR / EN)** — full language toggle in the navbar, switching all page content instantly
- **Static site** — no build tools, no dependencies, no frameworks
- **Embedded Google Form** — contact form with language-aware iframes (FR + EN)
- **Fully responsive** — mobile-friendly layout
- **Pure CSS animations** — blinking badge, hover effects, smooth scroll
- **Google Fonts** — Cormorant Garamond + DM Sans

---

## Tech Stack

| Layer | Technology |
|---|---|
| Markup | HTML5 |
| Styling | CSS3 (custom properties, grid, flexbox) |
| Interactivity | Vanilla JavaScript (no libraries) |
| Fonts | Google Fonts |
| Contact Form | Google Forms (embedded iframe) |
| Hosting | GitHub Pages (www.seculor.ca) |

---

## File Structure

```
/
├── index.html                # Page markup (bilingual), SEO meta, CSP meta tag
├── css/style.css             # Styles
├── js/main.js                # Translations, language toggle, modals, cookie consent, analytics
├── img/                      # Favicon, touch icon, social sharing image (og-image.jpg)
├── .well-known/security.txt  # Security contact (RFC 9116)
├── robots.txt, sitemap.xml   # Search engines
├── _headers                  # HTTP security headers (Cloudflare Pages / Netlify; ignored by GitHub Pages)
├── .nojekyll                 # Lets GitHub Pages serve .well-known/
└── CNAME                     # Custom domain for GitHub Pages
```

## Security

- No inline scripts or event handlers: the Content-Security-Policy forbids them.
- Google Analytics loads only after consent; visitors can withdraw consent from the footer ("Gérer les cookies").
- Google Forms iframes load only when the contact form is opened.
- If another site puts this one in a frame, `js/main.js` hides the page (clickjacking protection that needs JavaScript).
- On GitHub Pages only the `<meta>` CSP applies. Moving to Cloudflare Pages or Netlify activates the full set of headers in `_headers` (HSTS, frame-ancestors, X-Content-Type-Options, etc.).

---

## Bilingual System

Language switching is handled entirely in JavaScript without any external i18n library. All translatable strings are stored in a `translations` object in `js/main.js`:

```javascript
const translations = {
  fr: { "hero.h1": "Préparez-vous avant qu'un incident ne survienne", ... },
  en: { "hero.h1": "Be ready before an incident strikes", ... }
};
```

HTML elements use `data-i18n` (plain text) or `data-i18n-html` (HTML with tags like `<em>`) attributes to bind to translation keys:

```html
<h1 data-i18n-html="hero.h1">...</h1>
```

Calling `setLang('en')` or `setLang('fr')` updates all bound elements and swaps the Google Form iframe.

---

## Google Form — Adding a Full English Version

Currently, the English form uses `?hl=en` which translates Google's UI (Submit button, validation messages). To also translate the **question labels**:

1. Open your form in [Google Forms](https://forms.google.com)
2. Click the three-dot menu → **Make a copy**
3. Translate all question labels to English
4. Click **Send** → get the embed link
5. In `index.html`, replace the `src` of `#form-en` with the new English form URL

---

## Local Development

No build step required. Just open the file in a browser:

```bash
# Option 1 — open directly
open index.html

# Option 2 — serve locally (recommended to avoid iframe restrictions)
npx serve .
# or
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

---

## Deployment

The site is a single static HTML file and can be deployed to any static host:

- **cPanel / FTP** — upload `index.html` to your `public_html` folder
- **GitHub Pages** — push to `main` branch and enable Pages in repository settings
- **Netlify / Vercel** — connect this repository and deploy automatically

After changing `css/style.css` or `js/main.js`, change the matching `?v=` value in `index.html`. Otherwise returning visitors can get the new page with old cached files, and new text stays in French when they switch to English.

---

## Contact

**Seculor**
📧 info@seculor.ca
📞 514-951-7642

---

© 2026 Seculor. All rights reserved.
