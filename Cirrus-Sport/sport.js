/* Cirrus Sport — halaman membaca berkas lalu meminta analisis ke layanan Cirrus Sport. */
(() => {
"use strict";
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------------- FIT parser ---------------- */
const FIT_EPOCH = 631065600; // 1989-12-31T00:00:00Z
function parseFIT(buf) {
  const dv = new DataView(buf);
  if (buf.byteLength < 14) throw new Error("Berkas .fit terlalu kecil.");
  const hs = dv.getUint8(0);
  const sig = String.fromCharCode(dv.getUint8(8), dv.getUint8(9), dv.getUint8(10), dv.getUint8(11));
  if (sig !== ".FIT") throw new Error("Berkas ini bukan berkas .fit yang valid.");
  const end = Math.min(hs + dv.getUint32(4, true), buf.byteLength);
  const SZ = [1, 1, 1, 2, 2, 4, 4, 1, 4, 8, 1, 2, 4, 1, 8, 8, 8];
  const defs = {}; const recs = []; let sport = null, calories = null, lastTs = 0, p = hs;
  function val(bt, size, le) {
    if (bt > 16 || size < SZ[bt] || bt === 7 || bt === 13) return null;
    let v;
    switch (bt) {
      case 0: case 2: v = dv.getUint8(p); return v === 0xFF ? null : v;
      case 10: v = dv.getUint8(p); return v === 0 ? null : v;
      case 1: v = dv.getInt8(p); return v === 0x7F ? null : v;
      case 3: v = dv.getInt16(p, le); return v === 0x7FFF ? null : v;
      case 4: v = dv.getUint16(p, le); return v === 0xFFFF ? null : v;
      case 11: v = dv.getUint16(p, le); return v === 0 ? null : v;
      case 5: v = dv.getInt32(p, le); return v === 0x7FFFFFFF ? null : v;
      case 6: v = dv.getUint32(p, le); return v === 0xFFFFFFFF ? null : v;
      case 12: v = dv.getUint32(p, le); return v === 0 ? null : v;
      case 8: v = dv.getFloat32(p, le); return isFinite(v) ? v : null;
      case 9: v = dv.getFloat64(p, le); return isFinite(v) ? v : null;
      default: return null;
    }
  }
  function readData(def, cts) {
    if (!def) throw new Error("Berkas .fit rusak atau tidak didukung.");
    const o = {};
    for (const f of def.fields) { o[f.num] = val(f.bt, f.size, def.le); p += f.size; }
    p += def.dev;
    if (o[253] != null) lastTs = o[253]; else if (cts != null) o[253] = cts;
    if (def.g === 20) recs.push(o);
    else if (def.g === 18) { if (o[5] != null && sport == null) sport = o[5]; if (o[11] != null) calories = (calories || 0) + o[11]; }
    else if (def.g === 12 && o[0] != null && sport == null) sport = o[0];
  }
  while (p < end) {
    const h = dv.getUint8(p++);
    if (h & 0x80) {
      const off = h & 0x1F;
      const base = lastTs - (lastTs & 0x1F);
      const ts = off >= (lastTs & 0x1F) ? base + off : base + off + 0x20;
      lastTs = ts;
      readData(defs[(h >> 5) & 3], ts);
    } else if (h & 0x40) {
      const local = h & 0x0F, dev = h & 0x20;
      p++; const le = dv.getUint8(p++) === 0;
      const g = dv.getUint16(p, le); p += 2;
      const nfld = dv.getUint8(p++); const fields = [];
      for (let i = 0; i < nfld; i++) { fields.push({ num: dv.getUint8(p), size: dv.getUint8(p + 1), bt: dv.getUint8(p + 2) & 0x1F }); p += 3; }
      let devSz = 0;
      if (dev) { const nd = dv.getUint8(p++); for (let i = 0; i < nd; i++) { devSz += dv.getUint8(p + 1); p += 3; } }
      defs[local] = { g, le, fields, dev: devSz };
    } else {
      readData(defs[h & 0x0F], null);
    }
  }
  const SC = 180 / 2147483648;
  const points = recs.filter((o) => o[253] != null).map((o) => ({
    t: (o[253] + FIT_EPOCH) * 1000,
    lat: o[0] != null && o[1] != null ? o[0] * SC : null,
    lon: o[0] != null && o[1] != null ? o[1] * SC : null,
    ele: o[78] != null ? o[78] / 5 - 500 : (o[2] != null ? o[2] / 5 - 500 : null),
    hr: o[3] != null && o[3] > 0 ? o[3] : null,
    cad: o[4] != null ? o[4] + (o[53] != null ? o[53] / 128 : 0) : null,
    dist: o[5] != null ? o[5] / 100 : null,
    spd: o[73] != null ? o[73] / 1000 : (o[6] != null ? o[6] / 1000 : null),
    temp: o[13] != null ? o[13] : null,
    pow: o[7] != null ? o[7] : null,
  }));
  const sp = sport === 1 || sport === 11 ? "run" : sport === 2 ? "ride" : null;
  return { points, sport: sp, calories };
}

/* ---------------- ZIP (mis. "Ekspor Asli" Garmin) ---------------- */
async function unzipActivity(buf) {
  const dv = new DataView(buf);
  let e = buf.byteLength - 22;
  while (e >= 0 && dv.getUint32(e, true) !== 0x06054b50) e--;
  if (e < 0) throw new Error("Berkas .zip rusak atau tidak dapat dibaca.");
  const count = dv.getUint16(e + 10, true); let p = dv.getUint32(e + 16, true);
  for (let i = 0; i < count && dv.getUint32(p, true) === 0x02014b50; i++) {
    const method = dv.getUint16(p + 10, true), csize = dv.getUint32(p + 20, true);
    const nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true);
    const off = dv.getUint32(p + 42, true);
    const name = new TextDecoder().decode(new Uint8Array(buf, p + 46, nl));
    p += 46 + nl + xl + cl;
    const m = name.toLowerCase().match(/\.(fit|gpx)$/);
    if (!m || name.startsWith("__MACOSX")) continue;
    const start = off + 30 + dv.getUint16(off + 26, true) + dv.getUint16(off + 28, true);
    const raw = buf.slice(start, start + csize);
    if (method === 0) return { data: raw, ext: m[1] };
    if (method === 8) {
      if (typeof DecompressionStream === "undefined") throw new Error("Peramban ini belum dapat membuka .zip. Ekstrak berkasnya terlebih dahulu, lalu unggah berkas .fit/.gpx di dalamnya.");
      const out = await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer();
      return { data: out, ext: m[1] };
    }
    throw new Error("Metode kompresi .zip ini belum didukung. Ekstrak berkasnya terlebih dahulu.");
  }
  throw new Error("Tidak ada berkas .fit atau .gpx di dalam .zip ini.");
}

/* ---------------- GPX parser ---------------- */
function parseGPX(text) {
  const doc = new DOMParser().parseFromString(text, "application/xml");
  if (doc.getElementsByTagName("parsererror").length) throw new Error("Berkas .gpx tidak dapat dibaca karena format XML-nya rusak.");
  let nodes = [...doc.getElementsByTagNameNS("*", "trkpt")];
  if (!nodes.length) nodes = [...doc.getElementsByTagNameNS("*", "rtept")];
  const num = (el, name) => { const x = el.getElementsByTagNameNS("*", name)[0]; if (!x) return null; const v = parseFloat(x.textContent); return isFinite(v) ? v : null; };
  const points = nodes.map((el) => {
    const tEl = el.getElementsByTagNameNS("*", "time")[0];
    return {
      t: tEl ? Date.parse(tEl.textContent.trim()) : NaN,
      lat: parseFloat(el.getAttribute("lat")), lon: parseFloat(el.getAttribute("lon")),
      ele: num(el, "ele"), hr: num(el, "hr"), cad: num(el, "cad"),
      temp: num(el, "atemp") ?? num(el, "temp"), pow: num(el, "power"),
      spd: num(el, "speed"), dist: null,
    };
  });
  const typ = (doc.getElementsByTagNameNS("*", "type")[0]?.textContent || "").toLowerCase();
  const sport = /run|lari|jog|walk|hik/.test(typ) ? "run" : /cycl|bik|ride|sepeda|gowes|bicycl/.test(typ) ? "ride" : null;
  return { points, sport, calories: null };
}

/* ---------------- Mesin analisis Cirrus Sport ---------------- */
// Tempel URL Web App Apps Script Cirrus Sport di sini (berakhiran /exec)
const API_URL = "https://script.google.com/macros/s/AKfycbx91ywhkjTf86zXdtGlcvoT2diNLGbkatu_LxcQQ1yPrgtC1SNbMALTRDbeyLx4wxsK/exec";
async function api(name, args) {
  if (!/^https:\/\/script\.google\.com\//.test(API_URL)) throw new Error("Layanan analisis belum terhubung.");
  let r;
  try { r = await fetch(API_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ name, args }) }); }
  catch (e) { throw new Error("Tidak dapat terhubung ke layanan analisis. Periksa koneksi internet lalu coba lagi."); }
  const j = await r.json().catch(() => null);
  if (!j) throw new Error("Layanan analisis tidak merespons. Coba lagi.");
  if (!j.ok) throw new Error(j.error || "Analisis gagal.");
  return JSON.parse(j.data);
}
// titik rekaman → kolom ringkas
function pack(points) {
  let P = points.filter((q) => isFinite(q.t));
  if (P.length > 50000) { const s = Math.ceil(P.length / 50000); P = P.filter((_, i) => i % s === 0 || i === P.length - 1); }
  const t0 = P.length ? P[0].t : 0, k = { t0, t: [] };
  const cols = { la: ["lat", 7], lo: ["lon", 7], e: ["ele", 1], h: ["hr", 0], c: ["cad", 1], d: ["dist", 1], v: ["spd", 3], tp: ["temp", 1], w: ["pow", 0] };
  const r = (v, d) => (v == null || !isFinite(v)) ? null : +v.toFixed(d);
  for (const [key, [f]] of Object.entries(cols)) if (P.some((q) => q[f] != null && isFinite(q[f]))) k[key] = [];
  for (const q of P) {
    k.t.push(+((q.t - t0) / 1000).toFixed(3));
    for (const [key, [f, d]] of Object.entries(cols)) if (k[key]) k[key].push(r(q[f], d));
  }
  return k;
}

