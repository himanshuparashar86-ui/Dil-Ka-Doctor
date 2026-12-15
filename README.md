# Dil Ka Doctor — GitHub Pages Installable PWA

## Package contents
- `index.html` — home screen / patient portal
- `book.html` — bilingual heart-health booklet
- `check.html` — heart-health check tool
- `care.html` — post-angioplasty and stent care guide
- `manifest.webmanifest` — PWA identity, standalone display and app icons
- `sw.js` — service worker and offline app-shell cache
- `icon-192.png`, `icon-512.png` — supplied Dil Kumar app icon in required PWA sizes
- `apple-touch-icon.png`, `favicon-64.png` — iOS home-screen and browser icons

## Publish on GitHub Pages
1. Extract this ZIP.
2. Upload **the contents** (not the enclosing folder) to the root of your GitHub repository.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/(root)`, then Save.
5. Open the published HTTPS URL. The service worker requires HTTPS (GitHub Pages provides it) or localhost.
6. Android: open the site in Chrome and use **Install app** / **Add to Home screen**. iPhone/iPad: open in Safari → Share → **Add to Home Screen**.

## Updating after deployment
After replacing files, refresh the site once while online. The service worker uses cache version `v5` and will replace the previous app cache on activation.

## Notes
- The app opens in standalone mode when installed and caches the main pages for offline use after the first successful online load.
- External Google Fonts and external website links may still require an internet connection.
- This package uses independent `Dil Ka Doctor` / `Dr. Himanshu Parashar` branding and does not include Syros Healthcare or Gajraj Hospital logos.


## Language switching
The home screen language selector switches the visible navigation and patient-resource labels between Hindi and English. The Booklet, Heart Check, and Post-Stent Care pages also include their own Hindi/English selector. The service-worker cache version is v5 so browsers refresh the updated files after deployment.


### WhatsApp sharing
The home screen now includes a WhatsApp share button. It opens WhatsApp with a ready-to-send message and the app's current public URL. Deploy the app to GitHub Pages (or your hosting URL) before sharing so recipients receive a working link.


### Close / Exit control
A Close (✕) control is available in the top bar on the home screen, booklet, heart check and post-stent care pages. It asks for confirmation and attempts the browser close command. For security reasons, installed PWAs and browser tabs generally cannot force-close themselves; if the phone blocks the command, the app explains how to leave using the phone's Back/Home controls or Recent Apps.

The service-worker cache version is v5 so deployed clients can refresh the updated interface.


Version 7: Fixed language switching on the home page. Removed a JavaScript reference to a missing heroSub element that stopped setLang() before patient-resource labels could update. Cache version bumped to v7.


## Premium Dil Kumar update
- Updated 3D heart mascot app icon assets (192, 512, Apple touch, favicon).
- Added matching in-app Dil Kumar mascot artwork.
- Home screen WhatsApp share action moved below the content; A+ remains in the header.
- Home hero now clearly identifies the program as an initiative by Dr. Himanshu Parashar.
- Home resource cards use a consistent Android-first height, spacing and text clamp.
- Service worker cache version bumped to v15.


## Latest UI update — Portrait 3D resource deck

- Reworked the home-screen resource carousel into tall portrait cards (height greater than width).
- Added a layered 3D deck with a prominent centre card and partially visible angled side cards.
- Side cards can be tapped to bring them to the centre; users can also swipe, use arrows, or select dots.
- The six resources continue in a circular loop with automatic progression.
- Preserved the bilingual Hindi/English content, existing resource destinations, Google review link, WhatsApp sharing, and PWA install guidance.
- Applied compact, consistent Android-first header refinements to the booklet, heart-check, and post-PTCA pages.
- Updated the service-worker cache version so installed copies can fetch this release.


## Android installation reliability (v32)
- The Install App card is now visible on Android even when Chrome does not dispatch `beforeinstallprompt`.
- When the native prompt is available, the button launches it.
- If it is unavailable, the button explains the Chrome menu route: ⋮ → Install app / Add to Home screen.
- iPhone/iPad Safari installation guidance is preserved.
- Service-worker cache name bumped to v32 to refresh installed copies after deployment.

Use the published HTTPS URL in Google Chrome on Android. If the app is already installed, the install card is intentionally hidden in standalone mode.
