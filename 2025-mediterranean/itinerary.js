/**
 * Travel Itinerary Data (2025 — Balkans, Southern Italy & Tunisia)
 * ----------------------------------------------------------------
 * Chronological sequence of alternating:
 *   point -> journey -> point -> journey -> ...
 *
 * Route colors (defined in shared/config.js):
 *   - train: warm terracotta (#C43E29)
 *   - road (bus): deep Andean teal (#1F5E6B)
 *   - boat (ferry / Lake Koman): lake cerulean dotted (#2B78A0)
 *   - walk (Valbona -> Theth Alps hike): trail forest green dotted (#3E7A4A)
 *
 * Press "E" in the browser (or open ?edit=1) to drag labels or adjust map
 * framing interactively, then copy the updated layout right back here.
 */
window.ITIMAP_ITINERARY = {
  // Initial 16:9 framing spanning Kosovo/Albania across Southern Italy down to Southern Tunisia
  mapView: {
    center: { lat: 38.25, lng: 14.85 },
    zoom: 6.30,
  },

  sequence: [
    // 1. Pristina (overnight 8/23, also transit 8/25)
    {
      type: "point",
      id: "pristina",
      placeId: "pristina",
      nameZh: "普里斯提納",
      name: "Pristina",
      lat: 42.6629,
      lng: 21.1655,
      kind: "hub",
      date: "8/23-24",
      nights: 1,
      label: {
        dx: 86,
        dy: -74,
        align: "start",
      },
    },

    // 2. Train: Pristina -> Peja (8/24, Kosovo Railways via Klina)
    {
      type: "journey",
      id: "pristina-to-peja",
      from: "pristina",
      to: "peja",
      mode: "train",
      date: "8/24",
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [42.6629, 21.1655],
        [42.6340, 20.9000],
        [42.6210, 20.5780],
        [42.6593, 20.2887],
      ],
    },

    // 3. Peja (overnight 8/24)
    {
      type: "point",
      id: "peja",
      placeId: "peja",
      nameZh: "佩賈",
      name: "Peja",
      lat: 42.6593,
      lng: 20.2887,
      kind: "overnight",
      date: "8/24-25",
      nights: 1,
      label: {
        dx: -130,
        dy: -84,
        align: "end",
      },
    },

    // 4. Bus: Peja -> Prizren (8/25)
    {
      type: "journey",
      id: "peja-to-prizren",
      from: "peja",
      to: "prizren",
      mode: "road",
      date: "8/25",
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [42.6593, 20.2887],
        [42.3800, 20.4300],
        [42.2139, 20.7397],
      ],
    },

    // 5. Prizren (8/25)
    {
      type: "point",
      id: "prizren",
      placeId: "prizren",
      nameZh: "普里茲倫",
      name: "Prizren",
      lat: 42.2139,
      lng: 20.7397,
      kind: "excursion",
      date: "8/25",
      label: {
        dx: 110,
        dy: -58,
        align: "start",
      },
    },

    // 6. Bus: Prizren -> Pristina -> Skopje (8/25)
    {
      type: "journey",
      id: "prizren-to-skopje",
      from: "prizren",
      to: "skopje",
      mode: "road",
      date: "8/25",
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [42.2139, 20.7397],
        [42.4500, 21.0200],
        [42.6629, 21.1655],
        [42.3700, 21.1500],
        [42.1450, 21.2980],
        [41.9981, 21.4254],
      ],
    },

    // 7. Skopje (overnight 8/25)
    {
      type: "point",
      id: "skopje",
      placeId: "skopje",
      nameZh: "斯科普里",
      name: "Skopje",
      lat: 41.9981,
      lng: 21.4254,
      kind: "overnight",
      date: "8/25-26",
      nights: 1,
      label: {
        dx: 71,
        dy: -26,
        align: "start",
      },
    },

    // 8. Bus: Skopje -> Bigorski Monastery (8/26, via Tetovo, Gostivar & Mavrovo)
    {
      type: "journey",
      id: "skopje-to-bigorski",
      from: "skopje",
      to: "bigorski",
      mode: "road",
      date: "8/26",
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [41.9981, 21.4254],
        [42.0097, 20.9716],
        [41.7960, 20.9082],
        [41.6620, 20.7340],
        [41.6177, 20.6061],
      ],
    },

    // 9. Bigorski Monastery (overnight 8/26)
    {
      type: "point",
      id: "bigorski",
      placeId: "bigorski",
      nameZh: "比戈爾斯基修道院",
      name: "Bigorski",
      lat: 41.6177,
      lng: 20.6061,
      kind: "overnight",
      date: "8/26-27",
      nights: 1,
      label: {
        dx: 117,
        dy: -4,
        align: "start",
      },
    },

    // 10. Bus: Bigorski -> Debar (8/27)
    {
      type: "journey",
      id: "bigorski-to-debar",
      from: "bigorski",
      to: "debar",
      mode: "road",
      date: "8/27",
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [41.6177, 20.6061],
        [41.5244, 20.5242],
      ],
    },

    // 11. Debar (8/27)
    {
      type: "point",
      id: "debar",
      placeId: "debar",
      nameZh: "德巴爾",
      name: "Debar",
      lat: 41.5244,
      lng: 20.5242,
      kind: "excursion",
      date: "8/27",
      label: {
        dx: 122,
        dy: 38,
        align: "start",
      },
    },

    // 12. Bus: Debar -> Ohrid (8/27)
    {
      type: "journey",
      id: "debar-to-ohrid",
      from: "debar",
      to: "ohrid",
      mode: "road",
      date: "8/27",
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [41.5244, 20.5242],
        [41.1780, 20.6778],
        [41.1231, 20.8016],
      ],
    },

    // 13. Ohrid (overnight 8/27)
    {
      type: "point",
      id: "ohrid",
      placeId: "ohrid",
      nameZh: "奧赫里德",
      name: "Ohrid",
      lat: 41.1231,
      lng: 20.8016,
      kind: "overnight",
      date: "8/27-28",
      nights: 1,
      label: {
        dx: 106,
        dy: 58,
        align: "start",
      },
    },

    // 14. Bus round trip: Ohrid <-> St. Naum (8/27, solid bus line)
    {
      type: "journey",
      id: "ohrid-st-naum",
      from: "ohrid",
      to: "st-naum",
      mode: "road",
      date: "8/27",
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [41.1231, 20.8016],
        [41.0050, 20.8050],
        [40.9136, 20.7403],
      ],
    },

    // 15. St. Naum (8/27 round trip)
    {
      type: "point",
      id: "st-naum",
      placeId: "st-naum",
      nameZh: "聖瑙姆",
      name: "St. Naum",
      lat: 40.9136,
      lng: 20.7403,
      kind: "excursion",
      date: "8/27",
      label: {
        dx: 109,
        dy: 94,
        align: "start",
      },
    },

    // 16. Bus: Ohrid -> Elbasan (8/28)
    {
      type: "journey",
      id: "ohrid-to-elbasan",
      from: "ohrid",
      to: "elbasan",
      mode: "road",
      date: "8/28",
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [41.1231, 20.8016],
        [41.0640, 20.6100],
        [41.1125, 20.0822],
      ],
    },

    // 17. Elbasan (8/28)
    {
      type: "point",
      id: "elbasan",
      placeId: "elbasan",
      nameZh: "艾爾巴桑",
      name: "Elbasan",
      lat: 41.1125,
      lng: 20.0822,
      kind: "excursion",
      date: "8/28",
      label: {
        dx: 146,
        dy: 158,
        align: "start",
      },
    },

    // 18. Bus: Elbasan -> Berat (8/28)
    {
      type: "journey",
      id: "elbasan-to-berat",
      from: "elbasan",
      to: "berat",
      mode: "road",
      date: "8/28",
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [41.1125, 20.0822],
        [40.9420, 19.7050],
        [40.7058, 19.9522],
      ],
    },

    // 19. Berat (8/28)
    {
      type: "point",
      id: "berat",
      placeId: "berat",
      nameZh: "培拉特",
      name: "Berat",
      lat: 40.7058,
      lng: 19.9522,
      kind: "excursion",
      date: "8/28",
      label: {
        dx: -24,
        dy: 132,
        align: "end",
      },
    },

    // 20. Bus: Berat -> Tirana (8/28)
    {
      type: "journey",
      id: "berat-to-tirana",
      from: "berat",
      to: "tirana",
      mode: "road",
      date: "8/28",
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [40.7058, 19.9522],
        [40.9420, 19.7050],
        [41.1850, 19.5600],
        [41.3275, 19.8187],
      ],
    },

    // 21. Tirana (overnight 8/28, also transit 8/30)
    {
      type: "point",
      id: "tirana",
      placeId: "tirana",
      nameZh: "地拉那",
      name: "Tirana",
      lat: 41.3275,
      lng: 19.8187,
      kind: "overnight",
      date: "8/28-29",
      nights: 1,
      label: {
        dx: -36,
        dy: 128,
        align: "end",
      },
    },

    // 22. Bus: Tirana -> Koman (8/29)
    {
      type: "journey",
      id: "tirana-to-koman",
      from: "tirana",
      to: "koman",
      mode: "road",
      date: "8/29",
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [41.3275, 19.8187],
        [41.7830, 19.6430],
        [42.0120, 19.6350],
        [42.1060, 19.8260],
      ],
    },

    // 23. Koman (8/29)
    {
      type: "point",
      id: "koman",
      placeId: "koman",
      nameZh: "科曼",
      name: "Koman",
      lat: 42.1060,
      lng: 19.8260,
      kind: "excursion",
      date: "8/29",
      label: {
        dx: -64,
        dy: 46,
        align: "end",
      },
    },

    // 24. Boat: Koman -> Fierzë (8/29, Lake Koman ferry)
    {
      type: "journey",
      id: "koman-to-fierze",
      from: "koman",
      to: "fierze",
      mode: "boat",
      date: "8/29",
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [42.1060, 19.8260],
        [42.1850, 19.9050],
        [42.2630, 20.0240],
      ],
    },

    // 25. Fierzë (8/29)
    {
      type: "point",
      id: "fierze",
      placeId: "fierze",
      nameZh: "菲耶澤",
      name: "Fierzë",
      lat: 42.2630,
      lng: 20.0240,
      kind: "excursion",
      date: "8/29",
      label: {
        dx: -115,
        dy: -28,
        align: "end",
      },
    },

    // 26. Bus: Fierzë -> Valbona (8/29)
    {
      type: "journey",
      id: "fierze-to-valbona",
      from: "fierze",
      to: "valbona",
      mode: "road",
      date: "8/29",
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [42.2630, 20.0240],
        [42.3570, 20.0740],
        [42.4520, 19.8930],
      ],
    },

    // 27. Valbona (8/29)
    {
      type: "point",
      id: "valbona",
      placeId: "valbona",
      nameZh: "瓦爾博納",
      name: "Valbona",
      lat: 42.4520,
      lng: 19.8930,
      kind: "excursion",
      date: "8/29",
      label: {
        dx: -108,
        dy: -56,
        align: "end",
      },
    },

    // 28. Hike: Valbona -> Theth (8/29, Valbona Pass in the Albanian Alps)
    {
      type: "journey",
      id: "valbona-to-theth",
      from: "valbona",
      to: "theth",
      mode: "walk",
      date: "8/29",
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [42.4520, 19.8930],
        [42.4110, 19.8160],
        [42.3958, 19.7744],
      ],
    },

    // 29. Theth (overnight 8/29)
    {
      type: "point",
      id: "theth",
      placeId: "theth",
      nameZh: "泰思",
      name: "Theth",
      lat: 42.3958,
      lng: 19.7744,
      kind: "overnight",
      date: "8/29-30",
      nights: 1,
      label: {
        dx: -101,
        dy: 26,
        align: "end",
      },
    },

    // 30. Bus: Theth -> Shkodër (8/30)
    {
      type: "journey",
      id: "theth-to-shkoder",
      from: "theth",
      to: "shkoder",
      mode: "road",
      date: "8/30",
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [42.3958, 19.7744],
        [42.2120, 19.5140],
        [42.0693, 19.5033],
      ],
    },

    // 31. Shkodër (8/30)
    {
      type: "point",
      id: "shkoder",
      placeId: "shkoder",
      nameZh: "斯庫台",
      name: "Shkodër",
      lat: 42.0693,
      lng: 19.5033,
      kind: "excursion",
      date: "8/30",
      label: {
        dx: -46,
        dy: 88,
        align: "end",
      },
    },

    // 32. Bus: Shkodër -> Tirana -> Durrës (8/30)
    {
      type: "journey",
      id: "shkoder-to-durres",
      from: "shkoder",
      to: "durres",
      mode: "road",
      date: "8/30",
      trackOffsetPx: 2.8,
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [42.0693, 19.5033],
        [41.7830, 19.6430],
        [41.3275, 19.8187],
        [41.3246, 19.4565],
      ],
    },

    // 33. Durrës (8/30 ferry port)
    {
      type: "point",
      id: "durres",
      placeId: "durres",
      nameZh: "都拉斯",
      name: "Durrës",
      lat: 41.3246,
      lng: 19.4565,
      kind: "excursion",
      date: "8/30",
      label: {
        dx: -24,
        dy: 84,
        align: "end",
      },
    },

    // 34. Overnight ferry: Durrës -> Bari (8/30-31, Adriatic Sea)
    {
      type: "journey",
      id: "durres-to-bari",
      from: "durres",
      to: "bari",
      mode: "boat",
      date: "8/30-31",
      labelText: "8/30-31",
      arrowAt: 0.50,
      label: {
        at: 0.50,
        dx: 0,
        dy: -18,
        align: "middle",
      },
      waypoints: [
        [41.3246, 19.4565],
        [41.2400, 18.1800],
        [41.1171, 16.8719],
      ],
    },

    // 35. Bari (8/31)
    {
      type: "point",
      id: "bari",
      placeId: "bari",
      nameZh: "巴里",
      name: "Bari",
      lat: 41.1171,
      lng: 16.8719,
      kind: "overnight",
      date: "8/31",
      label: {
        dx: -26,
        dy: 56,
        align: "end",
      },
    },

    // 36. Bus: Bari -> Naples (8/31, A16 across Apennines via Avellino)
    {
      type: "journey",
      id: "bari-to-naples",
      from: "bari",
      to: "naples",
      mode: "road",
      date: "8/31",
      arrowAt: 0.50,
      label: { show: false },
      waypoints: [
        [41.1171, 16.8719],
        [41.2240, 16.0650],
        [41.0520, 15.1400],
        [40.9140, 14.7900],
        [40.8518, 14.2681],
      ],
    },

    // 37. Naples (8/31)
    {
      type: "point",
      id: "naples",
      placeId: "naples",
      nameZh: "拿坡里",
      name: "Naples",
      lat: 40.8518,
      lng: 14.2681,
      kind: "overnight",
      date: "8/31",
      label: {
        dx: -48,
        dy: -40,
        align: "end",
      },
    },

    // 38. Train: Naples -> Salerno (8/31)
    {
      type: "journey",
      id: "naples-to-salerno",
      from: "naples",
      to: "salerno",
      mode: "train",
      date: "8/31",
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [40.8518, 14.2681],
        [40.7480, 14.5020],
        [40.6824, 14.7681],
      ],
    },

    // 39. Salerno (8/31)
    {
      type: "point",
      id: "salerno",
      placeId: "salerno",
      nameZh: "薩萊諾",
      name: "Salerno",
      lat: 40.6824,
      lng: 14.7681,
      kind: "overnight",
      date: "8/31",
      label: {
        dx: 24,
        dy: 78,
        align: "start",
      },
    },

    // 40. Ferry round trip: Salerno <-> Amalfi (8/31)
    {
      type: "journey",
      id: "salerno-amalfi",
      from: "salerno",
      to: "amalfi",
      mode: "boat",
      roundTrip: true,
      returnsTo: "salerno",
      date: "8/31",
      label: { show: false },
      waypoints: [
        [40.6824, 14.7681],
        [40.6333, 14.6029],
      ],
    },

    // 41. Amalfi (8/31 ferry excursion)
    {
      type: "point",
      id: "amalfi",
      placeId: "amalfi",
      nameZh: "阿瑪菲",
      name: "Amalfi",
      lat: 40.6333,
      lng: 14.6029,
      kind: "excursion",
      date: "8/31",
      label: {
        dx: -56,
        dy: 28,
        align: "end",
      },
    },

    // 42. Overnight train: Salerno -> Palermo (8/31-9/1, via Calabria, Strait of Messina & Cefalù)
    {
      type: "journey",
      id: "salerno-to-palermo",
      from: "salerno",
      to: "palermo",
      mode: "train",
      date: "8/31-9/1",
      labelText: "8/31-9/1",
      arrowAt: 0.44,
      label: {
        at: 0.44,
        dx: 22,
        dy: 4,
        align: "start",
      },
      waypoints: [
        [40.6824, 14.7681],
        [40.0720, 15.6300],
        [39.3650, 16.0360],
        [38.9200, 16.2500],
        [38.2200, 15.6360],
        [38.1938, 15.5540],
        [38.1510, 14.7450],
        [38.0390, 14.0220],
        [38.1157, 13.3615],
      ],
    },

    // 43. Palermo (9/1)
    {
      type: "point",
      id: "palermo",
      placeId: "palermo",
      nameZh: "巴勒摩",
      name: "Palermo",
      lat: 38.1157,
      lng: 13.3615,
      kind: "overnight",
      date: "9/1",
      label: {
        dx: 54,
        dy: -34,
        align: "start",
      },
    },

    // 44. Bus outbound: Palermo -> Trapani (9/1, solid bus line)
    {
      type: "journey",
      id: "palermo-to-trapani",
      from: "palermo",
      to: "trapani",
      mode: "road",
      date: "9/1",
      trackOffsetPx: 2.6,
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [38.1157, 13.3615],
        [38.0190, 12.9600],
        [38.0174, 12.5365],
      ],
    },

    // 45. Trapani (9/1 day trip)
    {
      type: "point",
      id: "trapani",
      placeId: "trapani",
      nameZh: "特拉帕尼",
      name: "Trapani",
      lat: 38.0174,
      lng: 12.5365,
      kind: "excursion",
      date: "9/1",
      label: {
        dx: -54,
        dy: -16,
        align: "end",
      },
    },

    // 46. Bus return: Trapani -> Palermo (9/1, solid bus line)
    {
      type: "journey",
      id: "trapani-to-palermo",
      from: "trapani",
      to: "palermo",
      mode: "road",
      date: "9/1",
      trackOffsetPx: 2.6,
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [38.0174, 12.5365],
        [38.0190, 12.9600],
        [38.1157, 13.3615],
      ],
    },

    // 47. Overnight ferry: Palermo -> Tunis (9/1-2, Mediterranean Sea)
    {
      type: "journey",
      id: "palermo-to-tunis",
      from: "palermo",
      to: "tunis",
      mode: "boat",
      date: "9/1-2",
      labelText: "9/1-2",
      arrowAt: 0.48,
      label: {
        at: 0.48,
        dx: 22,
        dy: 8,
        align: "start",
      },
      waypoints: [
        [38.1157, 13.3615],
        [37.9500, 11.7500],
        [37.1800, 10.6500],
        [36.8065, 10.1815],
      ],
    },

    // 48. Tunis (9/2 arrival — merged with 9/5-7 stay)
    {
      type: "point",
      id: "tunis-arrival",
      placeId: "tunis",
      nameZh: "突尼斯",
      name: "Tunis",
      lat: 36.8065,
      lng: 10.1815,
      kind: "hub",
      date: "9/2",
      label: {
        dx: -56,
        dy: -16,
        align: "end",
        lines: ["9/2", "9/5-7 · 2 晚"],
      },
    },

    // 49. Train: Tunis -> Sousse (9/2, SNCFT main line)
    {
      type: "journey",
      id: "tunis-to-sousse",
      from: "tunis",
      to: "sousse",
      mode: "train",
      date: "9/2",
      arrowAt: 0.50,
      label: { show: false },
      waypoints: [
        [36.8065, 10.1815],
        [36.5650, 10.4880],
        [36.1350, 10.3820],
        [35.8256, 10.6369],
      ],
    },

    // 50. Sousse (overnight 9/2)
    {
      type: "point",
      id: "sousse",
      placeId: "sousse",
      nameZh: "蘇斯",
      name: "Sousse",
      lat: 35.8256,
      lng: 10.6369,
      kind: "overnight",
      date: "9/2-3",
      nights: 1,
      label: {
        dx: 62,
        dy: -26,
        align: "start",
      },
    },

    // 51. Train: Sousse -> Monastir (9/3, Metro du Sahel)
    {
      type: "journey",
      id: "sousse-to-monastir-train",
      from: "sousse",
      to: "monastir",
      mode: "train",
      date: "9/3",
      trackOffsetPx: -2.8,
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [35.8256, 10.6369],
        [35.7643, 10.8113],
      ],
    },

    // 52. Monastir (9/3)
    {
      type: "point",
      id: "monastir",
      placeId: "monastir",
      nameZh: "莫斯提爾",
      name: "Monastir",
      lat: 35.7643,
      lng: 10.8113,
      kind: "excursion",
      date: "9/3",
      label: {
        dx: 62,
        dy: 24,
        align: "start",
      },
    },

    // 53. Bus: Monastir -> Sousse -> Sfax (9/3)
    {
      type: "journey",
      id: "monastir-to-sfax",
      from: "monastir",
      to: "sfax",
      mode: "road",
      date: "9/3",
      trackOffsetPx: 3.0,
      arrowAt: 0.56,
      label: { show: false },
      waypoints: [
        [35.7643, 10.8113],
        [35.8256, 10.6369],
        [35.2960, 10.7070],
        [34.7406, 10.7603],
      ],
    },

    // 54. Sfax (9/3)
    {
      type: "point",
      id: "sfax",
      placeId: "sfax",
      nameZh: "斯法克斯",
      name: "Sfax",
      lat: 34.7406,
      lng: 10.7603,
      kind: "excursion",
      date: "9/3",
      label: {
        dx: 62,
        dy: 14,
        align: "start",
      },
    },

    // 55. Bus: Sfax -> Gabès (9/3)
    {
      type: "journey",
      id: "sfax-to-gabes",
      from: "sfax",
      to: "gabes",
      mode: "road",
      date: "9/3",
      arrowAt: 0.52,
      label: { show: false },
      waypoints: [
        [34.7406, 10.7603],
        [34.2500, 10.2200],
        [33.8815, 10.0982],
      ],
    },

    // 56. Gabès (9/3 & 9/4 transit)
    {
      type: "point",
      id: "gabes",
      placeId: "gabes",
      nameZh: "加貝斯",
      name: "Gabès",
      lat: 33.8815,
      lng: 10.0982,
      kind: "excursion",
      date: "9/3, 9/4",
      label: {
        dx: 92,
        dy: 10,
        align: "start",
      },
    },

    // 57. Bus: Gabès -> Matmata (9/3)
    {
      type: "journey",
      id: "gabes-to-matmata",
      from: "gabes",
      to: "matmata",
      mode: "road",
      date: "9/3",
      trackOffsetPx: 2.6,
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [33.8815, 10.0982],
        [33.5444, 9.9717],
      ],
    },

    // 58. Matmata (overnight 9/3)
    {
      type: "point",
      id: "matmata",
      placeId: "matmata",
      nameZh: "瑪特瑪他",
      name: "Matmata",
      lat: 33.5444,
      lng: 9.9717,
      kind: "overnight",
      date: "9/3-4",
      nights: 1,
      label: {
        dx: 96,
        dy: 44,
        align: "start",
      },
    },

    // 59. Bus: Matmata -> Gabès -> Tozeur (9/4, across Chott el Djerid)
    {
      type: "journey",
      id: "matmata-to-tozeur",
      from: "matmata",
      to: "tozeur",
      mode: "road",
      date: "9/4",
      labelText: "9/4",
      trackOffsetPx: 2.6,
      arrowAt: 0.58,
      label: {
        at: 0.58,
        dx: -4,
        dy: 26,
        align: "middle",
      },
      waypoints: [
        [33.5444, 9.9717],
        [33.8815, 10.0982],
        [33.7044, 8.9690],
        [33.8600, 8.4500],
        [33.9197, 8.1335],
      ],
    },

    // 60. Tozeur (overnight 9/4)
    {
      type: "point",
      id: "tozeur",
      placeId: "tozeur",
      nameZh: "吐澤",
      name: "Tozeur",
      lat: 33.9197,
      lng: 8.1335,
      kind: "overnight",
      date: "9/4-5",
      nights: 1,
      label: {
        dx: -54,
        dy: 10,
        align: "end",
      },
    },

    // 61. Bus: Tozeur -> Kairouan (9/5, via Gafsa & Sidi Bouzid)
    {
      type: "journey",
      id: "tozeur-to-kairouan",
      from: "tozeur",
      to: "kairouan",
      mode: "road",
      date: "9/5",
      labelText: "9/5",
      arrowAt: 0.48,
      label: {
        at: 0.48,
        dx: -20,
        dy: -8,
        align: "end",
      },
      waypoints: [
        [33.9197, 8.1335],
        [34.4250, 8.7842],
        [35.0382, 9.4849],
        [35.6781, 10.0963],
      ],
    },

    // 62. Kairouan (9/5)
    {
      type: "point",
      id: "kairouan",
      placeId: "kairouan",
      nameZh: "凱魯萬",
      name: "Kairouan",
      lat: 35.6781,
      lng: 10.0963,
      kind: "overnight",
      date: "9/5",
      label: {
        dx: -64,
        dy: 12,
        align: "end",
      },
    },

    // 63. Bus: Kairouan -> Tunis (9/5)
    {
      type: "journey",
      id: "kairouan-to-tunis",
      from: "kairouan",
      to: "tunis",
      mode: "road",
      date: "9/5",
      arrowAt: 0.50,
      label: { show: false },
      waypoints: [
        [35.6781, 10.0963],
        [36.3650, 10.0900],
        [36.8065, 10.1815],
      ],
    },

    // 64. Tunis stay (2 nights: 9/5 & 9/6, merged with arrival hub)
    {
      type: "point",
      id: "tunis-stay",
      placeId: "tunis",
      nameZh: "突尼斯",
      name: "Tunis",
      lat: 36.8065,
      lng: 10.1815,
      kind: "hub",
      date: "9/5-7",
      nights: 2,
    },

    // 65. Bus round trip: Tunis <-> Sidi Bou Said (9/7, solid bus line)
    {
      type: "journey",
      id: "tunis-sidi-bou-said",
      from: "tunis",
      to: "sidi-bou-said",
      mode: "road",
      date: "9/7",
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [36.8065, 10.1815],
        [36.8700, 10.3414],
      ],
    },

    // 66. Sidi Bou Said (9/7 day excursion)
    {
      type: "point",
      id: "sidi-bou-said",
      placeId: "sidi-bou-said",
      nameZh: "西迪布賽義德",
      name: "Sidi Bou Said",
      lat: 36.8700,
      lng: 10.3414,
      kind: "excursion",
      date: "9/7",
      label: {
        dx: 58,
        dy: -36,
        align: "start",
      },
    },
  ],
};
