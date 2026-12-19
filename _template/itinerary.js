/**
 * Trip Template (duplicate _template/ to <trip-slug>/, e.g. 2026-europe/)
 * -------------------------------------------------------------------
 * Chronological sequence of alternating:
 *   point -> journey -> point -> journey -> ...
 *
 * Points sharing the same `placeId` share a single marker and combine
 * into one callout (use `label.lines` to customize multi-visit text).
 */
window.ITIMAP_ITINERARY = {
  // Initial 16:9 map camera framing (press "E" in browser to pan/zoom and copy)
  mapView: {
    center: { lat: 47.37, lng: 8.54 },
    zoom: 6.2,
  },

  // Optional per-trip overrides (omit to inherit shared/config.js & shared/map-style.js)
  // overrides: {
  //   mapTypeId: "terrain",
  //   basemapFilter: "contrast(0.56) brightness(1.13) saturate(1.38)",
  //   themePreset: "light",
  //   mapStyle: [ ... ],
  // },

  sequence: [
    {
      type: "point",
      id: "city-a",
      placeId: "city-a",
      nameZh: "蘇黎世",
      name: "Zurich",
      lat: 47.3769,
      lng: 8.5417,
      kind: "hub", // "hub" | "overnight" | "excursion"
      date: "6/1-3",
      nights: 2,
      label: { dx: -56, dy: -16, align: "end" },
    },
    {
      type: "journey",
      id: "a-to-b",
      from: "city-a",
      to: "city-b",
      mode: "train", // "train" | "excursion" | "flight"
      date: "6/3",
      labelText: "6/3",
      // curve: 0.15,         // optional smooth arc for 2-point flight/ferry legs
      // trackOffsetPx: 4.8,  // optional parallel offset on shared corridors
      arrowAt: 0.5,
      label: { at: 0.5, dx: 0, dy: -18, align: "middle" },
      waypoints: [
        [47.3769, 8.5417],
        [47.2692, 11.4041],
        [48.2082, 16.3738],
      ],
    },
    {
      type: "point",
      id: "city-b",
      placeId: "city-b",
      nameZh: "維也納",
      name: "Vienna",
      lat: 48.2082,
      lng: 16.3738,
      kind: "overnight",
      date: "6/3-5",
      nights: 2,
      label: { dx: 56, dy: 0, align: "start" },
    },
  ],
};
