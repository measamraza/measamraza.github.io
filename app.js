import * as THREE from "three";

// ============================================================================
// Verified Project & Benchmark Data
// ============================================================================
const DRIFTGUARD_LIVE_URL = "https://github.com/measamraza/driftguard-ml"; // Updated automatically after Render deploy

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
    img: "assets/star_schema.png",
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
    desc: "Columnar storage layouts, dictionary encoding, zone-map pruning, open-addressing hash joins, and vectorized execution engines built in C++20.",
    tags: ["C++20", "Vectorized Exec", "Zone Maps", "SQL Parser", "Hash Join"],
    proof: "PROVEN IN VECTORDB-OLAP (43.8× VS SQLITE3)",
  },
  {
    name: "Streaming ML & MLOps",
    desc: "Low-latency online inference pipelines with sliding-window feature stores, PSI & Bonferroni KS drift monitors, and shadow-gated model promotion.",
    tags: ["Python", "FastAPI", "scikit-learn", "SciPy", "Drift Detection"],
    proof: "PROVEN IN DRIFTGUARD-ML (P95 8.77 MS, PR-AUC 0.30 → 0.68)",
  },
  {
    name: "Real-Time Data Warehousing",
    desc: "Hybrid star schemas combining protected historical partitions, append-only deltas, custom MESHJOIN / CACHEJOIN engines, and OLAP analytics.",
    tags: ["MySQL 8", "MESHJOIN", "CACHEJOIN", "Star Schema", "OLAP"],
    proof: "PROVEN IN OLIST-REALTIME-BI & MESHJOIN-STREAMING-DW",
  },
  {
    name: "Low-Level Systems & Web",
    desc: "32-bit x86 MASM assembly with direct Win32 API integration alongside sharp, high-frame-rate WebGL/Three.js interactive frontends.",
    tags: ["x86 MASM", "Win32 API", "TypeScript", "Three.js", "React"],
    proof: "PROVEN IN TURBO-RACER-X86 & WYNXSOL",
  },
];

const BENCHMARKS = [
  {
    id: "Q1",
    label: "Q1 · Range",
    sql: "SELECT COUNT(*), SUM(amount) FROM orders\nWHERE day_id BETWEEN 350 AND 364;",
    explain: "HashAggregate\n  VectorizedFilter (selection vector)\n    ColumnarScan (orders: 29/31 RGs pruned)",
    vdb: 1.52,
    npy: 7.96,
    sql3: 66.52,
    speedup: "43.8×",
    pruned: "29 / 31 RGs (93.5%)",
  },
  {
    id: "Q2",
    label: "Q2 · Scan",
    sql: "SELECT COUNT(*), SUM(amount), AVG(amount), MAX(amount)\nFROM orders;",
    explain: "HashAggregate (groups=0)\n  ColumnarScan (orders: 2,000,000 rows)",
    vdb: 39.82,
    npy: 2.96,
    sql3: 184.11,
    speedup: "4.6×",
    pruned: "0 / 31 RGs (full scan)",
  },
  {
    id: "Q3",
    label: "Q3 · Group",
    sql: "SELECT region, COUNT(*), SUM(amount) FROM orders\nWHERE qty >= 5 GROUP BY region ORDER BY rev DESC;",
    explain: "Sort (rev DESC)\n  HashAggregate (dict key)\n    VectorizedFilter → ColumnarScan",
    vdb: 44.7,
    npy: 44.12,
    sql3: 468.76,
    speedup: "10.5×",
    pruned: "0 / 31 RGs (uniform qty)",
  },
  {
    id: "Q4",
    label: "Q4 · Join",
    sql: "SELECT p.category, COUNT(*), SUM(o.amount)\nFROM orders o INNER JOIN products p\n  ON o.product_id = p.product_id\nGROUP BY p.category ORDER BY rev DESC LIMIT 5;",
    explain: "Limit(5) → TopN partial_sort → HashAggregate\n  HashJoin (open-addressing, build=50k)\n    ColumnarScan (orders: 2,000,000 rows)",
    vdb: 95.24,
    npy: 64.74,
    sql3: 1462.12,
    speedup: "15.3×",
    pruned: "0 / 31 RGs (full join)",
  },
  {
    id: "Q5",
    label: "Q5 · Pruned Join",
    sql: "SELECT p.category, COUNT(*), SUM(o.amount)\nFROM orders o INNER JOIN products p\n  ON o.product_id = p.product_id\nWHERE o.day_id >= 300 AND o.region = 'North'\nGROUP BY p.category ORDER BY rev DESC LIMIT 5;",
    explain: "Limit(5) → TopN → HashAggregate → VectorizedFilter\n  HashJoin (build=50k)\n    ColumnarScan (orders: 25/31 RGs pruned)",
    vdb: 7.42,
    npy: 39.22,
    sql3: 149.18,
    speedup: "20.1×",
    pruned: "25 / 31 RGs (80.6%)",
  },
];

