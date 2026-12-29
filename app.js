/* ==========================================================================
   Kembara Yunnan & Shangri-La 2027 — Interactive Application Logic (v2)
   100% offline · zero external CDNs · localStorage · .ics export · zh-CN TTS
   ========================================================================== */
(function () {
  "use strict";

  const DATA = window.YUNNAN_DATA;
  const STORAGE_KEY = "yunnan2027_state_v3";
  const PREV_STORAGE_KEY = "yunnan2027_state_v2";

  const CAT_COLORS = {
    flight: "#5E3F8A",
    hotel: "#1B4D7E",
    transport: "#0B6E6C",
    food: "#136B3B",
    activities: "#9E630F",
    shopping: "#B02E24"
  };

  const CAT_LABELS = {
    flight: { bm: "Penerbangan", en: "Flights" },
    hotel: { bm: "Hotel", en: "Hotels" },
    transport: { bm: "Pengangkutan", en: "Transport" },
    food: { bm: "Makanan Halal", en: "Halal Food" },
    activities: { bm: "Aktiviti & Tour", en: "Activities & Tours" },
    shopping: { bm: "Insurans/e-SIM/Lain", en: "Insurance/e-SIM/Other" }
  };

  const FC_CAT_LABELS = {
    Halal: { bm: "Halal", en: "Halal" },
    Solat: { bm: "Solat", en: "Prayer" },
    Teksi: { bm: "Teksi", en: "Taxi" },
    Tren: { bm: "Tren", en: "Train" },
    Bayar: { bm: "Bayar", en: "Pay" },
    Altitud: { bm: "Altitud", en: "Altitude" },
    Hotel: { bm: "Hotel", en: "Hotel" },
    Kecemasan: { bm: "Kecemasan", en: "SOS" }
  };

  // Crisp inline SVG mini flags (renders consistently on Windows/macOS/Android/iOS)
  const SVG_FLAGS = {
    my: '<svg width="16" height="11" viewBox="0 0 28 18" style="display:inline-block;vertical-align:-1px;border-radius:2px;box-shadow:0 0 0 1px rgba(0,0,0,0.12)"><rect width="28" height="18" fill="#CC0001"/><path d="M0,1.3h28M0,3.9h28M0,6.5h28M0,9.1h28M0,11.7h28M0,14.3h28M0,16.9h28" stroke="#fff" stroke-width="1.3"/><rect width="14" height="10" fill="#010066"/><circle cx="6.2" cy="5" r="3" fill="#FC0"/><circle cx="7.2" cy="5" r="2.4" fill="#010066"/><circle cx="9.8" cy="5" r="1.1" fill="#FC0"/></svg>',
    th: '<svg width="16" height="11" viewBox="0 0 28 18" style="display:inline-block;vertical-align:-1px;border-radius:2px;box-shadow:0 0 0 1px rgba(0,0,0,0.12)"><rect width="28" height="18" fill="#A51931"/><rect y="3" width="28" height="12" fill="#F4F5F8"/><rect y="6" width="28" height="6" fill="#2D2A4A"/></svg>',
    cn: '<svg width="16" height="11" viewBox="0 0 28 18" style="display:inline-block;vertical-align:-1px;border-radius:2px;box-shadow:0 0 0 1px rgba(0,0,0,0.12)"><rect width="28" height="18" fill="#DE2910"/><polygon points="5,3 5.9,5.7 8.8,5.7 6.5,7.3 7.4,10 5,8.3 2.6,10 3.5,7.3 1.2,5.7 4.1,5.7" fill="#FFDE00"/><circle cx="10" cy="3" r="0.8" fill="#FFDE00"/><circle cx="11.5" cy="5" r="0.8" fill="#FFDE00"/><circle cx="11.5" cy="7.5" r="0.8" fill="#FFDE00"/><circle cx="10" cy="9.4" r="0.8" fill="#FFDE00"/></svg>'
  };

  function defaultState() {
    return {
      lang: "bm",
      theme: "light",
      view: "overview",
      activeDay: 0,
      selectedCity: "kmg",
      budgetMode: "sheet",
      rmbRate: DATA.meta.defaultRates.rmbToMyr,
      thbRate: DATA.meta.defaultRates.thbToMyr,
      halalCity: "ALL",
      halalType: "ALL",
      fcCat: "ALL",
      fcQuery: "",
      checklist: {},
      dayNotes: {},
      budgetRows: DATA.sheetBudgetRows.map(r => Object.assign({}, r)),
      splitItems: DATA.defaultSplitItems.map(s => Object.assign({}, s)),
      cardIndex: 0
    };
  }

  let state = loadState();
  let journeyTimer = null;

  function loadState() {
    const base = defaultState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          return Object.assign(base, parsed, {
            budgetRows: Array.isArray(parsed.budgetRows) && parsed.budgetRows.length === 8 ? parsed.budgetRows : base.budgetRows,
            splitItems: Array.isArray(parsed.splitItems) ? parsed.splitItems : base.splitItems
          });
        }
      }
      // Migrate user preferences/checklist/notes from v2 while refreshing synced Sheet budget & split
      const prevRaw = localStorage.getItem(PREV_STORAGE_KEY);
      if (prevRaw) {
        const prev = JSON.parse(prevRaw);
        if (prev && typeof prev === "object") {
          return Object.assign(base, {
            lang: prev.lang || base.lang,
            theme: prev.theme || base.theme,
            rmbRate: prev.rmbRate || base.rmbRate,
            thbRate: prev.thbRate || base.thbRate,
            checklist: prev.checklist || base.checklist,
            dayNotes: prev.dayNotes || base.dayNotes
          });
        }
      }
    } catch (_) { /* ignore */ }
    return base;
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) { /* ignore */ }
  }

  function escapeHtml(val) {
    return String(val == null ? "" : val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderZhBreaks(zh) {
    return escapeHtml(zh).replace(/\n/g, "<br>");
  }

  function t(obj) {
    if (typeof obj === "string") return obj;
    if (!obj) return "";
    return obj[state.lang] || obj.bm || obj.en || "";
  }

  function ui(key) {
    return (DATA.i18n[state.lang] && DATA.i18n[state.lang][key]) || DATA.i18n.bm[key] || key;
  }

  function dayPrefix() { return state.lang === "bm" ? "H" : "D"; }

  function fmtRM(n) {
    const num = Number(n) || 0;
    return "RM" + num.toLocaleString("en-MY", { minimumFractionDigits: num % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 });
  }

  function toast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._tid);
    toast._tid = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function copyText(text, successMsg) {
    const clean = String(text || "").replace(/\n/g, "");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(clean).then(
        () => toast(successMsg || (state.lang === "bm" ? "Disalin!" : "Copied!")),
        () => fallbackCopy(clean, successMsg)
      );
    } else {
      fallbackCopy(clean, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (_) {}
    document.body.removeChild(ta);
    toast(successMsg || (state.lang === "bm" ? "Disalin!" : "Copied!"));
  }

  /* ---------------------- Budget Computation ---------------------- */
  function computeBudgetTotals(mode) {
    const rows = state.budgetRows.map(r => Object.assign({}, r));
    if (mode === "realistic") {
      DATA.realisticAdjustments.forEach(adj => {
        if (rows[adj.day]) {
          rows[adj.day][adj.cat] = (Number(rows[adj.day][adj.cat]) || 0) + adj.delta;
        }
      });
    }
    const cats = { flight: 0, hotel: 0, transport: 0, food: 0, shopping: 0, activities: 0 };
    const dayTotals = rows.map(r => {
      let sum = 0;
      Object.keys(cats).forEach(k => {
        const v = Number(r[k]) || 0;
        cats[k] += v;
        sum += v;
      });
      return sum;
    });
    const grand = Object.values(cats).reduce((a, b) => a + b, 0);
    return { rows, cats, dayTotals, grand, perPax: grand / 2, landPerPax: (grand - cats.flight) / 2 };
  }

  function computeSplitTotals() {
    let hafizulPaid = 0, saniPaid = 0, splitDirect = 0, unpaid = 0;
    state.splitItems.forEach(it => {
      const amt = Number(it.amount) || 0;
      if (it.payer === "hafizul") hafizulPaid += amt;
      else if (it.payer === "sani") saniPaid += amt;
      else if (it.payer === "split") splitDirect += amt;
      else unpaid += amt;
    });
    return { hafizulPaid, saniPaid, splitDirect, unpaid, saniOwesHafizul: (hafizulPaid - saniPaid) / 2 };
  }

  /* ---------------------- .ICS Calendar Export (Surprise Me!) ---------------------- */
  function exportIcsReminders() {
    const events = [
      { dt: "20270506", title: "Book CRH D8652 (Kunming -> Dali 07:13)", desc: "15-day booking window opens! ¥145, 2nd Class. Use Trip.com or Railway 12306." },
      { dt: "20270507", title: "Book CRH C319 (Dali -> Lijiang 11:24)", desc: "15-day booking window opens! ¥80, 2nd Class." },
      { dt: "20270510", title: "CRITICAL: Book CRH C644 (Shangri-La -> Kunming 07:22)", desc: "High sell-out risk! Scenic gorge bridge route, 1st Class (~RM300/pax)." },
      { dt: "20270516", title: "Submit Thailand TDAC (Free) for BKK Layover", desc: "Required for D0 Bangkok exit (19 May). Portal: https://tdac.immigration.go.th" },
      { dt: "20270517", title: "Request Thai Airways MOML (Muslim Meal) — 4 Sectors", desc: "Call/manage booking 48h prior for TG416, TG612, TG613 & TG419." },
      { dt: "20270519", title: "DEPARTURE: Kembara Yunnan 2027 (TG416 14:10 KLIA T1)", desc: "Hafizul & Sani · Al Meroz Bangkok + Faraya Dinner Cruise." }
    ];
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Kembara Yunnan 2027//Hafizul & Sani//EN",
      "CALSCALE:GREGORIAN"
    ];
    events.forEach((ev, i) => {
      lines.push(
        "BEGIN:VEVENT",
        `UID:yunnan2027-rem-${i}@trip.local`,
        `DTSTAMP:20261229T000000Z`,
        `DTSTART;VALUE=DATE:${ev.dt}`,
        `SUMMARY:${ev.title}`,
        `DESCRIPTION:${ev.desc}`,
        "END:VEVENT"
      );
    });
    lines.push("END:VCALENDAR");
    const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "yunnan-2027-deadlines.ics";
    a.click();
    URL.revokeObjectURL(url);
    toast(state.lang === "bm" ? "Peringatan kalendar (.ics) dimuat turun!" : "Calendar reminders (.ics) downloaded!");
  }

  /* ---------------------- Theme & Language ---------------------- */
  function applyThemeAndLang() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.documentElement.setAttribute("lang", state.lang === "bm" ? "ms" : "en");
    document.title = state.lang === "bm"
      ? "Kembara Yunnan & Shangri-La 2027 · Hafizul & Sani"
      : "Yunnan & Shangri-La Journey 2027 · Hafizul & Sani";
    document.querySelectorAll("[data-lang-ind]").forEach(el => {
      el.classList.toggle("active-lang", el.getAttribute("data-lang-ind") === state.lang);
    });
    document.querySelectorAll("[data-i18n]").forEach(el => {
      el.textContent = ui(el.getAttribute("data-i18n"));
    });
    const alertBadge = document.getElementById("alert-count-badge");
    if (alertBadge) alertBadge.textContent = String(DATA.discrepancies.length);
    translateExpenseModal();
    updateCountdown();
  }

  function translateExpenseModal() {
    const bm = state.lang === "bm";
    const lbl = document.getElementById("exp-label");
    if (lbl) lbl.placeholder = bm ? "cth: Hotel Dali Huajian Lianju" : "e.g. Dali Huajian Lianju Hotel";
    const payerSel = document.getElementById("exp-payer");
    if (payerSel) {
      payerSel.options[2].textContent = bm ? "Kongsi Terus (50/50)" : "Direct Split (50/50)";
      payerSel.options[3].textContent = bm ? "Belum Dibayar (Anggaran)" : "Unpaid (Estimate)";
    }
    const daySel = document.getElementById("exp-day");
    if (daySel) {
      const m = bm ? "Mei" : "May";
      const labels = [
        `${dayPrefix()}0 · 19 ${m} (BKK)`,
        `${dayPrefix()}1 · 20 ${m} (KMG)`,
        `${dayPrefix()}2 · 21 ${m} (Dali)`,
        `${dayPrefix()}3 · 22 ${m} (Lijiang)`,
        `${dayPrefix()}4 · 23 ${m} (JDSM)`,
        `${dayPrefix()}5 · 24 ${m} (Shangri-La)`,
        `${dayPrefix()}6 · 25 ${m} (KMG)`,
        `${dayPrefix()}7 · 26 ${m} (KUL)`
      ];
      labels.forEach((txt, i) => { if (daySel.options[i]) daySel.options[i].textContent = txt; });
    }
  }

  function daysLeftText() {
    const diffDays = Math.ceil((new Date(DATA.meta.startDateISO).getTime() - Date.now()) / 86400000);
    if (diffDays < 0) return state.lang === "bm" ? "Sedang berlangsung / Selesai" : "Ongoing / Completed";
    return state.lang === "bm" ? `${diffDays} hari lagi` : `${diffDays} days left`;
  }

  function updateCountdown() {
    const el = document.getElementById("countdown-days");
    if (!el) return;
    const diffDays = Math.ceil((new Date(DATA.meta.startDateISO).getTime() - Date.now()) / 86400000);
    el.textContent = diffDays >= 0 ? String(diffDays) : "✓";
  }

  /* ---------------------- View Routing ---------------------- */
  function setView(view, opts) {
    const valid = ["overview", "itinerary", "budget", "halal", "prep", "advisor"];
    if (!valid.includes(view)) view = "overview";
    state.view = view;
    if (opts && typeof opts.day === "number" && opts.day >= 0 && opts.day <= 7) {
      state.activeDay = opts.day;
    }
    saveState();

    document.querySelectorAll(".view-panel").forEach(p => {
      p.classList.toggle("active", p.id === "view-" + view);
    });
    document.querySelectorAll(".nav-tab").forEach(btn => {
      const act = btn.getAttribute("data-view") === view;
      btn.classList.toggle("active", act);
      btn.setAttribute("aria-selected", act ? "true" : "false");
    });
    document.querySelectorAll(".mob-tab").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-view") === view);
    });

    renderCurrentView();
    if (!opts || !opts.noScroll) window.scrollTo({ top: 0, behavior: "auto" });
  }

  function renderCurrentView() {
    switch (state.view) {
      case "overview": renderOverview(); break;
      case "itinerary": renderItinerary(); break;
      case "budget": renderBudget(); break;
      case "halal": renderHalal(); break;
      case "prep": renderPrep(); break;
      case "advisor": renderAdvisor(); break;
    }
  }

  function renderAllForPrint() {
    renderOverview();
    renderItinerary();
    renderBudget();
    renderHalal();
    renderPrep();
    renderAdvisor();
  }

  /* ---------------------- SVG Charts & Map ---------------------- */
  function renderRouteMapSvg() {
    const cityMap = Object.fromEntries(DATA.mapCities.map(c => [c.id, c]));
    const modeColor = { flight: "#5E3F8A", train: "#0B6E6C", car: "#9E630F" };

    const paths = DATA.routeSegments.map(seg => {
      const a = cityMap[seg.from], b = cityMap[seg.to];
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      let cx = mx, cy = my;
      if (seg.from === "kul" && seg.to === "bkk") { cx = mx - 18; cy = my - 10; }
      else if (seg.from === "bkk" && seg.to === "kmg") { cx = mx + 26; cy = my + 12; }
      else if (seg.from === "kmg" && seg.to === "bkk") { cx = mx - 24; cy = my - 14; }
      else if (seg.from === "bkk" && seg.to === "kul") { cx = mx + 20; cy = my + 14; }
      else if (seg.from === "shangrila" && seg.to === "kmg") { cx = mx + 55; cy = my - 42; }
      else if (seg.from === "kmg" && seg.to === "dali") { cx = mx; cy = my + 18; }
      else if (seg.from === "dali" && seg.to === "lijiang") { cx = mx - 18; cy = my; }

      const isActive = seg.from === state.selectedCity || seg.to === state.selectedCity;
      const dash = seg.mode === "flight" ? 'stroke-dasharray="7 5"' : seg.mode === "car" ? 'stroke-dasharray="3 3"' : "";
      return `<path d="M${a.x},${a.y} Q${cx},${cy} ${b.x},${b.y}" fill="none" stroke="${modeColor[seg.mode]}" stroke-width="${isActive ? 3.4 : 2.1}" stroke-opacity="${isActive ? 1 : 0.5}" stroke-linecap="round" ${dash}/>`;
    }).join("");

    // Clean, non-overlapping label placement verified against divider lines
    const labelOffsets = {
      kul: { dx: 14, dy: 4, anchor: "start" },
      bkk: { dx: 14, dy: 14, anchor: "start" },
      kmg: { dx: 12, dy: -16, anchor: "start" },
      dali: { dx: -14, dy: 14, anchor: "end" },
      lijiang: { dx: -14, dy: 6, anchor: "end" },
      jdsm: { dx: 14, dy: 2, anchor: "start" },
      tlg: { dx: -14, dy: 2, anchor: "end" },
      shangrila: { dx: 14, dy: 2, anchor: "start" }
    };

    const nodes = DATA.mapCities.map(c => {
      const sel = c.id === state.selectedCity;
      const off = labelOffsets[c.id] || { dx: 12, dy: 4, anchor: "start" };
      const dotColor = c.id === "jdsm" ? "#B02E24" : c.id === "shangrila" ? "#9E630F" : c.id === "bkk" ? "#5E3F8A" : "#0B6E6C";
      const shortName = c.name.replace(" (KLIA)", "").replace(" (BKK)", "").replace(" (KMG)", "");
      return `
        <g class="map-node ${sel ? "selected" : ""}" data-city-id="${c.id}" tabindex="0" role="button" aria-label="${escapeHtml(c.name)} ${escapeHtml(c.alt)}">
          ${sel ? `<circle class="pin-pulse" cx="${c.x}" cy="${c.y}" r="11" fill="${dotColor}" fill-opacity="0.32"/>` : ""}
          <circle class="pin-core" cx="${c.x}" cy="${c.y}" r="${sel ? 9 : 6.5}" fill="${dotColor}" stroke="#FFFFFF" stroke-width="2.5"/>
          <text x="${c.x + off.dx}" y="${c.y + off.dy}" text-anchor="${off.anchor}" font-size="12.5" font-weight="700" fill="var(--ink)" stroke="var(--surface)" stroke-width="3.6" paint-order="stroke">${escapeHtml(shortName)}</text>
          <text x="${c.x + off.dx}" y="${c.y + off.dy + 13}" text-anchor="${off.anchor}" font-size="10.2" font-weight="600" fill="var(--ink-muted)" stroke="var(--surface)" stroke-width="2.8" paint-order="stroke">${escapeHtml(c.zh)} · ${escapeHtml(c.alt)}</text>
        </g>`;
    }).join("");

    return `
      <svg class="route-svg" viewBox="0 0 680 430" role="img" aria-label="Interactive route map from KLIA to Bangkok, Kunming, Dali, Lijiang, JDSM and Shangri-La">
        <defs>
          <radialGradient id="himalayaGlow" cx="35%" cy="18%" r="48%">
            <stop offset="0%" stop-color="#0B6E6C" stop-opacity="0.16"/>
            <stop offset="100%" stop-color="#0B6E6C" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect x="0" y="0" width="680" height="430" fill="url(#himalayaGlow)"/>
        <g fill="none" stroke="var(--border-strong)" stroke-opacity="0.42" stroke-width="1">
          <path d="M20,90 Q170,20 340,70 T660,120"/>
          <path d="M10,160 Q180,100 360,140 T670,190"/>
          <path d="M15,245 Q210,185 400,220 T675,270"/>
          <path d="M0,330 Q180,295 360,340 T680,360"/>
        </g>
        <!-- Stylized China / Yunnan vs SEA border -->
        <path d="M40,308 Q200,328 360,306 T660,324" fill="none" stroke="var(--border-strong)" stroke-width="1.3" stroke-dasharray="4 6"/>
        <text x="652" y="314" text-anchor="end" font-size="9.5" font-weight="800" fill="var(--ink-muted)" letter-spacing="1.2">YUNNAN, CHINA</text>
        <text x="652" y="340" text-anchor="end" font-size="9.5" font-weight="800" fill="var(--ink-muted)" letter-spacing="1.2">THAILAND / MALAYSIA</text>
        <!-- Decorative Erhai Lake & peaks -->
        <ellipse cx="386" cy="212" rx="7" ry="18" transform="rotate(-12 386 212)" fill="#4FA6C4" fill-opacity="0.45"/>
        <g fill="var(--border-strong)" fill-opacity="0.34">
          <polygon points="440,86 456,56 472,86"/>
          <polygon points="456,86 470,62 484,86"/>
          <polygon points="140,74 156,46 172,74"/>
        </g>
        <g transform="translate(634,46)" opacity="0.7">
          <circle r="16" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.2"/>
          <path d="M0,-12 L3,0 L0,12 L-3,0 Z" fill="var(--jade)"/>
          <text y="-19" text-anchor="middle" font-size="9" font-weight="800" fill="var(--ink)">N</text>
        </g>
        ${paths}
        ${nodes}
      </svg>`;
  }

  function renderAltitudeSvg() {
    const W = 760, H = 262;
    const padL = 56, padR = 26, padT = 34, padB = 46;
    const innerW = W - padL - padR, innerH = H - padT - padB;
    const maxAlt = 5000;
    const xPos = i => padL + (i / 7) * innerW;
    const yPos = a => padT + innerH - (a / maxAlt) * innerH;

    const sleepPts = DATA.days.map((d, i) => `${xPos(i).toFixed(1)},${yPos(d.altSleepM).toFixed(1)}`).join(" ");
    const peakPts = DATA.days.map((d, i) => `${xPos(i).toFixed(1)},${yPos(d.altPeakM).toFixed(1)}`).join(" ");
    const sleepArea = `M${xPos(0)},${yPos(0)} ` + DATA.days.map((d, i) => `L${xPos(i).toFixed(1)},${yPos(d.altSleepM).toFixed(1)}`).join(" ") + ` L${xPos(7)},${yPos(0)} Z`;

    const yGrid = [0, 1500, 2500, 3500, 4500].map(alt => {
      const y = yPos(alt).toFixed(1);
      return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="var(--border)" stroke-dasharray="${alt === 0 ? "" : "4 4"}"/>
              <text x="${padL - 8}" y="${Number(y) + 4}" text-anchor="end" font-size="10.5" font-weight="600" fill="var(--ink-muted)">${alt === 0 ? "0m" : (alt / 1000).toFixed(1) + "km"}</text>`;
    }).join("");

    const pts = DATA.days.map((d, i) => {
      const x = xPos(i);
      const yp = yPos(d.altPeakM);
      const ys = yPos(d.altSleepM);
      const isPeakDiff = d.altPeakM > d.altSleepM + 300;
      const color = d.altPeakM >= 4000 ? "#B02E24" : d.altSleepM >= 3000 ? "#9E630F" : "#0B6E6C";
      const sleepLbl = d.dayNum === 5
        ? `<text x="${x}" y="${ys - 12}" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--gold)" stroke="var(--surface)" stroke-width="2.5" paint-order="stroke">3,200m</text>`
        : "";
      const peakLbl = isPeakDiff
        ? `<text x="${x}" y="${yp - 12}" text-anchor="middle" font-size="10" font-weight="800" fill="${color}" stroke="var(--surface)" stroke-width="2.5" paint-order="stroke">${d.altPeakM.toLocaleString()}m${d.dayNum === 6 ? "→1.9k" : ""}</text>`
        : "";
      return `
        <g style="cursor:pointer" data-jump-day="${d.dayNum}">
          ${isPeakDiff ? `<line x1="${x}" y1="${yp}" x2="${x}" y2="${ys}" stroke="${color}" stroke-width="2" stroke-dasharray="3 2" opacity="0.72"/>
          <circle cx="${x}" cy="${yp}" r="5.8" fill="${color}" stroke="#fff" stroke-width="2"/>${peakLbl}` : ""}
          <circle cx="${x}" cy="${ys}" r="5.5" fill="var(--jade)" stroke="#fff" stroke-width="2"/>
          ${sleepLbl}
          <text x="${x}" y="${H - 22}" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink)">${dayPrefix()}${d.dayNum}</text>
          <text x="${x}" y="${H - 8}" text-anchor="middle" font-size="9.5" fill="var(--ink-muted)">${d.tempMin}–${d.tempMax}°C</text>
        </g>`;
    }).join("");

    // Left-anchored risk band labels where H0-H3 are low -> zero overlap with H4-H6!
    return `
      <svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Altitude profile and AMS risk zones from Day 0 to Day 7">
        <rect x="${padL}" y="${yPos(5000)}" width="${innerW}" height="${yPos(3500) - yPos(5000)}" fill="#B02E24" fill-opacity="0.09"/>
        <rect x="${padL}" y="${yPos(3500)}" width="${innerW}" height="${yPos(2500) - yPos(3500)}" fill="#9E630F" fill-opacity="0.09"/>
        <rect x="${padL}" y="${yPos(2500)}" width="${innerW}" height="${yPos(0) - yPos(2500)}" fill="#136B3B" fill-opacity="0.06"/>
        <text x="${padL + 10}" y="${yPos(4250)}" text-anchor="start" font-size="9.8" font-weight="800" fill="#B02E24" opacity="0.9">${state.lang === "bm" ? "RISIKO TINGGI (>3,500m)" : "HIGH AMS RISK (>3,500m)"}</text>
        <text x="${padL + 10}" y="${yPos(2960)}" text-anchor="start" font-size="9.8" font-weight="800" fill="#9E630F" opacity="0.9">${state.lang === "bm" ? "BERJAGA (2,500–3,500m)" : "CAUTION (2,500–3,500m)"}</text>
        ${yGrid}
        <path d="${sleepArea}" fill="var(--jade)" fill-opacity="0.16"/>
        <polyline points="${peakPts}" fill="none" stroke="#B02E24" stroke-width="1.6" stroke-dasharray="4 4" opacity="0.52"/>
        <polyline points="${sleepPts}" fill="none" stroke="var(--jade)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
        ${pts}
      </svg>`;
  }

  function renderDonutSvg(cats, total) {
    const r = 68, cx = 92, cy = 92, circ = 2 * Math.PI * r;
    let offset = 0;
    const slices = Object.keys(cats).filter(k => cats[k] > 0).map(k => {
      const len = (total > 0 ? cats[k] / total : 0) * circ;
      const el = `<circle r="${r}" cx="${cx}" cy="${cy}" fill="none" stroke="${CAT_COLORS[k]}" stroke-width="26" stroke-dasharray="${len.toFixed(2)} ${(circ - len).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 ${cx} ${cy})"/>`;
      offset += len;
      return el;
    }).join("");
    return `
      <svg viewBox="0 0 184 184" width="184" height="184" role="img" aria-label="Budget category donut chart">
        <circle r="${r}" cx="${cx}" cy="${cy}" fill="none" stroke="var(--bg-subtle)" stroke-width="26"/>
        ${slices}
        <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink-muted)">${state.lang === "bm" ? "JUMLAH 2 PAX" : "2 PAX TOTAL"}</text>
        <text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="15.5" font-weight="800" font-family="var(--font-mono)" fill="var(--ink)">${fmtRM(total)}</text>
      </svg>`;
  }

  function renderDailyBarSvg(dayTotals) {
    const W = 540, H = 212;
    const padL = 50, padR = 14, padT = 26, padB = 34;
    const innerW = W - padL - padR, innerH = H - padT - padB;
    const maxVal = Math.max(2000, ...dayTotals) * 1.12;
    const bw = innerW / 8;

    const bars = dayTotals.map((val, i) => {
      const h = (val / maxVal) * innerH;
      const x = padL + i * bw + bw * 0.16;
      const w = bw * 0.68;
      const y = padT + innerH - h;
      const fill = i === 0 || i === 7 ? "#5E3F8A" : i === 4 ? "#9E630F" : "#0B6E6C";
      const lbl = (val % 1 === 0 ? val.toLocaleString("en-MY") : val.toLocaleString("en-MY", { minimumFractionDigits: 1, maximumFractionDigits: 1 }));
      return `
        <g style="cursor:pointer" data-jump-day="${i}">
          <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${Math.max(2, h).toFixed(1)}" rx="6" fill="${fill}"><title>${dayPrefix()}${i}: RM${lbl}</title></rect>
          <text x="${(x + w / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="9.1" font-weight="700" fill="var(--ink)">${lbl}</text>
          <text x="${(x + w / 2).toFixed(1)}" y="${H - 12}" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink-secondary)">${dayPrefix()}${i}</text>
        </g>`;
    }).join("");

    return `
      <svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Daily budget bar chart">
        <line x1="${padL}" y1="${padT + innerH}" x2="${W - padR}" y2="${padT + innerH}" stroke="var(--border-strong)"/>
        <text x="${padL - 6}" y="${padT + 8}" text-anchor="end" font-size="9.5" fill="var(--ink-muted)">${Math.round(maxVal).toLocaleString()}</text>
        <text x="${padL - 6}" y="${padT + innerH}" text-anchor="end" font-size="9.5" fill="var(--ink-muted)">0</text>
        ${bars}
      </svg>`;
  }

  /* ---------------------- VIEW 1: Overview & Map ---------------------- */
  function renderOverview() {
    const bm = state.lang === "bm";
    const bt = computeBudgetTotals(state.budgetMode);
    const sp = computeSplitTotals();
    const selCity = DATA.mapCities.find(c => c.id === state.selectedCity) || DATA.mapCities[2];
    const doneCount = Object.values(state.checklist).filter(Boolean).length;
    const totalChecks = DATA.checklistGroups.reduce((s, g) => s + g.items.length, 0);
    const modeTag = state.budgetMode === "realistic" ? (bm ? "Mod Realistik" : "Realistic Mode") : (bm ? "Sheet Asal" : "Sheet Exact");
    const totalLbl = state.budgetMode === "realistic" ? (bm ? "Bajet Realistik (2 Pax)" : "Realistic Total (2 Pax)") : (bm ? "Jumlah Bajet (Sheet)" : "Sheet Total (2 Pax)");

    const html = `
      <div class="stack-lg">
        <section class="card hero-card">
          <svg class="hero-bg-art" viewBox="0 0 1000 320" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0,260 L140,140 L250,210 L420,90 L570,195 L720,105 L880,180 L1000,120 L1000,320 L0,320 Z" fill="#FFFFFF" fill-opacity="0.35"/>
            <path d="M0,290 L190,190 L330,255 L520,150 L680,235 L860,165 L1000,220 L1000,320 L0,320 Z" fill="#8AE0DC" fill-opacity="0.28"/>
          </svg>
          <div class="hero-content">
            <div>
              <div class="hero-eyebrow">${SVG_FLAGS.my} → ${SVG_FLAGS.th} → ${SVG_FLAGS.cn} · ${bm ? "MESRA MUSLIM · 2 PAX" : "MUSLIM-FRIENDLY · 2 PAX"} · ${daysLeftText()}</div>
              <h1 class="hero-title">${t(DATA.meta.tripTitle)}</h1>
              <p class="hero-subtitle">${t(DATA.meta.dateRange)}. ${bm ? "Panduan interaktif lengkap dengan peta laluan, profil altitud JDSM 4,680m, kalkulator kongsi kos Hafizul & Sani, dan 14 kad skrin penuh bahasa Cina — 100% luar talian." : "Interactive companion featuring route map, JDSM 4,680m altitude profile, Hafizul & Sani cost-split ledger, and 14 full-screen Chinese flashcards — 100% offline."}</p>
              <div class="hero-cta-row">
                <button type="button" class="btn-primary hero-btn-solid" data-nav="itinerary">${bm ? "Buka Itinerari Harian →" : "Open Daily Itinerary →"}</button>
                <button type="button" class="btn-secondary hero-btn-outline" data-open-card="0">${bm ? "Kad Halal Cina" : "Halal Flashcard"}</button>
                <button type="button" class="btn-secondary hero-btn-outline" id="btn-export-ics">${bm ? "Simpan Tarikh (.ics)" : "Export Deadlines (.ics)"}</button>
                <button type="button" class="btn-secondary hero-btn-outline" data-nav="advisor">${bm ? `Semak ${DATA.discrepancies.length} Isu` : `Review ${DATA.discrepancies.length} Alerts`}</button>
              </div>
            </div>
            <div class="hero-kpi-grid">
              <div class="hero-kpi" style="cursor:pointer" id="kpi-toggle-budget" title="${bm ? "Klik untuk togol Sheet vs Realistik" : "Click to toggle Sheet vs Realistic"}">
                <div class="hero-kpi-label">${totalLbl} ⇄</div>
                <div class="hero-kpi-value">${fmtRM(bt.grand)}</div>
                <div class="hero-kpi-sub">${fmtRM(bt.perPax)} / pax · ${modeTag}</div>
              </div>
              <div class="hero-kpi">
                <div class="hero-kpi-label">${bm ? "Baki (Sani → Hafizul)" : "Split (Sani Owes Hafizul)"}</div>
                <div class="hero-kpi-value">${fmtRM(Math.abs(sp.saniOwesHafizul))}</div>
                <div class="hero-kpi-sub">${bm ? "4 hotel dibayar:" : "4 hotels paid:"} ${fmtRM(sp.hafizulPaid)}</div>
              </div>
              <div class="hero-kpi">
                <div class="hero-kpi-label">${bm ? "Puncak Altitud" : "Peak Altitude"}</div>
                <div class="hero-kpi-value">4,680 m</div>
                <div class="hero-kpi-sub">JDSM (${dayPrefix()}4) · ${bm ? "Tidur" : "Sleep"} 3,200m (${dayPrefix()}5)</div>
              </div>
              <div class="hero-kpi">
                <div class="hero-kpi-label">${bm ? "Hotel & Persediaan" : "Hotels & Prep"}</div>
                <div class="hero-kpi-value">4/6 · ${doneCount}/${totalChecks}</div>
                <div class="hero-kpi-sub">${bm ? "Belum: Dali & Shangri-La" : "Pending: Dali & Shangri-La"}</div>
              </div>
            </div>
          </div>
        </section>

        <!-- Booking Deadline Strip -->
        <div class="deadline-strip">
          ${DATA.deadlines.map(dl => `
            <div class="deadline-card ${dl.tone}">
              <div class="deadline-date">${escapeHtml(dl.date)}</div>
              <div class="deadline-title">${escapeHtml(t(dl.title))}</div>
              <div class="deadline-sub">${escapeHtml(t(dl.sub))}</div>
            </div>
          `).join("")}
        </div>

        <!-- Interactive Map & City Spotlight -->
        <div class="grid-map">
          <section class="card">
            <div class="card-head">
              <div>
                <div class="card-kicker">${bm ? "Peta Interaktif" : "Interactive Route"}</div>
                <h2 class="card-title">${bm ? "Laluan Kembara 8 Hari (KLIA → Shangri-La)" : "8-Day Journey Map (KLIA → Shangri-La)"}</h2>
                <p class="card-desc">${bm ? "Klik mana-mana bandar pada peta untuk info pantas, atau mainkan urutan perjalanan." : "Click any city pin for quick stats, or step through the journey."}</p>
              </div>
              <div class="journey-controls">
                <button type="button" class="btn-secondary btn-sm" id="btn-play-journey">${bm ? `▶ Mainkan ${dayPrefix()}0→${dayPrefix()}7` : `▶ Play ${dayPrefix()}0→${dayPrefix()}7`}</button>
              </div>
            </div>
            <div class="map-shell">${renderRouteMapSvg()}</div>
            <div class="route-legend">
              <span class="legend-item"><span class="legend-dash" style="border-top-color:#5E3F8A"></span>${bm ? "Penerbangan (TG)" : "Flight (TG)"}</span>
              <span class="legend-item"><span class="legend-line" style="background:#0B6E6C"></span>${bm ? "Bullet Train (CRH)" : "Bullet Train (CRH)"}</span>
              <span class="legend-item"><span class="legend-line" style="background:none;border-top:2px dotted #9E630F;height:0"></span>${bm ? "Private Tour MPV" : "Private Tour MPV"}</span>
            </div>
          </section>

          <section class="card map-city-detail">
            <div>
              <div class="card-kicker">${bm ? "Destinasi Dipilih" : "Selected Destination"}</div>
              <div class="city-spotlight">
                <h3 class="card-title">${escapeHtml(selCity.name)} <span class="city-zh">${escapeHtml(selCity.zh)}</span></h3>
                <p style="font-size:0.84rem;color:var(--ink-muted);margin-top:3px">${escapeHtml(t(selCity.role))}</p>
                <div class="mini-stat-row">
                  <div class="mini-stat"><div class="mini-stat-k">${bm ? "Altitud" : "Altitude"}</div><div class="mini-stat-v">${escapeHtml(selCity.alt)}</div></div>
                  <div class="mini-stat"><div class="mini-stat-k">${bm ? "Suhu Mei" : "May Temp"}</div><div class="mini-stat-v">${escapeHtml(selCity.temp)}</div></div>
                  <div class="mini-stat"><div class="mini-stat-k">${bm ? "Malam" : "Nights"}</div><div class="mini-stat-v">${escapeHtml(selCity.nights)}</div></div>
                </div>
                <p style="font-size:0.85rem;color:var(--ink-secondary);margin-top:12px"><strong>${bm ? "Tarikan Utama:" : "Highlights:"}</strong> ${escapeHtml(t(selCity.highlight))}</p>
                ${selCity.addrZh ? `
                  <div class="addr-copy-strip">
                    <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"><strong>Didi:</strong> ${escapeHtml(selCity.addrZh)}</span>
                    <button type="button" class="btn-secondary btn-sm" data-copy-val="${escapeHtml(selCity.addrZh)}">${bm ? "Salin" : "Copy"}</button>
                  </div>
                ` : ""}
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
                  ${selCity.days.map(dn => `<button type="button" class="btn-primary btn-sm" data-jump-day="${dn}">${bm ? "Buka" : "Open"} ${dayPrefix()}${dn} (${DATA.days[dn].dateLabel.replace("Mei", bm ? "Mei" : "May")})</button>`).join("")}
                </div>
              </div>
            </div>

            <div class="tip-callout alert-info">
              <span aria-hidden="true" style="font-size:1.15rem">💡</span>
              <div>
                <strong>${bm ? "Status Tempahan Hotel (4/6):" : "Hotel Booking Status (4/6):"}</strong>
                ${bm ? "Al Meroz (BKK), Kunming 1, Lijiang (2M) & Kunming 2 telah dibayar oleh Hafizul. Segera tempah " : "Al Meroz (BKK), Kunming 1, Lijiang (2N) & Kunming 2 are paid by Hafizul. Still pending: "}
                <strong>Dali Huajian Lianju (${bm ? "21 Mei" : "21 May"})</strong> &amp; <strong>Shangri-La (${bm ? "24 Mei" : "24 May"})</strong>!
              </div>
            </div>
          </section>
        </div>

        <!-- Altitude & AMS Profile -->
        <section class="card">
          <div class="card-head">
            <div>
              <div class="card-kicker">${bm ? "Keselamatan Altitud & Cuaca" : "Altitude Safety & Weather"}</div>
              <h2 class="card-title">${bm ? "Profil Altitud (Tidur vs Puncak) & Risiko AMS" : "Altitude Profile (Sleep vs Peak) & AMS Risk"}</h2>
              <p class="card-desc">${bm ? "Garis penuh = paras tidur · Garis putus merah = puncak lawatan siang · Klik mana-mana hari untuk lompat ke itinerari." : "Solid line = sleeping elevation · Dashed crimson = daytime peak · Click any day to open itinerary."}</p>
            </div>
            <span class="badge badge-crimson">▲ 4,680m JDSM · 3,200m ${bm ? "Tidur" : "Sleep"}</span>
          </div>
          <div class="chart-wrap">${renderAltitudeSvg()}</div>
        </section>

        <!-- Layering & Outfit Matrix (0°C -> 35°C) -->
        <section class="card">
          <div class="card-head">
            <div>
              <div class="card-kicker">${bm ? "Panduan Pakaian (0°C → 35°C)" : "Layering Guide (0°C → 35°C)"}</div>
              <h2 class="card-title">${bm ? "Apa Nak Pakai Mengikut Zon Suhu?" : "What to Pack Across 4 Climate Zones"}</h2>
            </div>
          </div>
          <div class="outfit-strip">
            ${DATA.outfitZones.map(z => `
              <div class="outfit-card">
                <div class="outfit-zone">${escapeHtml(z.zone.replace("H0", dayPrefix()+"0").replace("H1", dayPrefix()+"1").replace("H3", dayPrefix()+"3").replace("H4", dayPrefix()+"4").replace("H5", dayPrefix()+"5").replace("H6", dayPrefix()+"6").replace("H7", dayPrefix()+"7"))}</div>
                <div class="outfit-temp">${escapeHtml(z.temp)}</div>
                <div class="outfit-gear">${escapeHtml(t(z.gear))}</div>
              </div>
            `).join("")}
          </div>
        </section>

        <!-- Quick At-a-Glance Table -->
        <section class="card">
          <div class="card-head">
            <div>
              <div class="card-kicker">${bm ? "Ringkasan Hari ke Hari" : "Day-by-Day Glance"}</div>
              <h2 class="card-title">${bm ? "Jadual Pantas 8 Hari (19–26 Mei 2027)" : "8-Day Quick Matrix (19–26 May 2027)"}</h2>
            </div>
          </div>
          <div class="table-scroll">
            <table class="data-table">
              <thead>
                <tr>
                  <th>${bm ? "Hari" : "Day"}</th>
                  <th>${bm ? "Tarikh" : "Date"}</th>
                  <th>${bm ? "Laluan / Aktiviti" : "Route / Highlights"}</th>
                  <th>${bm ? "Hotel" : "Hotel"}</th>
                  <th>${bm ? "Status" : "Status"}</th>
                  <th class="num">${modeTag}</th>
                </tr>
              </thead>
              <tbody>
                ${DATA.days.map((d, i) => {
                  const isPend = d.hotel.status === "pending";
                  return `
                    <tr style="cursor:pointer" data-jump-day="${i}">
                      <td><strong>${dayPrefix()}${d.dayNum}</strong></td>
                      <td style="white-space:nowrap">${escapeHtml(t(d.weekday))}, ${d.dateLabel.replace("Mei", bm ? "Mei" : "May")}</td>
                      <td><strong>${escapeHtml(t(d.title))}</strong></td>
                      <td>${escapeHtml(d.hotel.name)}</td>
                      <td><span class="badge ${isPend ? "badge-crimson" : "badge-emerald"}">${isPend ? (bm ? "Belum Tempah" : "Pending") : (bm ? "Disahkan" : "Booked/NA")}</span></td>
                      <td class="num"><strong>${fmtRM(bt.dayTotals[i])}</strong></td>
                    </tr>`;
                }).join("")}
              </tbody>
            </table>
          </div>
        </section>
      </div>`;

    const root = document.getElementById("view-overview");
    root.innerHTML = html;

    root.querySelectorAll("[data-city-id]").forEach(el => {
      const pick = () => { state.selectedCity = el.getAttribute("data-city-id"); saveState(); renderOverview(); };
      el.addEventListener("click", pick);
      el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
    });
    root.querySelectorAll("[data-jump-day]").forEach(el => {
      el.addEventListener("click", () => setView("itinerary", { day: Number(el.getAttribute("data-jump-day")) }));
    });
    root.querySelectorAll("[data-nav]").forEach(el => {
      el.addEventListener("click", () => setView(el.getAttribute("data-nav")));
    });
    root.querySelectorAll("[data-open-card]").forEach(el => {
      el.addEventListener("click", () => openFlashcardModal(Number(el.getAttribute("data-open-card"))));
    });
    root.querySelectorAll("[data-copy-val]").forEach(el => {
      el.addEventListener("click", () => copyText(el.getAttribute("data-copy-val"), bm ? "Alamat Cina disalin!" : "Chinese address copied!"));
    });
    const playBtn = document.getElementById("btn-play-journey");
    if (playBtn) playBtn.addEventListener("click", startJourneyPlayback);
    const icsBtn = document.getElementById("btn-export-ics");
    if (icsBtn) icsBtn.addEventListener("click", exportIcsReminders);
    const kpiToggle = document.getElementById("kpi-toggle-budget");
    if (kpiToggle) kpiToggle.addEventListener("click", () => {
      state.budgetMode = state.budgetMode === "sheet" ? "realistic" : "sheet";
      saveState();
      renderOverview();
      const sT = computeBudgetTotals("sheet");
      const rT = computeBudgetTotals("realistic");
      toast(state.budgetMode === "realistic"
        ? (bm ? `Mod Realistik: ${fmtRM(rT.grand)} (${fmtRM(rT.perPax)}/pax)` : `Realistic Mode: ${fmtRM(rT.grand)} (${fmtRM(rT.perPax)}/pax)`)
        : (bm ? `Mod Sheet Asal: ${fmtRM(sT.grand)} (${fmtRM(sT.perPax)}/pax)` : `Sheet Exact: ${fmtRM(sT.grand)} (${fmtRM(sT.perPax)}/pax)`));
    });
  }

  function startJourneyPlayback() {
    clearInterval(journeyTimer);
    const seq = ["kul", "bkk", "kmg", "dali", "lijiang", "jdsm", "tlg", "shangrila", "kmg", "kul"];
    let idx = 0;
    state.selectedCity = seq[0];
    renderOverview();
    toast(state.lang === "bm" ? "Memainkan urutan laluan H0 → H7..." : "Playing journey sequence D0 → D7...");
    journeyTimer = setInterval(() => {
      idx++;
      if (idx >= seq.length) { clearInterval(journeyTimer); journeyTimer = null; return; }
      state.selectedCity = seq[idx];
      if (state.view === "overview") renderOverview();
      else { clearInterval(journeyTimer); journeyTimer = null; }
    }, 900);
  }

  /* ---------------------- VIEW 2: Daily Itinerary ---------------------- */
  function renderItinerary() {
    const bm = state.lang === "bm";
    const d = DATA.days[state.activeDay] || DATA.days[0];
    const bt = computeBudgetTotals(state.budgetMode);
    const daySum = bt.dayTotals[d.dayNum] || 0;
    const noteKey = "d" + d.dayNum;
    const savedNote = state.dayNotes[noteKey] || "";

    const ticketsHtml = d.tickets.map(tk => `
      <div class="ticket-card type-${tk.type}">
        <div class="ticket-stub">
          <div class="ticket-type-lbl">${tk.type === "flight" ? "FLIGHT" : tk.type === "train" ? "BULLET TRAIN" : "PRIVATE TOUR"}</div>
          <div class="ticket-code">${escapeHtml(tk.code)}</div>
          <div class="ticket-class">${escapeHtml(tk.cls)}</div>
        </div>
        <div class="ticket-main">
          <div class="ticket-endpoint">
            <div class="ticket-time">${escapeHtml(tk.depTime)}</div>
            <div class="ticket-station">${escapeHtml(tk.depStation)}</div>
          </div>
          <div class="ticket-line-wrap">
            <div class="ticket-dur">${escapeHtml(tk.duration.replace("j ", bm ? "j " : "h "))}</div>
            <div class="ticket-track"></div>
            <div class="ticket-fare">${escapeHtml(tk.fare)}</div>
          </div>
          <div class="ticket-endpoint" style="text-align:right">
            <div class="ticket-time">${escapeHtml(tk.arrTime)}</div>
            <div class="ticket-station">${escapeHtml(tk.arrStation)}</div>
          </div>
        </div>
        <div class="ticket-meta">
          <strong>${escapeHtml(tk.bookDate)}</strong>
          <span>${escapeHtml(t(tk.bookingNote))}</span>
        </div>
      </div>
    `).join("");

    const html = `
      <div class="stack-lg">
        <div class="day-strip" role="tablist" aria-label="${bm ? "Pilih hari" : "Select day"}">
          ${DATA.days.map(day => {
            const altCls = day.altPeakM >= 4000 ? "alt-high" : day.altSleepM >= 3000 ? "alt-mid" : "";
            const altBadge = day.dayNum === 6 ? "3.2→1.9k" : `${day.altPeakM}m`;
            return `
              <button type="button" class="day-pill ${day.dayNum === d.dayNum ? "active" : ""} ${altCls}" data-day-pick="${day.dayNum}" role="tab" aria-selected="${day.dayNum === d.dayNum}">
                <div class="dp-code">${dayPrefix()}${day.dayNum}</div>
                <div class="dp-date">${day.dateLabel.replace("Mei", bm ? "Mei" : "May")}</div>
                <div class="dp-city">${escapeHtml(day.cityShort)}</div>
                <span class="dp-alt">${altBadge}</span>
              </button>`;
          }).join("")}
        </div>

        <section class="card">
          <div class="card-head">
            <div>
              <div class="card-kicker">${escapeHtml(t(d.fullDate))} · ${bm ? "Altitud Tidur" : "Sleep"} ${d.altSleepM}m · ${bm ? "Puncak" : "Peak"} ${d.altPeakM}m</div>
              <h1 class="card-title" style="font-size:1.42rem">${escapeHtml(t(d.title))}</h1>
              <p class="card-desc">🌤 ${escapeHtml(t(d.weather))}</p>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
              <span class="badge badge-jade">${state.budgetMode === "realistic" ? (bm ? "Realistik:" : "Realistic:") : (bm ? "Bajet Sheet:" : "Sheet Budget:")} ${fmtRM(daySum)}</span>
              ${d.specialAction ? `<button type="button" class="btn-secondary btn-sm" data-open-special="${d.specialAction.id}">${escapeHtml(t(d.specialAction.label))}</button>` : ""}
              <button type="button" class="btn-ghost btn-sm" id="btn-prev-day" ${d.dayNum === 0 ? "disabled" : ""}>← ${dayPrefix()}${Math.max(0, d.dayNum - 1)}</button>
              <button type="button" class="btn-ghost btn-sm" id="btn-next-day" ${d.dayNum === 7 ? "disabled" : ""}>${dayPrefix()}${Math.min(7, d.dayNum + 1)} →</button>
            </div>
          </div>
          <div class="stack-sm">${ticketsHtml}</div>
        </section>

        <div class="grid-2">
          <section class="card">
            <div class="card-head">
              <div>
                <div class="card-kicker">${bm ? "Atur Cara Berjadual" : "Timed Schedule"}</div>
                <h2 class="card-title">${bm ? "Garis Masa Aktiviti" : "Activity Timeline"}</h2>
              </div>
            </div>
            <div class="timeline-list">
              ${d.timeline.map(it => `
                <div class="tl-item">
                  <div class="tl-time">${escapeHtml(it.time)}</div>
                  <div class="tl-rail"><span class="tl-dot"></span><span class="tl-line"></span></div>
                  <div class="tl-body">
                    <div class="tl-title">${escapeHtml(t(it.title))}</div>
                    <div class="tl-detail">${escapeHtml(t(it.detail))}</div>
                  </div>
                </div>
              `).join("")}
            </div>
          </section>

          <div class="stack-md">
            <div class="tip-callout ${d.altPeakM >= 4000 ? "alert-danger" : ""}">
              <span aria-hidden="true" style="font-size:1.2rem">${d.altPeakM >= 4000 ? "⚠️" : "💡"}</span>
              <div><strong>${bm ? "Tips Pro & Keselamatan:" : "Pro Tip & Safety:"}</strong> ${escapeHtml(t(d.proTip))}</div>
            </div>

            <section class="card card-compact">
              <div class="card-kicker" style="color:var(--emerald)">🌙 ${bm ? "Cadangan Makanan Halal (清真)" : "Halal Dining Guide (清真)"}</div>
              <div class="stack-sm" style="margin-top:8px">
                ${d.meals.map(m => `
                  <div class="meal-card">
                    <div class="meal-slot">${escapeHtml(t(m.slot))}</div>
                    <div class="meal-text">${escapeHtml(t(m.text))}</div>
                  </div>
                `).join("")}
              </div>
            </section>

            <section class="hotel-box status-${d.hotel.status}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                <span class="card-kicker" style="margin:0;color:var(--ink-muted)">🏨 ${bm ? "Penginapan" : "Accommodation"}</span>
                <span class="badge ${d.hotel.status === "booked" ? "badge-emerald" : "badge-crimson"}">${d.hotel.status === "booked" ? (bm ? "Direkod / OK" : "Booked / NA") : (bm ? "BELUM DITEMPAH" : "NOT BOOKED YET")}</span>
              </div>
              <h3 style="font-size:1rem;font-weight:700;margin-top:6px">${escapeHtml(d.hotel.name)}</h3>
              ${d.hotel.altName ? `<p style="font-size:0.8rem;color:var(--ink-muted);margin-top:2px">${bm ? "Alternatif:" : "Alt:"} ${escapeHtml(d.hotel.altName)}</p>` : ""}
              <p style="font-size:0.83rem;color:var(--ink-secondary);margin-top:6px">${escapeHtml(t(d.hotel.perNightNote))}</p>
              ${d.colGNote ? `<p style="font-size:0.75rem;color:var(--ink-muted);margin-top:6px;font-family:var(--font-mono)">Col G (1 pax ref): ${escapeHtml(d.colGNote)}</p>` : ""}
              ${d.hotel.url ? `<a href="${escapeHtml(d.hotel.url)}" target="_blank" rel="noopener noreferrer" class="btn-secondary btn-sm" style="margin-top:10px">${bm ? "Buka Pautan Hotel ↗" : "Open Hotel Link ↗"}</a>` : ""}
            </section>

            ${d.links && d.links.length ? `
              <section class="card card-compact">
                <div class="card-kicker">🔗 ${bm ? "Pautan Rujukan Asal (Sheet)" : "Source Reference Links"}</div>
                <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">
                  ${d.links.map(lk => `<a href="${escapeHtml(lk.url)}" target="_blank" rel="noopener noreferrer" class="btn-secondary btn-sm">${escapeHtml(lk.label)} ↗</a>`).join("")}
                </div>
              </section>
            ` : ""}

            <section class="card card-compact">
              <label for="day-note-input" class="card-kicker" style="display:block">📝 ${bm ? "Nota Peribadi Hari Ini (Auto-Simpan)" : "Personal Day Notes (Auto-Saved)"}</label>
              <textarea id="day-note-input" rows="2" placeholder="${bm ? "cth: Nombor pintu, nombor telefon pemandu MPV, kod tempahan..." : "e.g. Booking ref, driver phone, locker number..."}" style="width:100%;margin-top:6px;padding:9px 11px;border-radius:10px;border:1px solid var(--border-strong);background:var(--surface-elev);resize:vertical">${escapeHtml(savedNote)}</textarea>
            </section>
          </div>
        </div>
      </div>`;

    const root = document.getElementById("view-itinerary");
    root.innerHTML = html;

    root.querySelectorAll("[data-day-pick]").forEach(btn => {
      btn.addEventListener("click", () => { state.activeDay = Number(btn.getAttribute("data-day-pick")); saveState(); renderItinerary(); });
    });
    const prev = document.getElementById("btn-prev-day");
    const next = document.getElementById("btn-next-day");
    if (prev) prev.addEventListener("click", () => { if (state.activeDay > 0) { state.activeDay--; saveState(); renderItinerary(); } });
    if (next) next.addEventListener("click", () => { if (state.activeDay < 7) { state.activeDay++; saveState(); renderItinerary(); } });
    const noteEl = document.getElementById("day-note-input");
    if (noteEl) noteEl.addEventListener("input", () => { state.dayNotes[noteKey] = noteEl.value; saveState(); });
    root.querySelectorAll("[data-open-special]").forEach(btn => {
      btn.addEventListener("click", () => openSpecialRouteModal(btn.getAttribute("data-open-special")));
    });
  }

  /* ---------------------- VIEW 3: Budget & Split ---------------------- */
  function renderBudget() {
    const bm = state.lang === "bm";
    const sheetT = computeBudgetTotals("sheet");
    const activeT = computeBudgetTotals(state.budgetMode);
    const sp = computeSplitTotals();
    const owesAmt = Math.abs(sp.saniOwesHafizul);
    const owesText = sp.saniOwesHafizul > 0.01
      ? (bm ? "Sani perlu bayar kepada Hafizul" : "Sani owes Hafizul")
      : sp.saniOwesHafizul < -0.01
        ? (bm ? "Hafizul perlu bayar kepada Sani" : "Hafizul owes Sani")
        : (bm ? "Sudah selesai / seimbang!" : "All settled / even!");

    const html = `
      <div class="stack-lg">
        <section class="card">
          <div class="card-head">
            <div>
              <div class="card-kicker">${bm ? "Analisis Kewangan (2 Pax)" : "Financial Tracker (2 Pax)"}</div>
              <h1 class="card-title">${bm ? "Bajet Keseluruhan & Kalkulator Kongsi Hafizul–Sani" : "Trip Budget & Hafizul–Sani Split Ledger"}</h1>
              <p class="card-desc">${bm ? "Banding angka tepat Google Sheet (RM7,485) dengan mod Realistik (makanan halal penuh, brosur JDSM/TLG, e-SIM & insurans)." : "Compare exact Google Sheet total (RM7,485) against Realistic mode (full halal food, brochure JDSM/TLG, e-SIM & insurance)."}</p>
            </div>
            <div class="segmented" role="group" aria-label="${bm ? "Mod Bajet" : "Budget Mode"}">
              <button type="button" class="seg-btn ${state.budgetMode === "sheet" ? "active" : ""}" data-budget-mode="sheet">${bm ? "Angka Sheet (RM7,485)" : "Sheet Exact (RM7,485)"}</button>
              <button type="button" class="seg-btn ${state.budgetMode === "realistic" ? "active" : ""}" data-budget-mode="realistic">${bm ? "Realistik + Brosur" : "Realistic + Brochures"}</button>
            </div>
          </div>

          <div class="budget-kpi-row">
            <div class="kpi-card">
              <div class="kpi-label">${bm ? "Jumlah 2 Pax" : "Total (2 Pax)"}</div>
              <div class="kpi-val accent-jade">${fmtRM(activeT.grand)}</div>
              <div class="kpi-sub">${state.budgetMode === "realistic" ? `+${fmtRM(activeT.grand - sheetT.grand)} ${bm ? "dari Sheet" : "vs Sheet"}` : (bm ? "Tepat dari baris 38 Sheet" : "Exact Sheet row 38")}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">${bm ? "Seorang (Termasuk Flight)" : "Per Person (Incl. Flights)"}</div>
              <div class="kpi-val">${fmtRM(activeT.perPax)}</div>
              <div class="kpi-sub">${bm ? "Darat sahaja:" : "Land only:"} ${fmtRM(activeT.landPerPax)}/pax</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">${bm ? "Dibayar Hafizul" : "Paid by Hafizul"}</div>
              <div class="kpi-val accent-emerald">${fmtRM(sp.hafizulPaid)}</div>
              <div class="kpi-sub">${bm ? "Sani bayar:" : "Sani paid:"} ${fmtRM(sp.saniPaid)}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">${bm ? "Baki Perlu Diselesaikan" : "Net Settlement"}</div>
              <div class="kpi-val accent-crimson">${fmtRM(owesAmt)}</div>
              <div class="kpi-sub">${escapeHtml(owesText)}</div>
            </div>
          </div>

          <div class="tip-callout alert-info" style="margin-top:14px">
            <span aria-hidden="true">ℹ️</span>
            <div><strong>${bm ? "Nota Audit Hotel:" : "Hotel Audit Note:"}</strong> ${bm ? "Baris bajet bagi 4 hotel yang sudah dibayar (H0, H1, H3, H4, H6) berjumlah RM650 (+ RM250 Dali & Shangri-La belum tempah = RM900) — separuh resit sebenar Hafizul RM1,300! Jika dikira penuh 2 pax (+RM650), jumlah realistik ialah RM9,195 (RM4,597.50/pax)." : "Sheet budget rows for the 4 paid hotels (D0, D1, D3, D4, D6) sum to RM650 (+ RM250 pending Dali & Shangri-La = RM900) — half of Hafizul's RM1,300 receipts! If normalized (+RM650), realistic total is RM9,195 (RM4,597.50/pax)."}</div>
          </div>
        </section>

        <div class="grid-2">
          <section class="card">
            <div class="card-kicker">${bm ? "Pecahan Kategori" : "Category Breakdown"}</div>
            <h2 class="card-title" style="margin-bottom:14px">${bm ? "Agihan Kos Perjalanan" : "Cost Allocation"}</h2>
            <div class="donut-layout">
              ${renderDonutSvg(activeT.cats, activeT.grand)}
              <div class="legend-list">
                ${Object.keys(CAT_COLORS).map(k => {
                  const val = activeT.cats[k] || 0;
                  const pct = activeT.grand > 0 ? Math.round((val / activeT.grand) * 100) : 0;
                  return `<div class="legend-row"><span class="legend-left"><span class="legend-swatch" style="background:${CAT_COLORS[k]}"></span>${escapeHtml(t(CAT_LABELS[k]))}</span><span style="font-family:var(--font-mono);font-weight:700">${fmtRM(val)} <span style="color:var(--ink-muted);font-weight:400">(${pct}%)</span></span></div>`;
                }).join("")}
              </div>
            </div>
          </section>

          <section class="card">
            <div class="card-kicker">${bm ? "Perbelanjaan Harian" : "Daily Spend"}</div>
            <h2 class="card-title" style="margin-bottom:8px">${bm ? `Kos Mengikut Hari (${dayPrefix()}0 – ${dayPrefix()}7)` : `Cost by Day (${dayPrefix()}0 – ${dayPrefix()}7)`}</h2>
            ${renderDailyBarSvg(activeT.dayTotals)}
            <p style="font-size:0.78rem;color:var(--ink-muted);margin-top:6px">${bm ? "Klik mana-mana bar hari untuk membuka itinerari hari tersebut." : "Click any day bar to jump straight to that day's itinerary."}</p>
          </section>
        </div>

        <section class="card">
          <div class="card-head">
            <div>
              <div class="card-kicker">${bm ? "Rekod Bayaran Sebenar (Baris 44–48 Sheet)" : "Paid Ledger (Sheet Rows 44–48)"}</div>
              <h2 class="card-title">${bm ? "Kongsi Kos Hafizul & Sani" : "Hafizul & Sani Cost Split"}</h2>
            </div>
            <button type="button" class="btn-primary btn-sm" id="btn-open-add-expense">+ ${bm ? "Tambah Bayaran" : "Add Payment"}</button>
          </div>

          <div class="settlement-banner" style="margin-bottom:14px">
            <div>
              <div style="font-size:0.78rem;font-weight:700;color:var(--ink-secondary);text-transform:uppercase;letter-spacing:0.05em">${escapeHtml(owesText)}</div>
              <div class="settlement-amount">${fmtRM(owesAmt)}</div>
            </div>
            <div style="font-size:0.82rem;color:var(--ink-secondary)">${bm ? "Formula: (Bayaran Hafizul − Bayaran Sani) ÷ 2" : "Formula: (Hafizul Paid − Sani Paid) ÷ 2"}</div>
          </div>

          <div class="table-scroll">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>${bm ? "Hari" : "Day"}</th>
                  <th>${bm ? "Dibayar Oleh" : "Paid By"}</th>
                  <th class="num">${bm ? "Jumlah (MYR)" : "Total (MYR)"}</th>
                  <th class="num">${bm ? "Bahagian 50%" : "50% Share"}</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                ${state.splitItems.map(it => `
                  <tr>
                    <td><strong>${escapeHtml(it.label)}</strong></td>
                    <td>${dayPrefix()}${it.day}</td>
                    <td><span class="badge ${it.payer === "hafizul" ? "badge-emerald" : it.payer === "sani" ? "badge-cobalt" : "badge-neutral"}">${escapeHtml(it.payer.toUpperCase())}</span></td>
                    <td class="num">${fmtRM(it.amount)}</td>
                    <td class="num"><strong>${fmtRM((Number(it.amount) || 0) / 2)}</strong></td>
                    <td class="num">${it.lockedSheet ? `<span class="badge badge-neutral">Sheet</span>` : `<button type="button" class="btn-ghost btn-sm" data-del-split="${escapeHtml(it.id)}" aria-label="Padam">✕</button>`}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>

          <div style="margin-top:14px">
            <div class="card-kicker" style="color:var(--crimson)">⏳ ${bm ? "2 Hotel Belum Ada Dalam Rekod Bayaran" : "2 Hotels Not Yet in Paid Tracker"}</div>
            <div class="grid-2" style="margin-top:8px">
              ${DATA.pendingHotels.map(h => `
                <div class="hotel-box status-pending">
                  <div style="display:flex;justify-content:space-between;gap:8px;align-items:center">
                    <strong>${escapeHtml(h.city.replace("Mei", bm ? "Mei" : "May"))}</strong>
                    <span class="badge badge-gold">${escapeHtml(h.est)}</span>
                  </div>
                  <p style="font-size:0.84rem;margin-top:4px">${escapeHtml(h.name)}</p>
                  <p style="font-size:0.78rem;color:var(--ink-muted);margin-top:2px">${escapeHtml(t(h.note))}</p>
                  <a href="${escapeHtml(h.url)}" target="_blank" rel="noopener noreferrer" class="btn-secondary btn-sm" style="margin-top:8px">Trip.com ↗</a>
                </div>
              `).join("")}
            </div>
          </div>
        </section>

        <!-- Currency Converter with Editable Rates -->
        <section class="card">
          <div class="card-head">
            <div>
              <div class="card-kicker">${bm ? "Penukar Mata Wang Pantas (Offline)" : "Quick Offline Currency Converter"}</div>
              <h2 class="card-title">MYR ⇄ RMB (CNY) ⇄ THB</h2>
              <p class="card-desc">${bm ? "Kadar boleh sunting di sebelah kanan. Tip: Bayaran Alipay ≤ ¥200 = 0% caj kad asing!" : "Rates are editable. Tip: Alipay ≤ ¥200 = 0% foreign card fee!"}</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;font-size:0.78rem;align-items:center">
              <label>1¥ = <input id="rate-rmb" class="inline-num-input" style="width:62px" type="number" step="0.01" min="0.1" value="${state.rmbRate}"></label>
              <label>1฿ = <input id="rate-thb" class="inline-num-input" style="width:62px" type="number" step="0.01" min="0.01" value="${state.thbRate}"></label>
            </div>
          </div>
          <div class="fx-grid">
            <div class="fx-box"><label for="fx-rmb">${SVG_FLAGS.cn} Chinese Yuan (RMB / ¥)</label><input id="fx-rmb" type="number" step="1" value="200"></div>
            <div class="fx-box"><label for="fx-myr">${SVG_FLAGS.my} Malaysian Ringgit (MYR)</label><input id="fx-myr" type="number" step="0.5" value="${(200 * state.rmbRate).toFixed(2)}"></div>
            <div class="fx-box"><label for="fx-thb">${SVG_FLAGS.th} Thai Baht (THB / ฿)</label><input id="fx-thb" type="number" step="1" value="${((200 * state.rmbRate) / state.thbRate).toFixed(0)}"></div>
          </div>
        </section>

        <!-- Editable Day-by-Day Table -->
        <section class="card">
          <div class="card-head">
            <div>
              <div class="card-kicker">${bm ? "Jadual Asal Sheet (Boleh Sunting)" : "Editable Sheet Table"}</div>
              <h2 class="card-title">${bm ? "Pecahan Harian 2 Pax (Baris 29–38)" : "Daily 2-Pax Breakdown (Rows 29–38)"}</h2>
            </div>
            <span class="badge badge-neutral">${bm ? "* Tarikh diseragamkan ke Mei 2027" : "* Dates normalized to May 2027"}</span>
          </div>
          <div class="table-scroll">
            <table class="data-table">
              <thead>
                <tr>
                  <th>${bm ? "Hari" : "Day"}</th>
                  <th>${bm ? "Laluan" : "Route"}</th>
                  <th class="num">${bm ? "Terbang" : "Flight"}</th>
                  <th class="num">Hotel</th>
                  <th class="num">${bm ? "Tpt" : "Transport"}</th>
                  <th class="num">${bm ? "Makan" : "Food"}</th>
                  <th class="num">${bm ? "Aktiviti" : "Activities"}</th>
                  <th class="num">${bm ? "Lain" : "Other"}</th>
                  <th class="num">${bm ? "Jumlah" : "Total"}</th>
                </tr>
              </thead>
              <tbody>
                ${activeT.rows.map((r, i) => `
                  <tr>
                    <td><strong>${dayPrefix()}${r.day}</strong><br><span style="font-size:0.71rem;color:var(--ink-muted)">${r.dateNote}</span></td>
                    <td>${escapeHtml(r.place)}${r.remarks ? ` <span class="badge badge-jade">${escapeHtml(r.remarks)}</span>` : ""}</td>
                    ${["flight", "hotel", "transport", "food", "activities", "shopping"].map(cat => `
                      <td class="num">
                        ${state.budgetMode === "sheet"
                          ? `<input class="inline-num-input" type="number" min="0" step="0.5" data-row-idx="${i}" data-row-cat="${cat}" value="${Number(r[cat]) || 0}" aria-label="${dayPrefix()}${r.day} ${cat}">`
                          : fmtRM(r[cat])}
                      </td>
                    `).join("")}
                    <td class="num"><strong>${fmtRM(activeT.dayTotals[i])}</strong></td>
                  </tr>
                `).join("")}
              </tbody>
              <tfoot>
                <tr>
                  <td colspan="2">${bm ? "JUMLAH BESAR (2 PAX)" : "GRAND TOTAL (2 PAX)"}</td>
                  <td class="num">${fmtRM(activeT.cats.flight)}</td>
                  <td class="num">${fmtRM(activeT.cats.hotel)}</td>
                  <td class="num">${fmtRM(activeT.cats.transport)}</td>
                  <td class="num">${fmtRM(activeT.cats.food)}</td>
                  <td class="num">${fmtRM(activeT.cats.activities)}</td>
                  <td class="num">${fmtRM(activeT.cats.shopping)}</td>
                  <td class="num">${fmtRM(activeT.grand)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </section>
      </div>`;

    const root = document.getElementById("view-budget");
    root.innerHTML = html;

    root.querySelectorAll("[data-budget-mode]").forEach(btn => {
      btn.addEventListener("click", () => { state.budgetMode = btn.getAttribute("data-budget-mode"); saveState(); renderBudget(); });
    });
    root.querySelectorAll("[data-jump-day]").forEach(el => {
      el.addEventListener("click", () => setView("itinerary", { day: Number(el.getAttribute("data-jump-day")) }));
    });
    root.querySelectorAll("[data-row-idx]").forEach(inp => {
      inp.addEventListener("change", () => {
        state.budgetRows[Number(inp.getAttribute("data-row-idx"))][inp.getAttribute("data-row-cat")] = Math.max(0, Number(inp.value) || 0);
        saveState(); renderBudget();
      });
    });
    root.querySelectorAll("[data-del-split]").forEach(btn => {
      btn.addEventListener("click", () => { state.splitItems = state.splitItems.filter(x => x.id !== btn.getAttribute("data-del-split")); saveState(); renderBudget(); });
    });
    const addBtn = document.getElementById("btn-open-add-expense");
    if (addBtn) addBtn.addEventListener("click", () => { const d = document.getElementById("expense-dialog"); if (d && d.showModal) d.showModal(); });

    const fxRmb = document.getElementById("fx-rmb");
    const fxMyr = document.getElementById("fx-myr");
    const fxThb = document.getElementById("fx-thb");
    const rateR = document.getElementById("rate-rmb");
    const rateT = document.getElementById("rate-thb");
    const syncFromRmb = () => {
      const myr = (Number(fxRmb.value) || 0) * state.rmbRate;
      fxMyr.value = myr.toFixed(2);
      fxThb.value = (myr / state.thbRate).toFixed(0);
    };
    if (fxRmb && fxMyr && fxThb) {
      fxRmb.addEventListener("input", syncFromRmb);
      fxMyr.addEventListener("input", () => {
        const myr = Number(fxMyr.value) || 0;
        fxRmb.value = (myr / state.rmbRate).toFixed(1);
        fxThb.value = (myr / state.thbRate).toFixed(0);
      });
      fxThb.addEventListener("input", () => {
        const myr = (Number(fxThb.value) || 0) * state.thbRate;
        fxMyr.value = myr.toFixed(2);
        fxRmb.value = (myr / state.rmbRate).toFixed(1);
      });
    }
    if (rateR) rateR.addEventListener("change", () => { state.rmbRate = Math.max(0.05, Number(rateR.value) || 0.65); saveState(); syncFromRmb(); });
    if (rateT) rateT.addEventListener("change", () => { state.thbRate = Math.max(0.01, Number(rateT.value) || 0.13); saveState(); syncFromRmb(); });
  }

  /* ---------------------- VIEW 4: Halal & Chinese Flashcards ---------------------- */
  function renderHalal() {
    const bm = state.lang === "bm";
    const fcCats = ["ALL", "Halal", "Solat", "Teksi", "Tren", "Bayar", "Altitud", "Hotel", "Kecemasan"];
    const q = (state.fcQuery || "").trim().toLowerCase();
    const visibleCards = DATA.flashcards.map((fc, idx) => ({ fc, idx })).filter(({ fc }) => {
      const catOk = state.fcCat === "ALL" || fc.cat === state.fcCat;
      const qOk = !q || fc.zh.toLowerCase().includes(q) || fc.py.toLowerCase().includes(q) || fc.bm.toLowerCase().includes(q) || fc.en.toLowerCase().includes(q);
      return catOk && qOk;
    });

    const cities = ["ALL", "Bangkok", "Kunming", "Dali", "Lijiang", "Shangri-La"];
    const types = [
      { id: "ALL", label: { bm: "Semua Jenis", en: "All Types" } },
      { id: "food", label: { bm: "🍜 Makanan", en: "🍜 Dining" } },
      { id: "mosque", label: { bm: "🕌 Masjid", en: "🕌 Mosque" } },
      { id: "hotel", label: { bm: "🏨 Hotel Muslim", en: "🏨 Muslim Stay" } }
    ];
    const filtered = DATA.halalDirectory.filter(it =>
      (state.halalCity === "ALL" || it.city === state.halalCity) &&
      (state.halalType === "ALL" || it.type === state.halalType)
    );

    const html = `
      <div class="stack-lg">
        <section class="card">
          <div class="card-head">
            <div>
              <div class="card-kicker">🗣️ ${bm ? "Kad Komunikasi Luar Talian" : "Offline Communication Cards"}</div>
              <h1 class="card-title">${bm ? "14 Kad Skrin Penuh Bahasa Cina (Teksi, Halal & SOS)" : "14 Full-Screen Chinese Flashcards (Taxi, Halal & SOS)"}</h1>
              <p class="card-desc">${bm ? "Klik untuk skrin penuh + audio sebutan Mandarin (zh-CN). Berfungsi tanpa internet." : "Click for full-screen view + Mandarin audio (zh-CN). Works offline."}</p>
            </div>
          </div>

          <div class="toolbar-row">
            <input type="search" id="fc-search-input" class="search-input" value="${escapeHtml(state.fcQuery)}" placeholder="${bm ? "Cari kad (cth: halal, oksigen, masjid, 200)..." : "Search cards (e.g. halal, oxygen, mosque, 200)..."}">
            <div class="filter-chips">
              ${fcCats.map(c => `<button type="button" class="chip-btn ${state.fcCat === c ? "active-jade" : ""}" data-fccat="${c}">${c === "ALL" ? (bm ? "Semua" : "All") : escapeHtml(t(FC_CAT_LABELS[c]) || c)}</button>`).join("")}
            </div>
          </div>

          <div class="grid-3">
            ${visibleCards.map(({ fc, idx }) => `
              <button type="button" class="flashcard-tile" data-open-card="${idx}">
                <div style="display:flex;justify-content:space-between;align-items:center;width:100%">
                  <span class="badge ${fc.cat === "Halal" ? "badge-emerald" : fc.cat === "Kecemasan" ? "badge-crimson" : fc.cat === "Altitud" ? "badge-gold" : "badge-cobalt"}">${escapeHtml(t(FC_CAT_LABELS[fc.cat]) || fc.cat)}</span>
                  <span style="font-size:0.72rem;color:var(--ink-muted)">#${idx + 1}</span>
                </div>
                <div class="fc-tile-zh">${renderZhBreaks(fc.zh)}</div>
                <div class="fc-tile-py">${escapeHtml(fc.py)}</div>
                <div class="fc-tile-meaning">${escapeHtml(bm ? fc.bm : fc.en)}</div>
                <div class="fc-tile-cta">${bm ? "Besar skrin penuh + 🔊 ↗" : "Full screen + 🔊 ↗"}</div>
              </button>
            `).join("")}
          </div>
          ${visibleCards.length === 0 ? `<p style="text-align:center;color:var(--ink-muted);padding:18px 0">${bm ? "Tiada kad sepadan dengan carian." : "No flashcards match your search."}</p>` : ""}
        </section>

        <section class="card">
          <div class="card-head">
            <div>
              <div class="card-kicker">🌙 ${bm ? "Direktori Halal & Masjid" : "Halal & Mosque Directory"}</div>
              <h2 class="card-title">${bm ? "Restoran 清真, Hotel Muslim & Masjid" : "Qingzhen Dining, Muslim Stays & Mosques"}</h2>
              <p class="card-desc">${bm ? "Cari logo bulat hijau 'حلال' atau papan tanda 清真. Kata kunci Amap: 清真牛肉面." : "Look for green 'حلال' logo or 清真 sign. Amap search keyword: 清真牛肉面."}</p>
            </div>
          </div>

          <div class="toolbar-row">
            <div class="filter-chips">
              ${cities.map(c => `<button type="button" class="chip-btn ${state.halalCity === c ? "active" : ""}" data-hcity="${c}">${c === "ALL" ? (bm ? "Semua Bandar" : "All Cities") : c}</button>`).join("")}
            </div>
            <div class="filter-chips">
              ${types.map(tp => `<button type="button" class="chip-btn ${state.halalType === tp.id ? "active-jade" : ""}" data-htype="${tp.id}">${escapeHtml(t(tp.label))}</button>`).join("")}
            </div>
          </div>

          <div class="grid-2">
            ${filtered.map(it => `
              <div class="card card-compact" style="background:var(--surface-elev)">
                <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap">
                  <span class="badge ${it.type === "mosque" ? "badge-purple" : it.type === "hotel" ? "badge-cobalt" : "badge-emerald"}">${it.type === "mosque" ? (bm ? "🕌 Masjid" : "🕌 Mosque") : it.type === "hotel" ? (bm ? "🏨 Hotel Muslim" : "🏨 Muslim Stay") : "🍜 Halal"}</span>
                  <span style="font-size:0.76rem;font-weight:700;color:var(--ink-muted)">${escapeHtml(it.city)}</span>
                </div>
                <h3 style="font-size:1rem;font-weight:700;margin-top:6px">${escapeHtml(it.name)}</h3>
                <p style="font-size:0.86rem;font-weight:700;color:var(--jade);margin-top:2px;display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                  <span>${escapeHtml(it.zh)}</span>
                  <button type="button" class="btn-ghost btn-sm" data-copy-zh="${escapeHtml(it.zh)}" aria-label="${bm ? "Salin" : "Copy"}">📋</button>
                </p>
                <p style="font-size:0.82rem;color:var(--ink-secondary);margin-top:4px">${escapeHtml(t(it.dish))}</p>
                <p style="font-size:0.76rem;color:var(--ink-muted);margin-top:4px">📍 ${escapeHtml(it.area)}</p>
                ${it.url ? `<a href="${escapeHtml(it.url)}" target="_blank" rel="noopener noreferrer" class="btn-secondary btn-sm" style="margin-top:9px">${bm ? "Rujukan ↗" : "Link ↗"}</a>` : ""}
              </div>
            `).join("")}
          </div>
          ${filtered.length === 0 ? `<p style="text-align:center;color:var(--ink-muted);padding:16px 0">${bm ? "Tiada entri untuk gabungan penapis ini." : "No places match this city/type filter."}</p>` : ""}
        </section>

        <section class="card">
          <div class="card-head">
            <div>
              <div class="card-kicker">🕌 ${bm ? "Anggaran Waktu Solat (Hujung Mei)" : "Approx. Prayer Times (Late May)"}</div>
              <h2 class="card-title">${bm ? "Jadual Rujukan Bangkok & Yunnan" : "Reference Times: Bangkok & Yunnan"}</h2>
              <p class="card-desc">${bm ? "Anggaran astronomi sahaja — semak waktu tepat setempat apabila mendarat." : "Astronomical estimates only — confirm local times upon arrival."}</p>
            </div>
          </div>
          <div class="table-scroll">
            <table class="data-table">
              <thead>
                <tr>
                  <th>${bm ? "Bandar (Zon Masa)" : "City (Timezone)"}</th>
                  <th>${bm ? "Subuh" : "Fajr"}</th>
                  <th>${bm ? "Zohor" : "Dhuhr"}</th>
                  <th>${bm ? "Asar" : "Asr"}</th>
                  <th>Maghrib</th>
                  <th>${bm ? "Isyak" : "Isha"}</th>
                </tr>
              </thead>
              <tbody>
                ${DATA.prayerTimes.map(p => `
                  <tr>
                    <td><strong>${escapeHtml(p.city)}</strong></td>
                    <td style="font-family:var(--font-mono)">${p.fajr}</td>
                    <td style="font-family:var(--font-mono)">${p.dhuhr}</td>
                    <td style="font-family:var(--font-mono)">${p.asr}</td>
                    <td style="font-family:var(--font-mono)">${p.maghrib}</td>
                    <td style="font-family:var(--font-mono)">${p.isha}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </section>
      </div>`;

    const root = document.getElementById("view-halal");
    root.innerHTML = html;

    const searchInp = document.getElementById("fc-search-input");
    if (searchInp) {
      searchInp.addEventListener("input", () => {
        state.fcQuery = searchInp.value;
        saveState();
        renderHalal();
        const fresh = document.getElementById("fc-search-input");
        if (fresh) { fresh.focus(); fresh.setSelectionRange(fresh.value.length, fresh.value.length); }
      });
    }
    root.querySelectorAll("[data-fccat]").forEach(btn => {
      btn.addEventListener("click", () => { state.fcCat = btn.getAttribute("data-fccat"); saveState(); renderHalal(); });
    });
    root.querySelectorAll("[data-open-card]").forEach(btn => {
      btn.addEventListener("click", () => openFlashcardModal(Number(btn.getAttribute("data-open-card"))));
    });
    root.querySelectorAll("[data-hcity]").forEach(btn => {
      btn.addEventListener("click", () => { state.halalCity = btn.getAttribute("data-hcity"); saveState(); renderHalal(); });
    });
    root.querySelectorAll("[data-htype]").forEach(btn => {
      btn.addEventListener("click", () => { state.halalType = btn.getAttribute("data-htype"); saveState(); renderHalal(); });
    });
    root.querySelectorAll("[data-copy-zh]").forEach(btn => {
      btn.addEventListener("click", () => copyText(btn.getAttribute("data-copy-zh"), bm ? "Teks Cina disalin!" : "Chinese copied!"));
    });
  }

  /* ---------------------- VIEW 5: Prep & Packing ---------------------- */
  function renderPrep() {
    const bm = state.lang === "bm";
    const total = DATA.checklistGroups.reduce((s, g) => s + g.items.length, 0);
    const done = DATA.checklistGroups.reduce((s, g) => s + g.items.filter(it => state.checklist[it.id]).length, 0);
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;

    const html = `
      <div class="stack-lg">
        <section class="card">
          <div class="card-head">
            <div>
              <div class="card-kicker">${bm ? "Persediaan Pra-Perjalanan" : "Pre-Trip Readiness"}</div>
              <h1 class="card-title">${bm ? "Senarai Semak Lengkap & Kad Ketibaan" : "Master Checklist & Arrival Card Helper"}</h1>
              <p class="card-desc">${bm ? "Setiap tanda disimpan secara automatik di peranti anda." : "Every checkmark persists automatically in your browser."}</p>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px;min-width:200px">
              <div style="font-family:var(--font-mono);font-size:1.3rem;font-weight:800;color:var(--jade)">${done} / ${total} (${pct}%)</div>
              <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
              <button type="button" class="btn-secondary btn-sm" id="btn-prep-ics">📅 ${bm ? "Eksport Tarikh Penting (.ics)" : "Export Deadlines (.ics)"}</button>
            </div>
          </div>
        </section>

        <div class="grid-2">
          ${DATA.checklistGroups.map(g => `
            <section class="card">
              <h2 class="card-title" style="font-size:1.06rem;margin-bottom:12px">${escapeHtml(t(g.title))}</h2>
              <div class="stack-sm">
                ${g.items.map(it => {
                  const checked = !!state.checklist[it.id];
                  return `
                    <label class="check-row ${checked ? "done" : ""}">
                      <input type="checkbox" data-chk-id="${escapeHtml(it.id)}" ${checked ? "checked" : ""}>
                      <div>
                        <div class="check-title">${escapeHtml(t(it.title))}</div>
                        <div class="check-detail">${escapeHtml(t(it.detail))}</div>
                      </div>
                    </label>`;
                }).join("")}
              </div>
            </section>
          `).join("")}
        </div>

        <section class="card">
          <div class="card-head">
            <div>
              <div class="card-kicker">🛂 ${bm ? "Rujukan Pantas Kad Ketibaan (Online Sebelum Terbang)" : "Arrival Card Quick-Copy Fields"}</div>
              <h2 class="card-title">${bm ? "China Online Arrival Card & Thailand TDAC" : "China Online Arrival Card & Thailand TDAC"}</h2>
              <p class="card-desc">${bm ? "Klik salin bagi setiap medan ketika mengisi borang imigresen dalam talian." : "One-tap copy fields when submitting immigration arrival forms."}</p>
            </div>
          </div>
          <div class="grid-2">
            ${DATA.arrivalCardFields.map(f => `
              <div class="copy-field">
                <div style="min-width:0">
                  <div class="copy-key">${escapeHtml(f.k)}</div>
                  <div class="copy-val">${escapeHtml(f.v)}</div>
                </div>
                <button type="button" class="btn-secondary btn-sm" data-copy-val="${escapeHtml(f.v)}">${bm ? "Salin" : "Copy"}</button>
              </div>
            `).join("")}
          </div>
        </section>
      </div>`;

    const root = document.getElementById("view-prep");
    root.innerHTML = html;

    root.querySelectorAll("[data-chk-id]").forEach(cb => {
      cb.addEventListener("change", () => { state.checklist[cb.getAttribute("data-chk-id")] = cb.checked; saveState(); renderPrep(); });
    });
    root.querySelectorAll("[data-copy-val]").forEach(btn => {
      btn.addEventListener("click", () => copyText(btn.getAttribute("data-copy-val"), bm ? "Disalin!" : "Copied!"));
    });
    const ics = document.getElementById("btn-prep-ics");
    if (ics) ics.addEventListener("click", exportIcsReminders);
  }

  /* ---------------------- VIEW 6: Advisor & SOS ---------------------- */
  function renderAdvisor() {
    const bm = state.lang === "bm";
    const sheetT = computeBudgetTotals("sheet");
    const realT = computeBudgetTotals("realistic");

    const html = `
      <div class="stack-lg">
        <section class="card">
          <div class="card-head">
            <div>
              <div class="card-kicker" style="color:var(--crimson)">🔍 ${bm ? "Audit Data Automatik" : "Source Data Audit"}</div>
              <h1 class="card-title">${bm ? `${DATA.discrepancies.length} Percanggahan & Perkara Penting Dikesan Dalam Sheet Anda` : `${DATA.discrepancies.length} Discrepancies & Gaps Caught in Your Spreadsheet`}</h1>
              <p class="card-desc">${bm ? "Hasil semakan silang Tab 1, Tab 2, Sheet1, 5 brosur imej & 2 PDF pakej." : "Cross-checked across Tab 1, Tab 2, Sheet1, 5 brochure images & 2 package PDFs."}</p>
            </div>
            <span class="badge badge-crimson">${DATA.discrepancies.length} ${bm ? "Temuan" : "Findings"}</span>
          </div>
          <div class="stack-sm">
            ${DATA.discrepancies.map(d => {
              const sevTxt = d.sev === "high" ? (bm ? "PENTING" : "HIGH") : d.sev === "medium" ? (bm ? "SEDERHANA" : "MEDIUM") : "INFO";
              return `
                <article class="audit-card sev-${d.sev}">
                  <div class="audit-head">
                    <h3 class="audit-title">${escapeHtml(t(d.title))}</h3>
                    <span class="badge ${d.sev === "high" ? "badge-crimson" : d.sev === "medium" ? "badge-gold" : "badge-cobalt"}">${sevTxt}</span>
                  </div>
                  <p class="audit-body">${escapeHtml(t(d.detail))}</p>
                  <div class="audit-fix"><strong>${bm ? "Tindakan / Status:" : "Action / Status:"}</strong> ${escapeHtml(t(d.fix))}</div>
                </article>`;
            }).join("")}
          </div>
        </section>

        <section class="card">
          <div class="card-head">
            <div>
              <div class="card-kicker">✨ ${bm ? "Nasihat Ekstra ('Surprise Me')" : "Surprise-Me Expert Advisories"}</div>
              <h2 class="card-title">${bm ? "Info Wajib Untuk Pelancong Muslim Malaysia 2027" : "Essential 2027 Intel for Malaysian Muslim Travelers"}</h2>
            </div>
          </div>
          <div class="grid-3">
            ${DATA.surpriseAdvisories.map(a => `
              <div class="card card-compact" style="background:var(--surface-elev)">
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <span style="font-size:1.45rem" aria-hidden="true">${a.icon === "🇹🇭" ? SVG_FLAGS.th : a.icon}</span>
                  <span class="badge badge-${a.tone}">${escapeHtml(t(a.tag))}</span>
                </div>
                <h3 style="font-size:0.96rem;font-weight:700;margin-top:8px">${escapeHtml(t(a.title))}</h3>
                <p style="font-size:0.82rem;color:var(--ink-secondary);margin-top:5px">${escapeHtml(t(a.body))}</p>
              </div>
            `).join("")}
          </div>
        </section>

        <section class="card">
          <div class="card-head">
            <div>
              <div class="card-kicker">📊 ${bm ? "Perbandingan Kos & Skop" : "Cost & Scope Comparison"}</div>
              <h2 class="card-title">${bm ? "Pelan DIY Anda vs Pakej MANA PDF & Trip.com PDF" : "Your DIY Plan vs MANA PDF & Trip.com PDF"}</h2>
            </div>
          </div>
          <div class="table-scroll">
            <table class="data-table">
              <thead>
                <tr>
                  <th>${bm ? "Perkara" : "Feature"}</th>
                  <th style="color:var(--jade)">DIY (Hafizul &amp; Sani)</th>
                  <th>MANA Travel PDF</th>
                  <th>Trip.com Halal PDF</th>
                </tr>
              </thead>
              <tbody>
                ${DATA.packageComparison.map((row, i) => {
                  // Dynamically compute exact Sheet/Realistic per-pax so math can NEVER drift!
                  const diyVal = i === 1
                    ? `${fmtRM(sheetT.perPax)} (Sheet) · ${fmtRM(realT.perPax)} (${bm ? "Realistik" : "Realistic"})`
                    : typeof row.diy === "string" ? (bm ? row.diy : row.diy
                        .replace("Ya (KUL–BKK–KMG Pergi-Balik)", "Yes (KUL–BKK–KMG Roundtrip)")
                        .replace("Ya (Napa Lake + Dukezong + Tren C644)", "Yes (Napa Lake + Dukezong + C644 Train)")
                        .replace("Pilihan penuh + BKK Halal Cruise", "Full choice + BKK Halal Cruise")
                        .replace("Paling lengkap & fleksibel untuk 2 pax!", "Most complete & flexible for 2 pax!")) : row.diy;
                  const manaVal = bm ? row.mana : row.mana
                    .replace("Tidak (+~RM1,500+)", "No (+~RM1,500+)")
                    .replace("Tidak (KMG–Dali–Lijiang–TLG)", "No (KMG–Dali–Lijiang–TLG)")
                    .replace("10 hidangan utama (¥50/hidangan)", "10 main meals (¥50/meal)")
                    .replace("Bagus jika 4–6 pax & mahu panduan berasingan", "Great for 4–6 pax with separate guide");
                  const tcVal = bm ? row.tripcom : row.tripcom
                    .replace("Ikut tarikh & hotel (darat sahaja)", "Varies by date/hotel (land only)")
                    .replace("Tidak", "No")
                    .replace("Tidak (ada Stone Forest & Blueberry)", "No (includes Stone Forest & Blueberry)")
                    .replace("Sarapan hotel sahaja (makan sendiri)", "Hotel breakfast only (meals own expense)")
                    .replace("Stone Forest, Blueberry Manor, Masjid & Dianchi Dam", "Stone Forest, Blueberry Manor, Mosques & Dianchi Dam");
                  return `
                    <tr>
                      <td><strong>${escapeHtml(t(row.feature))}</strong></td>
                      <td>${escapeHtml(diyVal)}</td>
                      <td>${escapeHtml(manaVal)}</td>
                      <td>${escapeHtml(tcVal)}</td>
                    </tr>`;
                }).join("")}
              </tbody>
            </table>
          </div>
        </section>

        <section class="card">
          <div class="card-head">
            <div>
              <div class="card-kicker" style="color:var(--crimson)">🆘 ${bm ? "Talian Kecemasan & Konsulat (Disahkan)" : "Verified Emergency & Consulate Contacts"}</div>
              <h2 class="card-title">${bm ? "Nombor Penting Di Yunnan & Bangkok" : "Critical Contacts in Yunnan & Bangkok"}</h2>
            </div>
          </div>
          <div class="grid-2">
            ${DATA.emergencyContacts.map(c => `
              <div class="sos-card">
                <div style="font-size:0.84rem;font-weight:700;color:var(--ink)">${escapeHtml(t(c.title))}</div>
                <div class="sos-num">${escapeHtml(c.num)}</div>
                <p style="font-size:0.78rem;color:var(--ink-muted)">${escapeHtml(bm ? c.note : c.note.replace("Imigresen:", "Immigration:").replace("Emel:", "Email:").replace("Bomba:", "Fire:").replace("Hotline Pelancong Kebangsaan:", "National Tourist Hotline:").replace("Talian Bahasa Inggeris 24 jam · Ambulans Thai:", "24h English Hotline · Thai Ambulance:"))}</p>
                <button type="button" class="btn-secondary btn-sm" style="margin-top:8px" data-copy-val="${escapeHtml(c.num)}">${bm ? "Salin Nombor" : "Copy Number"}</button>
              </div>
            `).join("")}
          </div>
        </section>
      </div>`;

    const root = document.getElementById("view-advisor");
    root.innerHTML = html;

    root.querySelectorAll("[data-copy-val]").forEach(btn => {
      btn.addEventListener("click", () => copyText(btn.getAttribute("data-copy-val"), bm ? "Nombor disalin!" : "Number copied!"));
    });
  }

  /* ---------------------- Modals & TTS ---------------------- */
  function openFlashcardModal(idx) {
    state.cardIndex = ((idx % DATA.flashcards.length) + DATA.flashcards.length) % DATA.flashcards.length;
    updateFlashcardModal();
    const dlg = document.getElementById("flashcard-dialog");
    if (dlg && !dlg.open && typeof dlg.showModal === "function") dlg.showModal();
  }

  function updateFlashcardModal() {
    const fc = DATA.flashcards[state.cardIndex];
    if (!fc) return;
    document.getElementById("fc-modal-cat").textContent = t(FC_CAT_LABELS[fc.cat]) || fc.cat;
    document.getElementById("fc-modal-title").textContent = state.lang === "bm" ? "Kad Komunikasi Cina" : "Chinese Communication Card";
    document.getElementById("fc-modal-zh").innerHTML = renderZhBreaks(fc.zh);
    document.getElementById("fc-modal-pinyin").textContent = fc.py;
    document.getElementById("fc-modal-meaning").textContent = state.lang === "bm" ? fc.bm : fc.en;
    document.getElementById("fc-modal-note").textContent = t(fc.note);
    document.getElementById("fc-modal-counter").textContent = `${state.cardIndex + 1} / ${DATA.flashcards.length}`;
  }

  function speakChinese(text) {
    if (!("speechSynthesis" in window)) {
      toast(state.lang === "bm" ? "Audio tidak disokong pada pelayar ini." : "Speech not supported in this browser.");
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text || "").replace(/\n/g, ""));
      u.lang = "zh-CN";
      u.rate = 0.88;
      window.speechSynthesis.speak(u);
      toast(state.lang === "bm" ? "Membaca sebutan Mandarin..." : "Speaking Mandarin...");
    } catch (_) {
      toast(state.lang === "bm" ? "Suara Mandarin tidak tersedia luar talian." : "Mandarin voice unavailable offline.");
    }
  }

  function openSpecialRouteModal(id) {
    const dlg = document.getElementById("route-dialog");
    const badge = document.getElementById("route-modal-badge");
    const title = document.getElementById("route-modal-title");
    const body = document.getElementById("route-modal-body");
    if (!dlg) return;

    if (id === "dali-alt") {
      badge.textContent = "Tab 2 · Dali Alternative";
      title.textContent = t(DATA.daliAltRoute.title);
      body.innerHTML = `
        <div class="tip-callout alert-danger" style="margin-bottom:14px"><span>⚠️</span><div>${escapeHtml(t(DATA.daliAltRoute.warning))}</div></div>
        <div class="stack-sm">
          ${DATA.daliAltRoute.stops.map(s => `<div class="card card-compact" style="background:var(--surface-elev)"><strong style="color:var(--jade);font-family:var(--font-mono)">${escapeHtml(s.t)}</strong> · <strong>${escapeHtml(s.name)}</strong><p style="font-size:0.83rem;color:var(--ink-secondary);margin-top:3px">${escapeHtml(s.note)}</p></div>`).join("")}
        </div>`;
    } else {
      badge.textContent = "Sheet Graphic · Citywalk";
      title.textContent = t(DATA.kunmingCitywalk.title);
      body.innerHTML = `
        <div class="stack-sm">
          ${DATA.kunmingCitywalk.stops.map(s => `<div class="card card-compact" style="background:var(--surface-elev)"><strong style="color:var(--jade);font-family:var(--font-mono)">${escapeHtml(s.t)}</strong> · <strong>${escapeHtml(s.name)}</strong><p style="font-size:0.83rem;color:var(--ink-secondary);margin-top:3px">${escapeHtml(s.note)}</p></div>`).join("")}
        </div>`;
    }
    if (!dlg.open && typeof dlg.showModal === "function") dlg.showModal();
  }

  /* ---------------------- Global Listeners ---------------------- */
  function bindGlobalEvents() {
    document.querySelectorAll(".nav-tab, .mob-tab").forEach(btn => {
      btn.addEventListener("click", () => setView(btn.getAttribute("data-view")));
    });

    document.getElementById("btn-lang").addEventListener("click", () => {
      state.lang = state.lang === "bm" ? "en" : "bm";
      saveState(); applyThemeAndLang(); renderCurrentView();
      if (document.getElementById("flashcard-dialog").open) updateFlashcardModal();
    });

    document.getElementById("btn-theme").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState(); applyThemeAndLang();
    });

    // Ensure ALL 6 tabs are populated before printing so PDF never has blank pages!
    window.addEventListener("beforeprint", renderAllForPrint);
    document.getElementById("btn-print").addEventListener("click", () => {
      renderAllForPrint();
      window.print();
    });

    document.querySelectorAll("[data-close-dialog]").forEach(btn => {
      btn.addEventListener("click", () => {
        const d = document.getElementById(btn.getAttribute("data-close-dialog"));
        if (d && d.open) d.close();
      });
    });

    document.querySelectorAll("dialog.modal-dialog").forEach(dlg => {
      dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
    });

    document.getElementById("fc-prev").addEventListener("click", () => {
      state.cardIndex = (state.cardIndex - 1 + DATA.flashcards.length) % DATA.flashcards.length;
      updateFlashcardModal();
    });
    document.getElementById("fc-next").addEventListener("click", () => {
      state.cardIndex = (state.cardIndex + 1) % DATA.flashcards.length;
      updateFlashcardModal();
    });
    document.getElementById("fc-copy").addEventListener("click", () => {
      const fc = DATA.flashcards[state.cardIndex];
      if (fc) copyText(fc.zh, state.lang === "bm" ? "Teks Cina disalin!" : "Chinese copied!");
    });
    const speakBtn = document.getElementById("fc-speak");
    if (speakBtn) {
      speakBtn.addEventListener("click", () => {
        const fc = DATA.flashcards[state.cardIndex];
        if (fc) speakChinese(fc.zh);
      });
    }

    // Keyboard arrow navigation inside flashcard dialog
    document.addEventListener("keydown", e => {
      const dlg = document.getElementById("flashcard-dialog");
      if (!dlg || !dlg.open) return;
      if (e.key === "ArrowLeft") {
        state.cardIndex = (state.cardIndex - 1 + DATA.flashcards.length) % DATA.flashcards.length;
        updateFlashcardModal();
      } else if (e.key === "ArrowRight") {
        state.cardIndex = (state.cardIndex + 1) % DATA.flashcards.length;
        updateFlashcardModal();
      }
    });

    document.getElementById("expense-form").addEventListener("submit", e => {
      e.preventDefault();
      const label = document.getElementById("exp-label").value.trim();
      const day = Number(document.getElementById("exp-day").value) || 0;
      const category = document.getElementById("exp-cat").value;
      const amount = Math.max(0, Number(document.getElementById("exp-amount").value) || 0);
      const payer = document.getElementById("exp-payer").value;
      if (!label) return;
      state.splitItems.push({ id: "custom-" + Date.now(), label, day, category, amount, payer, lockedSheet: false });
      saveState();
      document.getElementById("expense-form").reset();
      document.getElementById("expense-dialog").close();
      renderBudget();
      toast(state.lang === "bm" ? "Bayaran ditambah!" : "Payment added!");
    });

    document.getElementById("btn-export-json").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = "yunnan-2027-backup.json"; a.click();
      URL.revokeObjectURL(url);
      toast(state.lang === "bm" ? "Data JSON dieksport!" : "JSON exported!");
    });

    document.getElementById("input-import-json").addEventListener("change", e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = JSON.parse(String(reader.result));
          if (imported && typeof imported === "object") {
            state = Object.assign(defaultState(), imported);
            saveState(); applyThemeAndLang(); renderCurrentView();
            toast(state.lang === "bm" ? "Data berjaya diimport!" : "Data imported!");
          }
        } catch (_) {
          toast(state.lang === "bm" ? "Fail JSON tidak sah." : "Invalid JSON file.");
        }
      };
      reader.readAsText(file);
    });

    document.getElementById("btn-reset-data").addEventListener("click", () => {
      if (window.confirm(state.lang === "bm" ? "Set semula semua nota, semakan & bajet kepada asal Google Sheet?" : "Reset all notes, checks & edits back to default Google Sheet?")) {
        localStorage.removeItem(STORAGE_KEY);
        state = defaultState();
        applyThemeAndLang();
        setView("overview");
        toast(state.lang === "bm" ? "Diset semula kepada asal!" : "Reset to defaults!");
      }
    });
  }

  /* ---------------------- URL Params & Selftest ---------------------- */
  function applyUrlParams() {
    const p = new URLSearchParams(window.location.search);
    if (p.has("lang") && (p.get("lang") === "bm" || p.get("lang") === "en")) state.lang = p.get("lang");
    if (p.has("theme") && (p.get("theme") === "light" || p.get("theme") === "dark")) state.theme = p.get("theme");
    if (p.has("day")) {
      const d = Number(p.get("day"));
      if (Number.isInteger(d) && d >= 0 && d <= 7) state.activeDay = d;
    }
    if (p.has("view")) state.view = p.get("view");
    applyThemeAndLang();
    setView(state.view, { noScroll: true });
    if (p.has("card")) openFlashcardModal(Number(p.get("card")) || 0);
    if (p.get("selftest") === "1") setTimeout(runSelfTest, 80);
  }

  function runSelfTest() {
    const errors = [];
    const checks = {};
    const savedLang = state.lang;
    const savedMode = state.budgetMode;
    try {
      const origErr = window.onerror;
      window.onerror = msg => errors.push(String(msg));

      const sheetT = computeBudgetTotals("sheet");
      checks.sheetGrandTotal = sheetT.grand;
      checks.sheetTotalAccurate = Math.abs(sheetT.grand - 7485) < 0.01;
      const sp = computeSplitTotals();
      checks.hafizulPaid = sp.hafizulPaid;
      checks.saniOwes = sp.saniOwesHafizul;
      checks.splitAccurate = Math.abs(sp.hafizulPaid - 1300) < 0.01 && Math.abs(sp.saniOwesHafizul - 650) < 0.01;
      checks.discrepancyCount = DATA.discrepancies.length;

      const viewOverflows = {};
      ["overview", "itinerary", "budget", "halal", "prep", "advisor"].forEach(v => {
        setView(v, { noScroll: true });
        viewOverflows[v] = {
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
          ok: document.documentElement.scrollWidth <= window.innerWidth + 1
        };
      });
      checks.viewOverflows = viewOverflows;
      checks.allViewsFit = Object.values(viewOverflows).every(x => x.ok);

      setView("itinerary", { day: 4, noScroll: true });
      checks.day4Rendered = document.getElementById("view-itinerary").textContent.includes("4,680m");

      setView("budget", { noScroll: true });
      state.budgetMode = "realistic"; renderBudget();
      const realT = computeBudgetTotals("realistic");
      checks.realisticGrandTotal = realT.grand;
      checks.realisticPerPax = realT.perPax;
      checks.realisticAccurate = Math.abs(realT.grand - 8545) < 0.01;

      setView("advisor", { noScroll: true });
      checks.advisorMatchesRealistic = document.getElementById("view-advisor").textContent.includes("RM4,272.50");

      setView("halal", { noScroll: true });
      checks.halalTypeFilterExists = !!document.querySelector('[data-htype="mosque"]');

      // Print populates all 6 views
      renderAllForPrint();
      checks.printAllViewsPopulated = ["overview", "itinerary", "budget", "halal", "prep", "advisor"].every(v => document.getElementById("view-" + v).innerHTML.length > 200);

      // Flashcard modal + next
      openFlashcardModal(0);
      checks.flashcardOpen = document.getElementById("flashcard-dialog").open;
      document.getElementById("fc-next").click();
      checks.flashcardNextIndex = state.cardIndex === 1;
      document.getElementById("flashcard-dialog").close();

      // EN switch check & restore
      state.lang = "en"; applyThemeAndLang(); renderOverview();
      checks.enSwitchWorks = document.getElementById("view-overview").textContent.includes("Yunnan & Shangri-La");

      // Restore original state
      state.lang = savedLang;
      state.budgetMode = savedMode;
      applyThemeAndLang();

      const dEl = document.getElementById("budget-day-note");
      void dEl;
      state.view = "overview"; renderOverview();
      const kpiT = document.getElementById("kpi-toggle-budget");
      checks.overviewKpiToggleExists = !!kpiT;
      checks.passed = checks.sheetTotalAccurate && checks.splitAccurate && checks.allViewsFit && checks.day4Rendered && checks.realisticAccurate && checks.advisorMatchesRealistic && checks.halalTypeFilterExists && checks.printAllViewsPopulated && checks.flashcardNextIndex && checks.enSwitchWorks && checks.overviewKpiToggleExists && errors.length === 0;
      checks.errors = errors;
      window.onerror = origErr;
    } catch (err) {
      checks.passed = false;
      checks.fatal = String(err && err.stack ? err.stack : err);
    }
    const out = document.getElementById("selftest-output");
    out.textContent = JSON.stringify(checks, null, 2);
    out.hidden = false;
    out.setAttribute("data-selftest-done", "1");
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindGlobalEvents();
    applyUrlParams();
  });
})();
