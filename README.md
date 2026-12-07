# Foodie — Restaurant Online Ordering Application (PWA)

A modern, mobile-first **Restaurant Online Ordering Progressive Web Application (PWA)** built with **Angular 15**, **PrimeNG 15**, and **Tailwind CSS v3**. Designed to feel like a native food-ordering mobile app across mobile, tablet, and desktop viewports—operating 100% client-side with mock JSON data and `localStorage` persistence.

## Screenshots

### Mobile

<p align="center">
 <img height="420" alt="Restaurant ordering app on mobile" src="https://github.com/user-attachments/assets/1912115f-7532-4e69-a2f1-ab0988a4cfe6" />
 &nbsp;&nbsp;
  <img height="420" alt="Restaurant ordering app on mobile" src="https://github.com/user-attachments/assets/5987d77f-a854-4aae-aa97-1c3087006c22" />
</p>

### Desktop

<p align="center">
  <img width="900" alt="Restaurant ordering app on desktop" src="https://github.com/user-attachments/assets/56d3e6d1-bda2-4b53-b8b1-e634d2e595eb" />
</p>





---

## Live Demo & Repository

- **Live Application URL:** _Add your deployed HTTPS URL here (e.g. Vercel / Netlify / Firebase Hosting)_
- **Public GitHub Repository:** _Add your public GitHub repo URL here_

---

## Tech Stack

- **Framework:** Angular 15.2 (`@angular/core`, `@angular/router`, `@angular/forms`)
- **UI Components & Icons:** PrimeNG 15.4 + PrimeIcons
- **Styling:** Tailwind CSS v3 (`darkMode: 'class'`) + SCSS design tokens
- **PWA:** `@angular/service-worker` + `manifest.webmanifest` + `ngsw-config.json`
- **State & Persistence:** RxJS `BehaviorSubject` services + `localStorage` (no backend required)

---

## Features & Complete User Journey

1. **Home Page (`/`)**
   - Mobile-first hero section with live open status, quick stats, and primary CTAs
   - Featured categories grid linking directly to filtered menu views
   - Value propositions, customer reviews (social proof), multi-expandable FAQ accordion, and bottom CTA banner
2. **Menu Page (`/menu` & `/menu/:id`)**
   - Real-time search bar with clear button and empty-state reset
   - Horizontal scrollable category filter pills (`All Items`, `Burgers`, `Pizza`, `Pasta`, `Salads`, `Drinks`, `Desserts`)
   - Responsive product cards with inline quantity steppers and click-through to dish details (`/menu/:id`)
3. **Shopping Cart (`/cart`)**
   - Persistent cart state synced to `localStorage`
   - Quantity `+` / `-` controls, item removal, live line totals, and sticky Order Summary
4. **Checkout & Order Confirmation (`/checkout` & `/confirmation`)**
   - **CheckoutGuard** — blocks `/checkout` when cart is empty, redirects to `/menu`
   - Delivery vs. Pickup selector with dynamic address validation and pickup location details
   - Reactive customer form validation + PrimeNG `Toast` feedback
   - Order confirmation receipt with generated Order ID, fulfillment details, and itemized summary
5. **404 Page (`**`)**
   - Custom `PageNotFound` component for unknown routes
6. **Dark Mode & Mobile-First UX**
   - Zero-FOUC inline theme initialization in `src/index.html`
   - OS `prefers-color-scheme` sync + persistent user toggle in the navbar (`ThemeService`)
   - Fixed mobile bottom navigation bar (`Home`, `Menu`, `Cart` with live badge) and tablet-optimized side-by-side layouts

---

## Project Structure

```text
src/
├── app/
│   ├── core/
│   │   ├── guards/          # Route guards (CheckoutGuard)
│   │   ├── models/          # TypeScript interfaces (Category, MenuItem, CartItem, Order)
│   │   └── services/        # MenuService, CartService, OrderService, ThemeService
│   ├── features/
│   │   ├── cart/            # Shopping cart & order summary
│   │   ├── checkout/        # Delivery/Pickup toggle, reactive form, order placement
│   │   ├── confirmation/    # Order confirmation & receipt
│   │   ├── home/            # Landing page, categories, social proof, FAQ, CTA
│   │   ├── menu/            # Menu browsing, search, filters, item-details
│   │   └── not-found/       # 404 PageNotFound component
│   └── shared/
│       └── components/      # Navbar (top + mobile bottom nav), ProductCard
├── assets/
│   ├── data/                # Mock categories.json & menu-items.json
│   ├── icons/               # PWA icons (72x72 to 512x512)
│   └── images/              # Brand logo
├── environments/            # environment.ts & environment.prod.ts
├── manifest.webmanifest     # PWA manifest
└── ngsw-config.json         # Angular Service Worker caching config
```

---

## Getting Started

### Prerequisites
- Node.js 16+ / 18+
- npm 8+

### Installation
```bash
git clone <your-repo-url>
cd restaurant-ordering
npm install
```

### Available Scripts

| Script | Description |
| :--- | :--- |
| `npm start` | Start development server on `http://localhost:3000` |
| `npm run start:prod` | Serve production configuration on `http://localhost:3000` |
| `npm run build` / `npm run build:prod` | Build production bundle + Service Worker (`dist/restaurant-ordering`) |
| `npm run build:dev` | Build development bundle |
| `npm test` | Run unit tests via Karma/Jasmine |
| `npm run format` | Format all source files with Prettier |
| `npm run format:check` | Check Prettier formatting (CI-friendly) |

---

## Testing PWA Locally

Angular's Service Worker is enabled in production builds only. To test offline caching and installability locally:

```bash
npm run build:prod
npx http-server dist/restaurant-ordering -p 8080 -c-1
```

Then open `http://localhost:8080` in Chrome/Edge and inspect **DevTools → Application → Service Workers / Manifest** or run a **Lighthouse PWA audit**.

---

## Deployment

Deploy the `dist/restaurant-ordering` folder (or connect the GitHub repository) to any HTTPS static host:
- **Vercel:** Build command `npm run build:prod`, Output directory `dist/restaurant-ordering`
- **Netlify:** Build command `npm run build:prod`, Publish directory `dist/restaurant-ordering` (add `_redirects` or `netlify.toml` SPA fallback `/* -> /index.html 200`)
- **Firebase Hosting:** `firebase init hosting` → public directory `dist/restaurant-ordering`, configure as SPA
