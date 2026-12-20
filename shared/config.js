/**
 * Map & Visual Configuration
 * --------------------------
 * 1. Keep your Google Maps API key in gitignored `shared/config.local.js`
 *    (or pass ?key=YOUR_KEY in the URL). On GitHub Pages, the deploy workflow
 *    generates `shared/config.local.js` from `secrets.GOOGLE_MAPS_API_KEY`.
 * 2. Customize your Google Maps / Snazzy Maps JSON array in shared/map-style.js.
 * 3. Edit stops, dates, journeys, and label offsets in <trip>/itinerary.js.
 *
 * Tip: Press "E" (or open with ?edit=1) to enter Layout Edit Mode — unlock
 * map pan/zoom, drag labels to refine positions, and copy updated coordinates.
 */
window.ITIMAP_CONFIG = {
  // Leave empty in Git; supply locally via shared/config.local.js
  // or on GitHub Pages via secrets.GOOGLE_MAPS_API_KEY
  GOOGLE_MAPS_API_KEY: "",

  // Google Maps basemap type: "roadmap" (no hillshade), "terrain" (with hillshade), "satellite", or "hybrid"
  mapTypeId: "terrain",

  // Google Maps basemap label language (e.g. "zh-TW", "en")
  mapLanguage: "zh-TW",

  // Softens baked-in terrain hillshades without altering Google Maps default colors
  // (applied only to the basemap, never to the SVG overlay). Set to "none" to disable.
  basemapFilter: "contrast(0.56) brightness(1.13) saturate(1.38)",

  // Fixed 16:9 composition canvas (scales responsively to fit viewport)
  canvas: {
    width: 1600,
    height: 900,
  },

  // Editorial minimal visual theme.
  // Tweak these colors if you switch to a dark Snazzy Maps basemap.
  theme: {
    // Set to "dark" if using a dark Snazzy Maps style, or "light" for pale/muted styles
    preset: "light",

    light: {
      pageBg: "#F3F0EA",
      fallbackMapBg: "#EFECE4",
      fallbackGrid: "rgba(92, 86, 76, 0.08)",
      fallbackCoast: "rgba(92, 86, 76, 0.16)",
      halo: "rgba(255, 255, 255, 0.92)",
      ink: "#1A1918",
      mutedInk: "#4E4B45",
      subtleInk: "#5C5850",
      leaderLine: "rgba(26, 25, 24, 0.42)",
      markerFill: "#FFFFFF",
      markerStroke: "#1A1918",
      hubAccent: "#C43E29",
      highlightBg: "#F7E7DF",
      highlightText: "#9E341F",
      routes: {
        train: "#C43E29",          // Train — warm terracotta
        overnightTrain: "#C43E29", // Unified with train
        road: "#1F5E6B",           // Bus / car / van / taxi — deep Andean teal
        boat: "#2B78A0",           // Boat / ferry — lake cerulean
        walk: "#3E7A4A",           // Walk / hike — trail forest green
        excursion: "#8F6B3E",      // Local round-trip spur
        flight: "#6E6A63",
      },
    },

    dark: {
      pageBg: "#111316",
      fallbackMapBg: "#181B20",
      fallbackGrid: "rgba(255, 255, 255, 0.06)",
      fallbackCoast: "rgba(255, 255, 255, 0.14)",
      halo: "rgba(20, 23, 28, 0.92)",
      ink: "#F3EFE8",
      mutedInk: "#BDB7AC",
      subtleInk: "#8F8A80",
      leaderLine: "rgba(243, 239, 232, 0.35)",
      markerFill: "#181B20",
      markerStroke: "#F3EFE8",
      hubAccent: "#E06D53",
      highlightBg: "rgba(224, 109, 83, 0.22)",
      highlightText: "#F4A48E",
      routes: {
        train: "#E06D53",
        overnightTrain: "#7FA9B8",
        road: "#5FB3C2",
        boat: "#6EB7DE",
        walk: "#6EC27E",
        excursion: "#CFA56A",
        flight: "#A49E95",
      },
    },
  },
};
