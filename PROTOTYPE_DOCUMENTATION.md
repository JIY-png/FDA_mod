# Prototype Redesign Documentation — Official Philippine FDA Website

**Study Title:** Web Accessibility Audit and Heuristic Evaluation of the Official Philippine FDA Website  
**Institution:** Davao del Norte State College — Institute of Computing (ITSPEC5: Human and Computer Interaction 2)  
**Researchers:** Aaliyah Angelica S. Marial, Ken Carlo M. Sortidos, Jay Ralph T. Rañola  
**Instructor:** Dr. Rod Ullyses Pagaling  
**Live Prototype (HTTPS):** https://fda-mod.vercel.app  
**Source Repository:** https://github.com/JIY-png/FDA_mod  

> **Note for Documentation:** This system is a non-production UI/UX redesign prototype developed to satisfy Objective 4 of the study. It is not affiliated with or deployed on `www.fda.gov.ph` and uses representative sample data for evaluation and usability testing.

---

## 1. Executive Summary & Visual Identity

The prototype redesigns the public-facing modules of the Philippine Food and Drug Administration (`www.fda.gov.ph`) using **Next.js 16 (App Router)**, **React 19**, and **TypeScript**, while retaining the agency's official visual identity:

- **Color Theme Retained:** Dark green (`#0a3d2e`) navigation bars and headers, FDA green (`#1d7a4a`) links and gradients, lime green (`#8cc63f`) primary accents, and crisp off-white (`#f6f9f4`) surfaces—all verified for **WCAG 2.1 Level AA** color contrast (≥ 4.5:1).
- **Official Agency Branding:** Uses the official public-domain FDA Philippines SVG logo (`Food and Drug Administration (Philippines)`, via Wikimedia Commons) with a dark-mode contrast backdrop.
- **Modern Editorial Visuals:** Includes documentary-style healthcare/pharmacy photography with descriptive `alt` text and custom FDA-green geometric SVG illustrations (zero text baked into images).

---

## 2. Before vs. After: Critical Barriers Resolved

| Issue Identified on `www.fda.gov.ph` | Redesign Solution in Prototype |
|---|---|
| **Dual horizontal navigation bars** causing clutter and extra scrolling on mobile | Consolidated into a **single primary navigation bar** with a responsive mobile **Menu** toggle (`≤ 760px`) and Philippine Standard Time (RA 10535) in the top government bar. |
| **Floating social media share bar** obscuring page text on smaller screens | Completely removed; official social links moved cleanly into the standard GOVPH footer and `/participate`. |
| **White overlay text colliding with background poster text** in *Latest Issuances*, *Draft for Comments*, and *Bids and Awards* | Rebuilt as a clean 3-column **Regulatory Updates & Procurement** section (`FdaUpdates.tsx`) with geometric FDA SVG headers (no embedded text) and high-contrast HTML card bodies below the banner. |
| **Auto-rotating carousels** without pause or manual control | Replaced with filterable plain-text lists and **manual Previous / Next controls** with item counters (`1 / 3`) and zero auto-rotation. |
| **Dense text embedded inside circular service icons** and advisory posters | Replaced with a balanced **3×2 Service Cards** grid using real HTML text, `lucide-react` icons, and clean decorative SVG headers linking to specific product guides on `/citizens-charter`. |
| **Verification Portal buried down the page** with weak error recovery | Placed **front-and-center in the Hero section** with live autocomplete (`/api/products`), product-type filter, recent searches, loading feedback, plain-language no-match recovery tips, direct link to eSumbong, and a **Verify another product** reset button. |
| **16 missing criteria on the Web Presence Assessment Form** (78.67% — Failed) | Implemented all 16 missing features (Site Map, Filipino switcher, HTTPS/SSL, text CAPTCHA, RSS, Email Alerts, e-Signature, Forum, Poll, Blog, Chat, Webcast, E-decision-making, and Q&A Archive), raising prototype coverage to **100% (75/75)**. |

---

## 3. Alignment with WCAG 2.1 Level AA & PWD Support

### Perceivable
- **Zero text trapped in images:** All advisories, issuances, service descriptions, and navigation items are real HTML text.
- **Alternative text & transcripts:** All editorial photos have meaningful `alt` attributes; decorative graphics use `alt=""` / `aria-hidden="true"`; the webcast player on `/participate` includes an English WebVTT closed-caption track and a collapsible plain-text transcript.
- **Color contrast & visual modes:** Verified **0 contrast violations** in Light mode, Dark mode, and High Contrast mode (AAA-level borders and contrast).
- **Text scaling & spacing:** Built-in `A` (100%), `A+` (112.5%), and `A++` (125%) text-size controls, plus a dyslexia-friendly **Readable text spacing** toggle (WCAG 1.4.12).

