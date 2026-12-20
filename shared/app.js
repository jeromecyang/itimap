(() => {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";
  const baseConfig = window.ITIMAP_CONFIG || {};
  const itinerary = window.ITIMAP_ITINERARY || { mapView: { center: { lat: 29.26, lng: 76.42 }, zoom: 7.35 }, sequence: [] };
  const overrides = itinerary.overrides || {};
  const config = {
    ...baseConfig,
    ...(overrides.mapTypeId !== undefined ? { mapTypeId: overrides.mapTypeId } : {}),
    ...(overrides.mapLanguage !== undefined ? { mapLanguage: overrides.mapLanguage } : {}),
    ...(overrides.basemapFilter !== undefined ? { basemapFilter: overrides.basemapFilter } : {}),
    canvas: { ...(baseConfig.canvas || {}), ...(overrides.canvas || {}) },
  };
  const mapStyle = overrides.mapStyle || window.ITIMAP_MAP_STYLE || [];

  const LOGICAL_W = (config.canvas && config.canvas.width) || 1600;
  const LOGICAL_H = (config.canvas && config.canvas.height) || 900;

  const params = new URLSearchParams(window.location.search);
  const localConfig = window.ITIMAP_LOCAL_CONFIG || {};
  const apiKey = (
    params.get("key") ||
    localConfig.GOOGLE_MAPS_API_KEY ||
    config.GOOGLE_MAPS_API_KEY ||
    ""
  ).trim();

  const stageEl = document.getElementById("map-stage");
  const mapEl = document.getElementById("map");
  const svgEl = document.getElementById("itinerary-overlay");
  const editBarEl = document.getElementById("edit-bar");
  const editCoordsEl = document.getElementById("edit-coords");
  const btnToggleTheme = document.getElementById("btn-toggle-theme");
  const btnCopyLayout = document.getElementById("btn-copy-layout");
  const btnExitEdit = document.getElementById("btn-exit-edit");

  svgEl.setAttribute("viewBox", `0 0 ${LOGICAL_W} ${LOGICAL_H}`);

  // Mutable working state (updated in Edit Mode)
  const state = {
    editMode: params.get("edit") === "1",
    themeName: params.get("theme") || overrides.themePreset || (config.theme && config.theme.preset) || "light",
    mapView: {
      center: { ...itinerary.mapView.center },
      zoom: itinerary.mapView.zoom,
    },
    usingGoogleMaps: false,
    gmap: null,
    overlayView: null,
    // Label offset overrides keyed by placeId or journey id
    labelOffsets: {},
  };

  function getPalette() {
    const themes = (config.theme && config.theme[state.themeName]) || config.theme.light;
    return themes;
  }

  function applyThemeCssVars() {
    const p = getPalette();
    document.documentElement.style.setProperty("--page-bg", p.pageBg);
    document.documentElement.style.setProperty("--fallback-map-bg", p.fallbackMapBg);
    if (mapEl) {
      mapEl.style.filter = config.basemapFilter && config.basemapFilter !== "none" ? config.basemapFilter : "";
    }
    if (btnToggleTheme) {
      btnToggleTheme.textContent = `Theme: ${state.themeName === "dark" ? "Dark" : "Light"}`;
    }
    if (state.gmap) {
      state.gmap.setOptions({ backgroundColor: p.fallbackMapBg });
    }
  }

  // ---------------------------------------------------------------------------
  // Spherical Web Mercator Projection (exact match to Google Maps)
  // ---------------------------------------------------------------------------
  function latLngToWorld(lat, lng) {
    const sinY = Math.sin((lat * Math.PI) / 180);
    const clampedSinY = Math.min(Math.max(sinY, -0.9999), 0.9999);
    const x = 0.5 + lng / 360;
    const y = 0.5 - Math.log((1 + clampedSinY) / (1 - clampedSinY)) / (4 * Math.PI);
    return { x, y };
  }

  function getEffectiveGoogleZoom() {
    const rect = stageEl.getBoundingClientRect();
    const scale = rect.width > 0 ? rect.width / LOGICAL_W : 1;
    return state.mapView.zoom + Math.log2(scale);
  }

  function projectLatLng(lat, lng) {
    // Use Google Maps OverlayView projection when active for exact pixel sync
    if (state.usingGoogleMaps && state.overlayView) {
      const projection = state.overlayView.getProjection();
      if (projection) {
        const pt = projection.fromLatLngToContainerPixel(new google.maps.LatLng(lat, lng));
        const rect = stageEl.getBoundingClientRect();
        if (pt && rect.width > 0 && rect.height > 0) {
          return {
            x: (pt.x / rect.width) * LOGICAL_W,
            y: (pt.y / rect.height) * LOGICAL_H,
          };
        }
      }
    }

    // Exact Web Mercator projection in logical 1600x900 space (fallback / pre-API-key mode)
    const worldSize = 256 * Math.pow(2, state.mapView.zoom);
    const centerW = latLngToWorld(state.mapView.center.lat, state.mapView.center.lng);
    const ptW = latLngToWorld(lat, lng);
    return {
      x: LOGICAL_W / 2 + (ptW.x - centerW.x) * worldSize,
      y: LOGICAL_H / 2 + (ptW.y - centerW.y) * worldSize,
    };
  }

  // ---------------------------------------------------------------------------
  // Geometry helpers: screen-space parallel track offset + Catmull-Rom splines
  // ---------------------------------------------------------------------------
  function applyTrackOffset(points, offsetPx) {
    if (!offsetPx || points.length < 2) return points;

    // Cumulative arc lengths for smooth endpoint tapering
    const cumLen = [0];
    for (let i = 1; i < points.length; i++) {
      const dx = points[i].x - points[i - 1].x;
      const dy = points[i].y - points[i - 1].y;
      cumLen.push(cumLen[i - 1] + Math.hypot(dx, dy));
    }
    const totalLen = cumLen[cumLen.length - 1];
    if (totalLen < 1) return points;

    const taperDist = Math.min(28, totalLen * 0.25);

    return points.map((pt, i) => {
      if (i === 0 || i === points.length - 1) return pt;

      const prev = points[i - 1];
      const next = points[i + 1];
      const tx = next.x - prev.x;
      const ty = next.y - prev.y;
      const len = Math.hypot(tx, ty) || 1;
      // Right-hand unit normal in screen coordinates
      const nx = -ty / len;
      const ny = tx / len;

      const distStart = cumLen[i];
      const distEnd = totalLen - cumLen[i];
      const tStart = Math.min(1, distStart / taperDist);
      const tEnd = Math.min(1, distEnd / taperDist);
      // Smoothstep easing
      const ease = (t) => t * t * (3 - 2 * t);
      const factor = Math.min(ease(tStart), ease(tEnd));

      return {
        x: pt.x + nx * offsetPx * factor,
        y: pt.y + ny * offsetPx * factor,
      };
    });
  }

  function buildSmoothPath(points, tension = 0.34) {
    if (!points.length) return "";
    if (points.length === 1) return `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
    if (points.length === 2) {
      return `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)} L ${points[1].x.toFixed(2)} ${points[1].y.toFixed(2)}`;
    }

    let d = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[Math.max(0, i - 1)];
      const p1 = points[i];
      const p2 = points[i + 1];
      const p3 = points[Math.min(points.length - 1, i + 2)];

      const cp1x = p1.x + ((p2.x - p0.x) / 6) * tension * 2;
      const cp1y = p1.y + ((p2.y - p0.y) / 6) * tension * 2;
      const cp2x = p2.x - ((p3.x - p1.x) / 6) * tension * 2;
      const cp2y = p2.y - ((p3.y - p1.y) / 6) * tension * 2;

      d += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
    }
    return d;
  }

  // ---------------------------------------------------------------------------
  // Data normalization from sequential point -> journey -> point -> ...
  // ---------------------------------------------------------------------------
  function extractPlacesAndJourneys(sequence) {
    const placeMap = new Map();
    const places = [];
    const journeys = [];

    for (const item of sequence) {
      if (item.type === "point") {
        const key = item.placeId || item.id;
        if (!placeMap.has(key)) {
          const entry = {
            placeId: key,
            nameZh: item.nameZh || "",
            name: item.name,
            lat: item.lat,
            lng: item.lng,
            kind: item.kind || "overnight",
            visits: [item],
            label: item.label ? { ...item.label } : { dx: 48, dy: 0, align: "start" },
            highlight: item.highlight || null,
          };
          placeMap.set(key, entry);
          places.push(entry);
        } else {
          const existing = placeMap.get(key);
          existing.visits.push(item);
          if (item.highlight && !existing.highlight) existing.highlight = item.highlight;
          if (item.label && !existing.label) existing.label = { ...item.label };
        }
      } else if (item.type === "journey") {
        journeys.push(item);
      }
    }

    return { places, journeys, placeMap };
  }

  // ---------------------------------------------------------------------------
  // SVG Element Builder
  // ---------------------------------------------------------------------------
  function svgElCreate(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v !== undefined && v !== null) el.setAttribute(k, String(v));
    }
    return el;
  }

  // Minimalist fallback graticule (only rendered when Google Maps API key is absent)
  function renderFallbackBasemap(container, palette) {
    const g = svgElCreate("g", { class: "layer-fallback-basemap" });
    g.appendChild(
      svgElCreate("rect", {
        x: 0,
        y: 0,
        width: LOGICAL_W,
        height: LOGICAL_H,
        fill: palette.fallbackMapBg,
      })
    );

    // Subtle 1-degree latitude & longitude graticule lines
    for (let lat = 24; lat <= 35; lat += 1) {
      const p1 = projectLatLng(lat, 68);
      const p2 = projectLatLng(lat, 85);
      if (p1.y >= -20 && p1.y <= LOGICAL_H + 20) {
        g.appendChild(
          svgElCreate("line", {
            x1: 0,
            y1: p1.y.toFixed(1),
            x2: LOGICAL_W,
            y2: p2.y.toFixed(1),
            stroke: palette.fallbackGrid,
            "stroke-width": 1,
          })
        );
      }
    }
    for (let lng = 69; lng <= 84; lng += 1) {
      const p1 = projectLatLng(35, lng);
      const p2 = projectLatLng(24, lng);
      if (p1.x >= -20 && p1.x <= LOGICAL_W + 20) {
        g.appendChild(
          svgElCreate("line", {
            x1: p1.x.toFixed(1),
            y1: 0,
            x2: p2.x.toFixed(1),
            y2: LOGICAL_H,
            stroke: palette.fallbackGrid,
            "stroke-width": 1,
          })
        );
      }
    }

    container.appendChild(g);
  }

  // Clean elbow leader line from marker edge to label anchor
  function buildElbowLeader(mx, my, lx, ly, align, markerRadius) {
    const dx = lx - mx;
    const dy = ly - my;
    const dist = Math.hypot(dx, dy);
    if (dist < markerRadius + 8) return null;

    // Shelf gap right before label text
    const shelfGap = 10;
    const endX = align === "end" ? lx + shelfGap : align === "start" ? lx - shelfGap : lx;
    const endY = ly - 7;

    const totalDx = endX - mx;
    const totalDy = endY - my;

    // Compute elbow point: diagonal first (capped at |dy|), then crisp horizontal shelf
    const signX = totalDx >= 0 ? 1 : -1;
    const absDx = Math.abs(totalDx);
    const absDy = Math.abs(totalDy);

    let elbowX;
    let elbowY;
    if (absDy < 6 || absDx < 18) {
      // Nearly horizontal or very short — direct line
      const len = Math.hypot(totalDx, totalDy) || 1;
      const startX = mx + (totalDx / len) * (markerRadius + 4);
      const startY = my + (totalDy / len) * (markerRadius + 4);
      return `M ${startX.toFixed(1)} ${startY.toFixed(1)} L ${endX.toFixed(1)} ${endY.toFixed(1)}`;
    } else {
      const diagRun = Math.min(absDy * 0.9, absDx * 0.55);
      elbowX = mx + signX * diagRun;
      elbowY = endY;

      const segLen = Math.hypot(elbowX - mx, elbowY - my) || 1;
      const startX = mx + ((elbowX - mx) / segLen) * (markerRadius + 4);
      const startY = my + ((elbowY - my) / segLen) * (markerRadius + 4);

      return `M ${startX.toFixed(1)} ${startY.toFixed(1)} L ${elbowX.toFixed(1)} ${elbowY.toFixed(1)} L ${endX.toFixed(1)} ${endY.toFixed(1)}`;
    }
  }

  // Minimal crescent glyph for overnight train micro-labels
  function createCrescentGlyph(cx, cy, color, halo) {
    const g = svgElCreate("g", {
      transform: `translate(${cx.toFixed(1)}, ${cy.toFixed(1)})`,
    });
    g.appendChild(
      svgElCreate("path", {
        d: "M 2.6 -4.1 A 4.4 4.4 0 1 0 2.6 4.1 A 3.4 3.4 0 1 1 2.6 -4.1 Z",
        fill: color,
        stroke: halo,
        "stroke-width": 2.4,
        "paint-order": "stroke",
      })
    );
    return g;
  }

  // ---------------------------------------------------------------------------
  // Main SVG Overlay Render
  // ---------------------------------------------------------------------------
  function renderSvgOverlay() {
    const palette = getPalette();
    const { places, journeys, placeMap } = extractPlacesAndJourneys(itinerary.sequence);

    svgEl.innerHTML = "";

    if (!state.usingGoogleMaps) {
      renderFallbackBasemap(svgEl, palette);
    }

    const layerCasings = svgElCreate("g", { class: "layer-route-casings" });
    const layerRoutes = svgElCreate("g", { class: "layer-routes" });
    const layerArrows = svgElCreate("g", { class: "layer-arrows" });
    const layerLeaders = svgElCreate("g", { class: "layer-leaders" });
    const layerMarkers = svgElCreate("g", { class: "layer-markers" });
    const layerLabels = svgElCreate("g", { class: "layer-labels" });

    svgEl.appendChild(layerCasings);
    svgEl.appendChild(layerRoutes);
    svgEl.appendChild(layerArrows);
    svgEl.appendChild(layerLeaders);
    svgEl.appendChild(layerMarkers);
    svgEl.appendChild(layerLabels);

    // 1. Render Journeys (casings, styled rail/road paths, directional chevrons, micro-labels)
    for (const journey of journeys) {
      let rawCoords = journey.waypoints;
      if (!rawCoords || rawCoords.length < 2) {
        const pFrom = placeMap.get(journey.from);
        const pTo = placeMap.get(journey.to);
        if (!pFrom || !pTo) continue;
        rawCoords = [
          [pFrom.lat, pFrom.lng],
          [pTo.lat, pTo.lng],
        ];
      }

      const projected = rawCoords.map(([lat, lng]) => projectLatLng(lat, lng));
      const offsetPts = applyTrackOffset(projected, journey.trackOffsetPx || 0);

      // Optional curved arc for direct 2-point legs (e.g., flights/ferries in future trips)
      let d;
      if (offsetPts.length === 2 && journey.curve) {
        const [a, b] = offsetPts;
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const cx = mx - dy * journey.curve;
        const cy = my + dx * journey.curve;
        d = `M ${a.x.toFixed(2)} ${a.y.toFixed(2)} Q ${cx.toFixed(2)} ${cy.toFixed(2)}, ${b.x.toFixed(2)} ${b.y.toFixed(2)}`;
      } else {
        d = buildSmoothPath(offsetPts, 0.34);
      }

      const mode = journey.mode || "train";
      const strokeColor = palette.routes[mode] || palette.routes.train;
      const isOvernight = mode === "overnightTrain" || journey.overnight;
      const isFlight = mode === "flight";
      const isBoat = mode === "boat";
      const isWalk = mode === "walk";
      const isExcursion = mode === "excursion" || journey.roundTrip;
      const strokeWidth = isExcursion || isBoat || isWalk ? 3.15 : isFlight ? 3.2 : 3.9;

      // Halo casing behind route for legibility on any basemap
      layerCasings.appendChild(
        svgElCreate("path", {
          d,
          fill: "none",
          stroke: palette.halo,
          "stroke-width": strokeWidth + 4.2,
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          opacity: 0.9,
        })
      );

      // Actual route stroke
      const routePath = svgElCreate("path", {
        d,
        fill: "none",
        stroke: strokeColor,
        "stroke-width": strokeWidth,
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "stroke-dasharray":
          isOvernight || isFlight
            ? "11 7.5"
            : isExcursion || isBoat || isWalk
            ? "3.4 5.6"
            : undefined,
      });
      layerRoutes.appendChild(routePath);

      const totalLen = routePath.getTotalLength();

      // Directional chevron along route
      if (!isExcursion && totalLen > 24 && journey.arrowAt !== false) {
        const frac = typeof journey.arrowAt === "number" ? journey.arrowAt : 0.5;
        const pos = routePath.getPointAtLength(totalLen * frac);
        const ahead = routePath.getPointAtLength(Math.min(totalLen, totalLen * frac + 2.5));
        const behind = routePath.getPointAtLength(Math.max(0, totalLen * frac - 2.5));
        const angleDeg = (Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180) / Math.PI;

        const arrowGroup = svgElCreate("g", {
          transform: `translate(${pos.x.toFixed(1)}, ${pos.y.toFixed(1)}) rotate(${angleDeg.toFixed(1)})`,
        });

        // Subtle halo under chevron
        arrowGroup.appendChild(
          svgElCreate("path", {
            d: "M -7.5 -5.8 L 3 0 L -7.5 5.8",
            fill: "none",
            stroke: palette.halo,
            "stroke-width": 6.6,
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
          })
        );
        arrowGroup.appendChild(
          svgElCreate("path", {
            d: "M -7.5 -5.8 L 3 0 L -7.5 5.8",
            fill: "none",
            stroke: strokeColor,
            "stroke-width": 3.3,
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
          })
        );
        layerArrows.appendChild(arrowGroup);
      }

      // Journey micro-label
      const jLabelCfg = journey.label || {};
      if (jLabelCfg.show !== false && journey.labelText && totalLen > 20) {
        const at = typeof jLabelCfg.at === "number" ? jLabelCfg.at : 0.5;
        const anchorPt = routePath.getPointAtLength(totalLen * at);
        const override = state.labelOffsets[`journey:${journey.id}`];
        const dx = override ? override.dx : jLabelCfg.dx || 0;
        const dy = override ? override.dy : jLabelCfg.dy || 0;
        const align = jLabelCfg.align || "middle";

        const lx = anchorPt.x + dx;
        const ly = anchorPt.y + dy;

        const labelGroup = svgElCreate("g", {
          class: "draggable-label",
          "data-drag-key": `journey:${journey.id}`,
          "data-anchor-x": anchorPt.x.toFixed(2),
          "data-anchor-y": anchorPt.y.toFixed(2),
        });

        // Subtle crescent icon for overnight trains
        let textX = lx;
        if (isOvernight) {
          if (align === "start") {
            labelGroup.appendChild(createCrescentGlyph(lx + 4, ly - 3.5, strokeColor, palette.halo));
            textX = lx + 15;
          } else if (align === "end") {
            labelGroup.appendChild(createCrescentGlyph(lx - 4, ly - 3.5, strokeColor, palette.halo));
            textX = lx - 15;
          }
        }

        const primaryText = svgElCreate("text", {
          x: textX.toFixed(1),
          y: ly.toFixed(1),
          "text-anchor": align,
          class: "label-journey",
          "font-size": 15,
          fill: strokeColor,
          stroke: palette.halo,
          "stroke-width": 5.2,
        });
        primaryText.textContent = journey.labelText;
        labelGroup.appendChild(primaryText);

        if (journey.subLabelText) {
          const subText = svgElCreate("text", {
            x: lx.toFixed(1),
            y: (ly + 19).toFixed(1),
            "text-anchor": align,
            class: "label-journey-date",
            "font-size": 14,
            fill: palette.subtleInk,
            stroke: palette.halo,
            "stroke-width": 4.8,
          });
          subText.textContent = journey.subLabelText;
          labelGroup.appendChild(subText);
        }

        layerLabels.appendChild(labelGroup);
      }
    }

    // 2. Render Places (markers, leader lines, editorial callout labels)
    for (const place of places) {
      const pt = projectLatLng(place.lat, place.lng);
      const isHub = place.kind === "hub";
      const isExcursion = place.kind === "excursion";
      const markerRadius = isHub ? 8.5 : isExcursion ? 4.5 : 5.4;

      // Marker
      const markerGroup = svgElCreate("g", {
        transform: `translate(${pt.x.toFixed(2)}, ${pt.y.toFixed(2)})`,
      });

      if (isHub) {
        // Outer halo + terracotta ring + solid ink core
        markerGroup.appendChild(
          svgElCreate("circle", {
            r: 10.5,
            fill: palette.halo,
          })
        );
        markerGroup.appendChild(
          svgElCreate("circle", {
            r: 8.2,
            fill: palette.markerFill,
            stroke: palette.hubAccent,
            "stroke-width": 1.8,
          })
        );
        markerGroup.appendChild(
          svgElCreate("circle", {
            r: 3.7,
            fill: palette.ink,
          })
        );
      } else if (isExcursion) {
        // Refined rotated diamond for day excursions (Vrindavan, Wagah Border)
        markerGroup.appendChild(
          svgElCreate("rect", {
            x: -4.4,
            y: -4.4,
            width: 8.8,
            height: 8.8,
            transform: "rotate(45)",
            fill: palette.halo,
          })
        );
        markerGroup.appendChild(
          svgElCreate("rect", {
            x: -3.2,
            y: -3.2,
            width: 6.4,
            height: 6.4,
            transform: "rotate(45)",
            fill: palette.markerFill,
            stroke: palette.routes.excursion,
            "stroke-width": 1.8,
          })
        );
      } else {
        // Standard overnight stop marker
        markerGroup.appendChild(
          svgElCreate("circle", {
            r: 7.4,
            fill: palette.halo,
          })
        );
        markerGroup.appendChild(
          svgElCreate("circle", {
            r: 5.2,
            fill: palette.markerFill,
            stroke: palette.markerStroke,
            "stroke-width": 2.2,
          })
        );
        if (place.highlight) {
          markerGroup.appendChild(
            svgElCreate("circle", {
              r: 2.0,
              fill: palette.hubAccent,
            })
          );
        }
      }
      layerMarkers.appendChild(markerGroup);

      // Callout label position
      const override = state.labelOffsets[`place:${place.placeId}`];
      const dx = override ? override.dx : place.label.dx || 48;
      const dy = override ? override.dy : place.label.dy || 0;
      const align = place.label.align || (dx < 0 ? "end" : "start");
      const lx = pt.x + dx;
      const ly = pt.y + dy;

      // Leader line
      const leaderD = buildElbowLeader(pt.x, pt.y, lx, ly, align, markerRadius);
      if (leaderD) {
        layerLeaders.appendChild(
          svgElCreate("path", {
            d: leaderD,
            fill: "none",
            stroke: palette.halo,
            "stroke-width": 4.2,
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            opacity: 0.78,
          })
        );
        layerLeaders.appendChild(
          svgElCreate("path", {
            d: leaderD,
            fill: "none",
            stroke: palette.leaderLine,
            "stroke-width": 1.55,
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
          })
        );
      }

      // Label Group
      const labelGroup = svgElCreate("g", {
        class: "draggable-label",
        "data-drag-key": `place:${place.placeId}`,
        "data-anchor-x": pt.x.toFixed(2),
        "data-anchor-y": pt.y.toFixed(2),
      });

      const zhSize = isHub ? 23 : isExcursion ? 18.5 : 21;
      const enSize = isHub ? 19 : isExcursion ? 15.5 : 17.5;

      const cityText = svgElCreate("text", {
        x: lx.toFixed(1),
        y: ly.toFixed(1),
        "text-anchor": align,
        class: isExcursion ? "label-city label-city--excursion" : "label-city",
        "font-size": zhSize,
        fill: isExcursion ? palette.mutedInk : palette.ink,
        stroke: palette.halo,
        "stroke-width": 6,
      });

      if (place.nameZh) {
        const zhSpan = svgElCreate("tspan", { "font-size": zhSize });
        zhSpan.textContent = place.nameZh;
        cityText.appendChild(zhSpan);

        const enSpan = svgElCreate("tspan", {
          class: "label-city-en",
          "font-size": enSize,
          dx: 6,
          fill: palette.mutedInk,
        });
        enSpan.textContent = place.name;
        cityText.appendChild(enSpan);
      } else {
        cityText.textContent = place.name;
      }
      labelGroup.appendChild(cityText);

      // Build metadata lines (date + optional night count)
      let metaLines = [];
      if (place.label.lines && place.label.lines.length) {
        metaLines = place.label.lines;
      } else {
        const v = place.visits[0];
        const parts = [];
        if (v.date) parts.push(v.date);
        if (typeof v.nights === "number" && v.nights > 0) {
          parts.push(`${v.nights} 晚`);
        }
        if (v.summary) parts.push(v.summary);
        if (parts.length) metaLines = [parts.join(" · ")];
      }

      let cursorY = ly + (isExcursion ? 21 : 23);
      for (const line of metaLines) {
        const metaText = svgElCreate("text", {
          x: lx.toFixed(1),
          y: cursorY.toFixed(1),
          "text-anchor": align,
          class: "label-meta",
          "font-size": isExcursion ? 14 : 15,
          fill: palette.mutedInk,
          stroke: palette.halo,
          "stroke-width": 5.2,
        });
        metaText.textContent = line;
        labelGroup.appendChild(metaText);
        cursorY += 20;
      }

      // Special event pill (e.g., Holi · Mar 4 am)
      if (place.highlight) {
        const pillText = place.highlight;
        const padX = 7;
        const pillH = 18;
        const approxW = pillText.length * 6.4 + padX * 2;
        const pillY = cursorY - 10;
        const pillX =
          align === "end" ? lx - approxW : align === "middle" ? lx - approxW / 2 : lx;

        labelGroup.appendChild(
          svgElCreate("rect", {
            x: pillX.toFixed(1),
            y: pillY.toFixed(1),
            width: approxW.toFixed(1),
            height: pillH,
            rx: 4,
            fill: palette.highlightBg,
            stroke: palette.halo,
            "stroke-width": 1.5,
          })
        );

        const badgeText = svgElCreate("text", {
          x: (pillX + approxW / 2).toFixed(1),
          y: (pillY + 12.2).toFixed(1),
          "text-anchor": "middle",
          class: "label-badge-text",
          "font-size": 10,
          fill: palette.highlightText,
        });
        badgeText.textContent = pillText;
        labelGroup.appendChild(badgeText);
      }

      layerLabels.appendChild(labelGroup);
    }

    updateEditReadout();
  }

  // ---------------------------------------------------------------------------
  // Google Maps JS API Loader & OverlayView Sync
  // ---------------------------------------------------------------------------
  function initGoogleMaps() {
    if (!window.google || !window.google.maps) return;

    const palette = getPalette();
    state.usingGoogleMaps = true;

    const map = new google.maps.Map(mapEl, {
      center: state.mapView.center,
      zoom: getEffectiveGoogleZoom(),
      mapTypeId: config.mapTypeId || "terrain",
      styles: mapStyle,
      disableDefaultUI: true,
      clickableIcons: false,
      gestureHandling: state.editMode ? "greedy" : "none",
      keyboardShortcuts: false,
      draggable: state.editMode,
      scrollwheel: state.editMode,
      disableDoubleClickZoom: !state.editMode,
      isFractionalZoomEnabled: true,
      backgroundColor: palette.fallbackMapBg,
    });

    state.gmap = map;

    class SvgSyncOverlay extends google.maps.OverlayView {
      onAdd() {}
      draw() {
        renderSvgOverlay();
      }
      onRemove() {}
    }

    const overlay = new SvgSyncOverlay();
    overlay.setMap(map);
    state.overlayView = overlay;

    map.addListener("bounds_changed", () => {
      if (state.editMode) {
        const c = map.getCenter();
        const rect = stageEl.getBoundingClientRect();
        const scale = rect.width > 0 ? rect.width / LOGICAL_W : 1;
        if (c) {
          state.mapView.center = {
            lat: Number(c.lat().toFixed(4)),
            lng: Number(c.lng().toFixed(4)),
          };
        }
        state.mapView.zoom = Number((map.getZoom() - Math.log2(scale)).toFixed(3));
      }
      renderSvgOverlay();
    });

    map.addListener("idle", renderSvgOverlay);
  }

  function loadGoogleMapsScript(key) {
    window.__itimapInitGoogleMaps = initGoogleMaps;
    window.gm_authFailure = () => {
      console.warn("[itimap] Google Maps authentication failed — falling back to Web Mercator preview.");
      state.usingGoogleMaps = false;
      state.gmap = null;
      state.overlayView = null;
      mapEl.innerHTML = "";
      renderSvgOverlay();
    };

    const script = document.createElement("script");
    const langParam = config.mapLanguage
      ? `&language=${encodeURIComponent(config.mapLanguage)}`
      : "";
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&v=weekly${langParam}&callback=__itimapInitGoogleMaps`;
    script.async = true;
    script.defer = true;
    script.onerror = () => {
      console.warn("[itimap] Could not load Google Maps JS API — using Web Mercator preview.");
      renderSvgOverlay();
    };
    document.head.appendChild(script);
  }

  // ---------------------------------------------------------------------------
  // Optional Hidden Layout Edit Mode (Press "E" or ?edit=1)
  // ---------------------------------------------------------------------------
  function updateEditReadout() {
    if (!editCoordsEl) return;
    const { center, zoom } = state.mapView;
    const modeTag = state.usingGoogleMaps ? "GMaps" : "Preview";
    editCoordsEl.textContent = `${modeTag} · ${center.lat.toFixed(3)}, ${center.lng.toFixed(3)} · z${zoom.toFixed(2)}`;
  }

  function setEditMode(enabled) {
    state.editMode = enabled;
    stageEl.classList.toggle("is-editing", enabled);
    editBarEl.hidden = !enabled;

    if (state.gmap) {
      state.gmap.setOptions({
        gestureHandling: enabled ? "greedy" : "none",
        draggable: enabled,
        scrollwheel: enabled,
        disableDoubleClickZoom: !enabled,
      });
    }
    updateEditReadout();
  }

  // Drag labels in Edit Mode
  let dragTarget = null;

  svgEl.addEventListener("pointerdown", (e) => {
    if (!state.editMode) return;
    const grp = e.target.closest(".draggable-label");
    if (!grp) return;
    e.preventDefault();
    e.stopPropagation();

    const rect = stageEl.getBoundingClientRect();
    const key = grp.getAttribute("data-drag-key");
    const anchorX = parseFloat(grp.getAttribute("data-anchor-x"));
    const anchorY = parseFloat(grp.getAttribute("data-anchor-y"));
    const svgX = ((e.clientX - rect.left) / rect.width) * LOGICAL_W;
    const svgY = ((e.clientY - rect.top) / rect.height) * LOGICAL_H;

    // Resolve current offset so dragging starts smoothly from where the user grabbed
    let curDx = 0;
    let curDy = 0;
    if (state.labelOffsets[key]) {
      curDx = state.labelOffsets[key].dx;
      curDy = state.labelOffsets[key].dy;
    } else if (key.startsWith("place:")) {
      const pid = key.slice(6);
      const pt = itinerary.sequence.find((x) => x.type === "point" && (x.placeId || x.id) === pid && x.label);
      if (pt && pt.label) {
        curDx = pt.label.dx || 0;
        curDy = pt.label.dy || 0;
      }
    } else if (key.startsWith("journey:")) {
      const jid = key.slice(8);
      const j = itinerary.sequence.find((x) => x.type === "journey" && x.id === jid && x.label);
      if (j && j.label) {
        curDx = j.label.dx || 0;
        curDy = j.label.dy || 0;
      }
    }

    dragTarget = {
      key,
      anchorX,
      anchorY,
      grabOffsetX: svgX - (anchorX + curDx),
      grabOffsetY: svgY - (anchorY + curDy),
    };
  });

  window.addEventListener("pointermove", (e) => {
    if (!dragTarget) return;
    const rect = stageEl.getBoundingClientRect();
    const svgX = ((e.clientX - rect.left) / rect.width) * LOGICAL_W;
    const svgY = ((e.clientY - rect.top) / rect.height) * LOGICAL_H;

    state.labelOffsets[dragTarget.key] = {
      dx: Math.round(svgX - dragTarget.grabOffsetX - dragTarget.anchorX),
      dy: Math.round(svgY - dragTarget.grabOffsetY - dragTarget.anchorY),
    };
    renderSvgOverlay();
  });

  window.addEventListener("pointerup", () => {
    dragTarget = null;
  });

  // Keyboard toggle: press "E" to toggle Edit Mode
  window.addEventListener("keydown", (e) => {
    if (e.key === "e" || e.key === "E") {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      setEditMode(!state.editMode);
    }
  });

  if (btnExitEdit) {
    btnExitEdit.addEventListener("click", () => setEditMode(false));
  }

  if (btnToggleTheme) {
    btnToggleTheme.addEventListener("click", () => {
      state.themeName = state.themeName === "dark" ? "light" : "dark";
      applyThemeCssVars();
      renderSvgOverlay();
    });
  }

  if (btnCopyLayout) {
    btnCopyLayout.addEventListener("click", async () => {
      const payload = {
        mapView: state.mapView,
        labelOffsets: state.labelOffsets,
      };
      const text = JSON.stringify(payload, null, 2);
      try {
        await navigator.clipboard.writeText(text);
        const orig = btnCopyLayout.textContent;
        btnCopyLayout.textContent = "Copied!";
        setTimeout(() => {
          btnCopyLayout.textContent = orig;
        }, 1400);
      } catch {
        console.log("[itimap] Layout JSON:\n", text);
        btnCopyLayout.textContent = "Logged to Console";
      }
    });
  }

  // Keep Google Maps framing locked to the exact 16:9 composition on resize
  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (state.gmap) {
        state.gmap.setZoom(getEffectiveGoogleZoom());
        state.gmap.setCenter(state.mapView.center);
      }
      renderSvgOverlay();
    }, 60);
  });

  // ---------------------------------------------------------------------------
  // Boot
  // ---------------------------------------------------------------------------
  applyThemeCssVars();
  setEditMode(state.editMode);
  renderSvgOverlay();

  if (apiKey) {
    loadGoogleMapsScript(apiKey);
  }
})();
