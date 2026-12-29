/* ==========================================================================
   Kembara Yunnan & Shangri-La 2027 — Dual-Engine Navigable 3D Map Studio
   Engine A (Online): MapLibre GL JS + AWS Terrarium DEM + Esri Satellite / OSM Topo
   Engine B (Offline/Fallback): Sculpted 64x64 3D Topographic Relief Diorama on Canvas
   Zero hang offline · 28 verified WGS-84 POIs · Amap / Google / Apple nav handoff
   ========================================================================== */
(function () {
  "use strict";

  const DATA = window.YUNNAN_DATA;
  const MAPLIBRE_CSS = "https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css";
  const MAPLIBRE_JS = "https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js";

  const CAT_COLORS = {
    hub: "#5E3F8A",
    scenic: "#0B6E6C",
    hotel: "#1B4D7E",
    halal: "#136B3B",
    sos: "#B02E24"
  };

  const CAT_SHORT = {
    hub: { bm: "Hab", en: "Hub" },
    scenic: { bm: "Tarikan", en: "Scenic" },
    hotel: { bm: "Hotel", en: "Hotel" },
    halal: { bm: "Halal", en: "Halal" },
    sos: { bm: "SOS", en: "SOS" }
  };

  const DAY_TO_POI = {
    0: "al_meroz",
    1: "shuncheng",
    2: "panxi",
    3: "lijiang_old",
    4: "jdsm_peak",
    5: "dukezong",
    6: "nanping",
    7: "greenlake"
  };

  // Bounding box of Yunnan 3D Relief Terrain (covers Kunming -> Dali -> Lijiang -> JDSM -> TLG -> Shangri-La)
  const RELIEF_BOUNDS = { lonMin: 99.15, lonMax: 103.35, latMin: 24.45, latMax: 28.25 };

  let mapState = {
    mode: "relief", // "satellite" | "topo" | "relief" (auto-upgrades to satellite when online + WebGL2)
    selectedPoi: "jdsm_peak",
    filterCat: "ALL",
    exaggeration: 1.8,
    flyTimer: null,
    flying: false,
    userChoseMode: false,
    // Relief 3D camera
    cam: { yaw: -0.58, pitch: 0.72, zoom: 1.08, tx: 0, ty: 0 },
    targetCam: null,
    pulseT: 0
  };

  let containerEl = null;
  let glMap = null;
  let glMarkers = [];
  let glReady = false;
  let glLoadPromise = null;
  let glUnavailableReason = "";
  let reliefCanvas = null;
  let reliefCtx = null;
  let reliefAnimId = null;
  let reliefPinsScreen = [];
  let terrainGrid = null;
  let getLangFn = () => "bm";
  let getThemeFn = () => "light";
  let onJumpDayFn = () => {};
  let onCopyFn = () => {};
  let onToastFn = () => {};
  let dragState = null;

  function lang() { return getLangFn(); }
  function t(o) { return typeof o === "string" ? o : (o && (o[lang()] || o.bm || o.en)) || ""; }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function hasWebGL() {
    try {
      const c = document.createElement("canvas");
      return !!(window.WebGL2RenderingContext && c.getContext("webgl2")) || !!(c.getContext("webgl"));
    } catch (_) {
      return false;
    }
  }

  function poiById(id) {
    return DATA.map3dPois.find(p => p.id === id) || DATA.map3dPois[0];
  }

  function navUrls(poi) {
    return {
      amap: `https://uri.amap.com/marker?position=${poi.lon},${poi.lat}&name=${encodeURIComponent(poi.zh)}&src=yunnan2027&coordinate=wgs84&callnative=1`,
      google: `https://www.google.com/maps/search/?api=1&query=${poi.lat},${poi.lon}`,
      apple: `https://maps.apple.com/?ll=${poi.lat},${poi.lon}&q=${encodeURIComponent(poi.name)}`
    };
  }

  /* ------------------ Procedural Realistic Yunnan Heightfield ------------------ */
  function gauss(x, y, cx, cy, sx, sy, amp) {
    const dx = (x - cx) / sx;
    const dy = (y - cy) / sy;
    return amp * Math.exp(-(dx * dx + dy * dy));
  }

  function llToNorm(lon, lat) {
    const u = (lon - RELIEF_BOUNDS.lonMin) / (RELIEF_BOUNDS.lonMax - RELIEF_BOUNDS.lonMin);
    const v = 1 - (lat - RELIEF_BOUNDS.latMin) / (RELIEF_BOUNDS.latMax - RELIEF_BOUNDS.latMin);
    return { u, v };
  }

  function sampleYunnanElevationM(lon, lat) {
    // Base Yunnan-Guizhou -> Hengduan gradient (west & north sharply higher)
    const nu = (lon - RELIEF_BOUNDS.lonMin) / (RELIEF_BOUNDS.lonMax - RELIEF_BOUNDS.lonMin);
    const nv = (lat - RELIEF_BOUNDS.latMin) / (RELIEF_BOUNDS.latMax - RELIEF_BOUNDS.latMin); // 0=south, 1=north
    let h = 1520 + (1 - nu) * 1050 + nv * 820;

    // Gentle procedural ridge noise (deterministic, zero RNG)
    h += Math.sin(lon * 4.7 + lat * 3.1) * 145 + Math.cos(lon * 8.3 - lat * 6.9) * 90 + Math.sin(lon * 14.5 + lat * 11.2) * 48;

    // Shangri-La highland plateau (3,280m)
    h += gauss(lon, lat, 99.65, 27.85, 0.52, 0.45, 760);
    // Jade Dragon Snow Mountain (Shanzidou 5,596m / Glacier 4,680m)
    h += gauss(lon, lat, 100.18, 27.10, 0.13, 0.19, 2480);
    // Haba Snow Mountain (across TLG, 5,396m)
    h += gauss(lon, lat, 100.10, 27.38, 0.14, 0.15, 2240);
    // Cangshan 19-peak wall west of Erhai Lake (4,122m)
    h += gauss(lon, lat, 100.09, 25.72, 0.08, 0.24, 1780);
    // Northern Hengduan snow ridges
    h += gauss(lon, lat, 99.38, 27.62, 0.22, 0.30, 1450);
    h += gauss(lon, lat, 100.58, 27.72, 0.26, 0.22, 1050);

    // Deep V-cut Tiger Leaping Gorge (Jinsha River canyon between JDSM & Haba)
    h -= gauss(lon, lat, 100.12, 27.20, 0.16, 0.075, 1650);
    // Jinsha river valley sweeping north
    const riverDist = Math.abs(lon - (100.02 + Math.sin(lat * 3.5) * 0.18));
    if (lat > 26.8 && lat < 28.0) h -= Math.exp(-(riverDist * riverDist) / 0.012) * 520;

    // Lijiang Basin flatten (~2,400m)
    const ljW = Math.exp(-(((lon - 100.24) / 0.16) ** 2 + ((lat - 26.85) / 0.14) ** 2));
    h = h * (1 - ljW * 0.6) + 2390 * (ljW * 0.6);

    // Kunming Basin & Dianchi Lake flatten (~1,890m)
    const kmW = Math.exp(-(((lon - 102.72) / 0.34) ** 2 + ((lat - 24.96) / 0.28) ** 2));
    h = h * (1 - kmW * 0.72) + 1890 * (kmW * 0.72);

    // Erhai Lake basin (1,972m)
    const erW = Math.exp(-(((lon - 100.185) / 0.07) ** 2 + ((lat - 25.78) / 0.19) ** 2));
    h = h * (1 - erW * 0.85) + 1965 * (erW * 0.85);

    // Napa Lake basin (3,266m)
    const npW = Math.exp(-(((lon - 99.64) / 0.09) ** 2 + ((lat - 27.87) / 0.08) ** 2));
    h = h * (1 - npW * 0.75) + 3255 * (npW * 0.75);

    return Math.max(1200, Math.min(5600, h));
  }

  function isWater(lon, lat) {
    // Erhai Lake
    const erhai = (((lon - 100.185) / 0.048) ** 2 + ((lat - 25.78) / 0.165) ** 2) < 1;
    // Dianchi Lake (south of Kunming)
    const dianchi = (((lon - 102.67) / 0.075) ** 2 + ((lat - 24.82) / 0.15) ** 2) < 1;
    // Napa Lake
    const napa = (((lon - 99.64) / 0.055) ** 2 + ((lat - 27.87) / 0.048) ** 2) < 1;
    return erhai || dianchi || napa;
  }

  function buildTerrainGrid() {
    if (terrainGrid) return terrainGrid;
    const N = 56;
    const grid = [];
    for (let j = 0; j < N; j++) {
      const row = [];
      const lat = RELIEF_BOUNDS.latMax - (j / (N - 1)) * (RELIEF_BOUNDS.latMax - RELIEF_BOUNDS.latMin);
      for (let i = 0; i < N; i++) {
        const lon = RELIEF_BOUNDS.lonMin + (i / (N - 1)) * (RELIEF_BOUNDS.lonMax - RELIEF_BOUNDS.lonMin);
        row.push({
          x: (i / (N - 1)) * 2 - 1,
          y: (j / (N - 1)) * 2 - 1,
          lon, lat,
          elev: sampleYunnanElevationM(lon, lat),
          water: isWater(lon, lat)
        });
      }
      grid.push(row);
    }
    terrainGrid = { N, grid };
    return terrainGrid;
  }

  function hypsometricColor(elev, water, shade, dark) {
    if (water) {
      const r = Math.round((dark ? 22 : 34) + shade * 42);
      const g = Math.round((dark ? 112 : 148) + shade * 56);
      const b = Math.round((dark ? 148 : 186) + shade * 52);
      return `rgb(${r},${g},${b})`;
    }
    // 1400 -> 5600m color ramp
    const stops = dark
      ? [
          [1400, [30, 68, 56]],
          [2000, [42, 92, 68]],
          [2700, [74, 108, 72]],
          [3400, [118, 108, 86]],
          [4050, [142, 144, 152]],
          [4600, [215, 224, 232]],
          [5600, [246, 250, 255]]
        ]
      : [
          [1400, [56, 124, 86]],
          [2000, [92, 152, 96]],
          [2700, [144, 168, 106]],
          [3400, [178, 154, 114]],
          [4050, [156, 154, 152]],
          [4600, [224, 230, 236]],
          [5600, [252, 254, 255]]
        ];
    let c0 = stops[0][1], c1 = stops[stops.length - 1][1], tMix = 0;
    for (let k = 0; k < stops.length - 1; k++) {
      if (elev >= stops[k][0] && elev <= stops[k + 1][0]) {
        c0 = stops[k][1]; c1 = stops[k + 1][1];
        tMix = (elev - stops[k][0]) / (stops[k + 1][0] - stops[k][0]);
        break;
      }
    }
    const lit = 0.52 + shade * 0.62;
    const r = Math.max(0, Math.min(255, Math.round((c0[0] + (c1[0] - c0[0]) * tMix) * lit)));
    const g = Math.max(0, Math.min(255, Math.round((c0[1] + (c1[1] - c0[1]) * tMix) * lit)));
    const b = Math.max(0, Math.min(255, Math.round((c0[2] + (c1[2] - c0[2]) * tMix) * lit)));
    return `rgb(${r},${g},${b})`;
  }

  function project3D(x, y, z, w, h) {
    const cam = mapState.cam;
    const dx = x - cam.tx;
    const dy = y - cam.ty;
    const cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw);
    const rx = dx * cy - dy * sy;
    const ry = dx * sy + dy * cy;
    const cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
    const py = ry * cp - z * sp;
    const pz = ry * sp + z * cp + 3.45;
    const scale = Math.min(w, h) * 0.66 * cam.zoom;
    const persp = 2.65 / Math.max(0.6, pz);
    return { sx: w * 0.5 + rx * scale * persp, sy: h * 0.54 + py * scale * persp, depth: pz, scale: persp };
  }

  function elevToZ(elevM) {
    return ((elevM - 1200) / 4400) * 0.42 * mapState.exaggeration;
  }

  function drawReliefFrame() {
    if (!reliefCanvas || !reliefCtx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = reliefCanvas.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    const tw = Math.round(rect.width * dpr);
    const th = Math.round(rect.height * dpr);
    if (reliefCanvas.width !== tw || reliefCanvas.height !== th) {
      reliefCanvas.width = tw;
      reliefCanvas.height = th;
    }
    const ctx = reliefCtx;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const w = rect.width, h = rect.height;
    const dark = getThemeFn() === "dark";

    // Atmospheric sky gradient
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    if (dark) {
      sky.addColorStop(0, "#0A1420");
      sky.addColorStop(0.55, "#112536");
      sky.addColorStop(1, "#0C1824");
    } else {
      sky.addColorStop(0, "#D3E8EF");
      sky.addColorStop(0.55, "#EEF5F4");
      sky.addColorStop(1, "#F2EFE7");
    }
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    const { N, grid } = buildTerrainGrid();
    const projected = [];
    for (let j = 0; j < N; j++) {
      const prow = [];
      for (let i = 0; i < N; i++) {
        const pt = grid[j][i];
        prow.push(project3D(pt.x, pt.y, elevToZ(pt.elev), w, h));
      }
      projected.push(prow);
    }

    // Painter's order sort of terrain quads back-to-front
    const quads = [];
    for (let j = 0; j < N - 1; j++) {
      for (let i = 0; i < N - 1; i++) {
        const p00 = projected[j][i], p10 = projected[j][i + 1], p11 = projected[j + 1][i + 1], p01 = projected[j + 1][i];
        const depth = (p00.depth + p10.depth + p11.depth + p01.depth) * 0.25;
        quads.push({ i, j, p00, p10, p11, p01, depth });
      }
    }
    quads.sort((a, b) => b.depth - a.depth);

    // Light vector (northwest alpine morning sun)
    const lx = -0.55, ly = -0.45, lz = 0.70;
    const baseZ = -0.10;

    for (let k = 0; k < quads.length; k++) {
      const q = quads[k];
      const g00 = grid[q.j][q.i], g10 = grid[q.j][q.i + 1], g01 = grid[q.j + 1][q.i];
      const dzx = (elevToZ(g10.elev) - elevToZ(g00.elev)) * (N - 1) * 0.5;
      const dzy = (elevToZ(g01.elev) - elevToZ(g00.elev)) * (N - 1) * 0.5;
      const nx = -dzx, ny = -dzy, nz = 1;
      const nl = Math.hypot(nx, ny, nz) || 1;
      const shade = Math.max(0, (nx * lx + ny * ly + nz * lz) / nl);

      const avgElev = (g00.elev + g10.elev + g01.elev) / 3;
      const col = hypsometricColor(avgElev, g00.water || (g10.water && g01.water), shade, dark);
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(q.p00.sx, q.p00.sy);
      ctx.lineTo(q.p10.sx, q.p10.sy);
      ctx.lineTo(q.p11.sx, q.p11.sy);
      ctx.lineTo(q.p01.sx, q.p01.sy);
      ctx.closePath();
      ctx.fill();

      // Subtle contour bands every ~500m
      if (!g00.water && Math.abs((avgElev % 500) - 250) < 20) {
        ctx.strokeStyle = dark ? "rgba(255,255,255,0.05)" : "rgba(20,33,48,0.07)";
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
    }

    // Geological cutaway pedestal sides for diorama realism
    const sideColor = dark ? "#16202A" : "#344454";
    ctx.fillStyle = sideColor;
    const drawEdgeSkirt = (getCell) => {
      ctx.beginPath();
      const first = getCell(0);
      const fb = project3D(first.x, first.y, baseZ, w, h);
      ctx.moveTo(fb.sx, fb.sy);
      for (let t = 0; t < N; t++) {
        const c = getCell(t);
        const top = project3D(c.x, c.y, elevToZ(c.elev), w, h);
        ctx.lineTo(top.sx, top.sy);
      }
      const last = getCell(N - 1);
      const lb = project3D(last.x, last.y, baseZ, w, h);
      ctx.lineTo(lb.sx, lb.sy);
      ctx.closePath();
      ctx.globalAlpha = 0.48;
      ctx.fill();
      ctx.globalAlpha = 1;
    };
    drawEdgeSkirt(i => grid[N - 1][i]);
    drawEdgeSkirt(j => grid[j][0]);
    drawEdgeSkirt(j => grid[j][N - 1]);
    drawEdgeSkirt(i => grid[0][i]);

    // 3D Route Lines inside Yunnan Diorama
    const routeLinks = [
      { from: "kmg_stn", to: "dali_stn", mode: "train", color: "#00B5AE", label: "D8652" },
      { from: "dali_stn", to: "santorini", mode: "car", color: "#F4C46B" },
      { from: "santorini", to: "shuanglang", mode: "car", color: "#F4C46B" },
      { from: "shuanglang", to: "xizhou", mode: "car", color: "#F4C46B" },
      { from: "xizhou", to: "dali_old", mode: "car", color: "#F4C46B" },
      { from: "dali_old", to: "panxi", mode: "car", color: "#F4C46B" },
      { from: "dali_stn", to: "lijiang_stn", mode: "train", color: "#00B5AE", label: "C319" },
      { from: "lijiang_old", to: "jdsm_peak", mode: "car", color: "#E05A4F" },
      { from: "jdsm_peak", to: "bluemoon", mode: "car", color: "#E05A4F" },
      { from: "lijiang_old", to: "tlg", mode: "car", color: "#F4C46B" },
      { from: "tlg", to: "napahai", mode: "car", color: "#F4C46B" },
      { from: "napahai", to: "dukezong", mode: "car", color: "#F4C46B" },
      { from: "shg_stn", to: "kmg_stn", mode: "train", color: "#2AD3CC", label: "C644" }
    ];

    const routePts = [];
    routeLinks.forEach(rl => {
      const a = poiById(rl.from), b = poiById(rl.to);
      const na = llToNorm(a.lon, a.lat), nb = llToNorm(b.lon, b.lat);
      const steps = 20;
      ctx.save();
      ctx.strokeStyle = rl.color;
      ctx.lineWidth = rl.mode === "train" ? 3 : 2.3;
      if (rl.mode === "car") ctx.setLineDash([5, 4]);
      ctx.shadowColor = rl.color;
      ctx.shadowBlur = rl.mode === "train" ? 8 : 3;
      ctx.beginPath();
      for (let s = 0; s <= steps; s++) {
        const f = s / steps;
        const lon = a.lon + (b.lon - a.lon) * f;
        const lat = a.lat + (b.lat - a.lat) * f;
        const x = (na.u + (nb.u - na.u) * f) * 2 - 1;
        const y = (na.v + (nb.v - na.v) * f) * 2 - 1;
        const arcBoost = rl.mode === "train" ? Math.sin(f * Math.PI) * 0.14 : Math.sin(f * Math.PI) * 0.04;
        const z = elevToZ(sampleYunnanElevationM(lon, lat)) + 0.025 + arcBoost;
        const p = project3D(x, y, z, w, h);
        if (s === 0) ctx.moveTo(p.sx, p.sy); else ctx.lineTo(p.sx, p.sy);
        if (rl.mode === "train") routePts.push(p);
      }
      ctx.stroke();
      ctx.restore();
    });

    // Animated traveling beacon pulse on train route
    if (routePts.length > 0) {
      const idx = Math.floor(mapState.pulseT * routePts.length) % routePts.length;
      const bp = routePts[idx];
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath(); ctx.arc(bp.sx, bp.sy, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#00B5AE"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(bp.sx, bp.sy, 7.5, 0, Math.PI * 2); ctx.stroke();
    }

    // 3D Landmark Pins (filtered, sorted by depth, Yunnan bounds only)
    const poisInBox = DATA.map3dPois.filter(p =>
      p.lon >= RELIEF_BOUNDS.lonMin && p.lon <= RELIEF_BOUNDS.lonMax &&
      p.lat >= RELIEF_BOUNDS.latMin && p.lat <= RELIEF_BOUNDS.latMax &&
      (mapState.filterCat === "ALL" || p.cat === mapState.filterCat)
    );

    const screenPins = poisInBox.map(p => {
      const n = llToNorm(p.lon, p.lat);
      const x = n.u * 2 - 1, y = n.v * 2 - 1;
      const zGround = elevToZ(sampleYunnanElevationM(p.lon, p.lat));
      const isSel = p.id === mapState.selectedPoi;
      const stem = isSel ? 0.24 : (p.id === "jdsm_peak" || p.id === "dukezong" || p.id === "panxi" || p.id === "kmg_stn" ? 0.17 : 0.11);
      const g = project3D(x, y, zGround, w, h);
      const top = project3D(x, y, zGround + stem, w, h);
      return { poi: p, g, top, isSel, depth: g.depth };
    }).sort((a, b) => b.depth - a.depth);

    reliefPinsScreen = screenPins;

    // Draw pins + smart collision-free labels
    const placedLabels = [];
    const primaryIds = new Set(["jdsm_peak", "dukezong", "tlg", "lijiang_old", "panxi", "kmg_stn", "shuncheng", "dali_old", "napahai", "bluemoon", "shuanglang", "santorini", "dounan"]);

    // Draw pins + ground stems first (so labels always sit crisply on TOP of stems/dots)
    screenPins.forEach(sp => {
      const color = CAT_COLORS[sp.poi.cat] || "#0B6E6C";
      ctx.strokeStyle = sp.isSel ? "#F4C46B" : color;
      ctx.lineWidth = sp.isSel ? 2.6 : 1.5;
      ctx.beginPath(); ctx.moveTo(sp.g.sx, sp.g.sy); ctx.lineTo(sp.top.sx, sp.top.sy); ctx.stroke();
      ctx.fillStyle = color;
      ctx.beginPath(); ctx.arc(sp.g.sx, sp.g.sy, sp.isSel ? 4.2 : 2.8, 0, Math.PI * 2); ctx.fill();
      const r = sp.isSel ? 9.5 : 6.2;
      if (sp.isSel) {
        ctx.fillStyle = "rgba(244,196,107,0.34)";
        ctx.beginPath(); ctx.arc(sp.top.sx, sp.top.sy, 17, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = color;
      ctx.strokeStyle = sp.isSel ? "#F4C46B" : "#FFFFFF";
      ctx.lineWidth = sp.isSel ? 2.8 : 2;
      ctx.beginPath(); ctx.arc(sp.top.sx, sp.top.sy, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });

    // Draw labels in a second pass with selected POI placed FIRST so it never gets overlapped!
    const labelOrder = screenPins.slice().sort((a, b) => (b.isSel ? 1 : 0) - (a.isSel ? 1 : 0) || a.depth - b.depth);
    labelOrder.forEach(sp => {
      const color = CAT_COLORS[sp.poi.cat] || "#0B6E6C";
      const r = sp.isSel ? 9.5 : 6.2;
      const showLbl = sp.isSel || primaryIds.has(sp.poi.id) || mapState.cam.zoom >= 1.55 || mapState.filterCat !== "ALL";
      if (!showLbl) return;
      const short = sp.poi.name.replace(" (Upper)", "").replace(" & Jiangye Hotel", "").replace(" & Huajian Lianju", "").replace(" & Lanshan View", "").replace(" & Shangri-La Stay", "").replace(" & Impression Show", "").replace(" & Halal Street", "").replace(" (Ideal Land)", "");
      ctx.font = sp.isSel ? "800 11.5px -apple-system,Segoe UI,sans-serif" : "700 10px -apple-system,Segoe UI,sans-serif";
      if (sp.top.sx < 14 || sp.top.sx > w - 14 || sp.top.sy < 14 || sp.top.sy > h - 14) return;
      const tw2 = ctx.measureText(short).width + 12;
      const lx2 = Math.max(12, Math.min(w - tw2 - 98, sp.top.sx - tw2 / 2));
      const ly2 = Math.max(10, sp.top.sy - r - 22);
      // Keep labels away from compass rose (top-left) and floating buttons (right)
      if (lx2 < 68 && ly2 < 68 && !sp.isSel) return;

      const collides = placedLabels.some(b => lx2 < b.x + b.w + 6 && lx2 + tw2 + 6 > b.x && ly2 < b.y + b.h + 4 && ly2 + 19 + 4 > b.y);
      if (!sp.isSel && collides) return;
      placedLabels.push({ x: lx2, y: ly2, w: tw2, h: 19 });

      ctx.fillStyle = sp.isSel ? "#142130" : (dark ? "rgba(18,28,39,0.9)" : "rgba(255,255,255,0.94)");
      ctx.strokeStyle = sp.isSel ? "#F4C46B" : color;
      ctx.lineWidth = sp.isSel ? 1.8 : 1;
      ctx.beginPath();
      ctx.roundRect(lx2, ly2, tw2, 19, 6);
      ctx.fill(); ctx.stroke();

      ctx.fillStyle = sp.isSel ? "#FFFFFF" : (dark ? "#F0F4F8" : "#142130");
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(short, lx2 + tw2 / 2, ly2 + 10);
    });

    // Compass rose (top-left)
    ctx.save();
    ctx.translate(38, 38);
    ctx.rotate(mapState.cam.yaw);
    ctx.fillStyle = dark ? "rgba(18,28,39,0.75)" : "rgba(255,255,255,0.82)";
    ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#B02E24";
    ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(4, 0); ctx.lineTo(-4, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = dark ? "#C5D1DD" : "#5A6B7D";
    ctx.beginPath(); ctx.moveTo(0, 14); ctx.lineTo(4, 0); ctx.lineTo(-4, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = dark ? "#FFFFFF" : "#142130";
    ctx.font = "800 9px sans-serif"; ctx.textAlign = "center"; ctx.fillText("N", 0, -16);
    ctx.restore();

    updateHud();
  }

  function stepReliefAnimation() {
    if (mapState.mode !== "relief" || !reliefCanvas) { reliefAnimId = null; return; }
    let dirty = false;
    if (mapState.targetCam) {
      const k = 0.14;
      const tc = mapState.targetCam;
      ["yaw", "pitch", "zoom", "tx", "ty"].forEach(prop => {
        const diff = tc[prop] - mapState.cam[prop];
        if (Math.abs(diff) > 0.002) { mapState.cam[prop] += diff * k; dirty = true; }
        else mapState.cam[prop] = tc[prop];
      });
      if (!dirty) mapState.targetCam = null;
    }
    mapState.pulseT = (mapState.pulseT + 0.0032) % 1;
    drawReliefFrame();
    reliefAnimId = requestAnimationFrame(stepReliefAnimation);
  }

  function startReliefLoop() {
    if (reliefAnimId) cancelAnimationFrame(reliefAnimId);
    // Draw frame 1 immediately for instant crispness
    drawReliefFrame();
    reliefAnimId = requestAnimationFrame(stepReliefAnimation);
  }

  function stopReliefLoop() {
    if (reliefAnimId) { cancelAnimationFrame(reliefAnimId); reliefAnimId = null; }
  }

  function bindReliefInteractions(canvas) {
    canvas.addEventListener("contextmenu", e => e.preventDefault());
    canvas.addEventListener("pointerdown", e => {
      canvas.setPointerCapture(e.pointerId);
      mapState.targetCam = null;
      dragState = { x: e.clientX, y: e.clientY, startX: e.clientX, startY: e.clientY, pan: e.button === 2 || e.shiftKey, moved: false };
    });
    canvas.addEventListener("pointermove", e => {
      if (!dragState) return;
      const dx = e.clientX - dragState.x;
      const dy = e.clientY - dragState.y;
      if (Math.hypot(e.clientX - dragState.startX, e.clientY - dragState.startY) > 4) dragState.moved = true;
      dragState.x = e.clientX; dragState.y = e.clientY;
      if (dragState.pan) {
        const s = 0.0032 / mapState.cam.zoom;
        const cy = Math.cos(-mapState.cam.yaw), sy = Math.sin(-mapState.cam.yaw);
        mapState.cam.tx -= (dx * cy - dy * sy) * s;
        mapState.cam.ty -= (dx * sy + dy * cy) * s;
      } else {
        mapState.cam.yaw += dx * 0.0085;
        mapState.cam.pitch = Math.max(0.32, Math.min(1.28, mapState.cam.pitch + dy * 0.0075));
      }
      drawReliefFrame();
    });
    canvas.addEventListener("pointerup", e => {
      if (!dragState) return;
      const wasClick = !dragState.moved;
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      dragState = null;
      if (wasClick) {
        let hit = null, bestD = 24;
        for (const sp of reliefPinsScreen) {
          const d = Math.hypot(px - sp.top.sx, py - sp.top.sy);
          if (d < bestD) { bestD = d; hit = sp.poi; }
        }
        if (hit) selectPoi(hit.id, false);
      }
    });
    canvas.addEventListener("wheel", e => {
      e.preventDefault();
      mapState.targetCam = null;
      mapState.cam.zoom = Math.max(0.75, Math.min(3.2, mapState.cam.zoom * (e.deltaY > 0 ? 0.91 : 1.09)));
      drawReliefFrame();
    }, { passive: false });
  }

  /* ------------------ MapLibre GL JS (Online Real 3D DEM Terrain) ------------------ */
  function loadMapLibre() {
    if (window.maplibregl) return Promise.resolve(window.maplibregl);
    if (glLoadPromise) return glLoadPromise;
    glLoadPromise = new Promise((resolve, reject) => {
      if (!navigator.onLine) { reject(new Error("Offline")); return; }
      if (!hasWebGL()) { reject(new Error("No WebGL")); return; }
      if (!document.querySelector(`link[href="${MAPLIBRE_CSS}"]`)) {
        const lk = document.createElement("link");
        lk.rel = "stylesheet"; lk.href = MAPLIBRE_CSS;
        document.head.appendChild(lk);
      }
      const sc = document.createElement("script");
      sc.src = MAPLIBRE_JS;
      sc.async = true;
      const timer = setTimeout(() => reject(new Error("MapLibre CDN timeout")), 4500);
      sc.onload = () => { clearTimeout(timer); if (window.maplibregl) resolve(window.maplibregl); else reject(new Error("Missing global")); };
      sc.onerror = () => { clearTimeout(timer); reject(new Error("CDN unreachable")); };
      document.head.appendChild(sc);
    });
    return glLoadPromise;
  }

  function buildGlStyle(styleMode) {
    const isSat = styleMode === "satellite";
    const sources = {
      dem: {
        type: "raster-dem",
        tiles: ["https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"],
        encoding: "terrarium",
        tileSize: 256,
        maxzoom: 14
      },
      base: {
        type: "raster",
        tiles: isSat
          ? ["https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"]
          : ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
        tileSize: 256,
        maxzoom: isSat ? 18 : 19,
        attribution: isSat ? "Esri World Imagery · AWS Terrain" : "© OpenStreetMap · AWS Terrain"
      }
    };
    const layers = [
      { id: "base-layer", type: "raster", source: "base" },
      { id: "hillshade-layer", type: "hillshade", source: "dem", paint: { "hillshade-exaggeration": isSat ? 0.32 : 0.45, "hillshade-shadow-color": "#102030" } }
    ];
    if (isSat) {
      sources.labels = {
        type: "raster",
        tiles: ["https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}"],
        tileSize: 256,
        maxzoom: 14
      };
      layers.push({ id: "labels-layer", type: "raster", source: "labels", paint: { "raster-opacity": 0.9 } });
    }
    return { version: 8, sources, layers, terrain: { source: "dem", exaggeration: mapState.exaggeration } };
  }

  function addGlRoutesAndMarkers() {
    if (!glMap) return;
    const coords = ids => ids.map(id => { const p = poiById(id); return [p.lon, p.lat]; });
    const fc = {
      type: "FeatureCollection",
      features: [
        { type: "Feature", properties: { mode: "flight" }, geometry: { type: "LineString", coordinates: coords(["klia", "bkk_apt", "kmg_apt"]) } },
        { type: "Feature", properties: { mode: "train" }, geometry: { type: "LineString", coordinates: coords(["kmg_stn", "dali_stn", "lijiang_stn"]) } },
        { type: "Feature", properties: { mode: "train" }, geometry: { type: "LineString", coordinates: coords(["shg_stn", "kmg_stn"]) } },
        { type: "Feature", properties: { mode: "car" }, geometry: { type: "LineString", coordinates: coords(["dali_stn", "santorini", "shuanglang", "xizhou", "dali_old", "panxi"]) } },
        { type: "Feature", properties: { mode: "car" }, geometry: { type: "LineString", coordinates: coords(["lijiang_old", "jdsm_peak", "bluemoon"]) } },
        { type: "Feature", properties: { mode: "car" }, geometry: { type: "LineString", coordinates: coords(["lijiang_old", "tlg", "napahai", "dukezong"]) } }
      ]
    };
    if (!glMap.getSource("trip-routes")) {
      glMap.addSource("trip-routes", { type: "geojson", data: fc });
      glMap.addLayer({ id: "route-flight", type: "line", source: "trip-routes", filter: ["==", "mode", "flight"], paint: { "line-color": "#7C52B8", "line-width": 3, "line-dasharray": [3, 2] } });
      glMap.addLayer({ id: "route-train", type: "line", source: "trip-routes", filter: ["==", "mode", "train"], paint: { "line-color": "#00CFC8", "line-width": 4.2, "line-opacity": 0.92 } });
      glMap.addLayer({ id: "route-car", type: "line", source: "trip-routes", filter: ["==", "mode", "car"], paint: { "line-color": "#F4C46B", "line-width": 3.4, "line-dasharray": [1.5, 1.5] } });
    }
    refreshGlMarkers();
  }

  function refreshGlMarkers() {
    glMarkers.forEach(m => m.remove());
    glMarkers = [];
    if (!glMap || !window.maplibregl) return;
    DATA.map3dPois.forEach(poi => {
      if (mapState.filterCat !== "ALL" && poi.cat !== mapState.filterCat) return;
      const el = document.createElement("button");
      el.type = "button";
      el.className = "gl-poi-pin" + (poi.id === mapState.selectedPoi ? " active" : "");
      el.style.background = CAT_COLORS[poi.cat] || "#0B6E6C";
      el.title = `${poi.name} (${poi.altM}m)`;
      el.setAttribute("aria-label", poi.name);
      el.textContent = poi.cat === "hotel" ? "H" : poi.cat === "halal" ? "☪" : poi.cat === "sos" ? "!" : poi.cat === "hub" ? "✈" : "▲";
      el.addEventListener("click", ev => { ev.stopPropagation(); selectPoi(poi.id, true); });
      const mk = new window.maplibregl.Marker({ element: el, anchor: "center" }).setLngLat([poi.lon, poi.lat]).addTo(glMap);
      glMarkers.push(mk);
    });
  }

  function mountGlMap(styleMode) {
    const stage = containerEl && containerEl.querySelector("#map3d-canvas-host");
    if (!stage) return;
    stopReliefLoop();
    stage.innerHTML = `<div class="gl-loading">${lang() === "bm" ? "Memuatkan peta 3D satelit/DEM..." : "Loading 3D satellite/DEM terrain..."}</div>`;
    loadMapLibre().then(ml => {
      if (mapState.mode === "relief") return;
      stage.innerHTML = "";
      const preset = DATA.map3dPresets[0];
      glMap = new ml.Map({
        container: stage,
        style: buildGlStyle(styleMode),
        center: preset.center,
        zoom: preset.zoom,
        pitch: preset.pitch,
        bearing: preset.bearing,
        maxPitch: 80,
        attributionControl: true
      });
      glMap.addControl(new ml.NavigationControl({ visualizePitch: true }), "bottom-right");
      glMap.on("load", () => {
        glReady = true;
        addGlRoutesAndMarkers();
        updateHud();
      });
      glMap.on("move", updateHud);
    }).catch(err => {
      glUnavailableReason = err ? String(err.message || err) : "Unavailable";
      mapState.mode = "relief";
      renderStage();
      updateModeButtons();
      onToastFn(lang() === "bm" ? "Luar talian/tiada WebGL — mod 3D Relief diaktifkan." : "Offline/no WebGL — switched to offline 3D Relief.");
    });
  }

  /* ------------------ Controls, HUD & Inspector ------------------ */
  function updateHud() {
    if (!containerEl) return;
    const hud = containerEl.querySelector("#map3d-hud");
    if (!hud) return;
    const poi = poiById(mapState.selectedPoi);
    let pitchDeg = 0, bearDeg = 0;
    if (mapState.mode !== "relief" && glMap && glReady) {
      pitchDeg = Math.round(glMap.getPitch());
      bearDeg = Math.round(glMap.getBearing());
    } else {
      pitchDeg = Math.round(90 - (mapState.cam.pitch * 180) / Math.PI);
      bearDeg = Math.round((mapState.cam.yaw * 180) / Math.PI);
    }
    hud.innerHTML = `<span>${lang() === "bm" ? "Condong" : "Pitch"} <strong>${pitchDeg}°</strong></span> · <span>${lang() === "bm" ? "Orbit" : "Bearing"} <strong>${bearDeg}°</strong></span> · <span>DEM <strong>${mapState.exaggeration.toFixed(1)}×</strong></span> · <span>▲ <strong>${poi.altM.toLocaleString()}m</strong></span>`;
  }

  function updateModeButtons() {
    if (!containerEl) return;
    containerEl.querySelectorAll("[data-m3d-mode]").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-m3d-mode") === mapState.mode);
    });
    const badge = containerEl.querySelector("#map3d-engine-badge");
    if (badge) {
      badge.textContent = mapState.mode === "relief"
        ? (lang() === "bm" ? "Offline 3D Relief" : "Offline 3D Relief")
        : (lang() === "bm" ? "Online DEM 3D" : "Online DEM 3D");
    }
  }

  function renderStage() {
    const stage = containerEl && containerEl.querySelector("#map3d-canvas-host");
    if (!stage) return;
    if (glMap) { try { glMap.remove(); } catch (_) {} glMap = null; glReady = false; glMarkers = []; }
    if (mapState.mode === "relief") {
      stage.innerHTML = `<canvas id="relief-3d-canvas" class="relief-canvas" aria-label="Interactive 3D Yunnan topographic relief map"></canvas>`;
      reliefCanvas = stage.querySelector("#relief-3d-canvas");
      reliefCtx = reliefCanvas.getContext("2d");
      bindReliefInteractions(reliefCanvas);
      startReliefLoop();
    } else {
      mountGlMap(mapState.mode);
    }
    updateModeButtons();
  }

  function renderInspector() {
    if (!containerEl) return;
    const panel = containerEl.querySelector("#map3d-inspector");
    if (!panel) return;
    const bm = lang() === "bm";
    const poi = poiById(mapState.selectedPoi);
    const urls = navUrls(poi);
    const statusBadge = poi.status === "booked"
      ? `<span class="badge badge-emerald">${bm ? "DIBAYAR" : "BOOKED"}</span>`
      : poi.status === "pending"
        ? `<span class="badge badge-crimson">${bm ? "BELUM TEMPAH" : "PENDING"}</span>`
        : "";
    const filteredList = DATA.map3dPois.filter(p => mapState.filterCat === "ALL" || p.cat === mapState.filterCat);

    panel.innerHTML = `
      <div class="m3d-poi-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap">
          <span class="badge" style="background:${CAT_COLORS[poi.cat]}22;color:${CAT_COLORS[poi.cat]}">${esc(t(CAT_SHORT[poi.cat]))}</span>
          ${statusBadge}
        </div>
        <h3 class="m3d-poi-title">${esc(poi.name)}</h3>
        <div class="m3d-poi-zh">${esc(poi.zh)}</div>
        <div class="m3d-poi-meta">
          <span>▲ <strong>${poi.altM.toLocaleString()} m</strong></span>
          <span>📍 ${poi.lat.toFixed(4)}, ${poi.lon.toFixed(4)}</span>
        </div>
        <p class="m3d-poi-desc">${esc(t(poi.summary))}</p>
        <div class="addr-copy-strip" style="margin-top:8px">
          <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"><strong>Didi:</strong> ${esc(poi.diditip)}</span>
          <button type="button" class="btn-secondary btn-sm" data-m3d-copy="${esc(poi.diditip)}">${bm ? "Salin" : "Copy"}</button>
        </div>
        <div class="m3d-nav-row">
          <a href="${esc(urls.amap)}" target="_blank" rel="noopener noreferrer" class="btn-primary btn-sm">Amap 高德 ↗</a>
          <a href="${esc(urls.google)}" target="_blank" rel="noopener noreferrer" class="btn-secondary btn-sm">Google Maps ↗</a>
          <a href="${esc(urls.apple)}" target="_blank" rel="noopener noreferrer" class="btn-secondary btn-sm">Apple Maps ↗</a>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">
          ${poi.day.map(dn => `<button type="button" class="btn-ghost btn-sm" data-m3d-day="${dn}">${bm ? "Buka H" : "Open D"}${dn} →</button>`).join("")}
        </div>
      </div>

      <div class="m3d-list-head">
        <strong>${bm ? `28 Lokasi (${filteredList.length})` : `28 Locations (${filteredList.length})`}</strong>
        <div class="filter-chips" style="gap:5px">
          ${["ALL", "scenic", "hotel", "halal", "hub", "sos"].map(c => `
            <button type="button" class="m3d-fchip ${mapState.filterCat === c ? "active" : ""}" data-m3d-cat="${c}">
              ${c === "ALL" ? (bm ? "Semua" : "All") : esc(t(CAT_SHORT[c]))}
            </button>`).join("")}
        </div>
      </div>
      <div class="m3d-poi-list" role="listbox" aria-label="${bm ? "Senarai lokasi 3D" : "3D locations list"}">
        ${filteredList.map(p => `
          <button type="button" class="m3d-list-item ${p.id === mapState.selectedPoi ? "active" : ""}" data-m3d-pick="${p.id}">
            <span class="m3d-dot" style="background:${CAT_COLORS[p.cat]}"></span>
            <span class="m3d-li-main">
              <strong>${esc(p.name)}</strong>
              <small>${p.altM.toLocaleString()}m · ${p.day.map(d => (bm ? "H" : "D") + d).join(",")}</small>
            </span>
          </button>`).join("")}
      </div>
    `;

    panel.querySelectorAll("[data-m3d-copy]").forEach(btn => {
      btn.addEventListener("click", () => onCopyFn(btn.getAttribute("data-m3d-copy"), bm ? "Alamat Didi disalin!" : "Didi address copied!"));
    });
    panel.querySelectorAll("[data-m3d-day]").forEach(btn => {
      btn.addEventListener("click", () => onJumpDayFn(Number(btn.getAttribute("data-m3d-day"))));
    });
    panel.querySelectorAll("[data-m3d-cat]").forEach(btn => {
      btn.addEventListener("click", () => {
        mapState.filterCat = btn.getAttribute("data-m3d-cat");
        renderInspector();
        refreshGlMarkers();
        if (mapState.mode === "relief") drawReliefFrame();
      });
    });
    panel.querySelectorAll("[data-m3d-pick]").forEach(btn => {
      btn.addEventListener("click", () => selectPoi(btn.getAttribute("data-m3d-pick"), true));
    });
  }

  function selectPoi(id, fly) {
    mapState.selectedPoi = id;
    const poi = poiById(id);
    if (fly) {
      if (mapState.mode !== "relief" && glMap && glReady) {
        glMap.flyTo({ center: [poi.lon, poi.lat], zoom: poi.lat < 20 ? 10.5 : 11.4, pitch: poi.id === "jdsm_peak" || poi.id === "tlg" ? 72 : 60, speed: 1.35, essential: true });
      } else {
        // Compute relief camera target if inside Yunnan box
        if (poi.lon >= RELIEF_BOUNDS.lonMin && poi.lon <= RELIEF_BOUNDS.lonMax && poi.lat >= RELIEF_BOUNDS.latMin && poi.lat <= RELIEF_BOUNDS.latMax) {
          const n = llToNorm(poi.lon, poi.lat);
          mapState.targetCam = { yaw: mapState.cam.yaw, pitch: poi.id === "jdsm_peak" ? 0.56 : 0.66, zoom: 1.95, tx: (n.u * 2 - 1) * 0.85, ty: (n.v * 2 - 1) * 0.85 };
        }
        drawReliefFrame();
      }
    }
    refreshGlMarkers();
    renderInspector();
    updateHud();
  }

  function applyPreset(presetId, instant) {
    const pr = DATA.map3dPresets.find(x => x.id === presetId) || DATA.map3dPresets[0];
    if (pr.focusPoi) mapState.selectedPoi = pr.focusPoi;
    if (mapState.mode !== "relief" && glMap && glReady) {
      glMap.flyTo({ center: pr.center, zoom: pr.zoom, pitch: pr.pitch, bearing: pr.bearing, speed: instant ? 10 : 1.25, essential: true });
    } else if (pr.reliefCam) {
      if (instant) {
        mapState.cam = Object.assign({}, pr.reliefCam);
        mapState.targetCam = null;
      } else {
        mapState.targetCam = Object.assign({}, pr.reliefCam);
      }
      drawReliefFrame();
    }
    renderInspector();
    updateHud();
  }

  function toggleFlythrough() {
    const btn = containerEl && containerEl.querySelector("#m3d-btn-fly");
    if (mapState.flying) {
      clearInterval(mapState.flyTimer);
      mapState.flying = false;
      if (btn) btn.textContent = lang() === "bm" ? "▶ Jelajah 3D" : "▶ 3D Fly-Through";
      return;
    }
    const seq = ["all", "kunming", "dali", "jdsm", "tlg", "shangrila", "yunnan"];
    let i = 0;
    mapState.flying = true;
    if (btn) btn.textContent = lang() === "bm" ? "■ Henti" : "■ Stop";
    applyPreset(seq[0]);
    mapState.flyTimer = setInterval(() => {
      i++;
      if (i >= seq.length || !containerEl || !document.body.contains(containerEl)) {
        clearInterval(mapState.flyTimer);
        mapState.flying = false;
        if (btn) btn.textContent = lang() === "bm" ? "▶ Jelajah 3D" : "▶ 3D Fly-Through";
        return;
      }
      applyPreset(seq[i]);
    }, 2800);
  }

  function mount(hostEl, opts) {
    if (!hostEl) return;
    containerEl = hostEl;
    if (opts) {
      if (opts.getLang) getLangFn = opts.getLang;
      if (opts.getTheme) getThemeFn = opts.getTheme;
      if (opts.onJumpDay) onJumpDayFn = opts.onJumpDay;
      if (opts.onCopy) onCopyFn = opts.onCopy;
      if (opts.onToast) onToastFn = opts.onToast;
      if (opts.focusDay != null && DAY_TO_POI[opts.focusDay]) {
        mapState.selectedPoi = DAY_TO_POI[opts.focusDay];
      }
    }

    // Default to offline 3D relief for instant guaranteed frame-1 3D visual (upgradable to Satellite/Topo in 1 click)
    const bm = lang() === "bm";
    containerEl.innerHTML = `
      <div class="m3d-studio" id="map3d-studio">
        <div class="m3d-toolbar">
          <div class="m3d-title-wrap">
            <div class="card-kicker" style="margin:0">${bm ? "STUDIO PETA 3D INTERAKTIF" : "INTERACTIVE 3D MAP STUDIO"}</div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:2px">
              <h2 class="card-title">${bm ? "Topografi 3D Yunnan & Navigasi GPS" : "3D Yunnan Terrain & GPS Navigation"}</h2>
              <span class="badge badge-jade" id="map3d-engine-badge">Offline 3D Relief</span>
            </div>
          </div>
          <div class="m3d-mode-row" role="group" aria-label="3D map engine">
            <button type="button" class="m3d-mbtn" data-m3d-mode="satellite">🛰️ ${bm ? "Satelit 3D" : "3D Satellite"}</button>
            <button type="button" class="m3d-mbtn" data-m3d-mode="topo">🗺️ ${bm ? "Topo 3D" : "3D Topo"}</button>
            <button type="button" class="m3d-mbtn active" data-m3d-mode="relief">⛰️ ${bm ? "Relief Offline" : "Offline Relief"}</button>
          </div>
          <div class="m3d-action-row">
            <button type="button" class="btn-primary btn-sm" id="m3d-btn-fly">▶ ${bm ? "Jelajah 3D" : "3D Fly-Through"}</button>
            <button type="button" class="btn-secondary btn-sm" id="m3d-btn-reset">🧭 ${bm ? "Reset" : "Reset"}</button>
            <button type="button" class="btn-secondary btn-sm" id="m3d-btn-fs">⛶ ${bm ? "Skrin Penuh" : "Fullscreen"}</button>
          </div>
        </div>

        <div class="m3d-presets" role="group" aria-label="Camera presets">
          ${DATA.map3dPresets.map(pr => `<button type="button" class="m3d-preset-btn" data-m3d-preset="${pr.id}">${esc(t(pr.label))}</button>`).join("")}
        </div>

        <div class="m3d-layout">
          <div class="m3d-stage" id="map3d-stage">
            <div id="map3d-canvas-host" class="m3d-canvas-host"></div>
            <div class="m3d-float-ctrl">
              <button type="button" id="m3d-zoom-in" title="Zoom in">+</button>
              <button type="button" id="m3d-zoom-out" title="Zoom out">−</button>
              <button type="button" id="m3d-tilt-2d" title="Top view">2D</button>
              <button type="button" id="m3d-tilt-3d" title="Dramatic 3D tilt">3D</button>
              <label class="m3d-exag" title="${bm ? "Ketinggian gunung" : "Terrain height"}">
                <span>${bm ? "Tinggi" : "Relief"}</span>
                <input id="m3d-exag-slider" type="range" min="1" max="3" step="0.1" value="${mapState.exaggeration}">
              </label>
            </div>
            <div class="m3d-hud" id="map3d-hud"></div>
            <div class="m3d-hint">${bm ? "Seret: Orbit 360° · Shift+Seret: Geser · Skrol: Zoom · Klik pin" : "Drag: Orbit 360° · Shift+Drag: Pan · Scroll: Zoom · Click pin"}</div>
          </div>
          <aside class="m3d-inspector" id="map3d-inspector"></aside>
        </div>
        <div class="route-legend" style="margin-top:10px">
          <span class="legend-item"><span class="legend-dash" style="border-top-color:#7C52B8"></span>${bm ? "Penerbangan (TG)" : "Flight (TG)"}</span>
          <span class="legend-item"><span class="legend-line" style="background:#00B5AE"></span>${bm ? "Bullet Train (D8652 / C319 / C644)" : "Bullet Train (D8652 / C319 / C644)"}</span>
          <span class="legend-item"><span class="legend-line" style="background:none;border-top:2.5px dashed #E5A93B;height:0"></span>${bm ? "Private Tour MPV" : "Private Tour MPV"}</span>
          <span class="legend-item"><span class="m3d-dot" style="background:#136B3B"></span>${bm ? "Halal & Masjid" : "Halal & Mosque"}</span>
          <span class="legend-item"><span class="m3d-dot" style="background:#B02E24"></span>${bm ? "Konsulat SOS" : "Consulate SOS"}</span>
        </div>
      </div>
    `;

    // Bind toolbar events
    containerEl.querySelectorAll("[data-m3d-mode]").forEach(btn => {
      btn.addEventListener("click", () => {
        const nextMode = btn.getAttribute("data-m3d-mode");
        mapState.userChoseMode = true;
        mapState.mode = nextMode;
        renderStage();
      });
    });
    containerEl.querySelectorAll("[data-m3d-preset]").forEach(btn => {
      btn.addEventListener("click", () => applyPreset(btn.getAttribute("data-m3d-preset")));
    });
    containerEl.querySelector("#m3d-btn-fly").addEventListener("click", toggleFlythrough);
    containerEl.querySelector("#m3d-btn-reset").addEventListener("click", () => applyPreset("yunnan"));
    containerEl.querySelector("#m3d-btn-fs").addEventListener("click", () => {
      const stage = containerEl.querySelector("#map3d-stage");
      if (!stage) return;
      if (document.fullscreenElement) document.exitFullscreen();
      else if (stage.requestFullscreen) stage.requestFullscreen().catch(() => {});
    });
    containerEl.querySelector("#m3d-zoom-in").addEventListener("click", () => {
      if (mapState.mode !== "relief" && glMap) glMap.zoomIn();
      else { mapState.targetCam = null; mapState.cam.zoom = Math.min(3.2, mapState.cam.zoom * 1.22); drawReliefFrame(); }
    });
    containerEl.querySelector("#m3d-zoom-out").addEventListener("click", () => {
      if (mapState.mode !== "relief" && glMap) glMap.zoomOut();
      else { mapState.targetCam = null; mapState.cam.zoom = Math.max(0.75, mapState.cam.zoom * 0.82); drawReliefFrame(); }
    });
    containerEl.querySelector("#m3d-tilt-2d").addEventListener("click", () => {
      if (mapState.mode !== "relief" && glMap) glMap.easeTo({ pitch: 0 });
      else { mapState.targetCam = Object.assign({}, mapState.cam, { pitch: 1.25 }); drawReliefFrame(); }
    });
    containerEl.querySelector("#m3d-tilt-3d").addEventListener("click", () => {
      if (mapState.mode !== "relief" && glMap) glMap.easeTo({ pitch: 68 });
      else { mapState.targetCam = Object.assign({}, mapState.cam, { pitch: 0.56 }); drawReliefFrame(); }
    });
    containerEl.querySelector("#m3d-exag-slider").addEventListener("input", e => {
      mapState.exaggeration = Number(e.target.value) || 1.8;
      if (mapState.mode !== "relief" && glMap && glReady) glMap.setTerrain({ source: "dem", exaggeration: mapState.exaggeration });
      else drawReliefFrame();
      updateHud();
    });

    renderStage();
    renderInspector();
  }

  function refreshTheme() {
    if (mapState.mode === "relief") drawReliefFrame();
  }

  window.YUNNAN_MAP3D = {
    mount,
    selectPoi,
    applyPreset,
    refreshTheme,
    focusDay: dayNum => { if (DAY_TO_POI[dayNum]) selectPoi(DAY_TO_POI[dayNum], true); },
    getStats: () => ({ pois: DATA.map3dPois.length, presets: DATA.map3dPresets.length, mode: mapState.mode, selectedPoi: mapState.selectedPoi, canvasOk: !!(reliefCanvas && reliefCanvas.width > 0) })
  };
})();
