import { THREE, createStage, starfield, glowSprite, isMobile, sfx, burst } from './common.js';
import { loop, onCleanup, store, h, $ } from '../core.js';
import { tr } from '../i18n.js';
import { ccInit, ccTick, ccFastRecovery, ccTimeout, TRACKS } from '../gamelogic.js';

const RTT = 0.45;          // seconds per round trip
const LAPS = 40;           // round trips per track
const REACT = 0.9;         // seconds to react to 3 duplicate ACKs
const W = 0.22;            // world units per segment of window/capacity
const NAMES = { fibre: tr('Fibre', 'Glasfaser'), wifi: tr('Wi‑Fi', 'WLAN'), mobile: tr('Mobile', 'Mobilfunk') };
const BLURB = {
  fibre: tr('A steady 40 segments per RTT. Learn the rhythm: slow start, then careful +1 steps.', 'Konstant 40 Segmente pro RTT. Lerne den Rhythmus: Slow Start, dann vorsichtige +1-Schritte.'),
  wifi: tr('Capacity rises and falls as people walk around. Ease off when the road narrows.', 'Die Kapazität steigt und fällt, wenn Leute herumlaufen. Nimm Gas weg, wenn die Straße schmaler wird.'),
  mobile: tr('Narrow, wobbly and with random radio losses that are not your fault: Reno halves anyway.', 'Schmal, wackelig und mit zufälligen Funkverlusten, für die du nichts kannst: Reno halbiert trotzdem.'),
};

