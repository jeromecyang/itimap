/**
 * Travel Itinerary Data (2026 — Scotland Highlands & Isles)
 * ---------------------------------------------------------
 * Chronological sequence of alternating:
 *   point -> journey -> point -> journey -> ...
 *
 * Route colors (defined in shared/config.js):
 *   - train: warm terracotta (#C43E29)
 *   - road (bus / taxi): deep Andean teal (#1F5E6B)
 *   - boat (ferry / boat tour): lake cerulean dotted (#2B78A0)
 *   - walk (Quiraing hike): trail forest green dotted (#3E7A4A)
 *
 * Press "E" in the browser (or open ?edit=1) to drag labels or adjust map
 * framing interactively, then copy the updated layout right back here.
 */
window.ITIMAP_ITINERARY = {
  // Initial 16:9 framing covering Edinburgh/Glasgow up through Mull, Skye & Inverness
  mapView: {
    center: { lat: 56.78, lng: -4.85 },
    zoom: 8.05,
  },

  sequence: [
    // 1. Start in Edinburgh (7/22) — combined with 7/25-26 return stay
    {
      type: "point",
      id: "edinburgh-start",
      placeId: "edinburgh",
      nameZh: "愛丁堡",
      name: "Edinburgh",
      lat: 55.9520,
      lng: -3.1890,
      kind: "hub",
      date: "7/22",
      label: {
        dx: 58,
        dy: -6,
        align: "start",
        lines: ["7/22", "7/25-26 · 1 晚"],
      },
    },

    // 2. Train: Edinburgh -> Glasgow (7/22, Falkirk High main line)
    {
      type: "journey",
      id: "edinburgh-to-glasgow",
      from: "edinburgh",
      to: "glasgow",
      mode: "train",
      date: "7/22",
      labelText: "7/22",
      arrowAt: 0.50,
      label: {
        at: 0.50,
        dx: 0,
        dy: 26,
        align: "middle",
      },
      waypoints: [
        [55.9520, -3.1890],
        [55.9750, -3.6000],
        [55.9860, -3.7900],
        [55.9630, -4.0400],
        [55.8620, -4.2510],
      ],
    },

    // 3. Glasgow
    {
      type: "point",
      id: "glasgow",
      placeId: "glasgow",
      nameZh: "格拉斯哥",
      name: "Glasgow",
      lat: 55.8620,
      lng: -4.2510,
      kind: "overnight",
      date: "7/22",
      label: {
        dx: -54,
        dy: 28,
        align: "end",
      },
    },

    // 4. Train: Glasgow -> Oban (7/22, West Highland Line via Loch Lomond & Crianlarich)
    {
      type: "journey",
      id: "glasgow-to-oban",
      from: "glasgow",
      to: "oban",
      mode: "train",
      date: "7/22",
      labelText: "7/22",
      arrowAt: 0.48,
      label: {
        at: 0.48,
        dx: 20,
        dy: 4,
        align: "start",
      },
      waypoints: [
        [55.8620, -4.2510],
        [55.9460, -4.5650],
        [56.0130, -4.7320],
        [56.2030, -4.7250],
        [56.3000, -4.7220],
        [56.3910, -4.6180],
        [56.4330, -4.7150],
        [56.4020, -4.9830],
        [56.4310, -5.2360],
        [56.4530, -5.3880],
        [56.4150, -5.4710],
      ],
    },

    // 5. Oban (2 nights: 7/22 & 7/23)
    {
      type: "point",
      id: "oban",
      placeId: "oban",
      nameZh: "奧本",
      name: "Oban",
      lat: 56.4150,
      lng: -5.4710,
      kind: "overnight",
      date: "7/22-24",
      nights: 2,
      label: {
        dx: -36,
        dy: 84,
        align: "end",
      },
    },

    // 6. Ferry: Oban <-> Craignure (Isle of Mull, 7/23 round trip)
    {
      type: "journey",
      id: "oban-craignure-ferry",
      from: "oban",
      to: "craignure",
      mode: "boat",
      roundTrip: true,
      date: "7/23",
      label: { show: false },
      waypoints: [
        [56.4150, -5.4710],
        [56.4480, -5.5800],
        [56.4710, -5.7060],
      ],
    },

    // 7. Bus: Craignure <-> Fionnphort (A849 across Isle of Mull, 7/23 round trip)
    {
      type: "journey",
      id: "mull-bus",
      from: "craignure",
      to: "fionnphort",
      mode: "road",
      date: "7/23",
      labelText: "7/23",
      arrowAt: false,
      label: {
        at: 0.50,
        dx: -6,
        dy: -20,
        align: "middle",
      },
      waypoints: [
        [56.4710, -5.7060],
        [56.4400, -5.6750],
        [56.3850, -5.8800],
        [56.3540, -6.0200],
        [56.3220, -6.2350],
        [56.3250, -6.3660],
      ],
    },

    // 8. Boat loop: Fionnphort -> Staffa -> Iona -> Fionnphort (7/23)
    {
      type: "journey",
      id: "fionnphort-staffa-iona-boat",
      from: "fionnphort",
      to: "fionnphort",
      mode: "boat",
      roundTrip: true,
      date: "7/23",
      label: { show: false },
      waypoints: [
        [56.3250, -6.3660],
        [56.3820, -6.3520],
        [56.4350, -6.3410],
        [56.3880, -6.4120],
        [56.3320, -6.4100],
        [56.3250, -6.3660],
      ],
    },

    // 9. Staffa (7/23 boat excursion)
    {
      type: "point",
      id: "staffa",
      placeId: "staffa",
      nameZh: "斯塔法島",
      name: "Staffa",
      lat: 56.4350,
      lng: -6.3410,
      kind: "excursion",
      date: "7/23",
      label: {
        dx: -62,
        dy: -24,
        align: "end",
      },
    },

    // 10. Iona (7/23 boat excursion)
    {
      type: "point",
      id: "iona",
      placeId: "iona",
      nameZh: "愛奧那島",
      name: "Iona",
      lat: 56.3320,
      lng: -6.4100,
      kind: "excursion",
      date: "7/23",
      label: {
        dx: -56,
        dy: 26,
        align: "end",
      },
    },

    // 11. Bus: Oban -> Glencoe (7/24, A828 coastal road via Appin & Ballachulish)
    {
      type: "journey",
      id: "oban-to-glencoe",
      from: "oban",
      to: "glencoe",
      mode: "road",
      date: "7/24",
      labelText: "7/24",
      arrowAt: 0.54,
      label: {
        at: 0.52,
        dx: -20,
        dy: -6,
        align: "end",
      },
      waypoints: [
        [56.4150, -5.4710],
        [56.4560, -5.3880],
        [56.4930, -5.4050],
        [56.6070, -5.2950],
        [56.6820, -5.1900],
        [56.6830, -5.1020],
      ],
    },

    // 12. Glencoe
    {
      type: "point",
      id: "glencoe",
      placeId: "glencoe",
      nameZh: "格倫科",
      name: "Glencoe",
      lat: 56.6830,
      lng: -5.1020,
      kind: "overnight",
      date: "7/24",
      label: {
        dx: 62,
        dy: 22,
        align: "start",
      },
    },

    // 13. Bus: Glencoe -> Fort William (7/24, A82 along Loch Linnhe)
    {
      type: "journey",
      id: "glencoe-to-fort-william",
      from: "glencoe",
      to: "fort-william",
      mode: "road",
      date: "7/24",
      arrowAt: 0.55,
      label: { show: false },
      waypoints: [
        [56.6830, -5.1020],
        [56.7150, -5.2050],
        [56.7230, -5.2420],
        [56.7750, -5.1700],
        [56.8190, -5.1050],
      ],
    },

    // 14. Fort William
    {
      type: "point",
      id: "fort-william",
      placeId: "fort-william",
      nameZh: "威廉堡",
      name: "Fort William",
      lat: 56.8190,
      lng: -5.1050,
      kind: "overnight",
      date: "7/24",
      label: {
        dx: 62,
        dy: -6,
        align: "start",
      },
    },

    // 15. Train: Fort William -> Mallaig (7/24, West Highland Extension via Glenfinnan Viaduct)
    {
      type: "journey",
      id: "fort-william-to-mallaig",
      from: "fort-william",
      to: "mallaig",
      mode: "train",
      date: "7/24",
      labelText: "7/24",
      arrowAt: 0.50,
      label: {
        at: 0.50,
        dx: 0,
        dy: 26,
        align: "middle",
      },
      waypoints: [
        [56.8190, -5.1050],
        [56.8450, -5.1000],
        [56.8540, -5.3200],
        [56.8760, -5.4320],
        [56.8680, -5.6800],
        [56.9120, -5.8450],
        [56.9680, -5.8250],
        [57.0060, -5.8290],
      ],
    },

    // 16. Mallaig
    {
      type: "point",
      id: "mallaig",
      placeId: "mallaig",
      nameZh: "馬萊格",
      name: "Mallaig",
      lat: 57.0060,
      lng: -5.8290,
      kind: "overnight",
      date: "7/24",
      label: {
        dx: -78,
        dy: 4,
        align: "end",
      },
    },

    // 17. Ferry: Mallaig -> Armadale (Skye, 7/24 across Sound of Sleat)
    {
      type: "journey",
      id: "mallaig-to-armadale",
      from: "mallaig",
      to: "armadale",
      mode: "boat",
      date: "7/24",
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [57.0060, -5.8290],
        [57.0650, -5.8990],
      ],
    },

    // 18. Taxi: Armadale -> Portree (7/24, A851 -> A87 via Broadford & Sligachan)
    {
      type: "journey",
      id: "armadale-to-portree",
      from: "armadale",
      to: "portree",
      mode: "road",
      date: "7/24",
      trackOffsetPx: -3.6,
      arrowAt: 0.55,
      label: { show: false },
      waypoints: [
        [57.0650, -5.8990],
        [57.1480, -5.8050],
        [57.2430, -5.9080],
        [57.2850, -6.0400],
        [57.2920, -6.1780],
        [57.4120, -6.1960],
      ],
    },

    // 19. Portree (7/24 transit & 7/25 transfer)
    {
      type: "point",
      id: "portree",
      placeId: "portree",
      nameZh: "波特里",
      name: "Portree",
      lat: 57.4120,
      lng: -6.1960,
      kind: "overnight",
      date: "7/24, 7/25",
      label: {
        dx: -84,
        dy: 6,
        align: "end",
      },
    },

    // 20. Bus: Portree -> Uig (7/24, A87 across Trotternish)
    {
      type: "journey",
      id: "portree-to-uig",
      from: "portree",
      to: "uig",
      mode: "road",
      date: "7/24",
      arrowAt: 0.52,
      label: { show: false },
      waypoints: [
        [57.4120, -6.1960],
        [57.4480, -6.2880],
        [57.4880, -6.3180],
        [57.5880, -6.3570],
      ],
    },

    // 21. Uig (overnight 7/24)
    {
      type: "point",
      id: "uig",
      placeId: "uig",
      nameZh: "烏伊格",
      name: "Uig",
      lat: 57.5880,
      lng: -6.3570,
      kind: "overnight",
      date: "7/24-25",
      nights: 1,
      label: {
        dx: -56,
        dy: -8,
        align: "end",
      },
    },

    // 22. Walk: Uig -> Quiraing -> Flodigarry (7/25)
    {
      type: "journey",
      id: "uig-quiraing-flodigarry-walk",
      from: "uig",
      to: "flodigarry",
      mode: "walk",
      date: "7/25",
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [57.5880, -6.3570],
        [57.6240, -6.3050],
        [57.6440, -6.2650],
        [57.6670, -6.2050],
      ],
    },

    // 23. Quiraing (7/25 hike highlight)
    {
      type: "point",
      id: "quiraing",
      placeId: "quiraing",
      nameZh: "奎雷恩山脊",
      name: "Quiraing",
      lat: 57.6440,
      lng: -6.2650,
      kind: "excursion",
      date: "7/25",
      label: {
        dx: 62,
        dy: -24,
        align: "start",
      },
    },

    // 24. Bus: Flodigarry -> Portree (7/25, A855 east coast via Staffin & Old Man of Storr)
    {
      type: "journey",
      id: "flodigarry-to-portree",
      from: "flodigarry",
      to: "portree",
      mode: "road",
      date: "7/25",
      arrowAt: 0.55,
      label: { show: false },
      waypoints: [
        [57.6670, -6.2050],
        [57.6340, -6.2150],
        [57.5070, -6.1750],
        [57.4120, -6.1960],
      ],
    },

    // 25. Bus: Portree -> Eilean Donan Castle (7/25, A87 via Broadford & Skye Bridge)
    {
      type: "journey",
      id: "portree-to-eilean-donan",
      from: "portree",
      to: "eilean-donan",
      mode: "road",
      date: "7/25",
      trackOffsetPx: -3.6,
      arrowAt: 0.62,
      label: { show: false },
      waypoints: [
        [57.4120, -6.1960],
        [57.2920, -6.1780],
        [57.2850, -6.0400],
        [57.2430, -5.9080],
        [57.2790, -5.7400],
        [57.2800, -5.7130],
        [57.2740, -5.5160],
      ],
    },

    // 26. Eilean Donan Castle
    {
      type: "point",
      id: "eilean-donan",
      placeId: "eilean-donan",
      nameZh: "愛蓮朵娜城堡",
      name: "Eilean Donan Castle",
      lat: 57.2740,
      lng: -5.5160,
      kind: "excursion",
      date: "7/25",
      label: {
        dx: 56,
        dy: 28,
        align: "start",
      },
    },

    // 27. Bus: Eilean Donan Castle -> Kyle of Lochalsh (7/25 return west along Loch Alsh)
    {
      type: "journey",
      id: "eilean-donan-to-kyle",
      from: "eilean-donan",
      to: "kyle-of-lochalsh",
      mode: "road",
      date: "7/25",
      trackOffsetPx: 3.4,
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [57.2740, -5.5160],
        [57.2840, -5.6200],
        [57.2800, -5.7130],
      ],
    },

    // 28. Kyle of Lochalsh
    {
      type: "point",
      id: "kyle-of-lochalsh",
      placeId: "kyle-of-lochalsh",
      nameZh: "洛哈什凱爾",
      name: "Kyle of Lochalsh",
      lat: 57.2800,
      lng: -5.7130,
      kind: "overnight",
      date: "7/25",
      label: {
        dx: 48,
        dy: 90,
        align: "start",
      },
    },

    // 29. Train: Kyle of Lochalsh -> Inverness (7/25, Kyle Line via Plockton, Strathcarron & Dingwall)
    {
      type: "journey",
      id: "kyle-to-inverness",
      from: "kyle-of-lochalsh",
      to: "inverness",
      mode: "train",
      date: "7/25",
      labelText: "7/25",
      arrowAt: 0.52,
      label: {
        at: 0.52,
        dx: 0,
        dy: -20,
        align: "middle",
      },
      waypoints: [
        [57.2800, -5.7130],
        [57.3360, -5.6500],
        [57.3560, -5.5550],
        [57.4200, -5.4320],
        [57.5790, -5.0720],
        [57.6060, -4.6960],
        [57.5960, -4.4260],
        [57.4840, -4.4620],
        [57.4780, -4.2250],
      ],
    },

    // 30. Inverness
    {
      type: "point",
      id: "inverness",
      placeId: "inverness",
      nameZh: "印威內斯",
      name: "Inverness",
      lat: 57.4780,
      lng: -4.2250,
      kind: "overnight",
      date: "7/25",
      label: {
        dx: 58,
        dy: -16,
        align: "start",
      },
    },

    // 31. Train: Inverness -> Edinburgh (7/25, Highland Main Line via Aviemore, Pitlochry, Perth & Forth Bridge)
    {
      type: "journey",
      id: "inverness-to-edinburgh",
      from: "inverness",
      to: "edinburgh",
      mode: "train",
      date: "7/25",
      labelText: "7/25",
      arrowAt: 0.52,
      label: {
        at: 0.52,
        dx: 24,
        dy: 0,
        align: "start",
      },
      waypoints: [
        [57.4780, -4.2250],
        [57.2810, -3.8160],
        [57.1910, -3.8290],
        [57.0810, -4.0510],
        [56.9330, -4.2410],
        [56.7700, -3.8450],
        [56.7030, -3.7350],
        [56.5550, -3.5900],
        [56.3920, -3.4380],
        [56.1120, -3.1670],
        [56.0000, -3.3880],
        [55.9520, -3.1890],
      ],
    },

    // 32. Return & Overnight in Edinburgh (merged with starting hub)
    {
      type: "point",
      id: "edinburgh-end",
      placeId: "edinburgh",
      nameZh: "愛丁堡",
      name: "Edinburgh",
      lat: 55.9520,
      lng: -3.1890,
      kind: "hub",
      date: "7/25-26",
      nights: 1,
    },
  ],
};