/* ---------------- Peta ---------------- */
let map = null, mapLayers = [];
const MAP_STYLE = "abu";
const OSM_ATTR = '© <a href="https://www.openstreetmap.org/copyright">Kontributor OpenStreetMap</a>';
const MAP_STYLES = {
  abu: { url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png", cls: "tiles-gray", attr: OSM_ATTR },
  warna: { url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png", cls: "", attr: OSM_ATTR },
};
const BOLT = '<svg viewBox="0 0 24 24" fill="#0D2633" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>';
function drawMap(M) {
  const el = $("#map");
  if (!M.route.length) { el.innerHTML = '<div style="display:flex;height:100%;align-items:center;justify-content:center;color:#55646C;padding:20px;text-align:center">Berkas ini tidak memiliki data GPS sehingga peta tidak dapat ditampilkan.</div>'; return; }
  if (typeof L === "undefined") { fallbackMap(M, el); return; }
  if (!map) {
    map = L.map(el, { zoomControl: false, dragging: false, touchZoom: false, scrollWheelZoom: false, doubleClickZoom: false, boxZoom: false, keyboard: false, tap: false, attributionControl: true, zoomSnap: 0.25 });
    L.control.scale({ position: "bottomright", imperial: false }).addTo(map);
    const st = MAP_STYLES[MAP_STYLE] || MAP_STYLES.abu;
    L.tileLayer(st.url, { maxZoom: 19, className: st.cls, attribution: st.attr }).addTo(map);
  }
  mapLayers.forEach((l) => map.removeLayer(l)); mapLayers = [];
  const add = (l) => { l.addTo(map); mapLayers.push(l); return l; };
  add(L.polyline(M.route, { color: "#fff", weight: 6, opacity: 0.95, lineJoin: "round", interactive: false }));
  const line = add(L.polyline(M.route, { color: "#D6006F", weight: 3.5, lineJoin: "round", interactive: false }));
  for (const k of M.km) add(L.marker(k.ll, { icon: L.divIcon({ className: "", html: `<div class="km-ic">${esc(k.t)}</div>`, iconSize: [18, 18], iconAnchor: [9, 9] }), keyboard: false, interactive: false }));
  add(L.marker(M.route[0], { icon: L.divIcon({ className: "", html: '<div class="se-ic" style="background:#2B8A3E"></div>', iconSize: [14, 14], iconAnchor: [7, 7] }), interactive: false, keyboard: false }));
  add(L.marker(M.route[M.route.length - 1], { icon: L.divIcon({ className: "", html: '<div class="se-ic" style="background:#0D2633;border-radius:3px"></div>', iconSize: [14, 14], iconAnchor: [7, 7] }), interactive: false, keyboard: false }));
  map.invalidateSize(false);
  const sm = window.innerWidth < 640, botPad = ($(".ov-anim").offsetHeight || 70) + 18;
  map.fitBounds(line.getBounds(), { animate: false, maxZoom: 15, paddingTopLeft: [sm ? 30 : 80, 30], paddingBottomRight: [sm ? 30 : 80, botPad] });
  map.setZoom(map.getZoom() - 0.5, { animate: false });
  if (M.max) addMaxLabel(M, add);
}
function addMaxLabel(M, add) {
  const ll = M.max.ll;
  add(L.circleMarker(ll, { interactive: false, radius: 5, color: "#0D2633", weight: 2, fillColor: "#FFD43B", fillOpacity: 1 }));
  const p0 = map.latLngToContainerPoint(ll), size = map.getSize();
  const step = Math.max(1, Math.floor(M.route.length / 600));
  const pts = []; for (let i = 0; i < M.route.length; i += step) pts.push(map.latLngToContainerPoint(M.route[i]));
  const mapR = $("#map").getBoundingClientRect(), r0 = $(".ov-anim").getBoundingClientRect();
  const av = { l: r0.left - mapR.left - 6, t: r0.top - mapR.top - 6, r: r0.right - mapR.left + 6, b: r0.bottom - mapR.top + 6 };
  const txt = M.max.t, bw = 30 + txt.length * 6.6, bh = 24;
  let best = null;
  for (const dist of [55, 80, 110, 140]) for (let k = 0; k < 8; k++) {
    const ang = -Math.PI / 4 + k * Math.PI / 4, dx = Math.cos(ang) * dist, dy = Math.sin(ang) * dist * 0.8;
    const left = dx >= 0 ? p0.x + dx : p0.x + dx - bw, top = p0.y + dy - bh / 2, rc = { l: left, t: top, r: left + bw, b: top + bh };
    let sc = dist / 20;
    for (const q of pts) if (q.x > rc.l - 8 && q.x < rc.r + 8 && q.y > rc.t - 8 && q.y < rc.b + 8) sc += 10;
    for (let j = 1; j < 10; j++) { const x = p0.x + dx * j / 10, y = p0.y + dy * j / 10; for (const q of pts) if (Math.abs(q.x - x) < 4 && Math.abs(q.y - y) < 4) { sc += 2; break; } }
    if (rc.l < 6 || rc.t < 6 || rc.r > size.x - 6 || rc.b > size.y - 22) sc += 1000;
    if (rc.l < av.r && rc.r > av.l && rc.t < av.b && rc.b > av.t) sc += 500;
    if (!best || sc < best.sc) best = { sc, dx, dy, left: left - p0.x, top: top - p0.y };
  }
  const html = `<div class="max-lbl"><svg class="ln" aria-hidden="true"><line x1="0" y1="0" x2="${best.dx.toFixed(1)}" y2="${best.dy.toFixed(1)}" stroke="#0D2633" stroke-width="1.5"/></svg><div class="max-ic" style="left:${best.left.toFixed(1)}px;top:${best.top.toFixed(1)}px">${BOLT}${esc(txt)}</div></div>`;
  add(L.marker(ll, { zIndexOffset: 1000, interactive: false, keyboard: false, icon: L.divIcon({ className: "", html, iconSize: [0, 0], iconAnchor: [0, 0] }) }));
}
function fallbackMap(M, el) {
  const W = 1000, H = 460, lats = M.route.map((q) => q[0]), lons = M.route.map((q) => q[1]);
  const la0 = Math.min(...lats), la1 = Math.max(...lats), lo0 = Math.min(...lons), lo1 = Math.max(...lons);
  const k = Math.cos((la0 + la1) / 2 * Math.PI / 180), sx = (lo1 - lo0) * k || 1e-6, sy = (la1 - la0) || 1e-6, s = Math.min((W - 160) / sx, (H - 120) / sy);
  const X = (lo) => W / 2 + (lo - (lo0 + lo1) / 2) * k * s, Y = (la) => H / 2 - (la - (la0 + la1) / 2) * s;
  const path = M.route.map((q, i) => `${i ? "L" : "M"}${X(q[1]).toFixed(1)},${Y(q[0]).toFixed(1)}`).join("");
  const m = M.max ? `<circle cx="${X(M.max.ll[1])}" cy="${Y(M.max.ll[0])}" r="8" fill="#FFD43B" stroke="#0D2633" stroke-width="2"/><text x="${X(M.max.ll[1]) + 12}" y="${Y(M.max.ll[0]) - 10}" font-size="14" font-weight="700" fill="#0D2633">${esc(M.max.t)}</text>` : "";
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" style="width:100%;height:100%;display:block"><path d="${path}" fill="none" stroke="#fff" stroke-width="10" stroke-linejoin="round"/><path d="${path}" fill="none" stroke="#D6006F" stroke-width="5" stroke-linejoin="round"/><circle cx="${X(M.route[0][1])}" cy="${Y(M.route[0][0])}" r="8" fill="#2B8A3E" stroke="#fff" stroke-width="3"/>${m}</svg>`;
}
async function lookupRegion(token) {
  const el = $("#ovReg"), R = A.peta.route;
  if (!R.length) { el.textContent = ""; return; }
  const [lat, lon] = R[0];
  try {
    const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat.toFixed(2)}&lon=${lon.toFixed(2)}&zoom=14&accept-language=id`);
    if (!r.ok) throw 0;
    const j = await r.json(); if (token !== runToken) return;
    const a = j.address || {};
    regionTxt = [a.village || a.suburb || a.neighbourhood || a.hamlet || a.quarter, a.city_district || a.municipality || a.county, a.city || a.town || a.regency, a.state]
      .filter(Boolean).filter((v, i, arr) => arr.indexOf(v) === i).join(", ");
  } catch (e) { regionTxt = ""; }
  if (token !== runToken) return;
  el.textContent = [regionTxt || `${lat.toFixed(4)}, ${lon.toFixed(4)}`, A.eleTxt].filter(Boolean).join(" · ");
}

/* ---------------- Tampilkan hasil dari server ---------------- */
let RAW = null, A = null, fileName = "", runToken = 0, regionTxt = "";
const actSel = () => document.querySelector('input[name="act"]:checked').value;
const getName = () => $("#inName").value.trim();
const getTitle = () => $("#inTitle").value.trim();
function heading() {
  const t = getTitle(), n = getName();
  return t || (n ? `Aktivitas ${n}` : `Aktivitas ${actSel() === "ride" ? "Bersepeda" : "Berlari"}`);
}
const fill = (html, map) => html.replace(/\{\{(\w+)\}\}/g, (_, k) => map[k] ?? "");
function renderText() {
  if (!A) return;
  const h = heading(), n = getName();
  $("#ovTitle").textContent = h;
  document.title = `${h} — Cirrus Sport`;
  const dt = new Date(A.start), tf = (x) => x.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
  $("#ovKick").textContent = `${A.ride ? "Bersepeda" : "Berlari"} · ${dt.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "short", year: "numeric" })} · ${tf(dt)}–${tf(new Date(A.end))}`;
  $("#summary").innerHTML = `<b>Ringkasan:</b> ${fill(A.ringkasan, { SUBJ: n ? esc(n) : "Anda" })}`;
  $("#coach").innerHTML = n ? fill(A.pelatih.nama, { NM: esc(n) }) : A.pelatih.tanpa;
  renderData();
}
function renderAll() {
  $("#animRide").classList.toggle("hidden", !A.ride);
  $("#animRun").classList.toggle("hidden", A.ride);
  $("#calcNote").innerHTML = A.catatan;
  $("#kpis").innerHTML = A.kpis;
  $("#lapTbl").innerHTML = A.lapTbl;
  $("#lapNote").textContent = A.lapNote;
  $("#charts").innerHTML = A.charts;
  $("#zoneCard").classList.toggle("hidden", !A.zona.tampil);
  if (A.zona.tampil) { $("#zones").innerHTML = A.zona.html; $("#zoneBasis").textContent = A.zona.basis; $("#zoneMean").innerHTML = A.zona.arti; }
  renderText();
}
function renderData() {
  const dt = new Date(A.start), tf = (x) => x.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const rows = [];
  if (getName()) rows.push(["Nama", esc(getName())]);
  rows.push(["Judul", esc(heading())], ["Jenis aktivitas", A.ride ? "Bersepeda" : "Berlari"],
    ["Tanggal", dt.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" })],
    ["Mulai–selesai", `${tf(dt)}–${tf(new Date(A.end))}`]);
  if (regionTxt) rows.push(["Lokasi start", esc(regionTxt)]);
  rows.push(...A.rows, ["Berkas", esc(fileName)]);
  $("#dataTbl").innerHTML = `<tbody>${rows.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("")}</tbody>`;
}
function opts() { return { hrMax: parseFloat($("#inHrMax").value) || null, weight: parseFloat($("#inWeight").value) || null }; }
async function run() {
  const tok = ++runToken;
  $("#loading").classList.remove("hidden");
  try {
    const res = await api("analisis", { k: RAW.k, kalori: RAW.calories, act: actSel(), opt: opts(), sm: window.innerWidth < 640 });
    if (tok !== runToken) return false;
    A = res; SH.cache = {};
    $("#result").classList.remove("hidden");
    renderAll(); drawMap(A.peta);
    return true;
  } finally { if (tok === runToken) $("#loading").classList.add("hidden"); }
}

/* ---------------- Input & event ---------------- */
async function handleFile(f) {
  if (!f) return;
  $("#err").classList.add("hidden");
  if (f.size > 50 * 1024 * 1024) { showErr("Berkas terlalu besar (maks. 50 MB)."); return; }
  let ext = (f.name.split(".").pop() || "").toLowerCase();
  if (!["fit", "gpx", "zip"].includes(ext)) { showErr(ext === "tcx" ? "Format .tcx belum didukung. Ekspor ulang sebagai .fit atau .gpx." : "Format belum didukung. Gunakan berkas .gpx, .fit, atau .zip."); return; }
  $("#loading").classList.remove("hidden");
  await new Promise((r) => setTimeout(r, 20));
  try {
    let buf = await f.arrayBuffer();
    if (ext === "zip") { const z = await unzipActivity(buf); buf = z.data; ext = z.ext; }
    const raw = ext === "fit" ? parseFIT(buf) : parseGPX(new TextDecoder().decode(buf));
    if (!raw.points.length) throw new Error("Tidak ada titik rekaman dalam berkas ini.");
    RAW = { k: pack(raw.points), calories: raw.calories || null }; fileName = f.name;
    if (raw.sport) { document.querySelector(`input[name="act"][value="${raw.sport}"]`).checked = true; $("#actHint").textContent = `Terdeteksi otomatis: ${raw.sport === "ride" ? "bersepeda" : "berlari"}. Ubah jika keliru.`; }
    else $("#actHint").textContent = "Jenis aktivitas tidak tercantum dalam berkas. Pastikan pilihan di atas sudah benar.";
    $("#fName").textContent = f.name;
    regionTxt = ""; $("#ovReg").textContent = "Mencari nama daerah …";
    if (!(await run())) return;
    const tok = runToken; lookupRegion(tok).then(() => { if (tok === runToken) renderData(); });
    $("#result").scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (e) {
    RAW = null; showErr(e.message || "Berkas tidak dapat dibaca.");
    $("#loading").classList.add("hidden");
  } finally { $("#file").value = ""; }
}
function showErr(m) { const e = $("#err"); e.textContent = m; e.classList.remove("hidden"); }
function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 2600); }
const rerun = () => { if (RAW) run().catch((e) => toast(e.message)); };

$("#file").addEventListener("change", (e) => handleFile(e.target.files[0]));
const drop = $("#drop");
["dragenter", "dragover"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add("over"); }));
["dragleave", "drop"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove("over"); }));
drop.addEventListener("drop", (e) => handleFile(e.dataTransfer.files[0]));
$("#inName").addEventListener("input", renderText);
$("#inTitle").addEventListener("input", () => { renderText(); SH.cache = {}; });
document.querySelectorAll('input[name="act"]').forEach((r) => r.addEventListener("change", rerun));
["#inHrMax", "#inWeight"].forEach((s) => $(s).addEventListener("change", rerun));
$("#btnPdf").addEventListener("click", () => { toast("Pilih “Simpan sebagai PDF” pada jendela cetak."); setTimeout(() => window.print(), 300); });

/* =========================================================
   Bagikan Aktivitas: menggambar sesuai perintah dari server
   ========================================================= */
const SH = { dark: false, style: "futur", blob: null, url: null, logo: null, cache: {} };
const UK_CHARS = (() => { let s = ""; for (let c = 32; c < 127; c++) s += String.fromCharCode(c); return s + "·–…°"; })();
function ukurHuruf(fonts) {
  // lebar tiap huruf (pada ukuran 100 px) untuk setiap jenis huruf
  const ctx = document.createElement("canvas").getContext("2d"), out = {};
  const chars = new Set(UK_CHARS + heading() + heading().toUpperCase());
  for (const f of fonts) { ctx.font = f.replace("{s}", 100); const t = {}; for (const ch of chars) t[ch] = +ctx.measureText(ch).width.toFixed(2); out[f] = t; }
  return out;
}
async function fontsReady(fonts) {
  if (!document.fonts || !document.fonts.load) return;
  const all = Promise.all(fonts.map((f) => document.fonts.load(f.replace("{s}", 60), "AaBb0123")));
  await Promise.race([all, new Promise((r) => setTimeout(r, 2500))]).catch(() => {});
}
function shareLogo() {
  if (SH.logo) return Promise.resolve(SH.logo);
  return new Promise((res) => { const im = new Image(); im.onload = () => { SH.logo = im; res(im); }; im.onerror = () => res(null); im.src = "cirrus-sport-logo.png"; });
}
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function lukis(spec, imgs) {
  const cv = document.createElement("canvas"); cv.width = spec.W; cv.height = spec.H;
  const ctx = cv.getContext("2d"), ends = {};
  const shadow = (s) => { ctx.shadowColor = s ? s.c : "transparent"; ctx.shadowBlur = s ? s.b : 0; ctx.shadowOffsetY = s ? s.dy : 0; };
  const line = (pts, close) => { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); if (close) ctx.closePath(); };
  for (const o of spec.ops) {
    ctx.save(); shadow(o.sh);
    if (o.o === "rr") { ctx.fillStyle = o.fill; rr(ctx, o.x, o.y, o.w, o.h, o.r); ctx.fill(); }
    else if (o.o === "rect") { ctx.fillStyle = o.fill; ctx.fillRect(o.x, o.y, o.w, o.h); }
    else if (o.o === "circle") { ctx.fillStyle = o.fill; ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, 7); ctx.fill(); }
    else if (o.o === "skew") { ctx.transform(1, 0, o.k, 1, 0, 0); ctx.fillStyle = o.fill; for (const r of o.rects) ctx.fillRect(...r); }
    else if (o.o === "path") {
      ctx.lineJoin = o.join || "miter"; ctx.lineCap = o.cap || "butt"; if (o.dash) ctx.setLineDash(o.dash);
      line(o.pts, o.close);
      if (o.fill) { ctx.fillStyle = o.fill; ctx.fill(); }
      if (o.stroke) { ctx.strokeStyle = o.stroke; ctx.lineWidth = o.lw; ctx.stroke(); }
    } else if (o.o === "text") {
      ctx.font = o.font; ctx.fillStyle = o.fill; ctx.textBaseline = o.base || "alphabetic";
      if ("letterSpacing" in ctx) ctx.letterSpacing = (o.ls || 0) + "px";
      const x = typeof o.x === "object" ? (ends[o.x.setelah] || 0) + o.x.tambah : o.x;
      if (o.rot) { ctx.translate(x, o.y); ctx.rotate(o.rot); ctx.fillText(o.t, 0, 0); }
      else { o.maxW ? ctx.fillText(o.t, x, o.y, o.maxW) : ctx.fillText(o.t, x, o.y); }
      if (o.id) ends[o.id] = x + Math.min(ctx.measureText(o.t).width, o.maxW || Infinity);
    } else if (o.o === "img") {
      const im = imgs[o.key];
      if (im) { const h = o.w * im.naturalHeight / im.naturalWidth; ctx.globalAlpha = o.alpha ?? 1; ctx.drawImage(im, o.x, o.bawah - h, o.w, h); }
    }
    ctx.restore();
  }
  return cv;
}
async function buildShareImage() {
  const B = A.bagikan, key = SH.style + "|" + SH.dark;
  await fontsReady(B.fonts);
  if (!SH.cache[key]) {
    const dt = new Date(A.start);
    SH.cache[key] = await api("gambar", {
      data: B.data, ukuran: ukurHuruf(B.fonts), gaya: SH.style, gelap: SH.dark, judul: heading(),
      tanggal: dt.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).toUpperCase(),
      jam: dt.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
    });
  }
  return lukis(SH.cache[key], { logo: await shareLogo() });
}
async function openShare() {
  if (!A) return;
  const m = $("#shareModal"); m.classList.remove("hidden"); document.body.style.overflow = "hidden";
  $("#shareImg").removeAttribute("src"); $("#shareBusy").classList.remove("hidden");
  const tok = SH.tok = (SH.tok || 0) + 1;
  let cv;
  try { cv = await buildShareImage(); } catch (e) { if (tok === SH.tok) { $("#shareBusy").classList.add("hidden"); toast(e.message || "Gambar gagal dibuat."); } return; }
  if (tok !== SH.tok) return;
  const blob = await new Promise((r) => cv.toBlob(r, "image/png"));
  if (tok !== SH.tok) return;
  SH.blob = blob;
  if (SH.url) URL.revokeObjectURL(SH.url);
  SH.url = URL.createObjectURL(SH.blob);
  $("#shareImg").src = SH.url; $("#shareBusy").classList.add("hidden");
  const file = shareFile();
  $("#shNative").classList.toggle("hidden", !(navigator.canShare && navigator.canShare({ files: [file] })));
  $("#shCopy").classList.toggle("hidden", !(navigator.clipboard && window.ClipboardItem));
  $("#shareClose").focus();
}
function shareName() { return "cirrus-" + (heading().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "aktivitas") + ".png"; }
function shareFile() { return new File([SH.blob], shareName(), { type: "image/png" }); }
function closeShare() { $("#shareModal").classList.add("hidden"); document.body.style.overflow = ""; $("#btnShare").focus(); }
$("#btnShare").addEventListener("click", openShare);
$("#fabPdf").addEventListener("click", () => $("#btnPdf").click());
$("#fabShare").addEventListener("click", openShare);
(() => {
  const bar = document.querySelector(".card.actions"), fab = $("#fab");
  const setFab = (on) => { fab.classList.toggle("show", on); fab.setAttribute("aria-hidden", String(!on)); fab.querySelectorAll("button").forEach((b) => b.tabIndex = on ? 0 : -1); };
  let ticking = false;
  const check = () => { ticking = false; const r = bar.getBoundingClientRect(); setFab(!!A && r.height > 0 && r.bottom < 0); };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(check); } }, { passive: true });
  window.addEventListener("resize", check);
  window.__setFab = setFab;
})();
$("#shareClose").addEventListener("click", closeShare);
$("#shareModal").addEventListener("click", (e) => { if (e.target.id === "shareModal") closeShare(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("#shareModal").classList.contains("hidden")) closeShare(); });
document.querySelectorAll('input[name="shSty"]').forEach((r) => r.addEventListener("change", () => { if (r.checked) { SH.style = r.value; openShare(); } }));
document.querySelectorAll('input[name="shTxt"]').forEach((r) => r.addEventListener("change", () => { SH.dark = r.value === "dark" && r.checked; openShare(); }));
$("#shDownload").addEventListener("click", () => {
  const a = document.createElement("a"); a.href = SH.url; a.download = shareName(); document.body.appendChild(a); a.click(); a.remove();
  toast("Gambar tersimpan. Buka Instagram Story lalu tambahkan dari galeri/berkas.");
});
$("#shNative").addEventListener("click", async () => { try { await navigator.share({ files: [shareFile()], title: heading() }); } catch (e) { /* dibatalkan */ } });
$("#shCopy").addEventListener("click", async () => {
  try { await navigator.clipboard.write([new ClipboardItem({ "image/png": SH.blob })]); toast("Gambar disalin. Tempel di Instagram Story sebagai stiker."); }
  catch (e) { toast("Gagal menyalin. Gunakan tombol Unduh PNG."); }
});

$("#btnReset").addEventListener("click", () => {
  RAW = null; A = null; runToken++; SH.cache = {};
  if (map) { mapLayers.forEach((l) => map.removeLayer(l)); mapLayers = []; }
  ["#kpis", "#summary", "#coach", "#lapTbl", "#charts", "#zones", "#dataTbl"].forEach((s) => $(s).innerHTML = "");
  $("#result").classList.add("hidden"); window.__setFab && window.__setFab(false);
  $("#actHint").textContent = "Terdeteksi otomatis dari berkas jika tersedia dan dapat diubah kapan saja.";
  document.title = "Analisis Aktivitas Bersepeda/Berlari — Cirrus Sport";
  window.scrollTo({ top: 0, behavior: "smooth" });
  toast("Data dihapus dari layar.");
});
window.addEventListener("beforeprint", () => { if (map && A && A.peta.route.length) drawMap(A.peta); });
window.addEventListener("afterprint", () => { if (map && A) setTimeout(() => drawMap(A.peta), 50); });
let rzT; window.addEventListener("resize", () => { clearTimeout(rzT); rzT = setTimeout(() => { if (map && A && A.peta.route.length) drawMap(A.peta); }, 250); });

const links = [...document.querySelectorAll(".secnav a")];
const obs = "IntersectionObserver" in window ? new IntersectionObserver((ents) => {
  ents.forEach((en) => { if (en.isIntersecting) links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id)); });
}, { rootMargin: "-45% 0px -50% 0px" }) : null;
if (obs) ["ringkasan", "grafik", "data", "lap"].forEach((id) => obs.observe(document.getElementById(id)));
})();
