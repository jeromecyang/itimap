/**
 * Travel Itinerary Data (2026 — North India)
 * ------------------------------------------
 * Structured as a chronological sequence of alternating:
 *   point -> journey -> point -> journey -> ...
 *
 * Points sharing the same `placeId` (e.g., "delhi" for arrival and departure)
 * share a single map marker and combine into one callout.
 *
 * Press "E" in the browser (or open ?edit=1) to drag labels or adjust map
 * framing interactively, then copy the updated layout right back here.
 */
window.ITIMAP_ITINERARY = {
  // Initial map camera framing for the 16:9 canvas (supports fractional zoom)
  mapView: {
    center: { lat: 29.26, lng: 76.42 },
    zoom: 7.35,
  },

  sequence: [
    // 1. Arrival in Delhi
    {
      type: "point",
      id: "delhi-arrival",
      placeId: "delhi",
      nameZh: "德里",
      name: "Delhi",
      lat: 28.6139,
      lng: 77.2090,
      kind: "hub",
      date: "3/2",
      label: {
        dx: 66,
        dy: -16,
        align: "start",
        lines: ["3/2", "3/8-9 · 1 晚"],
      },
    },

    // 2. Train: Delhi -> Agra
    {
      type: "journey",
      id: "delhi-to-agra",
      from: "delhi",
      to: "agra",
      mode: "train",
      date: "3/2",
      labelText: "3/2",
      trackOffsetPx: 4.8,
      arrowAt: 0.42,
      label: {
        at: 0.34,
        dx: 16,
        dy: 2,
        align: "start",
      },
      // Delhi -> Faridabad -> Palwal -> Kosi Kalan -> Mathura corridor -> Farah -> Agra
      waypoints: [
        [28.6139, 77.2090],
        [28.4089, 77.3178],
        [28.1447, 77.3260],
        [27.7950, 77.4370],
        [27.4924, 77.6737],
        [27.3190, 77.7720],
        [27.1767, 78.0081],
      ],
    },

    // 3. Agra
    {
      type: "point",
      id: "agra",
      placeId: "agra",
      nameZh: "阿格拉",
      name: "Agra",
      lat: 27.1767,
      lng: 78.0081,
      kind: "overnight",
      date: "3/2-3",
      nights: 1,
      label: {
        dx: 58,
        dy: 36,
        align: "start",
      },
    },

    // 4. Train: Agra -> Mathura
    {
      type: "journey",
      id: "agra-to-mathura",
      from: "agra",
      to: "mathura",
      mode: "train",
      date: "3/3",
      labelText: "3/3",
      trackOffsetPx: 4.8,
      arrowAt: 0.52,
      label: {
        show: false,
      },
      waypoints: [
        [27.1767, 78.0081],
        [27.3240, 77.7800],
        [27.4924, 77.6737],
      ],
    },

    // 5. Mathura
    {
      type: "point",
      id: "mathura",
      placeId: "mathura",
      nameZh: "馬圖拉",
      name: "Mathura",
      lat: 27.4924,
      lng: 77.6737,
      kind: "overnight",
      date: "3/3-4",
      nights: 1,
      label: {
        dx: 88,
        dy: 2,
        align: "start",
      },
    },

    // 6. Round trip: Mathura <-> Vrindavan
    {
      type: "journey",
      id: "mathura-vrindavan",
      from: "mathura",
      to: "vrindavan",
      mode: "excursion",
      roundTrip: true,
      returnsTo: "mathura",
      date: "3/3",
      label: { show: false },
      waypoints: [
        [27.4924, 77.6737],
        [27.5420, 77.6910],
        [27.5806, 77.7006],
      ],
    },

    // 7. Vrindavan
    {
      type: "point",
      id: "vrindavan",
      placeId: "vrindavan",
      nameZh: "溫達文",
      name: "Vrindavan",
      lat: 27.5806,
      lng: 77.7006,
      kind: "excursion",
      date: "3/3",
      label: {
        dx: 86,
        dy: -58,
        align: "start",
      },
    },

    // 8. Train: Mathura -> Jaipur (via Bharatpur & Alwar)
    {
      type: "journey",
      id: "mathura-to-jaipur",
      from: "mathura",
      to: "jaipur",
      mode: "train",
      date: "3/4",
      labelText: "3/4",
      trackOffsetPx: -4.8,
      arrowAt: 0.28,
      label: {
        at: 0.28,
        dx: 6,
        dy: -18,
        align: "middle",
      },
      // Mathura -> Bharatpur -> Nagar -> Alwar -> Rajgarh -> Bandikui -> Dausa -> Jaipur
      waypoints: [
        [27.4924, 77.6737],
        [27.2152, 77.4895],
        [27.4220, 77.0980],
        [27.5530, 76.6346],
        [27.2350, 76.6180],
        [27.0510, 76.5710],
        [26.8930, 76.3360],
        [26.9124, 75.7873],
      ],
    },

    // 9. Jaipur
    {
      type: "point",
      id: "jaipur",
      placeId: "jaipur",
      nameZh: "齋浦爾",
      name: "Jaipur",
      lat: 26.9124,
      lng: 75.7873,
      kind: "overnight",
      date: "3/4-5",
      nights: 1,
      label: {
        dx: -56,
        dy: 12,
        align: "end",
      },
    },

    // 10. Train: Jaipur -> Amritsar (19611 route via Hisar, Bathinda, Firozpur Cantt & Ludhiana)
    {
      type: "journey",
      id: "jaipur-to-amritsar",
      from: "jaipur",
      to: "amritsar",
      mode: "train",
      date: "3/5-6",
      labelText: "3/5-6",
      trackOffsetPx: -4.8,
      arrowAt: 0.45,
      label: {
        at: 0.45,
        dx: -22,
        dy: 2,
        align: "end",
      },
      // Jaipur -> Dausa -> Bandikui -> Rajgarh -> Alwar -> Rewari -> Charkhi Dadri -> Bhiwani
      // -> Hisar -> Sirsa -> Bathinda -> Kot Kapura -> Faridkot -> Firozpur Cantt
      // -> Talwandi -> Moga -> Jagraon -> Ludhiana -> Jalandhar -> Beas -> Amritsar
      waypoints: [
        [26.9124, 75.7873],
        [26.8930, 76.3360],
        [27.0510, 76.5710],
        [27.2350, 76.6180],
        [27.5530, 76.6346],
        [28.1970, 76.6191],
        [28.5921, 76.2653],
        [28.7975, 76.1322],
        [29.1492, 75.7217],
        [29.5321, 75.0318],
        [30.2110, 74.9455],
        [30.5811, 74.8286],
        [30.6769, 74.7583],
        [30.9258, 74.6131],
        [30.8690, 74.9220],
        [30.8165, 75.1717],
        [30.7880, 75.4730],
        [30.9010, 75.8573],
        [31.3260, 75.5762],
        [31.5090, 75.2910],
        [31.6340, 74.8723],
      ],
    },

    // 11. Amritsar
    {
      type: "point",
      id: "amritsar",
      placeId: "amritsar",
      nameZh: "阿姆利則",
      name: "Amritsar",
      lat: 31.6340,
      lng: 74.8723,
      kind: "overnight",
      date: "3/6-7",
      nights: 1,
      label: {
        dx: 66,
        dy: -20,
        align: "start",
      },
    },

    // 12. Round trip: Amritsar <-> Wagah Border
    {
      type: "journey",
      id: "amritsar-wagah",
      from: "amritsar",
      to: "wagah",
      mode: "excursion",
      roundTrip: true,
      returnsTo: "amritsar",
      date: "3/7",
      label: { show: false },
      waypoints: [
        [31.6340, 74.8723],
        [31.6220, 74.7350],
        [31.6010, 74.6020],
        [31.6047, 74.5728],
      ],
    },

    // 13. Wagah Border
    {
      type: "point",
      id: "wagah",
      placeId: "wagah",
      nameZh: "瓦加邊境",
      name: "Wagah Border",
      lat: 31.6047,
      lng: 74.5728,
      kind: "excursion",
      date: "3/7",
      label: {
        dx: -56,
        dy: -2,
        align: "end",
      },
    },

    // 14. Train: Amritsar -> Delhi
    {
      type: "journey",
      id: "amritsar-to-delhi",
      from: "amritsar",
      to: "delhi",
      mode: "train",
      date: "3/7-8",
      labelText: "3/7-8",
      trackOffsetPx: -4.8,
      arrowAt: 0.55,
      label: {
        at: 0.54,
        dx: 22,
        dy: -4,
        align: "start",
      },
      // Amritsar -> Beas -> Jalandhar -> Ludhiana -> Sirhind -> Ambala
      // -> Kurukshetra -> Karnal -> Panipat -> Sonipat -> Delhi
      waypoints: [
        [31.6340, 74.8723],
        [31.5090, 75.2910],
        [31.3260, 75.5762],
        [30.9010, 75.8573],
        [30.6300, 76.3840],
        [30.3398, 76.8342],
        [29.9695, 76.8430],
        [29.6857, 76.9905],
        [29.3909, 76.9635],
        [28.9931, 77.0151],
        [28.6139, 77.2090],
      ],
    },

    // 15. Return & Departure from Delhi
    {
      type: "point",
      id: "delhi-departure",
      placeId: "delhi",
      nameZh: "德里",
      name: "Delhi",
      lat: 28.6139,
      lng: 77.2090,
      kind: "hub",
      date: "3/8-9",
      nights: 1,
    },
  ],
};
