import { tr } from './i18n.js';
// Shared helpers: DOM, progress store, toasts.

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/** Tiny hyperscript-ish helper: html`...` returns a DocumentFragment-friendly string. */
export function h(html) {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const rand = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------------- progress store ---------------- */
// Bump PROGRESS_VERSION to reset everyone: old local saves and old cloud rows are then ignored.
export const PROGRESS_VERSION = 2;
const KEY = 'packetcraft.v2';
try { localStorage.removeItem('packetcraft.v1'); } catch { /* storage blocked */ }
const defaultState = { v: PROGRESS_VERSION, goal: 30, days: {}, xp: 0, done: {}, quiz: {}, games: {}, awarded: {}, cards: {}, exams: [], freezes: 0, frozen: {}, bestStreak: 0, bestLeague: 0, frame: '', pos: {}, daily: { date: '', fresh: 0 } };
let state = load();

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...structuredClone(defaultState), ...JSON.parse(raw) } : structuredClone(defaultState);
  } catch {
    return structuredClone(defaultState);
  }
}
let onSave = null; // set by account.js to push progress to the cloud
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage unavailable */ }
  renderXP();
  onSave?.(state);
}

export const store = {
  get: () => state,
  /** Award XP once per unique id. */
  award(id, xp, label) {
    if (state.awarded[id]) return false;
    state.awarded[id] = true;
    store.addXP(xp, label);
    return true;
  },
  /** Repeatable XP (practice, flashcards); counts toward today's goal. `quiet` skips the toast for rapid-fire sources. */
  addXP(xp, label, quiet = false) {
    if (isBoost()) { xp *= 2; label = `${label || 'Nice!'} · ×2`; }
    const d = dayKey();
    const before = state.days[d] || 0;
    state.xp += xp;
    state.days[d] = before + xp;
    state.bestStreak = Math.max(state.bestStreak || 0, store.streak());
    save();
    if (!quiet) toast(`<span>${esc(label || 'Nice!')}</span> <b>+${xp} XP</b>`, 'xp');
    if (before < state.goal && state.days[d] >= state.goal) setTimeout(() => toast(`🔥 <span>${tr('Daily goal reached! Streak', 'Tagesziel erreicht! Serie')}</span> <b>${store.streak()}</b>`, 'xp'), 900);
  },
  markDone(moduleId) {
    if (!state.done[moduleId]) {
      state.done[moduleId] = Date.now();
      save();
    }
  },
  isDone: (moduleId) => !!state.done[moduleId],
  setBest(game, score) {
    const prev = state.games[game] || 0;
    if (score > prev) { state.games[game] = score; save(); return true; }
    return false;
  },
  best: (game) => state.games[game] || 0,
  reset() { state = structuredClone(defaultState); save(); },
  /** Replace all progress (e.g. with the copy loaded from the user's account). */
  replace(data) { state = { ...structuredClone(defaultState), ...data }; save(); },
  onSave(fn) { onSave = fn; },
  /** Current day streak; days covered by a streak freeze keep it alive. */
  streak: () => dayStreak(state.days, 1, Date.now(), state.frozen),
  /** Spend streak freezes on the days missed since the last learning day (if there are enough). */
  useFreezes() {
    const keys = freezeGap(state.days, state.frozen, state.freezes || 0);
    for (const k of keys) state.frozen[k] = true;
    state.freezes -= keys.length;
    state.bestStreak = Math.max(state.bestStreak || 0, store.streak());
    save();
    if (!keys.length) return;
    setTimeout(() => toast(`🧊 <span>${tr(`Streak freeze used: your ${store.streak()}-day streak is safe`, `Serien-Schutz eingesetzt: Deine Serie von ${store.streak()} Tagen bleibt`)}</span>`, 'xp'), 600);
  },
  /** Persist after mutating state returned by get(). */
  save() { save(); },
};

