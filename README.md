# Spice & Ember — Contemporary Coastal & Tandoor Restaurant Website

A production-ready, accessible, mobile-first multi-page restaurant web application built for the **Week 4 Web Development Capstone Project**. **Spice & Ember** showcases contemporary coastal seafood and live-fire tandoor cuisine through semantic HTML5, modern CSS Grid/Flexbox architecture, and vanilla ES6+ JavaScript.

---

## 1. Project Overview

### Goals & Objectives
- **Brand Storytelling & Conversion:** Introduce guests to Spice & Ember's coastal-tandoor identity on `index.html`, deepen culinary trust on `about.html`, enable fast dietary/course discovery on `menu.html`, and capture table booking requests on `contact.html`.
- **Mobile-First Responsive Craft:** Deliver zero horizontal overflow and intuitive touch ergonomics on 320px–767px mobile viewports before expanding cleanly into 2-column and 3-column layouts at `768px` and above.
- **Accessibility-First Engineering:** Meet WCAG 2.1 Level AA color contrast, full keyboard navigation (`.skip-link`, `:focus-visible`, `Escape` drawer dismissal), semantic landmarks, and `aria-live` announcements for dynamic filtering and form errors.
- **Zero-Dependency Performance:** Built strictly with native HTML5, CSS3 custom properties, and deferred vanilla JavaScript (`defer`) for fast First Contentful Paint and zero Cumulative Layout Shift (CLS).

---

## 2. Setup & GitHub Pages Deployment Instructions

### Local Development Setup
1. Clone or download the project directory:
   ```bash
   git clone https://github.com/<your-username>/spice-and-ember.git
   cd spice-and-ember
   ```
2. Preview locally using any static HTTP server (or open `index.html` directly in a modern browser):
   ```bash
   # Using Python 3
   python -m http.server 8080

   # Or using Node.js
   npx serve .
   ```
3. Visit `http://localhost:8080` in your browser.

### GitHub Pages Deployment (Step-by-Step Git CLI)
1. Initialize a local Git repository (if not already initialized) and stage all project files:
   ```bash
   git init
   git add index.html about.html menu.html contact.html css/ js/ images/ README.md
   git commit -m "feat: build Spice & Ember Week 4 capstone website"
   ```
2. Rename the default branch to `main` and link your GitHub remote repository:
   ```bash
   git branch -M main
   git remote add origin https://github.com/<your-username>/spice-and-ember.git
   git push -u origin main
   ```
3. Enable GitHub Pages from the repository settings on GitHub (or via GitHub CLI):
   - Navigate to **Settings → Pages**
   - Under **Source**, choose **Deploy from a branch**
   - Select **Branch: `main`** and **Folder: `/ (root)`**, then click **Save**
4. Your live site will publish within 1–2 minutes at:
   `https://<your-username>.github.io/spice-and-ember/`

---

## 3. Code Structure & File Hierarchy

```text
week4/
├── index.html                  # Home page: hero, 3-column highlights, signature dish previews
├── about.html                  # Our Story: split-grid philosophy, 4-point quality standards, 3-col team
├── menu.html                   # Interactive filterable menu (4 category filters, 6 dish cards)
├── contact.html                # Reservations & contact: info panel + accessible booking form
├── css/
│   └── style.css               # Mobile-first CSS with :root tokens and >=768px media queries
├── js/
│   └── script.js               # Deferred DOMContentLoaded logic: nav drawer, O(n) filter, form validation
├── images/
│   ├── hero-tandoor-dish.svg   # Vector hero illustration (explicit width/height, loading="eager")
│   └── README.md               # Production WebP asset plan & capstone screenshot checklist
└── README.md                   # Comprehensive technical and testing documentation
```

---

## 4. Technical Details & Architecture

### Design Tokens (`:root` in `css/style.css`)
| Token | Value | Role & Contrast Pairing |
| :--- | :--- | :--- |
| `--color-charcoal` | `#1c1917` | Primary dark surface (header, hero, footer, primary button text) |
| `--color-charcoal-soft` | `#292524` | Elevated dark surface (highlights bar, active nav states) |
| `--color-offwhite` | `#fafaf9` | Primary light page canvas and text on dark backgrounds (~16.9:1 contrast) |
| `--color-amber` | `#f59e0b` | Brand accent on dark backgrounds & primary CTA background (~8.9:1 with `#1c1917`) |
| `--color-amber-text` | `#92400e` | WCAG AA/AAA dark-amber text token for light `#fafaf9` surfaces (>= 7.0:1 contrast) |
| `--color-error` | `#b91c1c` | Form validation error text and invalid border state |
| `--color-success` | `#15803d` | Confirmation banner border and semantic status highlight |

### Responsive Breakpoints
- **Mobile Base (`< 768px`):**
  - `.grid`, `.grid--2`, `.grid--3`, `.hero-grid`, `.form-grid--2`, and `.footer-grid` default to `grid-template-columns: 1fr`.
  - `.nav-toggle` is visible; `.site-nav` toggles via `.is-open` as a full-width dropdown drawer below the sticky `<header>`.
- **Tablet & Desktop (`@media (min-width: 768px)`):**
  - `.nav-toggle` hides and `.site-nav` switches to an inline horizontal navigation bar.
  - `.grid--2` and `.form-grid--2` expand to 2 equal columns (`repeat(2, minmax(0, 1fr))`).
  - `.grid--3` and `.footer-grid` expand to 3 equal columns (`repeat(3, minmax(0, 1fr))`).
  - `.hero-grid` expands to an asymmetric `1.1fr 0.9fr` split layout.

