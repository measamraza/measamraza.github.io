const VDB_QUERIES = [
  {
    id: "Q1",
    label: "Q1 · Range Filter (Zone Maps)",
    sql: "SELECT COUNT(*) AS cnt, SUM(amount) AS rev\nFROM orders\nWHERE day_id BETWEEN 350 AND 364;",
    explain: "HashAggregate (groups=0)\n  VectorizedFilter (selection vector)\n    ColumnarScan (orders, rows=2,000,000,\n      row_groups=31, pruned=29, scanned=2)",
    vectordb_ms: 1.52,
    numpy_ms: 7.96,
    sqlite_ms: 66.52,
    speedup: "43.8×",
    pruned: "29 / 31 row groups (93.5%)",
  },
  {
    id: "Q2",
    label: "Q2 · Full Scan Aggregation",
    sql: "SELECT COUNT(*) AS cnt, SUM(amount) AS rev,\n       AVG(amount) AS avg_amt, MAX(amount) AS max_amt\nFROM orders;",
    explain: "HashAggregate (groups=0)\n  ColumnarScan (orders, rows=2,000,000,\n    row_groups=31, pruned=0, scanned=31)",
    vectordb_ms: 39.82,
    numpy_ms: 2.96,
    sqlite_ms: 184.11,
    speedup: "4.6×",
    pruned: "0 / 31 (full scan)",
  },
  {
    id: "Q3",
    label: "Q3 · Dict Filter + GROUP BY",
    sql: "SELECT region, COUNT(*) AS cnt, SUM(amount) AS rev\nFROM orders\nWHERE qty >= 5\nGROUP BY region\nORDER BY rev DESC;",
    explain: "Sort (rev DESC)\n  HashAggregate (groups=1, dict-encoded key)\n    VectorizedFilter (selection vector)\n      ColumnarScan (orders, row_groups=31, pruned=0)",
    vectordb_ms: 44.70,
    numpy_ms: 44.12,
    sqlite_ms: 468.76,
    speedup: "10.5×",
    pruned: "0 / 31 (qty uniformly distributed)",
  },
  {
    id: "Q4",
    label: "Q4 · Hash Join (2M × 50k)",
    sql: "SELECT p.category, COUNT(*) AS cnt, SUM(o.amount) AS rev\nFROM orders o\nINNER JOIN products p ON o.product_id = p.product_id\nGROUP BY p.category\nORDER BY rev DESC\nLIMIT 5;",
    explain: "Limit (n=5)\n  Sort (rev DESC, TopN partial_sort)\n    HashAggregate (groups=1)\n      HashJoin (open-addressing, build=products [50k])\n        ColumnarScan (orders, rows=2,000,000)",
    vectordb_ms: 95.24,
    numpy_ms: 64.74,
    sqlite_ms: 1462.12,
    speedup: "15.3×",
    pruned: "0 / 31 (full join)",
  },
  {
    id: "Q5",
    label: "Q5 · Pruned Join + TopN",
    sql: "SELECT p.category, COUNT(*) AS cnt, SUM(o.amount) AS rev\nFROM orders o\nINNER JOIN products p ON o.product_id = p.product_id\nWHERE o.day_id >= 300 AND o.region = 'North'\nGROUP BY p.category\nORDER BY rev DESC\nLIMIT 5;",
    explain: "Limit (n=5)\n  Sort (rev DESC, TopN partial_sort)\n    HashAggregate (groups=1)\n      VectorizedFilter (day_id >= 300 AND dict region='North')\n        HashJoin (open-addressing, build=products [50k])\n          ColumnarScan (orders, row_groups=31, pruned=25, scanned=6)",
    vectordb_ms: 7.42,
    numpy_ms: 39.22,
    sqlite_ms: 149.18,
    speedup: "20.1×",
    pruned: "25 / 31 row groups (80.6%)",
  },
];

function renderQuery(idx) {
  const q = VDB_QUERIES[idx];
  document.querySelectorAll(".q-tab").forEach((b, i) => b.classList.toggle("active", i === idx));
  document.getElementById("q-sql").textContent = q.sql;
  document.getElementById("q-explain").textContent = q.explain;
  document.getElementById("q-speedup").textContent = `${q.speedup} faster than SQLite3`;
  document.getElementById("q-pruned").textContent = `Zone-Map Pruning: ${q.pruned}`;

  const maxMs = Math.max(q.vectordb_ms, q.numpy_ms, q.sqlite_ms);
  const bars = [
    { name: "vectordb-olap (C++20)", val: q.vectordb_ms, color: "#34d399" },
    { name: "NumPy (In-Memory)", val: q.numpy_ms, color: "#38bdf8" },
    { name: "SQLite3 (In-Memory)", val: q.sqlite_ms, color: "#f87171" },
  ];
  document.getElementById("q-bars").innerHTML = bars
    .map(
      (b) => `
      <div class="mbar">
        <div class="mbar-top"><span>${b.name}</span><strong>${b.val.toFixed(2)} ms</strong></div>
        <div class="mbar-track">
          <div class="mbar-fill" style="width:${Math.max(3, (b.val / maxMs) * 100)}%;background:${b.color}"></div>
        </div>
      </div>`
    )
    .join("");
}

function initExplorer() {
  const tabRow = document.getElementById("q-tabs");
  tabRow.innerHTML = VDB_QUERIES.map(
    (q, i) => `<button class="q-tab${i === 0 ? " active" : ""}" onclick="renderQuery(${i})">${q.label}</button>`
  ).join("");
  renderQuery(0);
}

function filterProjects(cat, btn) {
  document.querySelectorAll(".pill-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  document.querySelectorAll(".card[data-cat]").forEach((card) => {
    const show = cat === "all" || card.dataset.cat === cat;
    card.style.display = show ? "flex" : "none";
  });
}

initExplorer();
