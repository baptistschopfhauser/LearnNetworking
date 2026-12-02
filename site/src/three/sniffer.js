import { THREE, createStage, starfield, glowSprite, gridFloor, isMobile, sfx, burst } from './common.js';
import { loop, store, h, $, esc, shuffle } from '../core.js';
import { tr } from '../i18n.js';
import { ATTACKS, sniffCase, parseFilter } from '../gamelogic.js';

const PROTO_COLOR = { TCP: 0x4cc9ff, TLS: 0x8b7bff, SSH: 0xff7a45, DNS: 0xffd166, ARP: 0x5cf2c2 };
const NAMES = {
  portscan: tr('Port scan', 'Portscan'), arpspoof: tr('ARP spoofing', 'ARP-Spoofing'),
  dnstunnel: tr('DNS tunnel', 'DNS-Tunnel'), bruteforce: tr('SSH brute force', 'SSH-Brute-Force'),
};
const WHY = {
  portscan: tr('One host sends SYNs to many different ports of the same target and gets mostly RST back. Filter: ip.src==<host> && tcp.flags.syn==1.', 'Ein Host schickt SYNs an viele verschiedene Ports desselben Ziels und bekommt fast nur RST zurück. Filter: ip.src==<Host> && tcp.flags.syn==1.'),
  arpspoof: tr('Two different MAC addresses claim to be 192.168.1.1. The fake one belongs to the host whose own ARP reply shows the same MAC. Filter: arp.', 'Zwei verschiedene MAC-Adressen behaupten, 192.168.1.1 zu sein. Die falsche gehört dem Host, dessen eigene ARP-Antwort dieselbe MAC zeigt. Filter: arp.'),
  dnstunnel: tr('Long random-looking subdomains of one domain, TXT queries, again and again: data is smuggled out inside DNS. Filter: dns.', 'Lange, zufällig aussehende Subdomains einer Domain, TXT-Abfragen, immer wieder: Daten werden in DNS versteckt hinausgeschmuggelt. Filter: dns.'),
  bruteforce: tr('An outside address opens one short SSH connection after another, each ending right after a failed login. Filter: tcp.port==22.', 'Eine Adresse von außen öffnet eine kurze SSH-Verbindung nach der anderen, jede endet direkt nach einem fehlgeschlagenen Login. Filter: tcp.port==22.'),
};

