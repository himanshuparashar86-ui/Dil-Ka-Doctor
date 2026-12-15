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
After replacing files, refresh the site once while online. The service worker uses cache version `v2` and will replace the previous app cache on activation.

## Notes
- The app opens in standalone mode when installed and caches the main pages for offline use after the first successful online load.
- External Google Fonts and external website links may still require an internet connection.
- This package uses independent `Dil Ka Doctor` / `Dr. Himanshu Parashar` branding and does not include Syros Healthcare or Gajraj Hospital logos.
