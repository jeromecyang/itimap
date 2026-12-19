/**
 * Google Maps Style Configuration — Soft-Relief Vibrant Landscape
 * ---------------------------------------------------------------
 * Pairs with the low-contrast basemap filter in config.js:
 * - Keeps hillshades gentle while boosting natural landcover, parks, and water
 *   so greens, warm plains/desert, and rivers feel vibrant and pleasing.
 * - Shows only primary highways in a subtle muted tone; hides secondary/local roads.
 * - Hides all default labels and urban clutter.
 */
window.ITIMAP_MAP_STYLE = [
  // Hide all default basemap labels
  {
    featureType: "all",
    elementType: "labels",
    stylers: [{ visibility: "off" }],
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
