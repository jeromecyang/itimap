/**
 * Google Maps Style Configuration — Soft-Relief Vibrant Landscape
 * ---------------------------------------------------------------
 * Pairs with the low-contrast basemap filter in config.js:
 * - Keeps hillshades gentle while boosting natural landcover, parks, and water
 *   so greens, warm plains/desert, and rivers feel vibrant and pleasing.
 * - Shows only primary highways in a subtle muted tone; hides secondary/local roads.
 * - Hides default basemap clutter, keeping only minimal city labels in very light colors.
 */
window.ITIMAP_MAP_STYLE = [
  // Hide non-city basemap labels (hide per-category rather than `all` so city labels still render)
  {
    featureType: "administrative.country",
    elementType: "labels",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "administrative.province",
    elementType: "labels",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "administrative.neighborhood",
    elementType: "labels",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "administrative.land_parcel",
    elementType: "labels",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "landscape",
    elementType: "labels",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "poi",
    elementType: "labels",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "road",
    elementType: "labels",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "transit",
    elementType: "labels",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "water",
    elementType: "labels",
    stylers: [{ visibility: "off" }],
  },

  // Minimal basemap labels: keep city names in very light, low-contrast tones.
  // Note: Do NOT set `labels.icon` to `visibility: "off"` — in Google Maps terrain
  // tiles at regional zooms, city labels are icon-anchored and disappear if icons are off.
  {
    featureType: "administrative.locality",
    elementType: "labels.text.fill",
    stylers: [{ color: "#9C9890" }],
  },
  {
    featureType: "administrative.locality",
    elementType: "labels.text.stroke",
    stylers: [{ color: "#ECEAE4" }, { weight: 1.5 }],
  },
  {
    featureType: "administrative.locality",
    elementType: "labels.icon",
    stylers: [{ lightness: 85 }, { saturation: -100 }],
  },

  // Slightly more vibrant, pleasing natural landscapes & parks
  {
    featureType: "landscape.natural.landcover",
    elementType: "geometry",
    stylers: [{ saturation: 42 }, { lightness: -3 }],
  },
  {
    featureType: "landscape.natural.terrain",
    elementType: "geometry",
    stylers: [{ saturation: 28 }],
  },
  {
    featureType: "poi.park",
    elementType: "geometry",
    stylers: [{ saturation: 44 }, { lightness: -6 }],
  },

  // Hide distracting urban POIs & transit
  {
    featureType: "poi.attraction",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "poi.business",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "poi.government",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "poi.medical",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "poi.place_of_worship",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "poi.school",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "poi.sports_complex",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "transit",
    stylers: [{ visibility: "off" }],
  },

  // Crisp, inviting natural water & rivers
  {
    featureType: "water",
    elementType: "geometry",
    stylers: [{ saturation: 46 }, { lightness: -12 }],
  },

  // Keep ONLY primary highways in a subtle, muted tone; drop secondary & local roads
  {
    featureType: "road.arterial",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "road.local",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "road.highway",
    elementType: "geometry.fill",
    stylers: [{ color: "#A98F74" }, { weight: 1.0 }],
  },
  {
    featureType: "road.highway",
    elementType: "geometry.stroke",
    stylers: [{ visibility: "off" }],
  },
];
