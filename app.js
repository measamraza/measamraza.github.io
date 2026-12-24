import * as THREE from "three";

// ============================================================================
// Verified Project & Benchmark Data
// ============================================================================
const DRIFTGUARD_LIVE_URL = "https://measamraza.github.io/driftguard/";

const PROJECTS = [
  {
    id: "vectordb-olap",
    num: "01",
    title: "vectordb-olap",
    domain: "Database Internals",
    sub: "C++20 · 43.8× vs SQLite3",
    img: "assets/benchmark_latency.png",
    brief: "Embedded vectorized columnar OLAP query engine in C++20 with SQL parser, binary .vcol zone-map storage, open-addressing hash join, and Python ctypes bindings.",
    metrics: [
      ["Peak Speedup", "43.8× faster than SQLite3 (Q1)"],
      ["Binary Reload", "34.26 ms for 2,000,000 rows"],
      ["Test Suite", "35 / 35 C++ tests passing"],
      ["Stack", "C++20, SQL, Python (ctypes)"],
    ],
    github: "https://github.com/measamraza/vectordb-olap",
    live: null,
  },
  {
    id: "driftguard-ml",
    num: "02",
    title: "driftguard-ml",
    domain: "Production MLOps",
    sub: "FastAPI · PR-AUC 0.30 → 0.68",
    img: "assets/drift_recovery.png",
    brief: "Real-time streaming fraud scoring with a thread-safe online feature store, PSI/KS/performance drift monitors, and shadow-gated automated retraining.",
    metrics: [
      ["Concept Drift", "PR-AUC 0.3017 → 0.6784 (+0.38)"],
      ["API Latency", "p50 7.48 ms · p95 8.77 ms"],
      ["Test Suite", "10 / 10 pytest passing"],
      ["Stack", "Python, FastAPI, scikit-learn"],
    ],
    github: "https://github.com/measamraza/driftguard-ml",
    live: DRIFTGUARD_LIVE_URL,
  },
  {
    id: "olist-realtime-bi",
    num: "03",
    title: "olist-realtime-bi",
    domain: "Real-Time BI / DWH",
    sub: "MySQL 8.4 · CACHEJOIN LRU-100",
    img: null,
    poster: { k: "03", big: "60s", sub: "MAX SIM LAG · 22.4% HIT RATE · 0 DQ GAP", accent: "#3a5cff" },
    brief: "Hybrid real-time star schema with MySQL write-protection triggers, bounded 100-seller CACHEJOIN LRU cache, zero-gap DQ reconciliation, and risk alerts.",
    metrics: [
      ["Freshness", "60s max lag (avg 36.91s)"],
      ["CACHEJOIN", "22.40% hit ratio (100/100 cap)"],
      ["Alert Precision", "99.22% LD1 historical precision"],
      ["Stack", "Python, MySQL 8.4, Jupyter"],
    ],
    github: "https://github.com/measamraza/olist-realtime-bi-warehouse",
    live: null,
  },
  {
    id: "meshjoin-dw",
    num: "04",
    title: "meshjoin-streaming-dw",
    domain: "Streaming ETL",
    sub: "MESHJOIN · 20 OLAP Queries",
    img: "assets/meshjoin_architecture.png",
    brief: "Multi-threaded custom MESHJOIN stream-to-disk join engine with peak load shedding, recovery cache, and 20 OLAP analytical queries over 397,884 retail records.",
    metrics: [
      ["Throughput", "397,884 cleaned transactions"],
      ["Architecture", "3-thread MESHJOIN + shed table"],
      ["Analytics", "20 OLAP queries (Q1–Q20)"],
      ["Stack", "Python, MySQL 8.0, SQL"],
    ],
    github: "https://github.com/measamraza/meshjoin-streaming-dw",
    live: null,
  },
  {
    id: "turbo-racer-x86",
    num: "05",
    title: "turbo-racer-x86",
    domain: "Systems / Assembly",
    sub: "x86 MASM · 120×30 Console",
    img: "assets/gameplay.gif",
    brief: "32-bit x86 MASM console racing game with a flicker-free 120×30 renderer, 5-car 3-lap races across 2 circuits, power-ups, Win32 Beep audio, and high scores.",
    metrics: [
      ["Frame Loop", "~28.5 FPS (35 ms Win32 tick)"],
      ["Circuits", "Grassy Circuit & Desert Canyon"],
      ["Source Size", "~110 KB pure x86 MASM"],
      ["Stack", "x86 ASM, MASM, Irvine32"],
    ],
    github: "https://github.com/measamraza/turbo-racer-x86",
    live: null,
  },
  {
    id: "wynxsol",
    num: "06",
    title: "wynxsol",
    domain: "Full-Stack Web",
    sub: "TypeScript · React · Three.js",
    img: null,
    poster: { k: "06", big: "WYNX", sub: "AI AGENCY · 3D WEB PLATFORM", accent: "#12b851" },
    brief: "AI agency and restaurant-AI web platform engineered with React, TypeScript, Vite, interactive Three.js visuals, and smooth motion choreography.",
    metrics: [
      ["Frontend", "React + TypeScript + Vite"],
      ["Visuals", "Three.js + Framer Motion"],
      ["Focus", "AI Agency & Restaurant AI"],
      ["Repo", "measamraza/wynxsol"],
    ],
    github: "https://github.com/measamraza/wynxsol",
    live: null,
  },
];

const CAPABILITIES = [
  {
    name: "Database Internals",
    desc: "Columnar storage layouts, dictionary encoding, zone-map pruning, open-addressing hash joins, and vectorized execution engines in C++20.",
    tags: ["C++20", "Vectorized Exec", "Zone Maps", "SQL Parser", "Hash Join"],
    proof: "PROVEN IN VECTORDB-OLAP (43.8× VS SQLITE3)",
  },
  {
    name: "Streaming ML & MLOps",
    desc: "Low-latency online inference pipelines with sliding-window feature stores, PSI & Bonferroni KS drift monitors, and shadow-gated promotion.",
    tags: ["Python", "FastAPI", "scikit-learn", "SciPy", "Drift Detection"],
    proof: "PROVEN IN DRIFTGUARD-ML (P95 8.77 MS, PR-AUC 0.30 → 0.68)",
  },
  {
    name: "Real-Time Warehousing",
    desc: "Hybrid star schemas pairing protected historical partitions with append-only deltas, custom MESHJOIN / CACHEJOIN engines, and OLAP analytics.",
    tags: ["MySQL 8", "MESHJOIN", "CACHEJOIN", "Star Schema", "OLAP"],
    proof: "PROVEN IN OLIST-REALTIME-BI & MESHJOIN-STREAMING-DW",
  },
  {
    name: "Low-Level Systems & Web",
    desc: "32-bit x86 MASM assembly with direct Win32 API integration alongside crisp, high-frame-rate WebGL/Three.js interactive interfaces.",
    tags: ["x86 MASM", "Win32 API", "TypeScript", "Three.js", "React"],
    proof: "PROVEN IN TURBO-RACER-X86 & WYNXSOL",
  },
];