export function mountRacer(shell) {
  const canvas = $('canvas', shell);
  const { scene, camera, render } = createStage(canvas, { bloom: 0.55, bloomRadius: 0.4, bloomThreshold: 0.55, fogDensity: 0.016 });
  scene.add(starfield(1200, 220));
  scene.add(new THREE.AmbientLight(0x8090c0, 0.9));
  const dl = new THREE.DirectionalLight(0xffffff, 1.2); dl.position.set(5, 20, 10); scene.add(dl);
  const mobile = isMobile();

  // road: dark floor, capacity rails (white) and buffer zone (orange) that move with the path's capacity
  const road = new THREE.Mesh(new THREE.PlaneGeometry(60, 400), new THREE.MeshStandardMaterial({ color: 0x0b1022, roughness: 0.9 }));
  road.rotation.x = -Math.PI / 2; road.position.z = -150; scene.add(road);
  const rail = (color) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.4, 400), new THREE.MeshBasicMaterial({ color })); m.position.set(0, 0.2, -150); scene.add(m); return m; };
  const capL = rail(0x8f9bbf), capR = rail(0x8f9bbf), bufL = rail(0xb4512c), bufR = rail(0xb4512c);
  const dashes = Array.from({ length: 30 }, (_, i) => { const d = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.02, 3), new THREE.MeshBasicMaterial({ color: 0x2c3a6a })); d.position.set(0, 0.01, -i * 10); scene.add(d); return d; });

  // car: its width is the congestion window
  const car = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x161d36, metalness: 0.7, roughness: 0.3, emissive: 0x5cf2c2, emissiveIntensity: 0.12 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(1, 0.7, 3), bodyMat); body.position.y = 0.5; car.add(body);
  const cab = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.5, 1.4), bodyMat); cab.position.set(0, 1.05, 0.2); car.add(cab);
  const tail = glowSprite(new THREE.Color(0x5cf2c2), 1.6); tail.position.set(0, 0.6, 1.8); car.add(tail);
  scene.add(car);

  /* ---------- HUD ---------- */
  const top = h(`<div class="hud hud-top">
    <div class="hud-pill"><span>${tr('TRACK', 'STRECKE')}</span><b id="r-track">—</b></div>
    <div class="hud-pill"><span>cwnd</span><b id="r-cwnd">1</b></div>
    <div class="hud-pill"><span>ssthresh</span><b id="r-ss">64</b></div>
    <div class="hud-pill"><span>${tr('PHASE', 'PHASE')}</span><b id="r-phase">—</b></div>
    <div class="hud-pill"><span>${tr('DELIVERED', 'GELIEFERT')}</span><b id="r-sent">0</b></div>
    <div class="hud-pill"><span>RTT</span><b id="r-lap">0/${LAPS}</b></div>
  </div>`);
  const graph = h(`<canvas class="cc-graph" width="640" height="260"></canvas>`);
  const controls = h(`<div class="cc-controls"><button class="btn cc-gas" id="r-gas">⛽ ${tr('Gas (hold)', 'Gas (halten)')} <kbd>↑</kbd></button>
    <button class="btn orange cc-react" id="r-react" hidden>⚡ <span class="long">${tr('3 dup ACKs!', '3 doppelte ACKs!')}</span> ${tr('Halve', 'Halbieren')} <kbd>␣</kbd></button></div>`);
  const overlay = h(`<div class="overlay"></div>`);
  shell.append(top, graph, controls, overlay);
  const set = (id, v) => { const e = shell.querySelector('#' + id); if (e) e.textContent = v; };
  const g2 = graph.getContext('2d');

  const order = ['fibre', 'wifi', 'mobile'];
  let ti = 0, track, s, lap = 0, acc = 0, gas = false, react = -1, stall = 0, hist = [], ideal = 0, total = 0, totalIdeal = 0, state = 'intro', crash = 0;
  const capNow = () => track.cap(lap);

  /* ---------- input ---------- */
  const gasBtn = $('#r-gas', controls), reactBtn = $('#r-react', controls);
  const press = (v) => (e) => { e.preventDefault(); gas = v; gasBtn.classList.toggle('on', v); };
  gasBtn.addEventListener('pointerdown', press(true));
  ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => gasBtn.addEventListener(ev, press(false)));
  reactBtn.onclick = () => doReact();
  const onKey = (e) => {
    if (e.repeat && e.type === 'keydown' && e.code !== 'ArrowUp' && e.code !== 'KeyW') return;
    if (e.code === 'ArrowUp' || e.code === 'KeyW') { e.preventDefault(); gas = e.type === 'keydown'; gasBtn.classList.toggle('on', gas); }
    if (e.code === 'Space' && e.type === 'keydown') { e.preventDefault(); doReact(); }
  };
  window.addEventListener('keydown', onKey); window.addEventListener('keyup', onKey);
  onCleanup(() => { window.removeEventListener('keydown', onKey); window.removeEventListener('keyup', onKey); });

  function doReact() {
    if (state !== 'race' || react < 0) return;
    s = ccFastRecovery(s); react = -1; reactBtn.hidden = true; sfx.play('ok');
  }

  function startTrack() {
    track = TRACKS[order[ti]]; s = ccInit(); lap = 0; acc = 0; react = -1; stall = 0; hist = []; ideal = 0; state = 'race';
    overlay.style.display = 'none'; graph.hidden = false; controls.hidden = false; reactBtn.hidden = true;
    set('r-track', NAMES[order[ti]]);
  }

  function tick() {
    const cap = capNow();
    ideal += cap;
    if (stall > 0) { stall--; hist.push({ cwnd: 0, cap, buf: cap + track.buffer }); }
    else {
      const was = s.phase;
      s = ccTick(s, gas, cap, track.buffer, Math.random() < track.loss);
      hist.push({ cwnd: s.cwnd, cap, buf: cap + track.buffer, loss: s.phase === 'loss' && was !== 'loss' });
      if (s.phase === 'loss' && was !== 'loss') { react = REACT; reactBtn.hidden = false; crash = 0.5; sfx.play('bad'); burst(scene, new THREE.Vector3(0, 1, 0), 0xff5470, 16); }
    }
    lap++;
    if (lap >= LAPS) finishTrack();
  }

  function finishTrack() {
    if (s.phase === 'loss') s = ccFastRecovery(s);
    state = 'done'; graph.hidden = true; controls.hidden = true; gas = false; gasBtn.classList.remove('on');
    const pct = Math.round((s.sent / ideal) * 100);
    total += s.sent; totalIdeal += ideal;
    sfx.play('win');
    store.award(`ccr-${order[ti]}`, 10, tr('Track finished', 'Strecke geschafft'));
    const last = ti >= order.length - 1;
    const all = Math.round((total / totalIdeal) * 100);
    if (last) { store.setBest('racer', total); store.award('ccr-win', 40, tr('Congestion racer', 'Stau-Rennfahrer')); if (all >= 75) store.award('ccr-pro', 30, tr('Smooth operator: 75 % of capacity', 'Sanfter Fahrer: 75 % der Kapazität')); }
    overlay.innerHTML = `<div class="panel"><span class="tag mint">${NAMES[order[ti]]} · ${pct} %</span>
      <h2 style="margin-top:14px">${tr(`${s.sent} segments delivered`, `${s.sent} Segmente geliefert`)}</h2>
      <p>${tr(`The path could carry ${ideal}. Losses: ${s.lost} segments.`, `Die Strecke hätte ${ideal} getragen. Verluste: ${s.lost} Segmente.`)} ${pct >= 75 ? tr('Great window control!', 'Starke Fenstersteuerung!') : tr('Tip: hold the window just under the white rails and halve fast when ACKs repeat.', 'Tipp: Halte das Fenster knapp unter den weißen Leitplanken und halbiere schnell, wenn ACKs sich wiederholen.')}</p>
      ${last ? `<div class="big-score">${total}</div><p>${tr(`All three tracks: ${all} % of the possible throughput.`, `Alle drei Strecken: ${all} % des möglichen Durchsatzes.`)}</p>` : ''}
      <div class="btn-row">${last ? `<button class="btn" id="r-again">${tr('Race again', 'Noch mal fahren')}</button><a class="btn ghost" href="#/learn/tcp-udp">${tr('TCP lesson', 'Lektion TCP')}</a>` : `<button class="btn" id="r-next">${tr(`Next: ${NAMES[order[ti + 1]]} →`, `Weiter: ${NAMES[order[ti + 1]]} →`)}</button>`}</div></div>`;
    overlay.style.display = 'grid';
    if (last) $('#r-again', overlay).onclick = () => { ti = 0; total = 0; totalIdeal = 0; intro(); };
    else $('#r-next', overlay).onclick = () => { ti++; intro(); };
  }

  function intro() {
    state = 'intro'; graph.hidden = true; controls.hidden = true;
    const k = order[ti];
    overlay.innerHTML = `<div class="panel"><span class="tag violet">${tr(`Track ${ti + 1} of 3`, `Strecke ${ti + 1} von 3`)}</span><h2 style="margin-top:14px">Congestion Racer · ${NAMES[k]}</h2><p>${BLURB[k]}</p>
      ${ti === 0 ? `<div class="how"><div>🚗 ${tr('Your car’s width is TCP’s congestion window (cwnd): how many segments you send per round trip.', 'Die Breite deines Autos ist das TCP-Staufenster (cwnd): wie viele Segmente du pro Round Trip sendest.')}</div>
      <div>⛽ ${tr('Hold gas to grow it: doubling in slow start, +1 per RTT after ssthresh. Release to hold steady.', 'Halte Gas, um es zu vergrößern: Verdopplung im Slow Start, +1 pro RTT nach ssthresh. Loslassen hält es konstant.')}</div>
      <div>🧱 ${tr('White rails = path capacity, orange = router buffer. Wider than the buffer → packets drop.', 'Weiße Leitplanken = Kapazität der Strecke, orange = Router-Puffer. Breiter als der Puffer → Pakete gehen verloren.')}</div>
      <div>⚡ ${tr('After a drop you see 3 duplicate ACKs: press Space (or the button) fast to halve (fast recovery). Too slow = timeout, back to 1.', 'Nach einem Verlust kommen 3 doppelte ACKs: Drück schnell die Leertaste (oder den Knopf), um zu halbieren (Fast Recovery). Zu langsam = Timeout, zurück auf 1.')}</div></div>` : ''}
      <div class="btn-row"><button class="btn" id="r-go">${tr('Start ▶', 'Los ▶')}</button>${ti === 0 ? `<a class="btn ghost" href="#/learn/tcp-udp">${tr('Learn first', 'Erst lernen')}</a>` : ''}</div>
      ${ti === 0 && store.best('racer') ? `<p style="margin:16px 0 0;font-size:.85rem">${tr('Your best', 'Dein Rekord')}: <b style="color:var(--mint)">${store.best('racer')}</b></p>` : ''}</div>`;
    overlay.style.display = 'grid';
    $('#r-go', overlay).onclick = () => { sfx.play('click'); startTrack(); };
  }
  intro();

  function drawGraph() {
    const w = graph.width, hh = graph.height, n = LAPS, max = 70;
    g2.clearRect(0, 0, w, hh);
    g2.fillStyle = 'rgba(8,11,22,0.85)'; g2.fillRect(0, 0, w, hh);
    const X = (i) => 20 + (i / n) * (w - 40), Y = (v) => hh - 24 - (Math.min(v, max) / max) * (hh - 48);
    const line = (key, color, dash = []) => { g2.strokeStyle = color; g2.setLineDash(dash); g2.lineWidth = 3; g2.beginPath(); hist.forEach((p, i) => (i ? g2.lineTo(X(i), Y(p[key])) : g2.moveTo(X(i), Y(p[key])))); g2.stroke(); g2.setLineDash([]); };
    line('buf', '#ff7a45', [8, 8]); line('cap', '#e9edf7', [4, 6]); line('cwnd', '#5cf2c2');
    hist.forEach((p, i) => { if (p.loss) { g2.fillStyle = '#ff5470'; g2.beginPath(); g2.arc(X(i), Y(p.cwnd), 7, 0, 7); g2.fill(); } });
    g2.fillStyle = '#7c86a2'; g2.font = '22px monospace'; g2.fillText(tr('cwnd over time', 'cwnd über die Zeit'), 24, 30);
  }

  let roadZ = 0, carW = W;
  camera.position.set(0, mobile ? 12 : 8, mobile ? 20 : 14);
  loop((dt) => {
    if (state === 'race') {
      if (react >= 0) { react -= dt; if (react < 0) { s = ccTimeout(s); stall = 2; reactBtn.hidden = true; sfx.play('bad'); } }
      acc += dt;
      if (acc >= RTT) { acc -= RTT; tick(); }
      set('r-cwnd', String(s.cwnd)); set('r-ss', String(s.ssthresh)); set('r-sent', String(s.sent)); set('r-lap', `${lap}/${LAPS}`);
      set('r-phase', stall ? 'Timeout' : { slow: 'Slow Start', avoid: tr('Avoidance', 'Vermeidung'), loss: tr('LOSS!', 'VERLUST!') }[s.phase]);
      drawGraph();
    }
    const cap = track && state !== 'intro' ? capNow() : 40, buf = cap + (track ? track.buffer : 10);
    capL.position.x += (-cap * W / 2 - capL.position.x) * 0.1; capR.position.x = -capL.position.x;
    bufL.position.x += (-buf * W / 2 - bufL.position.x) * 0.1; bufR.position.x = -bufL.position.x;
    const target = state === 'race' && !stall ? s.cwnd * W : W * 4;
    carW += (target - carW) * 0.2;
    car.scale.x = Math.max(1, carW);
    const over = state === 'race' && s.cwnd > cap;
    bodyMat.emissive.setHex(crash > 0 ? 0xff5470 : over ? 0xffd166 : 0x5cf2c2);
    tail.material.color.setHex(crash > 0 ? 0xff5470 : over ? 0xffd166 : 0x5cf2c2);
    crash = Math.max(0, crash - dt);
    const speed = state === 'race' ? (stall ? 2 : 6 + Math.min(s.cwnd, cap) * 0.9) : 8;
    roadZ = (roadZ + speed * dt) % 10;
    dashes.forEach((d, i) => (d.position.z = -i * 10 + roadZ));
    car.position.x = Math.sin(performance.now() / 700) * 0.05;
    camera.lookAt(0, 0, mobile ? -2 : -14);
    render();
  }, canvas);
}