### Interactive Algorithms (`js/script.js`)
1. **Mobile Navigation Drawer (`initMobileNavigation`):**
   - Toggles `aria-expanded` (`"true"` / `"false"`) on `.nav-toggle` and `.is-open` on `#primary-navigation`.
   - Closes automatically on `Escape` keypress (returning focus to the toggle button) and resets cleanly if the viewport widens past `768px`.
2. **O(n) Menu Category Filtering (`initMenuFilter`):**
   - Reads `button.dataset.filter` (`all`, `starters`, `main-course`, `desserts-drinks`) on click.
   - Performs a single linear $O(n)$ pass over `.menu-card[data-category]` nodes, toggling `.is-hidden` when `selectedCategory !== "all" && card.dataset.category !== selectedCategory`.
   - Synchronizes `aria-pressed` states across filter buttons and updates `#menu-count` (`aria-live="polite"`).
3. **Dynamic Date Restriction & Real-Time Form Validation (`initReservationForm`):**
   - Computes today's local date (`YYYY-MM-DD`) via `getTodayLocalISODate()` (avoiding UTC midnight shifts from `toISOString()`) and assigns `min` on `#reservation-date`.
   - Validates inputs on `input`/`change` and `submit`:
     - **Guest Name:** trimmed length `>= 2` characters.
     - **Email Address:** matches `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`.
     - **Reservation Date:** non-empty and `>= minDate`.
     - **Party Size:** non-empty `<select>` selection.
   - Updates `aria-invalid` and populates each field's `aria-describedby` / `aria-live="polite"` error container. On valid submission, prevents page reload, renders a confirmation summary in `#reservation-confirmation` (`role="status"`), and resets the form while preserving the dynamic `min` date.

### Accessibility & Performance Optimizations
- **Keyboard & Screen Reader Support:** `.skip-link` jumps directly to `#main-content`; active navigation links carry `aria-current="page"`; invalid submissions shift focus to the first invalid field.
- **Non-Blocking Assets:** All pages load `js/script.js` with `defer` and wrap initialization in `DOMContentLoaded`.
- **CLS Prevention:** The hero image in `index.html` specifies explicit `width="600"`, `height="450"`, and `loading="eager"` for immediate above-the-fold rendering.

---

## 5. Testing Evidence & Validation

### Cross-Browser & Responsive Viewport Matrix
| Viewport / Browser Target | Breakpoint | Layout & Interactive Behavior Verified | Expected Result |
| :--- | :--- | :--- | :--- |
| **375px (Mobile Portrait)** — Chrome / Safari | `< 768px` | Single-column grids; `.nav-toggle` drawer opens/closes and updates `aria-expanded`; zero horizontal scroll | Pass |
| **768px (Tablet Portrait)** — Edge / Firefox | `min-width: 768px` | Navigation converts to inline bar; 2-column & 3-column CSS grids activate cleanly | Pass |
| **1280px (Desktop)** — Chrome / Firefox | `>= 768px` | Asymmetric hero split (`1.1fr 0.9fr`), 3-column signature & menu grids, 3-column footer | Pass |
| **Keyboard-Only Navigation** — All Viewports | All | `Tab` reveals `.skip-link`; `Enter`/`Space` operates filters & form; `Escape` closes mobile menu | Pass |

### Reservation Form Validation Test Cases (`contact.html`)
| Test ID | Scenario | Input Values | Expected Behavior |
| :--- | :--- | :--- | :--- |
| **TC-01** | Short Guest Name | Name: `"A"`, Email: `"maya@example.com"`, Date: Today, Party: `"2"` | `#guest-name` marked `aria-invalid="true"`; `#guest-name-error` displays `"Please enter at least 2 characters for your name."`; form blocked |
| **TC-02** | Malformed Email Address | Name: `"Maya Lin"`, Email: `"maya@invalid"`, Date: Today, Party: `"2"` | `#guest-email` marked `aria-invalid="true"`; `#guest-email-error` announces valid email format requirement; form blocked |
| **TC-03** | Past Date / Empty Party Size | Name: `"Maya Lin"`, Email: `"maya@example.com"`, Date: Yesterday, Party: `""` | Date picker restricts past dates via `min`; manual past entry or empty party size triggers `#reservation-date-error` / `#party-size-error`; form blocked |
| **TC-04** | Valid Reservation Submission | Name: `"Maya Lin"`, Email: `"maya@example.com"`, Date: Upcoming date, Party: `"4"` | All errors clear; green `#reservation-confirmation` (`role="status"`) displays confirmation summary; form resets with `min` preserved |

---

## 6. Visual Documentation

Add captured verification screenshots to `images/screenshots/` and link them below before final capstone submission:

- **Desktop Home Page (`1280x800`):** `![Spice & Ember Desktop Home](images/screenshots/home-desktop.png)`
- **Mobile Navigation Drawer (`375x812`):** `![Spice & Ember Mobile Navigation](images/screenshots/home-mobile.png)`
- **Filtered Menu View (`Starters` Active):** `![Spice & Ember Filtered Menu](images/screenshots/menu-filtered.png)`
- **Reservation Confirmation State:** `![Spice & Ember Reservation Confirmation](images/screenshots/contact-confirmation.png)`
- <img width="1024" height="559" alt="image" src="https://github.com/user-attachments/assets/38cf8442-80a2-4e13-b1c4-cba9be167df6" />