const BENCHMARKS = [
  {
    id: "Q1", label: "Q1 · Range",
    sql: "SELECT COUNT(*), SUM(amount) FROM orders\nWHERE day_id BETWEEN 350 AND 364;",
    explain: "HashAggregate\n  VectorizedFilter (selection vector)\n    ColumnarScan (orders: 29/31 RGs pruned)",
    vdb: 1.52, npy: 7.96, sql3: 66.52, speedup: "43.8×", pruned: "29 / 31 RGs (93.5%)",
  },
  {
    id: "Q2", label: "Q2 · Scan",
    sql: "SELECT COUNT(*), SUM(amount), AVG(amount), MAX(amount)\nFROM orders;",
    explain: "HashAggregate (groups=0)\n  ColumnarScan (orders: 2,000,000 rows)",
    vdb: 39.82, npy: 2.96, sql3: 184.11, speedup: "4.6×", pruned: "0 / 31 RGs (full scan)",
  },
  {
    id: "Q3", label: "Q3 · Group",
    sql: "SELECT region, COUNT(*), SUM(amount) FROM orders\nWHERE qty >= 5 GROUP BY region ORDER BY rev DESC;",
    explain: "Sort (rev DESC)\n  HashAggregate (dict key)\n    VectorizedFilter → ColumnarScan",
    vdb: 44.7, npy: 44.12, sql3: 468.76, speedup: "10.5×", pruned: "0 / 31 RGs (uniform qty)",
  },
  {
    id: "Q4", label: "Q4 · Join",
    sql: "SELECT p.category, COUNT(*), SUM(o.amount)\nFROM orders o INNER JOIN products p\n  ON o.product_id = p.product_id\nGROUP BY p.category ORDER BY rev DESC LIMIT 5;",
    explain: "Limit(5) → TopN partial_sort → HashAggregate\n  HashJoin (open-addressing, build=50k)\n    ColumnarScan (orders: 2,000,000 rows)",
    vdb: 95.24, npy: 64.74, sql3: 1462.12, speedup: "15.3×", pruned: "0 / 31 RGs (full join)",
  },
  {
    id: "Q5", label: "Q5 · Pruned Join",
    sql: "SELECT p.category, COUNT(*), SUM(o.amount)\nFROM orders o INNER JOIN products p\n  ON o.product_id = p.product_id\nWHERE o.day_id >= 300 AND o.region = 'North'\nGROUP BY p.category ORDER BY rev DESC LIMIT 5;",
    explain: "Limit(5) → TopN → HashAggregate → VectorizedFilter\n  HashJoin (build=50k)\n    ColumnarScan (orders: 25/31 RGs pruned)",
    vdb: 7.42, npy: 39.22, sql3: 149.18, speedup: "20.1×", pruned: "25 / 31 RGs (80.6%)",
  },
];

const STAMPS = [
  { text: "C++20 ENGINE", x: "9%",  y: "20%", rot: -9,  accent: true },
  { text: "43.8× SQLITE3", x: "78%", y: "18%", rot: 7,   accent: false },
  { text: "PSI + KS DRIFT", x: "14%", y: "72%", rot: 6,   accent: false },
  { text: "35/35 C++ PASS", x: "74%", y: "70%", rot: -7,  accent: true },
  { text: "FASTAPI P95 8.8MS", x: "42%", y: "12%", rot: -3, accent: false },
  { text: "MESHJOIN ETL", x: "5%",  y: "47%", rot: -12, accent: false },
  { text: "X86 MASM 120×30", x: "82%", y: "44%", rot: 10,  accent: false },
  { text: "0 DQ GAP", x: "44%", y: "82%", rot: 4,   accent: false },
];

// ============================================================================
// Procedural Textures for Architectural 3D Museum Rotunda
// ============================================================================
function createPlasterWallTexture(isLight) {
  const c = document.createElement("canvas");
  c.width = 1024; c.height = 512;
  const ctx = c.getContext("2d");

  // Vertical museum wall shading gradient (subtle cornice shadow & baseboard AO)
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  if (isLight) {
    grad.addColorStop(0, "#d8d5cc");
    grad.addColorStop(0.14, "#eceae2");
    grad.addColorStop(0.75, "#e6e3da");
    grad.addColorStop(1, "#cac6bc");
  } else {
    grad.addColorStop(0, "#1c1c1b");
    grad.addColorStop(0.16, "#2c2b28");
    grad.addColorStop(0.76, "#272623");
    grad.addColorStop(1, "#181715");
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);

  // Subtle Venetian plaster trowel grain
  for (let i = 0; i < 6500; i++) {
    const x = Math.random() * 1024;
    const y = Math.random() * 512;
    const w = 8 + Math.random() * 28;
    const h = 3 + Math.random() * 9;
    const alpha = Math.random() * 0.04;
    ctx.fillStyle = isLight
      ? (Math.random() > 0.5 ? `rgba(255,255,255,${alpha})` : `rgba(80,75,65,${alpha})`)
      : (Math.random() > 0.5 ? `rgba(255,250,235,${alpha * 0.9})` : `rgba(0,0,0,${alpha * 1.4})`);
    ctx.fillRect(x, y, w, h);
  }

  // Subtle architectural plaster bay joints
  ctx.strokeStyle = isLight ? "rgba(0,0,0,0.08)" : "rgba(0,0,0,0.28)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) {
    const sx = (i / 6) * 1024;
    ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx, 512); ctx.stroke();
  }

  // Wainscot datum line
  ctx.strokeStyle = isLight ? "rgba(0,0,0,0.10)" : "rgba(255,245,220,0.07)";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, 424); ctx.lineTo(1024, 424); ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createTerrazzoFloorTexture(isLight) {
  const c = document.createElement("canvas");
  c.width = 512; c.height = 512;
  const ctx = c.getContext("2d");
  ctx.fillStyle = isLight ? "#d9d6cd" : "#181817";
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 3800; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = 0.6 + Math.random() * 2.1;
    ctx.fillStyle = isLight
      ? (Math.random() > 0.4 ? "rgba(255,255,255,0.28)" : "rgba(110,104,95,0.2)")
      : (Math.random() > 0.5 ? "rgba(220,215,200,0.09)" : "rgba(0,0,0,0.28)");
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 5);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makePosterDataUrl(p) {
  const c = document.createElement("canvas");
  c.width = 960; c.height = 600;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#111318";
  ctx.fillRect(0, 0, 960, 600);
  ctx.strokeStyle = "rgba(255,255,255,0.06)";
  for (let x = 0; x < 960; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 600); ctx.stroke(); }
  for (let y = 0; y < 600; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(960, y); ctx.stroke(); }
  ctx.fillStyle = p.poster.accent;
  ctx.fillRect(56, 72, 64, 6);
  ctx.fillStyle = "#9aa0a6";
  ctx.font = "500 22px 'IBM Plex Mono', monospace";
  ctx.fillText(`EXHIBIT ${p.poster.k} — ${p.domain.toUpperCase()}`, 56, 128);
  ctx.fillStyle = "#ecece8";
  ctx.font = "600 184px 'Space Grotesk', sans-serif";
  ctx.fillText(p.poster.big, 52, 345);
  ctx.fillStyle = "#b4b8bf";
  ctx.font = "400 24px 'IBM Plex Mono', monospace";
  ctx.fillText(p.poster.sub, 56, 425);
  ctx.fillStyle = "#ecece8";
  ctx.font = "500 32px 'Space Grotesk', sans-serif";
  ctx.fillText(p.title.toUpperCase(), 56, 525);
  return c.toDataURL("image/png");
}

