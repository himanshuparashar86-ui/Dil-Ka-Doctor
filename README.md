# Dil Ka Doctor — GitHub Pages PWA

## Files Included
- `index.html`: Main patient portal hub (`दिल का डॉक्टर • Dil Ka Doctor`)
- `book.html`: *दिल की बातें* interactive heart health booklet (Hindi & English)
- `check.html`: *दिल की जाँच करें* interactive symptom & risk assessment tool
- `care.html`: *एंजियोप्लास्टी के बाद देखभाल* post-PTCA & stent discharge care guide
- `manifest.webmanifest`: PWA manifest for Add to Home Screen support
- `sw.js`: Service worker for offline caching on GitHub Pages
- `icon-192.png` & `icon-512.png`: App icons

## How to Publish on GitHub Pages
1. Open your GitHub repository (for example `Dil-Ka-Doctor`).
2. Upload or commit all files from the zip into the **root** of the repository (`index.html`, `book.html`, `check.html`, `care.html`, `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`).
3. Go to **Settings → Pages** in your GitHub repository.
4. Under **Build and deployment → Branch**, select **main** (or your default branch) and **`/ (root)`**, then click **Save**.
5. Wait 1–2 minutes and open your GitHub Pages URL (`https://<username>.github.io/<repo-name>/`).
6. On Android/Chrome or iOS/Safari, tap **Install App** or **Add to Home Screen** to launch as a standalone PWA.
