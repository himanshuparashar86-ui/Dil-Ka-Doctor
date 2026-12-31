# Dil Ka Doctor — Bilingual Heart Health PWA

A lightweight, elder-friendly, offline-capable Progressive Web App (PWA) for cardiac patient awareness by **Dr. Himanshu Parashar** (Gajraj Hospital, Karnal). Designed to run directly on GitHub Pages with zero build step.

## Contents

- `index.html` — home portal with asymmetric Warm Terracotta hero, featured `Dil Ki Baatein` reading progress card, balanced tool grid, quiet daily tracker strip, clinic pass with `24×7 Cath Lab`, quick actions, subtle clinic QR link, and floating translucent bottom nav pill
- `book.html` — **Dil Ki Baatein**, an 8-chapter bilingual heart-health booklet with a 4-stage artery simulator (including **After Stent** mesh view), **Gas vs. Heart Attack** comparison, responsive risk-target cards, **6 myth-busting flip cards** with revealed counter, **Healthy Indian Thali SVG**, 3-question Heart Quiz, direct `112 / 108` buttons, **110 BPM CPR rhythm metronome**, cross-links to `tracker.html` & `care.html`, saved reading progress, and read-aloud (`🔊 सुनें / Listen`)
- `check.html` — interactive 3-step heart-health symptom and risk check with urgent `112 / 108` call buttons inside the urgent result banner, read-aloud summary, interactive *"Bring to Your OPD Visit"* checklist, and WhatsApp summary sharing
- `care.html` — post-angioplasty (PTCA) and stent discharge care guide with segmented Radial/Femoral route tabs, **Post-PTCA milestone date calculator** (`.ics` calendar reminder export), medication checklist, read-aloud, daily tracker link, floating reading pill, and emergency numbers (`112` / `108`)
- `hf.html` — **Heart Failure Care** bilingual 6-chapter guide covering HFrEF vs. HFpEF visuals, interactive **Daily Morning Weight & Green-Yellow-Red Zone Checker** (`localStorage` + WhatsApp log sharing), salt/fluid Indian kitchen swaps, **4 pillar life-saving medicines (GDMT)** + NSAID warning, vaccines/activity pacing, read-aloud, and emergency (`112 / 108`) checklist
- `bp.html` — **Blood Pressure Care** bilingual 6-chapter guide covering Systolic/Diastolic & silent organ damage, **interactive BP Zone Checker** + 6-step accurate home measurement checklist, Indian DASH low-salt swaps, medicine classes & 4 myth-vs-fact cards, lifestyle targets, read-aloud, and `180/120` / BE-FAST stroke emergency guidance (`112 / 108`)
- `tracker.html` — private, offline daily **BP / Pulse / Sugar & Medicine Tracker** stored on-device (`localStorage`) with a 7-day completion strip, WhatsApp log sharing, print/PDF, CSV export, and floating translucent bottom nav pill
- `qr.html` — printable Warm Terracotta clinic QR poster sheet (`qr-home.png`, `qr-care.png`, `qr-check.png`) plus a 3-step waiting-room phone install poster
- `install.html` — bilingual, device-smart **Install Guide** (detects Android Chrome, iPhone Safari, WhatsApp/in-app browsers, and standalone mode) with native install prompt, visual step cards, copy/WhatsApp share, and printable poster link
- `manifest.webmanifest` — PWA metadata, standalone display config, Warm Terracotta theme colors, and `any` + `maskable` icons
- `sw.js` — service worker (`dil-ka-doctor-pwa-v53-install-guide`) with network-first HTML caching (`ignoreSearch` for `?lang=` offline navigation) and cache-first static assets
- `dil-kumar-mascot.png` — optimized 3D Dil Kumar mascot artwork (transparency holes repaired)
- `icon-master.png`, `icon-512.png`, `icon-maskable-512.png`, `icon-192.png`, `apple-touch-icon.png`, `favicon-64.png` — cohesive Warm Terracotta PWA, iOS, and browser icons matching the mascot and brand palette

## Key Features

- **70/20/10 Cream & Warm Terracotta editorial design** (~70% warm cream `#FBF6F0` / `#FFFFFF` cotton cards, ~20% warm ruby-terracotta `#9E2B39 → #C4474E` hero cards, curved magazine cover ribbons, red-accented headers & primary pills, and ~10% healing sage `#4F7B6C`) with frosted sticky headers, floating translucent bottom pill bars, and full print/PDF stylesheets
- **Consistent single-row mobile header** across all pages with a direct `← Home` link on sub-pages, Hindi/English toggle (synced via `history.replaceState`), and `A+` larger-text toggle
- **Unified preference persistence** (`dk_light_prefs` in `localStorage`) synced across every page and `?lang=` links (with legacy fallback for existing users)
- **Built-in Read-Aloud** (`Web Speech Synthesis`) across `book.html`, `check.html`, and `care.html` for older patients and low-literacy accessibility
- **Offline-first caching** for all pages, QR posters, icons, and mascot artwork; non-intrusive `"Update Now"` banner when a new service worker version is available

## Deploy on GitHub Pages

1. Push the repository root files to `main`.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/(root)`, then **Save**.
4. Open the published HTTPS URL:
   - **Android (Chrome):** Tap **Install App** (or menu `⋮` → **Add to Home screen**).
   - **iPhone / iPad (Safari):** Tap **Share** → **Add to Home Screen**.

## Updating After Deployment

When you publish changes, bump `CACHE_NAME` in `sw.js`. Existing clients will detect the update, show the non-intrusive **Update Now** banner, and replace the previous cache on activation.