PROJECTS.forEach((p) => { if (!p.img && p.poster) p.img = makePosterDataUrl(p); });

// ============================================================================
// UI Micro-Interactions
// ============================================================================
function splitRollText() {
  document.querySelectorAll(".roll").forEach((el) => {
    const txt = el.textContent;
    if (!txt || el.dataset.rolled) return;
    el.dataset.rolled = "1";
    el.textContent = "";
    [...txt].forEach((ch, i) => {
      const sp = document.createElement("span");
      sp.className = "ch";
      sp.style.setProperty("--i", i);
      sp.textContent = ch;
      el.appendChild(sp);
    });
  });
}

function splitWordmark() {
  const wm = document.getElementById("footer-wordmark");
  const txt = wm.textContent;
  wm.textContent = "";
  [...txt].forEach((ch, i) => {
    const sp = document.createElement("span");
    sp.className = "wm-ch";
    sp.style.transitionDelay = `${i * 38}ms`;
    sp.textContent = ch === " " ? "\u00A0" : ch;
    wm.appendChild(sp);
  });
}

function runPreloader() {
  const pre = document.getElementById("preloader");
  const num = document.getElementById("pre-num");
  let v = 0;
  const tick = () => {
    v = Math.min(100, v + 11 + Math.floor(Math.random() * 14));
    num.textContent = String(v).padStart(2, "0");
    if (v < 100) setTimeout(tick, 28);
    else setTimeout(() => pre.classList.add("done"), 120);
  };
  tick();
}

function initCursor() {
  if (!window.matchMedia("(pointer: fine)").matches) return;
  const cur = document.getElementById("cur");
  const tag = document.getElementById("vtag");
  let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
  addEventListener("pointermove", (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });
  const loop = () => {
    cx += (mx - cx) * 0.24; cy += (my - cy) * 0.24;
    cur.style.left = `${cx}px`; cur.style.top = `${cy}px`;
    tag.style.left = `${cx}px`; tag.style.top = `${cy}px`;
    requestAnimationFrame(loop);
  };
  loop();
  document.addEventListener("pointerover", (e) => {
    const t = e.target.closest("a, button, [data-tag]");
    if (t) {
      cur.classList.add("active");
      const label = t.dataset.tag || "";
      if (label) { tag.textContent = label; tag.classList.add("show"); }
    } else {
      cur.classList.remove("active");
      tag.classList.remove("show");
    }
  });
}

// ============================================================================
// Architectural 3D Museum Rotunda Gallery (frantz-lamothe.com Rundgalerie)
// ============================================================================
let threeThemeApply = () => {};
let ambientThemeApply = () => {};
let activeIdx = 0;
let targetAngle = 0;
let currentAngle = 0;
const TAU = Math.PI * 2;
const UNIT = TAU / PROJECTS.length;

function updateActiveUI(idx) {
  activeIdx = idx;
  const p = PROJECTS[idx];
  document.getElementById("rg-active-title").textContent = p.title.toUpperCase();
  document.getElementById("rg-active-sub").textContent = p.sub;
  document.getElementById("rg-counter").textContent = `${p.num} / 06`;
  document.querySelectorAll(".fl-map__dot").forEach((d, i) => d.classList.toggle("active", i === idx));
}

function focusProject(idx, openDrawer = false) {
  const n = PROJECTS.length;
  const target = ((idx % n) + n) % n;
  const desired = target * UNIT;
  let diff = ((desired - targetAngle + Math.PI) % TAU) - Math.PI;
  if (diff < -Math.PI) diff += TAU;
  targetAngle += diff;
  updateActiveUI(target);
  if (openDrawer) openPanel(target);
}

function openPanel(idx) {
  const p = PROJECTS[idx];
  document.getElementById("panel-index").textContent = `${p.num} / 06 — ${p.domain.toUpperCase()}`;
  const img = document.getElementById("panel-img");
  img.src = p.img; img.alt = p.title;
  document.getElementById("panel-title").textContent = p.title;
  document.getElementById("panel-brief").textContent = p.brief;
  document.getElementById("panel-dl").innerHTML = p.metrics.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("");
  document.getElementById("panel-gh").href = p.github;
  const liveBtn = document.getElementById("panel-live");
  if (p.live) { liveBtn.href = p.live; liveBtn.style.display = "inline-flex"; }
  else { liveBtn.style.display = "none"; }
  const panel = document.getElementById("rg-panel");
  panel.classList.add("open");
  panel.setAttribute("aria-hidden", "false");
}

function closePanel() {
  const panel = document.getElementById("rg-panel");
  panel.classList.remove("open");
  panel.setAttribute("aria-hidden", "true");
}

function buildMinimapAndList() {
  const dots = document.getElementById("rg-map-dots");
  const svgNS = "http://www.w3.org/2000/svg";
  PROJECTS.forEach((p, i) => {
    const a = i * UNIT - Math.PI / 2;
    const c = document.createElementNS(svgNS, "circle");
    c.setAttribute("cx", (Math.cos(a) * 44).toFixed(2));
    c.setAttribute("cy", (Math.sin(a) * 44).toFixed(2));
    c.setAttribute("r", "3.6");
    c.setAttribute("class", `fl-map__dot${i === 0 ? " active" : ""}`);
    c.addEventListener("click", () => focusProject(i, true));
    dots.appendChild(c);
  });

  const listGrid = document.getElementById("rg-list-grid");
  listGrid.innerHTML = PROJECTS.map(
    (p, i) => `
      <button class="list-card" type="button" data-idx="${i}" data-tag="INSPECT">
        <div class="list-card-img"><img src="${p.img}" alt="${p.title}" loading="lazy" /></div>
        <div class="list-card-meta">
          <span class="list-card-title">${p.title}</span>
          <span class="lab">${p.num} · ${p.domain}</span>
        </div>
        <div class="lab">${p.sub}</div>
      </button>`
  ).join("");
  listGrid.querySelectorAll(".list-card").forEach((btn) => {
    btn.addEventListener("click", () => openPanel(Number(btn.dataset.idx)));
  });
}

