/**
 * Travel Itinerary Data (2025 — Brazil)
 * -------------------------------------
 * Chronological sequence of alternating:
 *   point -> journey -> point -> journey -> ...
 *
 * Route colors (defined in shared/config.js):
 *   - train: warm terracotta (#C43E29)
 *   - road (bus / van): deep Andean teal (#1F5E6B)
 *   - boat (Amazon River overnight boat): lake cerulean dotted (#2B78A0)
 *   - flight: muted slate dashed curved arcs (#6E6A63)
 *
 * Press "E" in the browser (or open ?edit=1) to drag labels or adjust map
 * framing interactively, then copy the updated layout right back here.
 */
window.ITIMAP_ITINERARY = {
  // Initial 16:9 framing spanning Macapá (Equator) down to São Paulo & Recife
  mapView: {
    center: { lat: -11.9, lng: -43.0 },
    zoom: 5.25,
  },

  sequence: [
    // 1. São Paulo (3/2 start — merged with 3/14-15 return stay)
    {
      type: "point",
      id: "sao-paulo-start",
      placeId: "sao-paulo",
      nameZh: "聖保羅",
      name: "São Paulo",
      lat: -23.5505,
      lng: -46.6333,
      kind: "hub",
      date: "3/2",
      label: {
        dx: -56,
        dy: 14,
        align: "end",
        lines: ["3/2", "3/14-15 · 1 晚"],
      },
    },

    // 2. Flight: São Paulo -> Salvador (3/2)
    {
      type: "journey",
      id: "saopaulo-to-salvador",
      from: "sao-paulo",
      to: "salvador",
      mode: "flight",
      date: "3/2",
      labelText: "3/2",
      curve: 0.14,
      arrowAt: 0.56,
      label: {
        at: 0.56,
        dx: 22,
        dy: 8,
        align: "start",
      },
      waypoints: [
        [-23.5505, -46.6333],
        [-12.9714, -38.5014],
      ],
    },

    // 3. Salvador (3/2)
    {
      type: "point",
      id: "salvador",
      placeId: "salvador",
      nameZh: "薩爾瓦多",
      name: "Salvador",
      lat: -12.9714,
      lng: -38.5014,
      kind: "overnight",
      date: "3/2",
      label: {
        dx: 56,
        dy: 12,
        align: "start",
      },
    },

    // 4. Overnight bus: Salvador -> Recife (3/2-3, BR-101 coastal corridor via Aracaju & Maceió)
    {
      type: "journey",
      id: "salvador-to-recife",
      from: "salvador",
      to: "recife",
      mode: "road",
      date: "3/2-3",
      labelText: "3/2-3",
      arrowAt: 0.50,
      label: {
        at: 0.50,
        dx: 22,
        dy: 8,
        align: "start",
      },
      waypoints: [
        [-12.9714, -38.5014],
        [-12.2546, -38.9647],
        [-10.9472, -37.0731],
        [-9.6658, -35.7353],
        [-8.0578, -34.8829],
      ],
    },

    // 5. Recife (overnight 3/3)
    {
      type: "point",
      id: "recife",
      placeId: "recife",
      nameZh: "累西腓",
      name: "Recife",
      lat: -8.0578,
      lng: -34.8829,
      kind: "overnight",
      date: "3/3-4",
      nights: 1,
      label: {
        dx: 54,
        dy: 20,
        align: "start",
      },
    },

    // 6. Round trip: Recife <-> Olinda (3/3)
    {
      type: "journey",
      id: "recife-olinda",
      from: "recife",
      to: "olinda",
      mode: "road",
      roundTrip: true,
      returnsTo: "recife",
      date: "3/3",
      label: { show: false },
      waypoints: [
        [-8.0578, -34.8829],
        [-8.0089, -34.8553],
      ],
    },

    // 7. Olinda (3/3 day trip)
    {
      type: "point",
      id: "olinda",
      placeId: "olinda",
      nameZh: "奧林達",
      name: "Olinda",
      lat: -8.0089,
      lng: -34.8553,
      kind: "excursion",
      date: "3/3",
      label: {
        dx: 54,
        dy: -36,
        align: "start",
      },
    },

    // 8. Overnight flight leg 1: Recife -> Belo Horizonte (3/4)
    {
      type: "journey",
      id: "recife-to-bh",
      from: "recife",
      to: "belo-horizonte",
      mode: "flight",
      date: "3/4",
      labelText: "3/4",
      curve: 0.12,
      arrowAt: 0.44,
      label: {
        at: 0.44,
        dx: -18,
        dy: -10,
        align: "end",
      },
      waypoints: [
        [-8.0578, -34.8829],
        [-19.9167, -43.9345],
      ],
    },

    // 9. Belo Horizonte (3/4 layover — merged with 3/9-11 stay)
    {
      type: "point",
      id: "belo-horizonte-transit",
      placeId: "belo-horizonte",
      nameZh: "貝洛奧里藏特",
      name: "Belo Horizonte",
      lat: -19.9167,
      lng: -43.9345,
      kind: "overnight",
      date: "3/4",
      label: {
        dx: -68,
        dy: -6,
        align: "end",
        lines: ["3/4", "3/9-11 · 2 晚"],
      },
    },

    // 10. Overnight flight leg 2: Belo Horizonte -> São Luís (3/4-5)
    {
      type: "journey",
      id: "bh-to-saoluis",
      from: "belo-horizonte",
      to: "sao-luis",
      mode: "flight",
      date: "3/4-5",
      labelText: "3/4-5",
      curve: -0.10,
      arrowAt: 0.56,
      label: {
        at: 0.56,
        dx: -20,
        dy: -2,
        align: "end",
      },
      waypoints: [
        [-19.9167, -43.9345],
        [-2.5307, -44.3068],
      ],
    },

    // 11. São Luís (3/5 & 3/6)
    {
      type: "point",
      id: "sao-luis",
      placeId: "sao-luis",
      nameZh: "聖路易斯",
      name: "São Luís",
      lat: -2.5307,
      lng: -44.3068,
      kind: "overnight",
      date: "3/5, 3/6",
      label: {
        dx: 56,
        dy: -56,
        align: "start",
      },
    },

    // 12. Van: São Luís -> Barreirinhas (3/5, MA-402 via Rosário & Morros)
    {
      type: "journey",
      id: "saoluis-to-barreirinhas",
      from: "sao-luis",
      to: "barreirinhas",
      mode: "road",
      date: "3/5",
      trackOffsetPx: 2.8,
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [-2.5307, -44.3068],
        [-2.9360, -44.2360],
        [-2.8630, -44.0380],
        [-2.7470, -42.8260],
      ],
    },

    // 13. Barreirinhas (Lençóis Maranhenses gateway, overnight 3/5)
    {
      type: "point",
      id: "barreirinhas",
      placeId: "barreirinhas",
      nameZh: "巴雷里尼亞斯",
      name: "Barreirinhas",
      lat: -2.7470,
      lng: -42.8260,
      kind: "overnight",
      date: "3/5-6",
      nights: 1,
      label: {
        dx: 62,
        dy: 8,
        align: "start",
      },
    },

    // 14. Return van: Barreirinhas -> São Luís (3/6)
    {
      type: "journey",
      id: "barreirinhas-to-saoluis",
      from: "barreirinhas",
      to: "sao-luis",
      mode: "road",
      date: "3/6",
      trackOffsetPx: 2.8,
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [-2.7470, -42.8260],
        [-2.8630, -44.0380],
        [-2.9360, -44.2360],
        [-2.5307, -44.3068],
      ],
    },

    // 15. Overnight bus: São Luís -> Belém (3/6-7, BR-135 -> BR-316 via Santa Inês & Capanema)
    {
      type: "journey",
      id: "saoluis-to-belem",
      from: "sao-luis",
      to: "belem",
      mode: "road",
      date: "3/6-7",
      labelText: "3/6-7",
      arrowAt: 0.50,
      label: {
        at: 0.50,
        dx: 0,
        dy: 26,
        align: "middle",
      },
      waypoints: [
        [-2.5307, -44.3068],
        [-3.6670, -45.3800],
        [-3.2750, -45.6560],
        [-1.9640, -46.8420],
        [-1.1960, -47.1810],
        [-1.2940, -47.9260],
        [-1.4558, -48.5044],
      ],
    },

    // 16. Belém (3/7)
    {
      type: "point",
      id: "belem",
      placeId: "belem",
      nameZh: "貝倫",
      name: "Belém",
      lat: -1.4558,
      lng: -48.5044,
      kind: "overnight",
      date: "3/7",
      label: {
        dx: 24,
        dy: -66,
        align: "start",
      },
    },

    // 17. Overnight boat: Belém -> Macapá (3/7-8, Amazon estuary via Breves Narrows / Ilha de Marajó)
    {
      type: "journey",
      id: "belem-to-macapa",
      from: "belem",
      to: "macapa",
      mode: "boat",
      date: "3/7-8",
      labelText: "3/7-8",
      arrowAt: 0.48,
      label: {
        at: 0.46,
        dx: -16,
        dy: 26,
        align: "end",
      },
      waypoints: [
        [-1.4558, -48.5044],
        [-1.6820, -49.4900],
        [-1.6850, -50.4800],
        [-0.9500, -50.9200],
        [-0.0580, -51.1810],
        [0.0349, -51.0694],
      ],
    },

    // 18. Macapá (3/8, Equator)
    {
      type: "point",
      id: "macapa",
      placeId: "macapa",
      nameZh: "馬卡帕",
      name: "Macapá",
      lat: 0.0349,
      lng: -51.0694,
      kind: "overnight",
      date: "3/8",
      label: {
        dx: -48,
        dy: -22,
        align: "end",
      },
    },

    // 19. Overnight flight: Macapá -> Brasília (3/8-9)
    {
      type: "journey",
      id: "macapa-to-brasilia",
      from: "macapa",
      to: "brasilia",
      mode: "flight",
      date: "3/8-9",
      labelText: "3/8-9",
      curve: 0.12,
      arrowAt: 0.50,
      label: {
        at: 0.50,
        dx: -22,
        dy: 4,
        align: "end",
      },
      waypoints: [
        [0.0349, -51.0694],
        [-15.7939, -47.8828],
      ],
    },

    // 20. Brasília (3/9)
    {
      type: "point",
      id: "brasilia",
      placeId: "brasilia",
      nameZh: "巴西利亞",
      name: "Brasília",
      lat: -15.7939,
      lng: -47.8828,
      kind: "overnight",
      date: "3/9",
      label: {
        dx: -56,
        dy: -6,
        align: "end",
      },
    },

    // 21. Flight: Brasília -> Belo Horizonte (3/9)
    {
      type: "journey",
      id: "brasilia-to-bh",
      from: "brasilia",
      to: "belo-horizonte",
      mode: "flight",
      date: "3/9",
      labelText: "3/9",
      curve: 0.14,
      arrowAt: 0.50,
      label: {
        at: 0.50,
        dx: -18,
        dy: 14,
        align: "end",
      },
      waypoints: [
        [-15.7939, -47.8828],
        [-19.9167, -43.9345],
      ],
    },

    // 22. Belo Horizonte stay (2 nights: 3/9 & 3/10, merged with 3/4 transit)
    {
      type: "point",
      id: "belo-horizonte-stay",
      placeId: "belo-horizonte",
      nameZh: "貝洛奧里藏特",
      name: "Belo Horizonte",
      lat: -19.9167,
      lng: -43.9345,
      kind: "overnight",
      date: "3/9-11",
      nights: 2,
    },

    // 23. Train: Belo Horizonte -> João Monlevade (3/11, EFVM Vitória–Minas Railway)
    {
      type: "journey",
      id: "bh-to-joao-monlevade-train",
      from: "belo-horizonte",
      to: "joao-monlevade",
      mode: "train",
      date: "3/11",
      trackOffsetPx: -3.2,
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [-19.9167, -43.9345],
        [-19.8850, -43.8060],
        [-19.8550, -43.5200],
        [-19.8104, -43.1736],
      ],
    },

    // 24. João Monlevade (3/11)
    {
      type: "point",
      id: "joao-monlevade",
      placeId: "joao-monlevade",
      nameZh: "若昂蒙利瓦德",
      name: "João Monlevade",
      lat: -19.8104,
      lng: -43.1736,
      kind: "excursion",
      date: "3/11",
      label: {
        dx: 64,
        dy: -18,
        align: "start",
      },
    },

    // 25. Return bus: João Monlevade -> Belo Horizonte (3/11, BR-381)
    {
      type: "journey",
      id: "joao-monlevade-to-bh-bus",
      from: "joao-monlevade",
      to: "belo-horizonte",
      mode: "road",
      date: "3/11",
      trackOffsetPx: -3.2,
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [-19.8104, -43.1736],
        [-19.8650, -43.5200],
        [-19.9167, -43.9345],
      ],
    },

    // 26. Flight: Belo Horizonte -> Rio de Janeiro (3/11)
    {
      type: "journey",
      id: "bh-to-rio",
      from: "belo-horizonte",
      to: "rio-de-janeiro",
      mode: "flight",
      date: "3/11",
      curve: -0.16,
      arrowAt: 0.54,
      label: { show: false },
      waypoints: [
        [-19.9167, -43.9345],
        [-22.9068, -43.1729],
      ],
    },

    // 27. Rio de Janeiro (2 nights: 3/11 & 3/12)
    {
      type: "point",
      id: "rio-de-janeiro",
      placeId: "rio-de-janeiro",
      nameZh: "里約熱內盧",
      name: "Rio de Janeiro",
      lat: -22.9068,
      lng: -43.1729,
      kind: "overnight",
      date: "3/11-13",
      nights: 2,
      label: {
        dx: 58,
        dy: 12,
        align: "start",
      },
    },

    // 28. Overnight bus: Rio de Janeiro -> São Paulo (3/13-14, BR-116 Via Dutra)
    {
      type: "journey",
      id: "rio-to-saopaulo",
      from: "rio-de-janeiro",
      to: "sao-paulo",
      mode: "road",
      date: "3/13-14",
      labelText: "3/13-14",
      arrowAt: 0.50,
      label: {
        at: 0.50,
        dx: 0,
        dy: 26,
        align: "middle",
      },
      waypoints: [
        [-22.9068, -43.1729],
        [-22.5230, -44.1040],
        [-22.4680, -44.4460],
        [-23.0200, -45.5560],
        [-23.1896, -45.8841],
        [-23.5505, -46.6333],
      ],
    },

    // 29. Return & Stay in São Paulo (overnight 3/14, merged with starting hub)
    {
      type: "point",
      id: "sao-paulo-end",
      placeId: "sao-paulo",
      nameZh: "聖保羅",
      name: "São Paulo",
      lat: -23.5505,
      lng: -46.6333,
      kind: "hub",
      date: "3/14-15",
      nights: 1,
    },
  ],
};