### Operable
- **Full keyboard-only support:** `Skip to main content` link on first `Tab`, high-visibility focus outlines, 44px+ minimum touch targets, arrow-key navigation in verification autocomplete, and `Tab` / `Shift+Tab` **focus traps** inside modal dialogs (`AccessibilityPanel` and `KeyboardShortcuts`).
- **Keyboard shortcuts:** `/` (site search), `?` (shortcuts help dialog), `Alt+0` (Home), `Alt+1` (Verify Product), `Alt+2` (Services), `Alt+3` (Advisories), `Alt+A` (Accessibility Statement), and `Esc` (close dialogs).
- **Reduce Motion toggle** + `@media (prefers-reduced-motion: reduce)` support.

### Understandable
- **English / Filipino language switcher** translating navigation, verification portal, service cards, advisory filters, and home sections into plain Filipino.
- **Accessible text-only CAPTCHA:** Simple arithmetic question (no distorted images) usable by screen readers.
- **Plain-language validation & error recovery:** Clear inline form errors and step-by-step zero-result guidance.

### Robust & Assistive Features
- **Semantic HTML5 landmarks** (`header`, `nav`, `main`, `aside`, `footer`, unique `role="search"` labels) and `aria-live="polite"` status announcements.
- **Built-in Read Aloud (Text-to-Speech):** Play, Pause, Resume, and Stop controls via `window.speechSynthesis` in the Accessibility Panel and directly on product verification results.
- **Dedicated Accessibility Statement (`/accessibility`):** Documents WCAG 2.1 conformance target, PWD features, keyboard shortcut table, screen-reader tips (NVDA), and PWD support contact.
- **No-flash preference loading:** Synchronous inline `<script>` in `app/layout.tsx` restores saved theme, text size, language, and accessibility settings before first paint.

### Automated Audit Result (`axe-core`)
- Tested via Playwright + `axe-core` (`scripts/a11y.mjs`) against `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, and `best-practice` rules across desktop (`1280px`) and mobile (`360px`) viewports:
  - **Violations found after fixes:** **0 violations** across all routes, including Dark Mode, High Contrast Mode, Filipino Mode, open Accessibility dialog, and logged-in e-Services workspace.

---

## 4. Alignment with Nielsen's 10 Usability Heuristics

| # | Heuristic | Prototype Implementation |
|---|---|---|
| **1** | Visibility of System Status | Active nav tab highlighting, live verification loading spinner + ARIA status, `1 / 3` update counters, active count badge on **Accessibility**, and server-generated Reference No. + DTN confirmation receipts. |
| **2** | Match Between System and Real World | Plain-language labels, English/Filipino toggle, consumer-friendly verification wording (*"Is your medicine, food or cosmetic safe?"*), and logical result layout (Status badge → Reg. No. → Type → Company → Valid Until). |
| **3** | User Control and Freedom | **Verify another product** reset button, **Clear recent**, **Reset filters**, **Reset options** in Accessibility Panel, `Esc` to close dialogs, and manual Prev/Next controls (no forced auto-rotation). |
| **4** | Consistency and Standards | Unified FDA green palette, consistent card/button/input styling via CSS variables, standard GOVPH footer, and consistent `lucide-react` icons across all pages. |
| **5** | Error Prevention | Input length validation, email/password format checks, predictive autocomplete in product search, product-type dropdown filter, and image type/size validation (≤ 5 MB) on uploads. |
| **6** | Recognition Rather Than Recall | Visible front-and-center verification tool, helpful placeholders (`e.g. Paracetamol or DR-XY12345`), recent search chips, category filter chips, and an **On this page** jump-link table of contents on `/participate`. |
| **7** | Flexibility and Efficiency of Use | Site-wide keyboard shortcuts (`/` search, `?` guide, `Alt+1`–`3`), 1-click **Fill demo account** for testing, responsive mobile layout, and quick-access cards. |
| **8** | Aesthetic and Minimalist Design | Clean single-row header (logo left; search, language, and unified Accessibility button right), removed dual nav bars, removed floating share bar, and removed redundant page breadcrumbs. |
| **9** | Recognize, Diagnose, & Recover from Errors | Plain-language empty search notice explaining possible causes with 4 actionable recovery steps + direct link to eSumbong, plus a custom **404 Page Not Found** with recovery links. |
| **10** | Help and Documentation | Dedicated `/faqs` (accordion Q&A), `/accessibility` (keyboard & screen-reader guide), `/citizens-charter` (per-category regulatory guides), and interactive help chat on `/participate`. |

---

## 5. Web Presence Assessment Improvements (78.67% → 100%)

All 16 items originally scored **"No"** on the official FDA Web Presence Assessment Form were implemented in the prototype:

| Stage | Previously Missing Item ("No") | Implemented in Prototype |
|---|---|---|
| **Stage 1 & 2** | HTML Site Map | `/sitemap-page` listing all pages, linked in the footer. |
| **Stage 2** | Multiple Languages | English / Filipino switcher in the header (`app/i18n.tsx`). |
| **Stage 3** | SSL / HTTPS | Deployed live over HTTPS on Vercel (`https://fda-mod.vercel.app`). |
| **Stage 3** | CAPTCHA | Accessible text-only arithmetic CAPTCHA (`app/Captcha.tsx`) on feedback, alerts, application, and eSumbong forms. |
| **Stage 3** | RSS Feed | Live RSS 2.0 feed at `/rss.xml` (linked in `<head>` and `/alerts`). |
| **Stage 3** | Email Alerts for Participation | Subscription form with topic checkboxes & unsubscribe on `/alerts`. |
| **Stage 3** | e-Signature | Typed electronic signature with live cursive preview and RA 8792 consent checkbox on `/eservices`. |
| **Stage 4** | Discussion Forum | Live interactive forum on `/participate#forum` backed by `/api/participate`. |
| **Stage 4** | Opinion Polls | Interactive verification-method poll with percentage progress bars on `/participate#poll`. |
| **Stage 4** | Blogs | Dedicated `/blog` page with 3 illustrated consumer-safety articles. |
| **Stage 4** | Chat Room | Interactive help chat with keyword-aware FDA responses on `/participate#chat`. |
| **Stage 4** | Web Casting | Webcast section with captioned `<video>` player and collapsible transcript on `/participate#webcast`. |
| **Stage 4** | E-Decision-Making (Input, Results, Archive) | Agree/Disagree draft circular voting, live percentage tallies, public comments, consolidated feedback dispositions, and public Q&A archive on `/participate`. |