function initThreeGallery() {
  const canvas = document.getElementById("rg-canvas");
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  } catch (err) {
    document.body.classList.add("list-mode");
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(56, 1, 0.1, 100);

  // Room dimensions
  const R_W = 13.4;
  const H = 5.6;
  const R_FRAME = 12.75;

  // Textured Venetian Plaster Cylindrical Wall
  const wallGeo = new THREE.CylinderGeometry(R_W, R_W, H, 72, 1, true);
  wallGeo.scale(-1, 1, 1);
  const wallDarkTex = createPlasterWallTexture(false);
  const wallLightTex = createPlasterWallTexture(true);
  const wallMat = new THREE.MeshStandardMaterial({
    map: wallDarkTex,
    roughness: 0.9,
    metalness: 0.02,
  });
  const wall = new THREE.Mesh(wallGeo, wallMat);
  wall.position.y = H / 2;
  scene.add(wall);

  // Polished Terrazzo Concrete Floor
  const floorGeo = new THREE.CircleGeometry(R_W + 0.1, 72);
  floorGeo.rotateX(-Math.PI / 2);
  const floorDarkTex = createTerrazzoFloorTexture(false);
  const floorLightTex = createTerrazzoFloorTexture(true);
  const floorMat = new THREE.MeshStandardMaterial({
    map: floorDarkTex,
    roughness: 0.58,
    metalness: 0.14,
  });
  scene.add(new THREE.Mesh(floorGeo, floorMat));

  // Architectural Baseboard Skirting Trim (bottom wall perimeter)
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x101010, roughness: 0.55, metalness: 0.25 });
  const baseboardGeo = new THREE.CylinderGeometry(R_W - 0.08, R_W - 0.08, 0.26, 72, 1, true);
  baseboardGeo.scale(-1, 1, 1);
  const baseboard = new THREE.Mesh(baseboardGeo, trimMat);
  baseboard.position.y = 0.13;
  scene.add(baseboard);

  // Ceiling Annulus + Cornice Cove + Recessed Skylight Oculus
  const ceilMat = new THREE.MeshStandardMaterial({ color: 0x151515, roughness: 0.88, metalness: 0.05 });
  const ceilGeo = new THREE.RingGeometry(4.6, R_W + 0.15, 72);
  ceilGeo.rotateX(Math.PI / 2);
  const ceil = new THREE.Mesh(ceilGeo, ceilMat);
  ceil.position.y = H;
  scene.add(ceil);

  // Recessed skylight drum
  const drumGeo = new THREE.CylinderGeometry(4.6, 4.6, 1.3, 64, 1, true);
  drumGeo.scale(-1, 1, 1);
  const drumMat = new THREE.MeshStandardMaterial({ color: 0x2a2a28, roughness: 0.9, side: THREE.DoubleSide });
  const drum = new THREE.Mesh(drumGeo, drumMat);
  drum.position.y = H + 0.65;
  scene.add(drum);

  // Skylight glowing diffuser cap
  const skyGeo = new THREE.CircleGeometry(4.65, 64);
  skyGeo.rotateX(Math.PI / 2);
  const skyMat = new THREE.MeshBasicMaterial({ color: 0xdfe4f0 });
  const sky = new THREE.Mesh(skyGeo, skyMat);
  sky.position.y = H + 1.25;
  scene.add(sky);

  // Ceiling cove molding ring
  const coveGeo = new THREE.TorusGeometry(R_W - 0.06, 0.12, 12, 72);
  coveGeo.rotateX(Math.PI / 2);
  const cove = new THREE.Mesh(coveGeo, trimMat);
  cove.position.y = H - 0.06;
  scene.add(cove);

  // Overhead circular gallery track-lighting rail
  const railMat = new THREE.MeshStandardMaterial({ color: 0x0f0f10, roughness: 0.4, metalness: 0.65 });
  const railGeo = new THREE.TorusGeometry(8.9, 0.045, 10, 72);
  railGeo.rotateX(Math.PI / 2);
  const rail = new THREE.Mesh(railGeo, railMat);
  rail.position.y = H - 0.42;
  scene.add(rail);

  // 6 Vertical Architectural Pilasters dividing the exhibition bays
  const pilasterMat = new THREE.MeshStandardMaterial({ color: 0x21201e, roughness: 0.82, metalness: 0.08 });
  for (let i = 0; i < 6; i++) {
    const a = i * UNIT + UNIT / 2;
    const pil = new THREE.Mesh(new THREE.BoxGeometry(0.42, H, 0.36), pilasterMat);
    pil.position.set(Math.sin(a) * (R_W - 0.1), H / 2, -Math.cos(a) * (R_W - 0.1));
    pil.lookAt(0, H / 2, 0);
    scene.add(pil);
  }

  // Central Museum Bench / Pouf + Levitating Dual-Layer 3D Data Sculpture
  const benchBase = new THREE.Mesh(
    new THREE.CylinderGeometry(1.55, 1.48, 0.14, 48),
    new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.5, metalness: 0.3 })
  );
  benchBase.position.y = 0.07;
  scene.add(benchBase);
  const benchMat = new THREE.MeshStandardMaterial({ color: 0x2d2c29, roughness: 0.92, metalness: 0.02 });
  const benchTop = new THREE.Mesh(new THREE.CylinderGeometry(1.62, 1.62, 0.36, 48), benchMat);
  benchTop.position.y = 0.32;
  scene.add(benchTop);

  // Sculptural museum plinth rising subtly at rotunda core
  const plinthMat = new THREE.MeshStandardMaterial({ color: 0x191918, roughness: 0.65, metalness: 0.18 });
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.42, 0.34, 32), plinthMat);
  plinth.position.y = 0.67;
  scene.add(plinth);

  const sculptureGroup = new THREE.Group();
  sculptureGroup.position.y = 1.18;
  sculptureGroup.scale.setScalar(0.58);
  const knotMat = new THREE.MeshStandardMaterial({
    color: 0x3a5cff, roughness: 0.2, metalness: 0.78,
    emissive: 0x1b34b0, emissiveIntensity: 0.6,
  });
  const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(0.42, 0.11, 128, 18, 2, 3), knotMat);
  sculptureGroup.add(knot);
  const cageMat = new THREE.MeshBasicMaterial({ color: 0xecece8, wireframe: true, transparent: true, opacity: 0.36 });
  const cage = new THREE.Mesh(new THREE.IcosahedronGeometry(0.84, 1), cageMat);
  sculptureGroup.add(cage);
  scene.add(sculptureGroup);

  // Volumetric Skylight Dust Motes (260 gentle drifting particles throughout rotunda)
  const moteCount = 260;
  const motePos = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    const r = 1.5 + Math.sqrt(Math.random()) * 10.2;
    const th = Math.random() * Math.PI * 2;
    motePos[i * 3] = Math.cos(th) * r;
    motePos[i * 3 + 1] = 0.5 + Math.random() * (H - 0.3);
    motePos[i * 3 + 2] = Math.sin(th) * r;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute("position", new THREE.BufferAttribute(motePos, 3));
  const moteMat = new THREE.PointsMaterial({
    color: 0xffe9c4, size: 0.08, transparent: true, opacity: 0.6, depthWrite: false,
  });
  const motes = new THREE.Points(moteGeo, moteMat);
  scene.add(motes);

  // Floor architectural inlay ring
  const inlayMat = new THREE.MeshBasicMaterial({ color: 0x3a5cff, transparent: true, opacity: 0.25 });
  const inlay = new THREE.Mesh(new THREE.RingGeometry(4.6, 4.63, 72).rotateX(-Math.PI / 2), inlayMat);
  inlay.position.y = 0.012;
  scene.add(inlay);

  // Gallery lighting
  const ambient = new THREE.AmbientLight(0xffffff, 0.65);
  scene.add(ambient);
  const hemi = new THREE.HemisphereLight(0xf6f6f0, 0x252420, 0.55);
  scene.add(hemi);
  const oculusLight = new THREE.PointLight(0xeef2ff, 22, 26, 1.4);
  oculusLight.position.set(0, H + 0.5, 0);
  scene.add(oculusLight);

  // Exhibition Frames + Track Fixtures + Soft Drop Shadows + Museum Plaques
  const loader = new THREE.TextureLoader();
  const frameMeshes = [];
  const frameRecords = [];
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x141416, roughness: 0.45, metalness: 0.32 });
  const shadowMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.32 });
  const matBoardMat = new THREE.MeshStandardMaterial({ color: 0xf4f3ef, roughness: 0.88 });

  PROJECTS.forEach((p, i) => {
    const angle = i * UNIT;
    const group = new THREE.Group();
    const basePos = new THREE.Vector3(Math.sin(angle) * R_FRAME, 2.05, -Math.cos(angle) * R_FRAME);
    group.position.copy(basePos);
    group.lookAt(0, 2.05, 0);

    // Wall drop-shadow plane
    const shadowPlane = new THREE.Mesh(new THREE.PlaneGeometry(5.95, 3.95), shadowMat);
    shadowPlane.position.set(0.08, -0.1, -0.22);
    group.add(shadowPlane);

    // Architectural frame moulding
    const backing = new THREE.Mesh(new THREE.BoxGeometry(5.65, 3.65, 0.16), frameMat);
    backing.position.z = -0.10;
    group.add(backing);

    // Crisp museum mat board border
    const matBoard = new THREE.Mesh(new THREE.PlaneGeometry(5.42, 3.42), matBoardMat);
    matBoard.position.z = -0.012;
    group.add(matBoard);

    // Artwork canvas
    const tex = loader.load(p.img);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    const art = new THREE.Mesh(
      new THREE.PlaneGeometry(5.12, 3.16),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.38, metalness: 0.03 })
    );
    art.userData = { projectIdx: i };
    group.add(art);
    frameMeshes.push(art);

    // Museum plaque
    const pc = document.createElement("canvas");
    pc.width = 512; pc.height = 96;
    const pctx = pc.getContext("2d");
    pctx.fillStyle = "#141414"; pctx.fillRect(0, 0, 512, 96);
    pctx.fillStyle = "#ecece8"; pctx.font = "600 28px 'Space Grotesk', sans-serif";
    pctx.fillText(`${p.num}  ${p.title.toUpperCase()}`, 18, 42);
    pctx.fillStyle = "#8f8f8b"; pctx.font = "400 17px 'IBM Plex Mono', monospace";
    pctx.fillText(p.sub, 18, 72);
    const ptex = new THREE.CanvasTexture(pc);
    ptex.colorSpace = THREE.SRGBColorSpace;
    const plaque = new THREE.Mesh(new THREE.PlaneGeometry(2.35, 0.44), new THREE.MeshBasicMaterial({ map: ptex }));
    plaque.position.set(0, -2.28, -0.02);
    group.add(plaque);

    // Track lamp fixture hanging from rail
    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.14, 0.32, 16), railMat);
    lamp.position.set(0, H - 0.56 - 2.05, 3.85);
    lamp.rotation.x = 0.65;
    group.add(lamp);

    // Warm gallery spotlight washing the frame & plaster wall
    const spot = new THREE.PointLight(0xffe9c4, 24, 14, 1.5);
    spot.position.set(0, 2.2, 2.7);
    group.add(spot);

    // Soft wall glow halo behind spotlight
    const floorGlow = new THREE.Mesh(
      new THREE.CircleGeometry(2.4, 32).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: 0xffe9c4, transparent: true, opacity: 0.045 })
    );
    floorGlow.position.set(0, -2.035, 1.8);
    group.add(floorGlow);

    frameRecords.push({ group, art, spot, backing, matBoard, lift: 0 });
    scene.add(group);
  });

  threeThemeApply = (isLight) => {
    scene.background = new THREE.Color(isLight ? 0xe6e4dd : 0x0b0b0b);
    scene.fog = new THREE.FogExp2(isLight ? 0xe6e4dd : 0x0b0b0b, 0.026);
    wallMat.map = isLight ? wallLightTex : wallDarkTex;
    wallMat.needsUpdate = true;
    floorMat.map = isLight ? floorLightTex : floorDarkTex;
    floorMat.needsUpdate = true;
    ceilMat.color.setHex(isLight ? 0xefede6 : 0x151515);
    drumMat.color.setHex(isLight ? 0xe1dfd6 : 0x262624);
    skyMat.color.setHex(isLight ? 0xffffff : 0xd5dceb);
    pilasterMat.color.setHex(isLight ? 0xdad7ce : 0x21201e);
    trimMat.color.setHex(isLight ? 0xbab6ac : 0x101010);
    benchMat.color.setHex(isLight ? 0x45433f : 0x2d2c29);
    plinthMat.color.setHex(isLight ? 0xcac6bc : 0x191918);
    knotMat.color.setHex(isLight ? 0x133dfb : 0x3a5cff);
    cageMat.color.setHex(isLight ? 0x0d0d0d : 0xecece8);
    moteMat.color.setHex(isLight ? 0x6b675c : 0xffe9c4);
    moteMat.opacity = isLight ? 0.34 : 0.46;
    frameMat.color.setHex(isLight ? 0x18181a : 0x141416);
    inlayMat.color.setHex(isLight ? 0x133dfb : 0x3a5cff);
    ambient.intensity = isLight ? 0.92 : 0.65;
    oculusLight.intensity = isLight ? 26 : 22;
    ambientThemeApply(isLight);
  };
  threeThemeApply(document.documentElement.dataset.theme === "light");

  const resize = () => {
    const w = canvas.parentElement.clientWidth || innerWidth;
    const h = canvas.parentElement.clientHeight || innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  addEventListener("resize", resize);

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const curEl = document.getElementById("cur");
  const tagEl = document.getElementById("vtag");
  let dragging = false, moved = false, startX = 0, lastX = 0, hoveredIdx = -1;

  canvas.addEventListener("pointerdown", (e) => {
    dragging = true; moved = false; startX = lastX = e.clientX;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    if (dragging) {
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      if (Math.abs(e.clientX - startX) > 6) moved = true;
      targetAngle -= dx * 0.0042;
      hoveredIdx = -1;
    } else {
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(frameMeshes, false);
      hoveredIdx = hits.length > 0 ? hits[0].object.userData.projectIdx : -1;
      if (curEl && tagEl) {
        if (hoveredIdx >= 0) {
          curEl.classList.add("active");
          tagEl.textContent = "INSPECT";
          tagEl.classList.add("show");
        } else {
          curEl.classList.remove("active");
          tagEl.textContent = "DRAG";
          tagEl.classList.remove("show");
        }
      }
    }
  });
  canvas.addEventListener("pointerleave", () => { hoveredIdx = -1; });
  canvas.addEventListener("pointerup", () => {
    if (!dragging) return;
    dragging = false;
    if (!moved) {
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(frameMeshes, false);
      if (hits.length > 0) focusProject(hits[0].object.userData.projectIdx, true);
    }
  });

  canvas.addEventListener("wheel", (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
      e.preventDefault();
      targetAngle += (e.deltaX || e.deltaY) * 0.0014;
    }
  }, { passive: false });

  addEventListener("keydown", (e) => {
    if (e.key === "Escape") closePanel();
    if (e.key === "ArrowRight") focusProject(activeIdx + 1, document.getElementById("rg-panel").classList.contains("open"));
    if (e.key === "ArrowLeft") focusProject(activeIdx - 1, document.getElementById("rg-panel").classList.contains("open"));
  });

  const needle = document.getElementById("rg-needle");
  const clock = new THREE.Clock();
  const render = () => {
    requestAnimationFrame(render);
    if (document.body.classList.contains("list-mode")) return;
    const t = clock.getElapsedTime();
    const vel = targetAngle - currentAngle;
    currentAngle += vel * 0.085;
    const camR = 5.4;
    camera.position.set(-Math.sin(currentAngle) * camR, 2.22 + Math.sin(t * 0.55) * 0.03, Math.cos(currentAngle) * camR);
    camera.lookAt(Math.sin(currentAngle) * R_FRAME, 2.08, -Math.cos(currentAngle) * R_FRAME);

    // Animate levitating 3D centerpiece sculpture (frames cleanly below artwork)
    const spinBoost = Math.min(2.8, Math.abs(vel) * 18);
    sculptureGroup.position.y = 1.18 + Math.sin(t * 1.15) * 0.07;
    knot.rotation.y += 0.0055 + spinBoost * 0.004;
    knot.rotation.x = Math.sin(t * 0.45) * 0.25;
    cage.rotation.y -= 0.003 + spinBoost * 0.002;
    cage.rotation.z += 0.0018;

    // Gentle skylight dust mote drift
    motes.rotation.y = t * 0.02;
    motes.position.y = Math.sin(t * 0.35) * 0.14;

    // Smooth 3D hover lift + spotlight boost on framed exhibits
    frameRecords.forEach((fr, idx) => {
      const goal = idx === hoveredIdx ? 1 : 0;
      fr.lift += (goal - fr.lift) * 0.14;
      const zOff = fr.lift * 0.22;
      fr.art.position.z = zOff;
      fr.matBoard.position.z = -0.012 + zOff;
      fr.backing.position.z = -0.10 + zOff;
      fr.spot.intensity = 24 + fr.lift * 16;
    });

    const norm = (((currentAngle / UNIT) % PROJECTS.length) + PROJECTS.length) % PROJECTS.length;
    const nearest = Math.round(norm) % PROJECTS.length;
    if (nearest !== activeIdx) updateActiveUI(nearest);
    needle.setAttribute("transform", `rotate(${((currentAngle * 180) / Math.PI).toFixed(1)})`);
    renderer.render(scene, camera);
  };
  render();
}