// ============================================================================
// Helpers: Poster canvas fallback + character roll splitting
// ============================================================================
function makePosterDataUrl(p) {
  const c = document.createElement("canvas");
  c.width = 960; c.height = 600;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#111318";
  ctx.fillRect(0, 0, 960, 600);
  // Subtle grid
  ctx.strokeStyle = "rgba(255,255,255,0.06)";
  ctx.lineWidth = 1;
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

PROJECTS.forEach((p) => {
  if (!p.img && p.poster) p.img = makePosterDataUrl(p);
});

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

// ============================================================================
// Preloader (eugenetkv.com viewfinder counter)
// ============================================================================
function runPreloader() {
  const pre = document.getElementById("preloader");
  const num = document.getElementById("pre-num");
  let v = 0;
  const tick = () => {
    v = Math.min(100, v + 9 + Math.floor(Math.random() * 14));
    num.textContent = String(v).padStart(2, "0");
    if (v < 100) {
      setTimeout(tick, 32);
    } else {
      setTimeout(() => pre.classList.add("done"), 140);
    }
  };
  tick();
}

// ============================================================================
// Custom Difference Cursor (eugenetkv.com)
// ============================================================================
function initCursor() {
  if (!window.matchMedia("(pointer: fine)").matches) return;
  const cur = document.getElementById("cur");
  const tag = document.getElementById("vtag");
  let mx = innerWidth / 2, my = innerHeight / 2;
  let cx = mx, cy = my;
  addEventListener("pointermove", (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });
  const loop = () => {
    cx += (mx - cx) * 0.24;
    cy += (my - cy) * 0.24;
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
// 3D Rotunda Gallery (frantz-lamothe.com Rundgalerie)
// ============================================================================
let threeThemeApply = () => {};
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
  // Shortest angular path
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
  document.getElementById("panel-dl").innerHTML = p.metrics
    .map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("");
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
  renderer.toneMappingExposure = 1.08;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(54, 1, 0.1, 100);
  camera.position.set(0, 1.55, 0);

  // Cylindrical Rundgalerie room (R=13.2)
  const R_W = 13.2, H = 5.4, R_FRAME = 12.1;
  const wallGeo = new THREE.CylinderGeometry(R_W, R_W, H, 64, 1, true);
  wallGeo.scale(-1, 1, 1);
  const wallMat = new THREE.MeshStandardMaterial({ color: 0x161616, roughness: 0.92, metalness: 0.04 });
  const wall = new THREE.Mesh(wallGeo, wallMat);
  wall.position.y = H / 2;
  scene.add(wall);

  const floorGeo = new THREE.CircleGeometry(R_W, 64);
  floorGeo.rotateX(-Math.PI / 2);
  const floorMat = new THREE.MeshStandardMaterial({ color: 0x0e0e0e, roughness: 0.85, metalness: 0.1 });
  scene.add(new THREE.Mesh(floorGeo, floorMat));

  // Architectural floor ring guides
  const ringMat = new THREE.MeshBasicMaterial({ color: 0x3a5cff, transparent: true, opacity: 0.32 });
  [4.5, 9.6, 12.7].forEach((rad) => {
    const rg = new THREE.RingGeometry(rad - 0.015, rad + 0.015, 96);
    rg.rotateX(-Math.PI / 2);
    const m = new THREE.Mesh(rg, ringMat);
    m.position.y = 0.01;
    scene.add(m);
  });

  // Glowing ceiling oculus halo
  const oculusGeo = new THREE.RingGeometry(4.2, 4.9, 64);
  oculusGeo.rotateX(Math.PI / 2);
  const oculusMat = new THREE.MeshBasicMaterial({ color: 0xecece8, transparent: true, opacity: 0.22 });
  const oculus = new THREE.Mesh(oculusGeo, oculusMat);
  oculus.position.y = H - 0.02;
  scene.add(oculus);

  const ambient = new THREE.AmbientLight(0xffffff, 0.82);
  scene.add(ambient);
  const hemi = new THREE.HemisphereLight(0xf6f6f0, 0x222224, 0.55);
  scene.add(hemi);

  // Exhibition frames arranged radially around the rotunda
  const loader = new THREE.TextureLoader();
  const frameMeshes = [];
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x262628, roughness: 0.55, metalness: 0.25 });

  PROJECTS.forEach((p, i) => {
    const angle = i * UNIT;
    const group = new THREE.Group();
    group.position.set(Math.sin(angle) * R_FRAME, 1.85, -Math.cos(angle) * R_FRAME);
    group.lookAt(0, 1.85, 0);

    // Backing architectural frame
    const backing = new THREE.Mesh(new THREE.BoxGeometry(5.55, 3.55, 0.12), frameMat);
    backing.position.z = -0.07;
    group.add(backing);

    // Artwork canvas plane
    const tex = loader.load(p.img);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    const artMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.4, metalness: 0.04 });
    const art = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 3.2), artMat);
    art.userData = { projectIdx: i };
    group.add(art);
    frameMeshes.push(art);

    // Museum plaque beneath frame
    const pc = document.createElement("canvas");
    pc.width = 512; pc.height = 96;
    const pctx = pc.getContext("2d");
    pctx.fillStyle = "#181818"; pctx.fillRect(0, 0, 512, 96);
    pctx.fillStyle = "#ecece8"; pctx.font = "600 30px 'Space Grotesk', sans-serif";
    pctx.fillText(`${p.num}  ${p.title.toUpperCase()}`, 18, 42);
    pctx.fillStyle = "#8f8f8b"; pctx.font = "400 18px 'IBM Plex Mono', monospace";
    pctx.fillText(p.sub, 18, 74);
    const ptex = new THREE.CanvasTexture(pc);
    ptex.colorSpace = THREE.SRGBColorSpace;
    const plaque = new THREE.Mesh(
      new THREE.PlaneGeometry(2.7, 0.5),
      new THREE.MeshBasicMaterial({ map: ptex })
    );
    plaque.position.set(0, -2.18, 0.01);
    group.add(plaque);

    // Dedicated warm spotlight hitting each frame
    const spot = new THREE.PointLight(0xfff0d4, 18, 12, 1.6);
    spot.position.set(0, 2.1, 2.5);
    group.add(spot);

    scene.add(group);
  });

  threeThemeApply = (isLight) => {
    scene.background = new THREE.Color(isLight ? 0xf2f2ed : 0x0b0b0b);
    wallMat.color.setHex(isLight ? 0xe7e7e1 : 0x161616);
    floorMat.color.setHex(isLight ? 0xdeded7 : 0x0e0e0e);
    frameMat.color.setHex(isLight ? 0x1a1a1a : 0x262628);
    ringMat.color.setHex(isLight ? 0x133dfb : 0x3a5cff);
    oculusMat.color.setHex(isLight ? 0x111111 : 0xecece8);
    ambient.intensity = isLight ? 1.1 : 0.82;
  };
  threeThemeApply(document.documentElement.dataset.theme === "light");

  // Orbit position (smooth inside the rotunda looking outward)
  const resize = () => {
    const w = canvas.parentElement.clientWidth || innerWidth;
    const h = canvas.parentElement.clientHeight || innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  addEventListener("resize", resize);

  // Pointer drag, click raycast, wheel orbit (only inside #gallery)
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let dragging = false, moved = false, startX = 0, lastX = 0;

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
    }
  });
  canvas.addEventListener("pointerup", (e) => {
    if (!dragging) return;
    dragging = false;
    if (!moved) {
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(frameMeshes, false);
      if (hits.length > 0) {
        focusProject(hits[0].object.userData.projectIdx, true);
      }
    }
  });

  // Wheel rotates the rotunda when hovering the gallery horizontally or Shift-scrolling;
  // normal vertical scroll still lets users glide naturally down to [02 / capabilities].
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

  // Gentle idle intro rotation
  const needle = document.getElementById("rg-needle");
  const clock = new THREE.Clock();
  const render = () => {
    requestAnimationFrame(render);
    if (document.body.classList.contains("list-mode")) return;
    const t = clock.getElapsedTime();
    currentAngle += (targetAngle - currentAngle) * 0.085;

    // Slight breathing camera path inside rotunda center
    const camR = 2.6;
    camera.position.set(
      -Math.sin(currentAngle) * camR,
      1.72 + Math.sin(t * 0.6) * 0.04,
      Math.cos(currentAngle) * camR
    );
    camera.lookAt(
      Math.sin(currentAngle) * R_FRAME,
      1.85,
      -Math.cos(currentAngle) * R_FRAME
    );

    const norm = (((currentAngle / UNIT) % PROJECTS.length) + PROJECTS.length) % PROJECTS.length;
    const nearest = Math.round(norm) % PROJECTS.length;
    if (nearest !== activeIdx) updateActiveUI(nearest);
    needle.setAttribute("transform", `rotate(${((currentAngle * 180) / Math.PI).toFixed(1)})`);

    renderer.render(scene, camera);
  };
  render();
}

// ============================================================================
// Capabilities, Benchmarks, Clock, Theme, Reveals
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
    (c, i) => `<li><button class="cap-item${i === 0 ? " active" : ""}" type="button" data-i="${i}" data-tag="SELECT"><span>${c.name}</span><span class="cap-dot"></span></button></li>`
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
    document.getElementById("q-speedup").textContent = b.speedup;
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
  tabs.querySelectorAll(".q-tab").forEach((t) => {
    t.addEventListener("click", () => show(Number(t.dataset.i)));
  });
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

function initReveals() {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    },
    { threshold: 0.25 }
  );
  document.querySelectorAll(".wr").forEach((el) => io.observe(el));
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

  // Optional Lenis smooth scroll
  if (typeof window.Lenis === "function") {
    const lenis = new window.Lenis({ duration: 1.05, smoothWheel: true });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
}

// ============================================================================
// Boot
// ============================================================================
runPreloader();
splitRollText();
initCursor();
buildMinimapAndList();
initThreeGallery();
initCapabilities();
initBenchmarks();
initClock();
initReveals();
initControls();
