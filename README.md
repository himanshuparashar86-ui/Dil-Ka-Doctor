# Dil Ka Doctor — Bilingual Heart Health PWA

A lightweight, elder-friendly, offline-capable Progressive Web App (PWA) for cardiac patient awareness by **Dr. Himanshu Parashar** (Gajraj Hospital, Karnal). Designed to run directly on GitHub Pages with zero build step.

## Contents

- `index.html` — home portal with quick access cards, doctor & hospital details, call/directions/emergency actions, WhatsApp sharing, and install prompt
- `book.html` — **Dil Ki Baatein**, an 8-chapter bilingual heart-health booklet with an interactive artery-blockage visual, responsive risk-target table, myth/fact cards, and emergency checklist
- `check.html` — interactive 3-step heart-health symptom and risk check with personalized guidance and WhatsApp summary sharing
- `care.html` — post-angioplasty (PTCA) and stent discharge care guide with Radial/Femoral route tabs, medication checklist, recovery timeline, diet guidance, and emergency numbers (`112` / `108`)
- `manifest.webmanifest` — PWA metadata, standalone display config, and `any` + `maskable` icons
- `sw.js` — service worker (`dil-ka-doctor-pwa-v42-refined`) with network-first HTML caching (`ignoreSearch` for `?lang=` offline navigation) and cache-first static assets
- `dil-kumar-mascot.png` — optimized 3D Dil Kumar mascot artwork (transparency holes repaired)
- `icon-master.png`, `icon-512.png`, `icon-maskable-512.png`, `icon-192.png`, `apple-touch-icon.png`, `favicon-64.png` — cohesive PWA, iOS, and browser icons matching the mascot and brand palette

## Key Features

- **Consistent single-row mobile header** across all pages with a direct `← Home` link on sub-pages, Hindi/English toggle, and `A+` larger-text toggle
- **Unified preference persistence** (`dk_light_prefs` in `localStorage`) synced across every page and `?lang=` links (with legacy fallback for existing users)
- **Offline-first caching** for all 4 pages, icons, and mascot artwork; non-intrusive `"Update Now"` banner when a new service worker version is available
- **Elder-friendly, high-contrast light theme** (`#F2EFE6` warm ivory, `#142C3D` navy, `#005C63` teal, `#8F152A` emergency maroon) with full print/PDF stylesheets
- **Accessible interactions** including keyboard-navigable cards, drawers (`Escape` to close), modals, and `aria-pressed` / `aria-live` support

## Deploy on GitHub Pages

1. Push the repository root files to `main`.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/(root)`, then **Save**.
4. Open the published HTTPS URL:
   - **Android (Chrome):** Tap **Install App** (or menu `⋮` → **Add to Home screen**).
   - **iPhone / iPad (Safari):** Tap **Share** → **Add to Home Screen**.

## Updating After Deployment

When you publish changes, bump `CACHE_NAME` in `sw.js`. Existing clients will detect the update, show the non-intrusive **Update Now** banner, and replace the previous cache on activation.
