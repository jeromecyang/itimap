/**
 * Travel Itinerary Data (2026 — London, Netherlands & Munich)
 * -----------------------------------------------------------
 * Chronological sequence of alternating:
 *   point -> journey -> point -> journey -> ...
 *
 * Route colors (defined in shared/config.js):
 *   - train: warm terracotta (#C43E29)
 *   - boat (North Sea overnight ferry): lake cerulean dotted (#2B78A0)
 *
 * Press "E" in the browser (or open ?edit=1) to drag labels or adjust map
 * framing interactively, then copy the updated layout right back here.
 */
window.ITIMAP_ITINERARY = {
  // Initial 16:9 framing spanning London across the North Sea & Netherlands down to Munich
  mapView: {
    center: { lat: 50.55, lng: 5.75 },
    zoom: 6.95,
  },

  sequence: [
    // 1. London (11/6)
    {
      type: "point",
      id: "london",
      placeId: "london",
      nameZh: "倫敦",
      name: "London",
      lat: 51.5180,
      lng: -0.0810,
      kind: "hub",
      date: "11/6",
      label: {
        dx: -46,
        dy: 12,
        align: "end",
      },
    },

    // 2. Train: London -> Harwich (11/6, Great Eastern Main Line)
    {
      type: "journey",
      id: "london-to-harwich",
      from: "london",
      to: "harwich",
      mode: "train",
      date: "11/6",
      labelText: "11/6",
      arrowAt: 0.50,
      label: {
        at: 0.52,
        dx: 12,
        dy: 26,
        align: "start",
      },
      waypoints: [
        [51.5180, -0.0810],
        [51.6310, 0.3300],
        [51.7360, 0.4690],
        [51.9010, 0.8930],
        [51.9500, 1.0530],
        [51.9460, 1.2530],
      ],
    },

    // 3. Harwich (11/6 ferry port)
    {
      type: "point",
      id: "harwich",
      placeId: "harwich",
      nameZh: "哈里奇",
      name: "Harwich",
      lat: 51.9460,
      lng: 1.2530,
      kind: "overnight",
      date: "11/6",
      label: {
        dx: -36,
        dy: -48,
        align: "end",
      },
    },

    // 4. Overnight ferry: Harwich -> Hook of Holland (11/6-7, North Sea)
    {
      type: "journey",
      id: "harwich-to-hook-of-holland",
      from: "harwich",
      to: "hook-of-holland",
      mode: "boat",
      date: "11/6-7",
      labelText: "11/6-7",
      arrowAt: 0.50,
      label: {
        at: 0.48,
        dx: 0,
        dy: -18,
        align: "middle",
      },
      waypoints: [
        [51.9460, 1.2530],
        [51.9950, 2.7000],
        [51.9760, 4.1290],
      ],
    },

    // 5. Hook of Holland (11/7)
    {
      type: "point",
      id: "hook-of-holland",
      placeId: "hook-of-holland",
      nameZh: "荷蘭角港",
      name: "Hook of Holland",
      lat: 51.9760,
      lng: 4.1290,
      kind: "overnight",
      date: "11/7",
      label: {
        dx: -64,
        dy: 46,
        align: "end",
      },
    },

    // 6. Train: Hook of Holland -> Rotterdam (11/7, Hoekse Lijn)
    {
      type: "journey",
      id: "hook-to-rotterdam",
      from: "hook-of-holland",
      to: "rotterdam",
      mode: "train",
      date: "11/7",
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [51.9760, 4.1290],
        [51.9170, 4.2500],
        [51.9210, 4.4090],
        [51.9240, 4.4690],
      ],
    },

    // 7. Rotterdam (11/7)
    {
      type: "point",
      id: "rotterdam",
      placeId: "rotterdam",
      nameZh: "鹿特丹",
      name: "Rotterdam",
      lat: 51.9240,
      lng: 4.4690,
      kind: "overnight",
      date: "11/7",
      label: {
        dx: -26,
        dy: 112,
        align: "end",
      },
    },

    // 8. Train: Rotterdam -> Hoofddorp (11/7, via Delft, Den Haag & Leiden)
    {
      type: "journey",
      id: "rotterdam-to-hoofddorp",
      from: "rotterdam",
      to: "hoofddorp",
      mode: "train",
      date: "11/7",
      arrowAt: 0.52,
      label: { show: false },
      waypoints: [
        [51.9240, 4.4690],
        [52.0070, 4.3560],
        [52.0800, 4.3240],
        [52.1660, 4.4820],
        [52.3030, 4.6960],
      ],
    },

    // 9. Hoofddorp (2 nights: 11/7 & 11/8)
    {
      type: "point",
      id: "hoofddorp",
      placeId: "hoofddorp",
      nameZh: "霍夫多普",
      name: "Hoofddorp",
      lat: 52.3030,
      lng: 4.6960,
      kind: "overnight",
      date: "11/7-9",
      nights: 2,
      label: {
        dx: -120,
        dy: -24,
        align: "end",
      },
    },

    // 10. Train round trip: Hoofddorp <-> Utrecht (11/7, via Schiphol & Breukelen)
    {
      type: "journey",
      id: "hoofddorp-utrecht",
      from: "hoofddorp",
      to: "utrecht",
      mode: "train",
      date: "11/7",
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [52.3030, 4.6960],
        [52.3100, 4.7620],
        [52.3120, 4.9470],
        [52.1710, 4.9900],
        [52.0890, 5.1100],
      ],
    },

    // 11. Utrecht (11/7 day trip)
    {
      type: "point",
      id: "utrecht",
      placeId: "utrecht",
      nameZh: "烏特勒支",
      name: "Utrecht",
      lat: 52.0890,
      lng: 5.1100,
      kind: "overnight",
      date: "11/7",
      label: {
        dx: 124,
        dy: 4,
        align: "start",
      },
    },

    // 12. Train: Hoofddorp -> Hoorn -> Enkhuizen (11/8, via Sloterdijk, Zaandam & Purmerend)
    {
      type: "journey",
      id: "hoofddorp-to-enkhuizen",
      from: "hoofddorp",
      to: "enkhuizen",
      mode: "train",
      date: "11/8",
      trackOffsetPx: -2.8,
      arrowAt: 0.48,
      label: { show: false },
      waypoints: [
        [52.3030, 4.6960],
        [52.3890, 4.8380],
        [52.4390, 4.8130],
        [52.5030, 4.9540],
        [52.6450, 5.0550],
        [52.6990, 5.2870],
      ],
    },

    // 13. Hoorn (11/8)
    {
      type: "point",
      id: "hoorn",
      placeId: "hoorn",
      nameZh: "荷恩",
      name: "Hoorn",
      lat: 52.6450,
      lng: 5.0550,
      kind: "overnight",
      date: "11/8",
      label: {
        dx: -102,
        dy: -54,
        align: "end",
      },
    },

    // 14. Enkhuizen (11/8)
    {
      type: "point",
      id: "enkhuizen",
      placeId: "enkhuizen",
      nameZh: "恩克赫伊森",
      name: "Enkhuizen",
      lat: 52.6990,
      lng: 5.2870,
      kind: "overnight",
      date: "11/8",
      label: {
        dx: 68,
        dy: -58,
        align: "start",
      },
    },

    // 15. Train: Enkhuizen -> Amsterdam -> Hoofddorp (11/8 return via Hoorn & Amsterdam Centraal)
    {
      type: "journey",
      id: "enkhuizen-to-amsterdam-hoofddorp",
      from: "enkhuizen",
      to: "hoofddorp",
      mode: "train",
      date: "11/8",
      trackOffsetPx: -2.8,
      arrowAt: false,
      label: { show: false },
      waypoints: [
        [52.6990, 5.2870],
        [52.6450, 5.0550],
        [52.5030, 4.9540],
        [52.3790, 4.9000],
        [52.3100, 4.7620],
        [52.3030, 4.6960],
      ],
    },

    // 16. Amsterdam (11/8 & 11/9)
    {
      type: "point",
      id: "amsterdam",
      placeId: "amsterdam",
      nameZh: "阿姆斯特丹",
      name: "Amsterdam",
      lat: 52.3790,
      lng: 4.9000,
      kind: "overnight",
      date: "11/8, 11/9",
      label: {
        dx: 116,
        dy: -32,
        align: "start",
      },
    },

    // 17. Overnight train: Amsterdam -> Munich (11/9-10, ÖBB Nightjet via Utrecht, Arnhem, Cologne, Frankfurt, Würzburg & Nuremberg)
    {
      type: "journey",
      id: "amsterdam-to-munich",
      from: "amsterdam",
      to: "munich",
      mode: "train",
      date: "11/9-10",
      labelText: "11/9-10",
      arrowAt: 0.50,
      label: {
        at: 0.50,
        dx: -24,
        dy: 14,
        align: "end",
      },
      waypoints: [
        [52.3790, 4.9000],
        [52.0890, 5.1100],
        [51.9850, 5.9000],
        [51.8350, 6.2560],
        [51.4300, 6.7760],
        [51.2200, 6.7940],
        [50.9430, 6.9590],
        [50.3510, 7.5890],
        [50.0010, 8.2590],
        [50.0990, 8.6860],
        [49.8020, 9.9360],
        [49.4460, 11.0820],
        [48.3650, 10.8860],
        [48.1400, 11.5580],
      ],
    },

    // 18. Munich (11/10)
    {
      type: "point",
      id: "munich",
      placeId: "munich",
      nameZh: "慕尼黑",
      name: "Munich",
      lat: 48.1400,
      lng: 11.5580,
      kind: "hub",
      date: "11/10",
      label: {
        dx: 54,
        dy: -16,
        align: "start",
      },
    },

    // 19. Train round trip: Munich <-> Starnberg (11/10, S-Bahn S6)
    {
      type: "journey",
      id: "munich-starnberg",
      from: "munich",
      to: "starnberg",
      mode: "train",
      roundTrip: true,
      returnsTo: "munich",
      date: "11/10",
      label: { show: false },
      waypoints: [
        [48.1400, 11.5580],
        [48.0670, 11.3780],
        [47.9970, 11.3410],
      ],
    },

    // 20. Starnberg (11/10 day excursion)
    {
      type: "point",
      id: "starnberg",
      placeId: "starnberg",
      nameZh: "施塔恩貝格",
      name: "Starnberg",
      lat: 47.9970,
      lng: 11.3410,
      kind: "excursion",
      date: "11/10",
      label: {
        dx: -54,
        dy: 18,
        align: "end",
      },
    },
  ],
};
