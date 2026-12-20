# itimap

Repeatable static travel itinerary maps built with a locked 16:9 Google Maps basemap and a crisp SVG overlay.

## Folder Structure

```text
itimap/
├── index.html              # Trip directory page
├── shared/                 # Shared config, map style, CSS, and SVG engine
│   ├── config.js           # Committed defaults (no API key)
│   ├── config.local.js     # Gitignored local API key (injected on deploy)
│   ├── map-style.js
│   ├── styles.css
│   └── app.js
├── _template/              # Copy this folder to start any new trip
├── 2025-brazil/
├── 2025-mediterranean/
├── 2026-india/
├── 2026-scotland/
├── 2026-bolivia-chile/
└── 2026-netherlands/
```

## Local Preview

Create `shared/config.local.js` (gitignored):

```js
window.ITIMAP_LOCAL_CONFIG = {
  GOOGLE_MAPS_API_KEY: "YOUR_API_KEY",
};
```

Serve locally:

```bash
python3 -m http.server 8765
```

Then open `http://localhost:8765/` (or any trip folder directly). Press **`E`** (or add `?edit=1`) on any map to unlock pan/zoom, drag labels, and click **Copy Layout JSON**.

## Hosting on GitHub Pages (Without Committing Your API Key)

1. **Restrict your API key in Google Cloud Console** (*APIs & Services → Credentials*):
   - **Application restriction → Websites**: allow only `https://<your-username>.github.io/*` (and `http://localhost:8765/*` if needed for local previews).
   - **API restriction**: restrict to **Maps JavaScript API** only.
2. **Add the repository secret on GitHub**:
   - Go to **Settings → Secrets and variables → Actions → New repository secret**.
   - Name: `GOOGLE_MAPS_API_KEY`, Value: your restricted key.
3. **Enable GitHub Pages via Actions**:
   - Go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
   - Push to `main`; `.github/workflows/deploy.yml` injects `shared/config.local.js` during deployment and publishes the site.

## Adding a New Trip (e.g., `2026-europe`)

1. Duplicate `_template/` → `2026-europe/`.
2. Edit `2026-europe/itinerary.js` (`mapView`, `sequence`, and optional per-trip `overrides`).
3. Add a link in `index.html`.
