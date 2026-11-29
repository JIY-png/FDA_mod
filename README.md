# FDA Philippines — Accessible Redesign Prototype

An interactive, WCAG 2.1 Level AA–oriented UI/UX redesign prototype of the official Philippine Food and Drug Administration website (`www.fda.gov.ph`), built with **Next.js (App Router)** and **TypeScript** while retaining the original FDA green visual identity.

- **Live Demo (HTTPS):** https://fda-mod.vercel.app
- **Repository:** https://github.com/JIY-png/FDA_mod

> **Disclaimer:** This is a non-production academic research prototype created for evaluation and usability testing. It is not affiliated with or deployed on `www.fda.gov.ph`, and all product, advisory, and agency records are representative sample data.

---

## Research Context

Developed as the prototype output (Objective 4) for the study:

> **"Web Accessibility Audit and Heuristic Evaluation of the Official Philippine FDA Website"**  
> Davao del Norte State College — Institute of Computing (ITSPEC5: Human and Computer Interaction 2)  
> **Authors:** Aaliyah Angelica S. Marial, Ken Carlo M. Sortidos, Jay Ralph T. Rañola  
> **Instructor:** Dr. Rod Ullyses Pagaling

---

## Key Improvements

### 1. WCAG 2.1 AA & PWD Accessibility
- **Accessibility Options Panel:** Modal dialog with full `Tab`/`Shift+Tab` focus trap, `Escape` to close, and persistent toggles for:
  - High contrast mode (AAA-level contrast in both Light and Dark themes)
  - Dyslexia-friendly readable text spacing (WCAG 1.4.12)
  - Highlight links
  - Reduce motion
- **Text-Size Control & Dark Mode:** `A`, `A+`, `A++` scaling and Light/Dark theme toggle with no-flash initialization before first paint.
- **Built-in Read Aloud (Text-to-Speech):** Play, Pause, Resume, and Stop controls in the header, Accessibility Panel, and product verification results using `window.speechSynthesis`.
- **Keyboard-Only Navigation & Shortcuts:** Skip-to-content link, visible focus rings, 44px+ touch targets, and site-wide shortcuts (`/` search, `?` shortcut guide, `Alt+0` Home, `Alt+1` Verify, `Alt+2` Services, `Alt+3` Advisories, `Alt+A` Accessibility Statement).
- **Accessible Media & Forms:** Text-only arithmetic CAPTCHA (no image challenges), webcast closed-caption track + collapsible text transcript, and a dedicated `/accessibility` statement page.

### 2. Usability (Nielsen's 10 Heuristics)
- **Single-row navigation** with a responsive mobile menu button, Philippine Standard Time (RA 10535), and no floating social share bar.
- **Front-and-center Product Verification:** Real-time autocomplete suggestions, product-type filter, recent searches, loading feedback, plain-language no-match recovery tips, and a **Verify another product** reset button.
- **Plain-text cards & filterable lists:** Replaces dense text embedded in icons and auto-rotating poster carousels.
- **English / Filipino language switcher** across navigation, verification portal, service cards, advisory filters, and home sections.

### 3. Web Presence Assessment Coverage (Stages 1–4)
Includes all public-facing modules and e-participation features:
- **Core Info:** Home, About FDA, Transparency Seal (with PREXC table), Citizen's Charter (with per-category guides), Announcements, Downloads, Archives, FAQs, Careers, Bids & Awards, Contact Us (with click-to-load map & feedback form), Privacy Policy, Site Map (`/sitemap-page`), and Site Search (`/search`).
- **Transactional & Connected:** e-Services (`/eservices`) with cookie-based login, e-Signature, Reference Number + DTN confirmation, and eSumbong reporting; e-Participation (`/participate`) with jump-link table of contents, consultation voting & comments, discussion forum, opinion poll, customer satisfaction survey, help chat room, webcast, Blog (`/blog`), Email Alerts (`/alerts`), and RSS feed (`/rss.xml`).

---

## Tech Stack & Architecture

- **Framework:** Next.js 16 (App Router, Turbopack), React 19, TypeScript
- **Icons:** `lucide-react`
- **Backend API Routes:**
  - `GET /api/products` — Searches 26 representative Philippine FDA-style products (`lib/products.ts`)
  - `GET / POST / DELETE /api/auth` — `httpOnly` session cookie authentication
  - `GET / POST /api/submissions` — e-Services applications & eSumbong reports
  - `GET / POST /api/participate` — Forum, poll, survey, consultation votes/comments, and help chat
  - `POST /api/contact` — Contact feedback and email alert subscriptions
- **Storage (`lib/store.ts`):** Uses JSON file storage locally (`data/store.json`) and `/tmp/fda-mod-store.json` on serverless. Automatically upgrades to persistent cloud storage if `KV_REST_API_URL` + `KV_REST_API_TOKEN` (or `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN`) are configured on Vercel.

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open http://localhost:3000 in your browser.

### Production Build

```bash
npm run build
npm start
```

---

## Automated Accessibility Audit

The project includes a Playwright + `axe-core` script (`scripts/a11y.mjs`) that scans all 20 routes at desktop (`1280px`) and mobile (`360px`) viewports against `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, and `best-practice` rules.

```bash
# Against local server (run `npm run build && npm start` in another terminal)
node scripts/a11y.mjs

# Against live Vercel deployment (PowerShell)
$env:BASE="https://fda-mod.vercel.app"; node scripts/a11y.mjs
```

---

## Sample Products for Testing

Try searching for any of these in the **Verify a health product** box:
- **Valid:** `Paracetamol`, `DR-XY52890` (Losartan), `Malunggay`, `Sunscreen`, `Pulse Oximeter`
- **Expired:** `Carbocisteine`, `Digital Thermometer`, `Organic Chia Seed Drink`
- **Suspended:** `Glow Whitening Cream`, `Rapid Slimming Coffee Mix`, `Herbal Relief Syrup`
- **No match (error recovery test):** `zzz`
