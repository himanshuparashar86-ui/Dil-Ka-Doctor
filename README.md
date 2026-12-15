# Dil Ka Doctor — Complete Colourful 3D PWA

This package uses the Gemini-inspired colourful 3D six-card carousel as the home-screen design baseline.

## Included files
- `index.html` — home screen with six-resource 3D card carousel, Hindi/English language toggle, Google feedback link, WhatsApp share card, install guidance and update handling.
- `book.html` — bilingual Dil Ki Baatein heart-health booklet.
- `check.html` — bilingual heart-health self-assessment and test guidance.
- `care.html` — bilingual post-angioplasty / stent-care guide.
- `manifest.webmanifest` — installable PWA configuration.
- `sw.js` — offline app-shell cache and service-worker lifecycle.
- `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `favicon-64.png`, `icon-master.png` — app icons.
- `dil-kumar-mascot.png` — in-app mascot artwork.

## Publish on GitHub Pages
1. Extract this ZIP.
2. Upload **all files inside the extracted folder** to the root of the GitHub repository (not the enclosing folder).
3. In GitHub, open **Settings → Pages** and ensure deployment is from the `main` branch and `/(root)`.
4. Open the published HTTPS URL. The service worker requires HTTPS (GitHub Pages provides it) or localhost.
5. Android: open in Chrome and install/add to Home Screen. iPhone/iPad: open in Safari → Share → Add to Home Screen.

## Updates
The app checks for service-worker updates when it opens, when it returns to the foreground, and periodically (24 hours). The service worker uses a new cache version (`v20`) so deployed installations can replace older cached files. An update may reload the app once the new worker takes control; a network connection is needed to fetch the latest release.

## Branding and links
The app uses Dil Ka Doctor / Dr. Himanshu Parashar branding. It does not include Syros Healthcare or Gajraj Hospital branding. Google review link: https://g.page/r/CfhSiBFOt7mSEAI/review