// ============================================================================
// Scroll-Synchronized 3D Ambient Wireframe Lattice Background (#ambient-gl)
// ============================================================================
function initAmbientLattice() {
  const canvas = document.getElementById("ambient-gl");
  if (!canvas) return;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  } catch {
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 80);
  camera.position.set(0, 0, 14);

  const wireMatA = new THREE.MeshBasicMaterial({ color: 0x3a5cff, wireframe: true, transparent: true, opacity: 0.28 });
  const wireMatB = new THREE.MeshBasicMaterial({ color: 0xecece8, wireframe: true, transparent: true, opacity: 0.14 });

  const shapes = [
    { mesh: new THREE.Mesh(new THREE.IcosahedronGeometry(3.2, 1), wireMatA), base: [-6.4, 1.8, -4], speed: 0.16 },
    { mesh: new THREE.Mesh(new THREE.OctahedronGeometry(2.6, 0), wireMatB),  base: [6.8, -2.0, -6], speed: -0.22 },
    { mesh: new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.5, 10, 28), wireMatA), base: [4.2, 4.4, -10], speed: 0.12 },
  ];
  shapes.forEach((s) => { s.mesh.position.set(...s.base); scene.add(s.mesh); });

  ambientThemeApply = (isLight) => {
    wireMatA.color.setHex(isLight ? 0x133dfb : 0x3a5cff);
    wireMatB.color.setHex(isLight ? 0x0d0d0d : 0xecece8);
  };
  ambientThemeApply(document.documentElement.dataset.theme === "light");

  const resize = () => {
    renderer.setSize(innerWidth, innerHeight, false);
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
  };
  resize();
  addEventListener("resize", resize);

  let pmx = 0, pmy = 0;
  addEventListener("pointermove", (e) => {
    pmx = (e.clientX / innerWidth - 0.5) * 1.4;
    pmy = (e.clientY / innerHeight - 0.5) * 0.9;
  }, { passive: true });

  const render = () => {
    requestAnimationFrame(render);
    const show = scrollY > innerHeight * 0.55;
    canvas.classList.toggle("visible", show);
    if (!show) return;

    const maxScroll = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const prog = scrollY / maxScroll;
    shapes.forEach((s, i) => {
      s.mesh.rotation.x = prog * Math.PI * 1.6 * (i % 2 === 0 ? 1 : -1) + pmy * 0.18;
      s.mesh.rotation.y = prog * Math.PI * 2.2 * (i % 2 === 0 ? -1 : 1) + pmx * 0.24 + performance.now() * 0.00012 * s.speed * 10;
      s.mesh.position.y = s.base[1] + Math.sin(prog * Math.PI * 3 + i * 2) * 0.9;
    });
    renderer.render(scene, camera);
  };
  render();
}