---

## 6. Interactive Backend & New Modules Built

### Next.js API Routes (`app/api/`)
- `GET /api/products` — Server-side search and autocomplete across **26 representative Philippine FDA-style products** (`lib/products.ts`: 10 Drugs, 7 Food/Supplements, 5 Cosmetics, 4 Medical Devices covering Valid, Expired, and Suspended statuses).
- `GET / POST / DELETE /api/auth` — `httpOnly` cookie-based public user session for `/eservices`.
- `GET / POST /api/submissions` — Records Online Applications and eSumbong Reports (including attached photo filename) and generates unique Reference Numbers (`APP-*` / `ESB-*`) and Document Tracking Numbers (`DTN-*`).
- `GET / POST /api/participate` — Handles Forum posts, Opinion Poll votes, Satisfaction Survey count, Draft Consultation votes/comments, and Help Chat replies.
- `POST /api/contact` — Handles Contact Us feedback submissions and Email Alert subscriptions.
- **Storage Adapter (`lib/store.ts`):** Works out-of-the-box with JSON storage and automatically upgrades to persistent cloud storage when Upstash Redis / Vercel KV environment variables are attached.

### Upgraded Core Pages
- **e-Services (`/eservices`):** Two-column Sign-in & Portal Overview, 1-click demo account fill, tabbed workspace (**Online Application** | **eSumbong Report** | **My Submissions**), **image upload with live thumbnail preview** (JPG/PNG/WebP ≤ 5 MB) on both Online Application and eSumbong Report, e-Signature, and tracking receipts.
- **Downloadables (`/downloads`):** Mirrors `fda.gov.ph/downloadables/` with 13 official-style forms, checklists, and SATK templates organized by FDA regulatory center (**CDRR**, **CFRR**, **CCHUHSRR**, **CDRRHR**, **General & Laws**), searchable by keyword, center, and file format (`PDF`, `XLSX`, `DOCX`, `PPTX`), with direct links to `fda.gov.ph/downloadables/` and `eservices.fda.gov.ph`.

---

## 7. Quick Testing Guide for Groupmates & Survey Respondents

1. **Open the live prototype:** https://fda-mod.vercel.app
2. **Task 1 — Verify a Product (Home):**
   - Search `Paracetamol`, `Losartan` (`DR-XY52890`), `Malunggay`, or `Sunscreen` (Valid)
   - Search `Carbocisteine` or `Digital Thermometer` (Expired)
   - Search `Glow Whitening Cream` or `Rapid Slimming Coffee` (Suspended)
   - Search `zzz` to test the plain-language error recovery and eSumbong link
   - Click **Read results aloud** or **Verify another product**
3. **Task 2 — Locate Public Health Advisories:** Filter by category on the Home bulletin board or browse the 3-column **Regulatory Updates & Procurement** cards.
4. **Task 3 — Licensing Requirements, Forms & e-Services:**
   - Visit **Citizen's Charter** (`/citizens-charter`) or **Downloads** (`/downloads`) and filter by regulatory center (e.g., `CDRR`, `CFRR`, `CDRRHR`).
   - Visit **e-Services** (`/eservices`), click **Fill demo account** → **Log in**, and test both **Online Application** (with photo upload + e-Signature) and **eSumbong Report** (with photo upload).
5. **Task 4 — Keyboard-Only & PWD Testing:**
   - Press `Tab` (check *Skip to main content*), `/` (search), `?` (keyboard shortcuts modal), and `Alt+1`–`Alt+3`.
   - Click **Accessibility** in the header to test **Text size**, **Dark mode**, **Read page aloud**, **High contrast**, **Readable text spacing**, **Highlight links**, and **Reduce motion**.