/* ---------------- daily goal & streak ---------------- */
/** Local calendar day as YYYY-MM-DD (so the day flips at the user's midnight, not UTC). */
export const dayKey = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
/** Pure: consecutive days (ending today, or yesterday if today has no XP yet) with at least `minXP` XP. Like Duolingo, any learning keeps the streak; the daily goal is separate, so raising it never breaks a streak. */
export function dayStreak(days, minXP = 1, now = Date.now(), frozen = {}) {
  const n0 = new Date(now);
  const key = (k) => dayKey(new Date(n0.getFullYear(), n0.getMonth(), n0.getDate() - k)); // calendar math, safe across DST
  const met = (k) => (days[key(k)] || 0) >= minXP;
  let k = met(0) ? 0 : 1, n = 0;
  while (met(k) || frozen[key(k)]) { if (met(k)) n++; k++; } // a frozen day bridges the gap but doesn't count
  return n;
}
/** Pure: the missed days (before today) a streak freeze would have to cover, or [] if there's no streak to save or not enough freezes. */
export function freezeGap(days, frozen, freezes, now = Date.now()) {
  const n0 = new Date(now);
  const key = (k) => dayKey(new Date(n0.getFullYear(), n0.getMonth(), n0.getDate() - k));
  const ok = (k) => (days[key(k)] || 0) > 0 || frozen[key(k)];
  let k = 1;
  while (k <= 30 && !ok(k)) k++;
  const gap = k - 1;
  return gap && gap <= freezes && k <= 30 ? Array.from({ length: gap }, (_, i) => key(i + 1)) : [];
}
/** Double XP on Saturdays and Sundays. */
export const isBoost = (now = Date.now()) => [0, 6].includes(new Date(now).getDay());
/** Pure: k distinct indices below n from a seed, the same on every device (duels). */
export function seededPicks(seed, n, k) {
  let a = seed >>> 0;
  const rnd = () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; // mulberry32
  const idx = Array.from({ length: n }, (_, i) => i);
  for (let i = 0; i < Math.min(k, n); i++) { const j = i + Math.floor(rnd() * (n - i)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return idx.slice(0, k);
}
export const todayXP = () => state.days[dayKey()] || 0;
/** Local Monday of the week containing `now` (YYYY-MM-DD): leaderboard weeks run Monday to Sunday. */
export function weekStart(now = Date.now()) {
  const d = new Date(now);
  return dayKey(new Date(d.getFullYear(), d.getMonth(), d.getDate() - ((d.getDay() + 6) % 7)));
}
/** XP earned from this week's Monday through today. */
export function weekXP(days, now = Date.now()) {
  const d = new Date(now);
  let sum = 0;
  for (let k = (d.getDay() + 6) % 7; k >= 0; k--) sum += days[dayKey(new Date(d.getFullYear(), d.getMonth(), d.getDate() - k))] || 0;
  return sum;
}

export const LEVEL_XP = 100;
export function levelInfo(xp = state.xp) {
  // Each level needs a bit more XP than the previous one.
  let lvl = 1, need = LEVEL_XP, rest = xp;
  while (rest >= need) { rest -= need; lvl++; need = Math.round(need * 1.25); }
  return { lvl, into: rest, need };
}

export function renderXP() {
  const t = document.getElementById('xp-text');
  const ring = document.getElementById('xp-ring-fg');
  if (!t || !ring) return;
  const { lvl, into, need } = levelInfo();
  const streak = store.streak();
  t.textContent = `${streak ? `🔥${streak} · ` : ''}${state.xp} XP`;
  ring.style.strokeDashoffset = String(94.25 * (1 - into / need));
  document.getElementById('xp-chip').title = `Level ${lvl} — ${into}/${need} XP to next level`;
}

/* ---------------- toasts ---------------- */
export function toast(html, cls = '') {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  el.className = `toast ${cls}`;
  el.innerHTML = html;
  root.appendChild(el);
  setTimeout(() => { el.style.transition = 'opacity .4s, transform .4s'; el.style.opacity = '0'; el.style.transform = 'translateY(10px)'; }, 2600);
  setTimeout(() => el.remove(), 3100);
}

/* ---------------- lifecycle for pages ---------------- */
// Pages and widgets register cleanup callbacks so animation loops / listeners stop on navigation.
let cleanups = [];
export function onCleanup(fn) { cleanups.push(fn); }
export function runCleanups() {
  for (const fn of cleanups) { try { fn(); } catch (e) { console.error(e); } }
  cleanups = [];
}

/** requestAnimationFrame loop that auto-stops on navigation and pauses when offscreen. */
export function loop(fn, el) {
  let raf = 0, last = performance.now(), visible = true, alive = true;
  let io;
  if (el && 'IntersectionObserver' in window) {
    io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(el);
  }
  const tick = (now) => {
    if (!alive) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (visible && !document.hidden) fn(dt, now / 1000);
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  const stop = () => { alive = false; cancelAnimationFrame(raf); io?.disconnect(); };
  onCleanup(stop);
  return stop;
}

/** Make a canvas crisp on HiDPI and keep it sized to its CSS box. Returns ctx + size getter. */
export function setupCanvas(canvas, aspect = 0.55, minH = 280) {
  const ctx = canvas.getContext('2d');
  const size = { w: 0, h: 0, dpr: 1 };
  const resize = () => {
    const w = canvas.parentElement.clientWidth;
    const hgt = Math.max(minH, Math.round(w * aspect));
    size.dpr = Math.min(2, window.devicePixelRatio || 1);
    size.w = w; size.h = hgt;
    canvas.width = w * size.dpr; canvas.height = hgt * size.dpr;
    canvas.style.height = hgt + 'px';
    ctx.setTransform(size.dpr, 0, 0, size.dpr, 0, 0);
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas.parentElement);
  onCleanup(() => ro.disconnect());
  return { ctx, size, resize };
}

/** Canvas pointer position in CSS pixels. */
export function pointerPos(canvas, e) {
  const r = canvas.getBoundingClientRect();
  const p = e.touches ? e.touches[0] : e;
  return { x: p.clientX - r.left, y: p.clientY - r.top };
}

export function widgetShell(title, { controls = '', foot = '' } = {}) {
  return h(`<div class="widget">
    <div class="widget-head"><div class="dots"><i></i><i></i><i></i></div><span class="title">${title}</span><span class="spacer"></span>${controls}</div>
    <div class="widget-body"></div>
    <div class="widget-foot">${foot}</div>
  </div>`);
}

export const COLORS = {
  mint: '#5cf2c2', violet: '#8b7bff', orange: '#ff7a45', pink: '#ff5c9a', yellow: '#ffd166', sky: '#4cc9ff',
  text: '#e9edf7', dim: '#b4bdd3', muted: '#7c86a2', line: 'rgba(160,175,220,0.16)', bg: '#080b16', surface: '#0f1424', danger: '#ff5470',
};

/* ---------------- networking math helpers ---------------- */
export function ipToInt(ip) {
  const p = ip.trim().split('.');
  if (p.length !== 4) return null;
  let n = 0;
  for (const s of p) {
    if (!/^\d{1,3}$/.test(s)) return null;
    const v = +s;
    if (v > 255) return null;
    n = n * 256 + v;
  }
  return n >>> 0;
}
export const intToIp = (n) => [24, 16, 8, 0].map((s) => (n >>> s) & 255).join('.');
export const maskFromPrefix = (p) => (p === 0 ? 0 : (0xffffffff << (32 - p)) >>> 0);
export function inSubnet(ip, net, prefix) {
  const m = maskFromPrefix(prefix);
  return ((ip & m) >>> 0) === ((net & m) >>> 0);
}
export function subnetInfo(ipInt, prefix) {
  const mask = maskFromPrefix(prefix);
  const network = (ipInt & mask) >>> 0;
  const broadcast = (network | (~mask >>> 0)) >>> 0;
  const total = 2 ** (32 - prefix);
  const hosts = prefix >= 31 ? (prefix === 32 ? 1 : 2) : total - 2;
  const first = prefix >= 31 ? network : network + 1;
  const last = prefix >= 31 ? broadcast : broadcast - 1;
  return { mask, network, broadcast, total, hosts, first, last };
}
export function ipClass(ipInt) {
  const a = ipInt >>> 24;
  if (a === 10 || (a === 172 && ((ipInt >>> 16) & 255) >= 16 && ((ipInt >>> 16) & 255) <= 31) || (a === 192 && ((ipInt >>> 16) & 255) === 168)) return 'Private (RFC 1918)';
  if (a === 127) return 'Loopback';
  if (a === 169 && ((ipInt >>> 16) & 255) === 254) return 'Link-local (APIPA)';
  if (a === 100 && ((ipInt >>> 16) & 255) >= 64 && ((ipInt >>> 16) & 255) <= 127) return 'Carrier-grade NAT';
  if (a >= 224 && a <= 239) return 'Multicast';
  if (a >= 240) return 'Reserved';
  if (a === 0) return '"This" network';
  return 'Public';
}

export function webglOK() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch { return false; }
}