// ============================================================================
// Tactile Micro-FX: Scroll Progress Bar, 3D Card Tilt & Magnetic Buttons
// ============================================================================
function initTactileFX() {
  const progBar = document.getElementById("scroll-progress-bar");
  const onScroll = () => {
    const docH = document.documentElement.scrollHeight - innerHeight;
    const p = docH > 0 ? Math.min(1, Math.max(0, scrollY / docH)) : 0;
    if (progBar) progBar.style.transform = `scaleX(${p.toFixed(4)})`;
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (!window.matchMedia("(pointer: fine)").matches) return;

  // 3D perspective tilt + cursor radial glare on cards
  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest(".list-card, .live-demo-card");
    if (!card) return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    card.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    card.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    const rx = (0.5 - y) * 5;
    const ry = (x - 0.5) * 5;
    card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
  });
  document.addEventListener("pointerout", (e) => {
    const card = e.target.closest(".list-card, .live-demo-card");
    if (card && !card.contains(e.relatedTarget)) card.style.transform = "";
  });

  // Subtle magnetic pull on CTA & mode buttons
  document.querySelectorAll(".cta-btn, .rg-mode-btn").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.16;
      btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    });
    btn.addEventListener("pointerleave", () => { btn.style.transform = ""; });
  });
}

function animateSpeedup(el, targetText) {
  const target = parseFloat(targetText);
  if (Number.isNaN(target)) { el.textContent = targetText; return; }
  const t0 = performance.now();
  const dur = 420;
  const tick = (now) => {
    const k = Math.min(1, (now - t0) / dur);
    const eased = 1 - Math.pow(1 - k, 3);
    el.textContent = `${(target * eased).toFixed(1)}×`;
    if (k < 1) requestAnimationFrame(tick);
    else el.textContent = targetText;
  };
  requestAnimationFrame(tick);
}

