/**
 * Travel Itinerary Data (2026 — Bolivia & Chile)
 * ----------------------------------------------
 * Chronological sequence of alternating:
 *   point -> journey -> point -> journey -> ...
 *
 * Route colors (defined in shared/config.js):
 *   - train: warm terracotta (#C43E29)
 *   - road (bus / car / 4x4 van): deep Andean teal (#1F5E6B)
 *   - boat: lake cerulean dotted (#2B78A0)
 *
 * Press "E" in the browser (or open ?edit=1) to drag labels or adjust map
 * framing interactively, then copy the updated layout right back here.
 */
window.ITIMAP_ITINERARY = {
  // Initial 16:9 framing covering Lake Titicaca down to Talca / Constitución
  mapView: {
    center: { lat: -25.8, lng: -69.2 },
    zoom: 5.45,
  },

  sequence: [
    // 1. Arrival in La Paz (10/16) — combined with 10/17-18 stay
    {
      type: "point",
      id: "la-paz-arrival",
      placeId: "la-paz",
      nameZh: "拉巴斯",
      name: "La Paz",
      lat: -16.5000,
      lng: -68.1500,
      kind: "hub",
      date: "10/16",
      label: {
        dx: 62,
        dy: -8,
        align: "start",
        lines: ["10/16", "10/17-18 · 1 晚"],
      },
    },

    // 2. Bus/van: La Paz -> Copacabana (10/16)
    {
      type: "journey",
      id: "lapaz-to-copacabana",
      from: "la-paz",
      to: "copacabana",
      mode: "road",
      date: "10/16",
      trackOffsetPx: 2.6,
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [-16.5000, -68.1500],
        [-16.5050, -68.2100],
        [-16.1970, -68.6100],
        [-16.2200, -68.8470],
        [-16.1660, -69.0850],
      ],
    },

    // 3. Boat: Copacabana <-> Isla del Sol (10/16-17)
    {
      type: "journey",
      id: "copacabana-isla-del-sol",
      from: "copacabana",
      to: "isla-del-sol",
      mode: "boat",
      roundTrip: true,
      date: "10/16-17",
      label: { show: false },
      waypoints: [
        [-16.1660, -69.0850],
        [-16.0170, -69.1780],
      ],
    },

    // 4. Isla del Sol
    {
      type: "point",
      id: "isla-del-sol",
      placeId: "isla-del-sol",
      nameZh: "太陽島",
      name: "Isla del Sol",
      lat: -16.0170,
      lng: -69.1780,
      kind: "overnight",
      date: "10/16-17",
      nights: 1,
      label: {
        dx: -54,
        dy: -8,
        align: "end",
      },
    },

    // 5. Return bus/van: Copacabana -> La Paz (10/17)
    {
      type: "journey",
      id: "copacabana-to-lapaz",
      from: "copacabana",
      to: "la-paz",
      mode: "road",
      date: "10/17",
      trackOffsetPx: 2.6,
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [-16.1660, -69.0850],
        [-16.2200, -68.8470],
        [-16.1970, -68.6100],
        [-16.5050, -68.2100],
        [-16.5000, -68.1500],
      ],
    },

    // 6. La Paz stay (merged with arrival marker)
    {
      type: "point",
      id: "la-paz-stay",
      placeId: "la-paz",
      nameZh: "拉巴斯",
      name: "La Paz",
      lat: -16.5000,
      lng: -68.1500,
      kind: "hub",
      date: "10/17-18",
      nights: 1,
    },

    // 7. Night bus: La Paz -> Potosí (10/18-19, Ruta 1 via Oruro)
    {
      type: "journey",
      id: "lapaz-to-potosi",
      from: "la-paz",
      to: "potosi",
      mode: "road",
      date: "10/18-19",
      labelText: "10/18-19",
      arrowAt: 0.50,
      label: {
        at: 0.48,
        dx: -20,
        dy: 4,
        align: "end",
      },
      waypoints: [
        [-16.5000, -68.1500],
        [-17.2350, -67.9210],
        [-17.9650, -67.1060],
        [-18.9020, -66.7700],
        [-19.5840, -65.7530],
      ],
    },

    // 8. Potosí
    {
      type: "point",
      id: "potosi",
      placeId: "potosi",
      nameZh: "波托西",
      name: "Potosí",
      lat: -19.5840,
      lng: -65.7530,
      kind: "overnight",
      date: "10/19",
      label: {
        dx: 56,
        dy: -22,
        align: "start",
      },
    },

    // 9. Bus: Potosí -> Uyuni (10/19, Ruta 5 Bolivia)
    {
      type: "journey",
      id: "potosi-to-uyuni",
      from: "potosi",
      to: "uyuni",
      mode: "road",
      date: "10/19",
      arrowAt: 0.52,
      label: { show: false },
      waypoints: [
        [-19.5840, -65.7530],
        [-19.7750, -65.9870],
        [-20.0300, -66.3300],
        [-20.4600, -66.8250],
      ],
    },

    // 10. Uyuni
    {
      type: "point",
      id: "uyuni",
      placeId: "uyuni",
      nameZh: "烏尤尼",
      name: "Uyuni",
      lat: -20.4600,
      lng: -66.8250,
      kind: "overnight",
      date: "10/19-20",
      nights: 1,
      label: {
        dx: 92,
        dy: 20,
        align: "start",
      },
    },

    // 11. Uyuni 4x4 Tour Day 1: Uyuni -> San Juan (across Salar de Uyuni)
    {
      type: "journey",
      id: "uyuni-to-sanjuan",
      from: "uyuni",
      to: "san-juan",
      mode: "road",
      date: "10/20",
      arrowAt: 0.48,
      label: { show: false },
      waypoints: [
        [-20.4600, -66.8250],
        [-20.3000, -66.9350],
        [-20.2430, -67.6250],
        [-20.9080, -67.7570],
      ],
    },

    // 12. San Juan (Uyuni tour night 1)
    {
      type: "point",
      id: "san-juan",
      placeId: "san-juan",
      nameZh: "聖胡安",
      name: "San Juan",
      lat: -20.9080,
      lng: -67.7570,
      kind: "overnight",
      date: "10/20-21",
      nights: 1,
      label: {
        dx: -96,
        dy: -20,
        align: "end",
      },
    },

    // 13. Uyuni 4x4 Tour Day 2: San Juan -> Laguna Colorada
    {
      type: "journey",
      id: "sanjuan-to-laguna-colorada",
      from: "san-juan",
      to: "laguna-colorada",
      mode: "road",
      date: "10/21",
      arrowAt: 0.52,
      label: { show: false },
      waypoints: [
        [-20.9080, -67.7570],
        [-21.5000, -68.0100],
        [-22.0520, -67.8830],
        [-22.2030, -67.7830],
      ],
    },

    // 14. Laguna Colorada (Uyuni tour night 2)
    {
      type: "point",
      id: "laguna-colorada",
      placeId: "laguna-colorada",
      nameZh: "紅湖",
      name: "Laguna Colorada",
      lat: -22.2030,
      lng: -67.7830,
      kind: "overnight",
      date: "10/21-22",
      nights: 1,
      label: {
        dx: 120,
        dy: 24,
        align: "start",
      },
    },

    // 15. Uyuni 4x4 Tour Day 3: Laguna Colorada -> San Pedro de Atacama (via Hito Cajón)
    {
      type: "journey",
      id: "laguna-colorada-to-san-pedro",
      from: "laguna-colorada",
      to: "san-pedro",
      mode: "road",
      date: "10/22",
      arrowAt: 0.5,
      label: { show: false },
      waypoints: [
        [-22.2030, -67.7830],
        [-22.7900, -67.8100],
        [-22.8830, -67.8050],
        [-22.9090, -68.1990],
      ],
    },

    // 16. San Pedro de Atacama
    {
      type: "point",
      id: "san-pedro",
      placeId: "san-pedro",
      nameZh: "聖佩德羅",
      name: "San Pedro de Atacama",
      lat: -22.9090,
      lng: -68.1990,
      kind: "overnight",
      date: "10/22",
      label: {
        dx: 132,
        dy: 64,
        align: "start",
      },
    },

    // 17. Van/bus: San Pedro de Atacama -> Calama (10/22, Ruta 23)
    {
      type: "journey",
      id: "san-pedro-to-calama",
      from: "san-pedro",
      to: "calama",
      mode: "road",
      date: "10/22",
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [-22.9090, -68.1990],
        [-22.7100, -68.5800],
        [-22.4560, -68.9290],
      ],
    },

    // 18. Calama
    {
      type: "point",
      id: "calama",
      placeId: "calama",
      nameZh: "卡拉馬",
      name: "Calama",
      lat: -22.4560,
      lng: -68.9290,
      kind: "overnight",
      date: "10/22",
      label: {
        dx: -64,
        dy: 14,
        align: "end",
      },
    },

    // 19. Overnight bus: Calama -> La Serena (10/22-23, Ruta 25 -> Ruta 5 Pan-American)
    {
      type: "journey",
      id: "calama-to-la-serena",
      from: "calama",
      to: "la-serena",
      mode: "road",
      date: "10/22-23",
      labelText: "10/22-23",
      arrowAt: 0.52,
      label: {
        at: 0.52,
        dx: -22,
        dy: 0,
        align: "end",
      },
      waypoints: [
        [-22.4560, -68.9290],
        [-22.8900, -69.3200],
        [-23.3350, -69.8400],
        [-25.4200, -70.1100],
        [-26.3480, -70.6220],
        [-27.3670, -70.3320],
        [-28.5760, -70.7590],
        [-29.9030, -71.2520],
      ],
    },

    // 20. La Serena
    {
      type: "point",
      id: "la-serena",
      placeId: "la-serena",
      nameZh: "拉塞雷納",
      name: "La Serena",
      lat: -29.9030,
      lng: -71.2520,
      kind: "overnight",
      date: "10/23",
      label: {
        dx: 64,
        dy: -8,
        align: "start",
      },
    },

    // 21. Round trip: La Serena <-> Coquimbo (10/23)
    {
      type: "journey",
      id: "la-serena-coquimbo",
      from: "la-serena",
      to: "coquimbo",
      mode: "road",
      roundTrip: true,
      returnsTo: "la-serena",
      date: "10/23",
      label: { show: false },
      waypoints: [
        [-29.9030, -71.2520],
        [-29.9530, -71.3390],
      ],
    },

    // 22. Coquimbo
    {
      type: "point",
      id: "coquimbo",
      placeId: "coquimbo",
      nameZh: "科金博",
      name: "Coquimbo",
      lat: -29.9530,
      lng: -71.3390,
      kind: "excursion",
      date: "10/23",
      label: {
        dx: -58,
        dy: 14,
        align: "end",
      },
    },

    // 23. Overnight bus: La Serena -> Talca (10/23-24, Ruta 5 Sur)
    {
      type: "journey",
      id: "la-serena-to-talca",
      from: "la-serena",
      to: "talca",
      mode: "road",
      date: "10/23-24",
      labelText: "10/23-24",
      trackOffsetPx: 4.5,
      arrowAt: 0.36,
      label: {
        at: 0.36,
        dx: -22,
        dy: 0,
        align: "end",
      },
      waypoints: [
        [-29.9030, -71.2520],
        [-30.6800, -71.4500],
        [-31.9110, -71.5120],
        [-32.7870, -71.2050],
        [-33.4490, -70.6690],
        [-34.1700, -70.7440],
        [-34.9850, -71.2390],
        [-35.4260, -71.6550],
      ],
    },

    // 24. Talca
    {
      type: "point",
      id: "talca",
      placeId: "talca",
      nameZh: "塔爾卡",
      name: "Talca",
      lat: -35.4260,
      lng: -71.6550,
      kind: "overnight",
      date: "10/24",
      label: {
        dx: 92,
        dy: 12,
        align: "start",
      },
    },

    // 25. Train: Talca -> Constitución (10/24, Ramal Talca–Constitución along Maule River)
    {
      type: "journey",
      id: "talca-to-constitucion",
      from: "talca",
      to: "constitucion",
      mode: "train",
      date: "10/24",
      trackOffsetPx: 4.2,
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [-35.4260, -71.6550],
        [-35.4200, -71.9300],
        [-35.3880, -72.1400],
        [-35.3330, -72.4120],
      ],
    },

    // 26. Constitución
    {
      type: "point",
      id: "constitucion",
      placeId: "constitucion",
      nameZh: "康斯蒂圖森",
      name: "Constitución",
      lat: -35.3330,
      lng: -72.4120,
      kind: "excursion",
      date: "10/24",
      label: {
        dx: -56,
        dy: -4,
        align: "end",
      },
    },

    // 27. Return bus: Constitución -> Talca (10/24)
    {
      type: "journey",
      id: "constitucion-to-talca",
      from: "constitucion",
      to: "talca",
      mode: "road",
      date: "10/24",
      trackOffsetPx: 3.8,
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [-35.3330, -72.4120],
        [-35.4950, -72.0200],
        [-35.4260, -71.6550],
      ],
    },

    // 28. Train: Talca -> Santiago (10/24, EFE Central Valley rail line)
    {
      type: "journey",
      id: "talca-to-santiago",
      from: "talca",
      to: "santiago",
      mode: "train",
      date: "10/24",
      labelText: "10/24",
      trackOffsetPx: 4.5,
      arrowAt: 0.52,
      label: {
        at: 0.50,
        dx: 22,
        dy: 4,
        align: "start",
      },
      waypoints: [
        [-35.4260, -71.6550],
        [-34.9850, -71.2390],
        [-34.5840, -70.9890],
        [-34.1700, -70.7440],
        [-33.4490, -70.6690],
      ],
    },

    // 29. Santiago (10/24-25 stay & departure)
    {
      type: "point",
      id: "santiago",
      placeId: "santiago",
      nameZh: "聖地牙哥",
      name: "Santiago",
      lat: -33.4490,
      lng: -70.6690,
      kind: "hub",
      date: "10/24-25",
      nights: 1,
      label: {
        dx: 64,
        dy: -8,
        align: "start",
      },
    },
  ],
};