export function mountSniffer(shell) {
  const canvas = $('canvas', shell);
  const { scene, camera, render } = createStage(canvas, { bloom: 0.6, bloomRadius: 0.4, bloomThreshold: 0.4, fogDensity: 0.014 });
  scene.add(starfield(1200, 220));
  scene.add(gridFloor(300, 90, -4));
  scene.add(new THREE.AmbientLight(0x8090c0, 0.9));
  const mobile = isMobile();

  // the wire: a glowing tube with packet cubes streaming along it
  const L = 70;
  const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, L, 8), new THREE.MeshBasicMaterial({ color: 0x2c3a6a }));
  wire.rotation.z = Math.PI / 2; scene.add(wire);
  const MAX = 220;
  const cubes = new THREE.InstancedMesh(new THREE.BoxGeometry(0.9, 0.9, 0.9), new THREE.MeshBasicMaterial({ color: 0xffffff }), MAX);
  cubes.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  scene.add(cubes);
  const halo = glowSprite(new THREE.Color(0xffffff), 3); scene.add(halo);
  const tap = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.08, 8, 48), new THREE.MeshBasicMaterial({ color: 0x5cf2c2 }));
  tap.position.set(0, 0, 0); tap.rotation.y = Math.PI / 2; scene.add(tap); // the "sniffer" ring on the wire

  /* ---------- HUD ---------- */
  const top = h(`<div class="hud hud-top">
    <div class="hud-pill"><span>${tr('CAPTURE', 'MITSCHNITT')}</span><b id="s-case">1/4</b></div>
    <div class="hud-pill"><span>${tr('SCORE', 'PUNKTE')}</span><b id="s-score">0</b></div>
  </div>`);
  const panel = h(`<div class="sn-panel" hidden>
    <div class="sn-bar"><input class="input mono" id="s-filter" spellcheck="false" autocomplete="off" placeholder="${tr('Display filter, e.g. tcp.port==22 or arp', 'Anzeigefilter, z. B. tcp.port==22 oder arp')}"><span class="sn-count" id="s-count"></span></div>
    <div class="sn-table" id="s-table"></div>
    <div class="sn-detail" id="s-detail"></div>
    <div class="sn-accuse"><select class="input" id="s-ip"></select><div class="sn-types">${ATTACKS.map((a) => `<button class="btn small ghost" data-a="${a}">${NAMES[a]}</button>`).join('')}</div>
      <button class="btn small orange" id="s-go" disabled>🎯 ${tr('Accuse', 'Beschuldigen')}</button><span id="s-fb" class="sn-fb"></span></div>
  </div>`);
  const overlay = h(`<div class="overlay"></div>`);
  shell.append(top, panel, overlay);
  const set = (id, v) => { const e = shell.querySelector('#' + id); if (e) e.textContent = v; };

  const order = shuffle(ATTACKS);
  let ci = 0, cs, view = [], sel = null, score = 0, wrong = 0, totalWrong = 0, pickA = null, state = 'intro';

  function startCase() {
    cs = sniffCase(order[ci]); wrong = 0; sel = null; pickA = null; state = 'play';
    overlay.style.display = 'none'; panel.hidden = false;
    set('s-case', `${ci + 1}/${order.length}`); set('s-score', String(score));
    $('#s-filter', panel).value = '';
    $('#s-ip', panel).innerHTML = `<option value="">${tr('Suspect IP…', 'Verdächtige IP …')}</option>` + cs.suspects.map((ip) => `<option>${ip}</option>`).join('');
    panel.querySelectorAll('[data-a]').forEach((b) => b.classList.add('ghost'));
    $('#s-fb', panel).textContent = '';
    applyFilter(); updateGo();
  }
  function applyFilter() {
    const inp = $('#s-filter', panel);
    const pred = parseFilter(inp.value);
    inp.classList.toggle('bad', !pred);
    if (!pred) return;
    view = cs.packets.filter(pred);
    set('s-count', tr(`${view.length} of ${cs.packets.length}`, `${view.length} von ${cs.packets.length}`));
    $('#s-table', panel).innerHTML = `<table><thead><tr><th>No.</th><th>${tr('Time', 'Zeit')}</th><th>${tr('Source', 'Quelle')}</th><th>${tr('Destination', 'Ziel')}</th><th>${tr('Proto', 'Proto')}</th><th>Info</th></tr></thead><tbody>${view.map((p) => `<tr data-n="${p.no}" class="p-${p.proto.toLowerCase()}${sel === p.no ? ' sel' : ''}"><td>${p.no}</td><td>${p.t.toFixed(3)}</td><td>${p.proto === 'ARP' ? p.eth : p.src}</td><td>${p.dst}</td><td>${p.proto}</td><td>${esc(p.info)}</td></tr>`).join('')}</tbody></table>`;
    if (!view.some((p) => p.no === sel)) { sel = null; $('#s-detail', panel).innerHTML = `<span style="color:var(--muted)">${tr('Select a packet to see its layers.', 'Wähle ein Paket, um seine Schichten zu sehen.')}</span>`; }
  }
  function select(no) {
    sel = no; sfx.play('click');
    panel.querySelectorAll('tr.sel').forEach((r) => r.classList.remove('sel'));
    panel.querySelector(`tr[data-n="${no}"]`)?.classList.add('sel');
    const p = cs.packets[no - 1];
    $('#s-detail', panel).innerHTML = [
      `▸ Frame ${p.no}: ${p.len} bytes`,
      `▸ Ethernet II, Src: ${p.eth}, Dst: ${p.dst === 'Broadcast' ? 'ff:ff:ff:ff:ff:ff' : '…'}`,
      p.proto === 'ARP' ? `▸ Address Resolution Protocol (${p.info.includes('is at') ? 'reply' : 'request'}) — ${esc(p.info)}` : `▸ Internet Protocol Version 4, Src: ${p.src}, Dst: ${p.dst}`,
      p.l4 === 'tcp' ? `▸ Transmission Control Protocol, Src Port: ${p.sport}, Dst Port: ${p.dport}, Flags: [${p.flags}]` : p.l4 === 'udp' ? `▸ User Datagram Protocol, Src Port: ${p.sport}, Dst Port: ${p.dport}` : '',
      ['DNS', 'TLS', 'SSH'].includes(p.proto) ? `▸ ${p.proto}: ${esc(p.info)}` : '',
    ].filter(Boolean).map((l) => `<div>${l}</div>`).join('');
  }
  const updateGo = () => { $('#s-go', panel).disabled = !($('#s-ip', panel).value && pickA); };

  $('#s-filter', panel).addEventListener('input', applyFilter);
  $('#s-table', panel).addEventListener('click', (e) => { const r = e.target.closest('tr[data-n]'); if (r) select(+r.dataset.n); });
  $('#s-ip', panel).onchange = updateGo;
  panel.querySelectorAll('[data-a]').forEach((b) => (b.onclick = () => {
    pickA = b.dataset.a; panel.querySelectorAll('[data-a]').forEach((x) => x.classList.toggle('ghost', x !== b)); updateGo();
  }));
  $('#s-go', panel).onclick = () => {
    if (state !== 'play') return;
    const ip = $('#s-ip', panel).value, okIp = ip === cs.attacker, okA = pickA === cs.type;
    if (!okIp || !okA) {
      wrong++; totalWrong++; sfx.play('bad');
      $('#s-fb', panel).innerHTML = `<span style="color:var(--danger)">✗ ${!okIp && !okA ? tr('Neither the host nor the attack fits.', 'Weder Host noch Angriff passen.') : !okIp ? tr('Right attack, wrong host.', 'Richtiger Angriff, falscher Host.') : tr('Right host, but it’s a different attack.', 'Richtiger Host, aber ein anderer Angriff.')}</span>`;
      return;
    }
    solved();
  };

  function solved() {
    state = 'solved'; panel.hidden = true;
    const pts = Math.max(25, 100 - wrong * 25);
    score += pts; sfx.play('win');
    burst(scene, new THREE.Vector3(0, 0, 0), 0x5cf2c2, 28);
    store.award(`sniff-${cs.type}`, 10, tr('Attack spotted', 'Angriff entdeckt'));
    const last = ci >= order.length - 1;
    if (last) { store.setBest('sniffer', score); store.award('sniffer-win', 40, tr('Packet hunter', 'Paketjäger')); if (!totalWrong) store.award('sniffer-perfect', 30, tr('Flawless analyst', 'Fehlerloser Analyst')); }
    overlay.innerHTML = `<div class="panel"><span class="tag mint">${NAMES[cs.type]} +${pts}</span><h2 style="margin-top:14px">${tr('Attacker', 'Angreifer')}: <span class="mono">${cs.attacker}</span></h2><p>${esc(WHY[cs.type])}</p>
      ${last ? `<div class="big-score">${score}</div><p>${tr('All four captures analysed.', 'Alle vier Mitschnitte analysiert.')}</p>` : ''}
      <div class="btn-row">${last ? `<button class="btn" id="s-again">${tr('Play again', 'Noch mal')}</button><a class="btn ghost" href="#/learn/linux-net">${tr('Linux lesson', 'Lektion Linux')}</a>` : `<button class="btn" id="s-next">${tr('Next capture →', 'Nächster Mitschnitt →')}</button>`}</div></div>`;
    overlay.style.display = 'grid';
    if (last) $('#s-again', overlay).onclick = () => { ci = 0; score = 0; totalWrong = 0; startCase(); };
    else $('#s-next', overlay).onclick = () => { ci++; startCase(); };
  }

  overlay.innerHTML = `<div class="panel"><span class="tag violet">${tr('3D · forensics', '3D · Forensik')}</span><h2 style="margin-top:14px">Packet Sniffer</h2>
    <p>${tr('Four captures from a small office network. Somewhere in the normal traffic hides an attack. Find who it is and what they’re doing.', 'Vier Mitschnitte aus einem kleinen Büronetz. Irgendwo im normalen Verkehr versteckt sich ein Angriff. Finde heraus, wer es ist und was er tut.')}</p>
    <div class="how"><div>🔎 ${tr('Use display filters like Wireshark: tcp, arp, dns, ip.src==…, tcp.port==22, tcp.flags.syn==1, combined with && and ||.', 'Nutze Anzeigefilter wie in Wireshark: tcp, arp, dns, ip.src==…, tcp.port==22, tcp.flags.syn==1, kombiniert mit && und ||.')}</div><div>🧩 ${tr('Click a packet to see its layers.', 'Klick ein Paket an, um seine Schichten zu sehen.')}</div><div>🎯 ${tr('Accuse an IP and name the attack: port scan, ARP spoofing, DNS tunnel or SSH brute force.', 'Beschuldige eine IP und benenne den Angriff: Portscan, ARP-Spoofing, DNS-Tunnel oder SSH-Brute-Force.')}</div><div>⭐ ${tr('Every wrong accusation costs points.', 'Jede falsche Beschuldigung kostet Punkte.')}</div></div>
    <div class="btn-row"><button class="btn" id="s-start">${tr('Start capture ▶', 'Mitschnitt starten ▶')}</button><a class="btn ghost" href="#/learn/nat-firewalls">${tr('Learn first', 'Erst lernen')}</a></div>
    ${store.best('sniffer') ? `<p style="margin:16px 0 0;font-size:.85rem">${tr('Your best', 'Dein Rekord')}: <b style="color:var(--mint)">${store.best('sniffer')}</b></p>` : ''}</div>`;
  $('#s-start', overlay).onclick = () => { sfx.play('click'); startCase(); };

  const m = new THREE.Matrix4(), col = new THREE.Color();
  camera.position.set(0, mobile ? 16 : 9, mobile ? 34 : 24);
  loop((dt, t) => {
    const pk = state === 'intro' ? [] : view;
    const n = Math.min(MAX, pk.length);
    const gap = Math.max(1.4, L / Math.max(1, n));
    let selPos = null;
    for (let i = 0; i < n; i++) {
      const p = pk[i];
      const x = (((i * gap - t * 4) % L) + L) % L - L / 2;
      const s = p.no === sel ? 1.7 : 1;
      m.makeScale(s, s, s).setPosition(x, Math.sin(t * 2 + i) * 0.15, 0);
      cubes.setMatrixAt(i, m);
      cubes.setColorAt(i, col.setHex(PROTO_COLOR[p.proto] || 0xffffff));
      if (p.no === sel) selPos = x;
    }
    cubes.count = n;
    cubes.instanceMatrix.needsUpdate = true;
    if (cubes.instanceColor) cubes.instanceColor.needsUpdate = true;
    halo.visible = selPos !== null;
    if (selPos !== null) { halo.position.set(selPos, 0, 0); halo.material.color.setHex(PROTO_COLOR[cs.packets[sel - 1].proto]); }
    tap.rotation.x += dt * 0.8;
    camera.lookAt(0, mobile ? -9 : -6, 0);
    render();
  }, canvas);
}