// ============================================================================
// tucciostudio.com Scroll Choreography (Lenis + GSAP ScrollTrigger)
// ============================================================================
function buildStamps() {
  const layer = document.getElementById("stamp-layer");
  layer.innerHTML = STAMPS.map(
    (s, i) => `<div class="proof-stamp${s.accent ? " accent" : ""}" data-si="${i}" style="left:${s.x};top:${s.y};transform:rotate(${s.rot}deg) scale(0.85);opacity:0">${s.text}</div>`
  ).join("");
}

function initTuccioScroll() {
  // Custom right-edge overlay scrollbar
  const bar = document.getElementById("tcl-scrollbar");
  const thumb = document.getElementById("tcl-thumb");
  let hideTimer = null;
  const updateScrollbar = () => {
    const docH = document.documentElement.scrollHeight - innerHeight;
    if (docH <= 0) return;
    const ratio = innerHeight / document.documentElement.scrollHeight;
    const tH = Math.max(36, innerHeight * ratio);
    const maxTravel = innerHeight - 28 - tH;
    thumb.style.height = `${tH}px`;
    thumb.style.transform = `translateY(${(scrollY / docH) * maxTravel}px)`;
    bar.classList.add("scrolling");
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => bar.classList.remove("scrolling"), 650);
  };
  addEventListener("scroll", updateScrollbar, { passive: true });
  addEventListener("resize", updateScrollbar);

  // Sync Lenis + GSAP ScrollTrigger
  const hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  const hasLenis = typeof window.Lenis === "function";
  let lenis = null;

  if (hasLenis) {
    lenis = new window.Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
  }

  if (hasGsap) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    if (lenis) {
      lenis.on("scroll", window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => lenis.raf(time * 1000));
      window.gsap.ticker.lagSmoothing(0);
    }

    const gsap = window.gsap;
    const ST = window.ScrollTrigger;

    // 1. Block-Curtain Line Reveals ([data-reveal="band"])
    document.querySelectorAll('[data-reveal="band"]').forEach((el) => {
      ST.create({
        trigger: el,
        start: "top 86%",
        once: true,
        onEnter: () => el.classList.add("is-revealed"),
      });
    });

    // 2. Horizontal clip-path wipe statement
    gsap.fromTo(
      "#wipe-statement",
      { clipPath: "inset(0 100% 0 0)" },
      {
        clipPath: "inset(0 0% 0 0)",
        ease: "none",
        scrollTrigger: {
          trigger: "#statement",
          start: "top 80%",
          end: "top 22%",
          scrub: 1.1,
        },
      }
    );

    // 3. Symmetrical Counter-Scrub Display Headlines (tucciostudio.com)
    gsap.fromTo(
      "#counter-left",
      { xPercent: -16 },
      {
        xPercent: 16,
        ease: "none",
        scrollTrigger: {
          trigger: ".counter-stage",
          start: "top bottom",
          end: "bottom top",
          scrub: 2.2,
        },
      }
    );
    gsap.fromTo(
      "#counter-right",
      { xPercent: 16 },
      {
        xPercent: -16,
        ease: "none",
        scrollTrigger: {
          trigger: ".counter-stage",
          start: "top bottom",
          end: "bottom top",
          scrub: 2.2,
        },
      }
    );

    // 4. Pinned 3-Chapter Scroll Story (#story)
    const storyImgs = document.querySelectorAll(".story-img");
    const storyCards = document.querySelectorAll(".story-card");
    const stepNums = document.querySelectorAll(".stepper-nums span");
    const progressEl = document.getElementById("story-progress");
    const counterEl = document.getElementById("story-counter");
    let curCh = 0;

    ST.create({
      trigger: "#story",
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        if (innerWidth <= 900) return;
        const p = self.progress;
        progressEl.style.transform = `scaleY(${Math.max(0.08, p)})`;
        const idx = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
        if (idx !== curCh) {
          curCh = idx;
          counterEl.textContent = `0${idx + 1} / 03`;
          storyImgs.forEach((el, i) => el.classList.toggle("active", i === idx));
          storyCards.forEach((el, i) => el.classList.toggle("active", i === idx));
          stepNums.forEach((el, i) => el.classList.toggle("active", i === idx));
        }
      },
    });

    // 5. Differential Column Parallax on #benchmarks
    if (innerWidth > 900) {
      document.querySelectorAll(".p-shift").forEach((el) => {
        const y = Number(el.dataset.parallax || 16);
        gsap.fromTo(
          el,
          { y: -y },
          {
            y,
            ease: "none",
            scrollTrigger: {
              trigger: "#benchmarks",
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      });
    }

    // 6. Sticky Under-Footer Proof Stamps Pop & Drift
    const stampEls = document.querySelectorAll(".proof-stamp");
    const tlStamps = gsap.timeline({
      scrollTrigger: {
        trigger: "#stamp-stage",
        start: "top 65%",
        end: "bottom bottom",
        scrub: 1,
      },
    });
    stampEls.forEach((el, i) => {
      const baseRot = STAMPS[i].rot;
      const driftY = (i % 2 === 0 ? -1 : 1) * (35 + (i % 3) * 18);
      tlStamps.to(
        el,
        {
          opacity: 1,
          scale: 1,
          y: driftY,
          rotation: baseRot + (i % 2 === 0 ? 6 : -6),
          duration: 0.45,
          ease: "power2.out",
        },
        i * 0.08
      );
    });

    // 7. Progressive Footer Depth-Blur Veil as Curtain Rises
    const blurEl = document.getElementById("footer-depth-blur");
    ST.create({
      trigger: ".footer-curtain",
      start: "top bottom",
      end: "top 25%",
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        blurEl.style.setProperty("--veil-op", (p * 0.35).toFixed(3));
        blurEl.style.setProperty("--veil-blur", `${(p * 6).toFixed(2)}px`);
      },
      onLeaveBack: () => {
        blurEl.style.setProperty("--veil-op", "0");
        blurEl.style.setProperty("--veil-blur", "0px");
      },
    });

    // 8. Footer Drafting Wordmark Letter Reveal
    ST.create({
      trigger: ".wordmark-wrap",
      start: "top 92%",
      once: true,
      onEnter: () => document.getElementById("footer-wordmark").classList.add("in"),
    });
  } else {
    // Graceful fallback if GSAP CDN unavailable
    document.querySelectorAll('[data-reveal="band"]').forEach((el) => el.classList.add("is-revealed"));
    document.getElementById("wipe-statement").style.clipPath = "inset(0 0 0 0)";
    document.getElementById("footer-wordmark").classList.add("in");
    if (lenis) {
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }
}

// ============================================================================
// Capabilities, Benchmarks, Clock, Theme & Controls
// ============================================================================
function initCapabilities() {
  const list = document.getElementById("cap-list");
  const show = (i) => {
    const c = CAPABILITIES[i];
    list.querySelectorAll(".cap-item").forEach((b, k) => b.classList.toggle("active", k === i));
    document.getElementById("cap-kicker").textContent = `0${i + 1} / SELECTED DISCIPLINE`;
    document.getElementById("cap-desc").textContent = c.desc;
    document.getElementById("cap-tags").innerHTML = c.tags.map((t) => `<span class="cap-tag">${t}</span>`).join("");
    document.getElementById("cap-proof").textContent = c.proof;
  };
  list.innerHTML = CAPABILITIES.map(
    (c, i) => `<li><button class="cap-item${i === 0 ? " active" : ""}" type="button" data-i="${i}" data-tag="SELECT">
      <span class="cap-label-wrap">
        <span class="cap-ghost">${c.name}</span>
        <span class="cap-fill" aria-hidden="true">${c.name}</span>
        <span class="cap-scanline" aria-hidden="true"></span>
      </span>
      <span class="cap-dot"></span>
    </button></li>`
  ).join("");
  list.querySelectorAll(".cap-item").forEach((b) => {
    b.addEventListener("click", () => show(Number(b.dataset.i)));
  });
  show(0);
}

function initBenchmarks() {
  const tabs = document.getElementById("q-tabs");
  const show = (i) => {
    const b = BENCHMARKS[i];
    tabs.querySelectorAll(".q-tab").forEach((t, k) => t.classList.toggle("active", k === i));
    document.getElementById("q-sql").textContent = b.sql;
    document.getElementById("q-explain").textContent = b.explain;
    animateSpeedup(document.getElementById("q-speedup"), b.speedup);
    document.getElementById("q-pruned").textContent = b.pruned;
    const max = Math.max(b.vdb, b.npy, b.sql3);
    const rows = [
      ["vectordb-olap (C++20)", b.vdb, "#34d399"],
      ["NumPy (In-Memory)", b.npy, "#38bdf8"],
      ["SQLite3 (In-Memory)", b.sql3, "#f87171"],
    ];
    document.getElementById("q-bars").innerHTML = rows
      .map(
        ([name, val, col]) => `
        <div>
          <div class="bbar-top"><span>${name}</span><strong>${val.toFixed(2)} ms</strong></div>
          <div class="bbar-track"><div class="bbar-fill" style="width:${Math.max(3, (val / max) * 100)}%;background:${col}"></div></div>
        </div>`
      )
      .join("");
  };
  tabs.innerHTML = BENCHMARKS.map(
    (b, i) => `<button class="q-tab${i === 0 ? " active" : ""}" type="button" data-i="${i}" data-tag="QUERY">${b.label}</button>`
  ).join("");
  tabs.querySelectorAll(".q-tab").forEach((t) => t.addEventListener("click", () => show(Number(t.dataset.i))));
  show(0);
}

function initClock() {
  const el = document.getElementById("pkt-clock");
  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Karachi",
    hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
  });
  const tick = () => { el.textContent = fmt.format(new Date()); };
  tick();
  setInterval(tick, 1000);
}

function initControls() {
  const modeBtn = document.getElementById("rg-mode-btn");
  modeBtn.addEventListener("click", () => {
    const isList = document.body.classList.toggle("list-mode");
    modeBtn.textContent = isList ? "3D GALLERY" : "INDEX LIST";
    document.getElementById("rg-list").setAttribute("aria-hidden", String(!isList));
  });

  const themeBtn = document.getElementById("theme-toggle");
  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    themeBtn.textContent = next === "dark" ? "LIGHT" : "DARK";
    threeThemeApply(next === "light");
  });

  document.getElementById("panel-close").addEventListener("click", closePanel);
  document.getElementById("panel-prev").addEventListener("click", () => focusProject(activeIdx - 1, true));
  document.getElementById("panel-next").addEventListener("click", () => focusProject(activeIdx + 1, true));
}

// ============================================================================
// Boot
// ============================================================================
runPreloader();
splitRollText();
splitWordmark();
initCursor();
buildMinimapAndList();
initThreeGallery();
initAmbientLattice();
initTactileFX();
buildStamps();
initCapabilities();
initBenchmarks();
initClock();
initControls();
addEventListener("load", () => initTuccioScroll());
