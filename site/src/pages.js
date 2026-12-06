import { webglOK, h, $, $$, store, levelInfo, esc, shuffle, pick, rand, intToIp, subnetInfo, loop, onCleanup, toast, todayXP, dayKey, weekXP, isBoost, seededPicks, weekStart } from './core.js';
import { MODULES, LEVELS, COURSES, CATEGORIES, PATHS, moduleById, courseById, lessonsOf, pathById, pathOf } from './data/modules.js';
import { GLOSSARY } from './data/glossary.js';
import { GLOSSARY_EN } from './data/glossary.en.js';
import { tr, lang } from './i18n.js';
import * as srs from './srs.js';
import { sfx } from './sfx.js';
import { mountWidgets, WIDGET_COUNT } from './widgets/mount.js';
import * as acct from './account.js';
import * as pwa from './pwa.js';
import { mountOS, OSES, myOS } from './osblocks.js';
import { exercisesFor, checkTyped, checkAnswer, EXERCISE_COUNT } from './exercises.js';


const footer = () => `<footer class="footer"><div class="wrap"><div><b style="color:var(--text);font-family:var(--font-display)">Packet<span style="color:var(--mint)">Craft</span></b> — ${tr('learn networking by poking at it.', 'Netzwerke lernen durch Ausprobieren.')}</div><div>${acct.currentUser() ? tr('Progress is saved to your account', 'Fortschritt wird in deinem Konto gespeichert') : acct.enabled ? `${tr('Progress is saved in your browser', 'Fortschritt wird in deinem Browser gespeichert')} · <a href="#/account">${tr('log in to sync', 'anmelden zum Synchronisieren')}</a>` : tr('Progress is saved in your browser', 'Fortschritt wird in deinem Browser gespeichert')} · <a href="#/profile">${tr('profile & settings', 'Profil & Einstellungen')}</a></div></div></footer>`;


/* ---------------- game catalogue ---------------- */
export const GAMES = [
  { id: 'journey', title: tr('Journey of a Click', 'Reise eines Klicks'), tag: 'Story · 3D', color: 'var(--sky)', blurb: tr('A guided 3D cinematic of everything that happens when you load a page: ARP, DNS recursion, the TCP handshake, TLS and HTTP, packet by packet.', 'Eine geführte 3D-Reise durch alles, was beim Laden einer Seite passiert: ARP, DNS-Auflösung, TCP-Handshake, TLS und HTTP, Paket für Paket.'), module: 'http-tls',
    art: `<svg viewBox="0 0 320 180"><rect width="320" height="180" fill="#070a16"/>
      <path d="M40 130 Q 90 100 120 120 T 200 110 T 285 120" stroke="#2c3a6a" stroke-width="2" fill="none"/>
      <path d="M120 120 Q 150 60 180 40 M180 40 L 230 45 L 270 60" stroke="#2c3a6a" stroke-width="2" fill="none"/>
      <path d="M40 130 Q 90 100 120 120 T 200 110 T 285 120" stroke="#5cf2c2" stroke-width="2.5" fill="none" stroke-dasharray="8 200"><animate attributeName="stroke-dashoffset" from="0" to="-260" dur="2.4s" repeatCount="indefinite"/></path>
      <rect x="24" y="118" width="32" height="20" rx="3" fill="#161d36" stroke="#5cf2c2"/><rect x="270" y="104" width="30" height="30" rx="3" fill="#161d36" stroke="#ff7a45"/>
      ${[[120, 120, '#8b7bff'], [180, 40, '#ffd166'], [230, 45, '#ffd166'], [270, 60, '#ffd166'], [200, 110, '#4cc9ff']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="6" fill="#161d36" stroke="${c}" stroke-width="2"/>`).join('')}
      <text x="274" y="96" font-size="14">🔒</text></svg>` },
  { id: 'builder', title: tr('Network Builder', 'Netzwerk-Baukasten'), tag: tr('Design · 3D', 'Bauen · 3D'), color: 'var(--mint)', blurb: tr('Place switches and routers, run cables and solve five missions — from a first LAN to a redundant office with a DMZ. Subnets light up as you build.', 'Setz Switches und Router, zieh Kabel und löse fünf Missionen – vom ersten LAN bis zum ausfallsicheren Büro mit DMZ. Subnetze leuchten beim Bauen auf.'), module: 'switching',
    art: `<svg viewBox="0 0 320 180"><rect width="320" height="180" fill="#070a16"/>
      ${Array.from({ length: 40 }, (_, i) => `<rect x="${20 + (i % 10) * 28}" y="${30 + Math.floor(i / 10) * 30}" width="24" height="24" rx="3" fill="${[0, 1, 10, 11, 20, 21].includes(i) ? '#5cf2c233' : [8, 9, 18, 19].includes(i) ? '#ff7a4533' : '#141b33'}"/>`).join('')}
      <path d="M32 42 L88 72 M32 102 L88 72 M88 72 L172 72 M172 72 L260 72" stroke="#5cf2c2" stroke-width="2.5" fill="none"/>
      <rect x="78" y="66" width="22" height="12" rx="2" fill="#1a2240" stroke="#5cf2c2"/><circle cx="172" cy="72" r="9" fill="#1a2240" stroke="#8b7bff" stroke-width="2"/>
      <circle cx="262" cy="70" r="14" fill="none" stroke="#4cc9ff" stroke-dasharray="3 3"/><text x="252" y="75" font-size="12">☁</text>
      <circle r="4" fill="#fff"><animateMotion dur="2.2s" repeatCount="indefinite" path="M32 42 L88 72 L172 72 L260 72"/></circle></svg>` },
  { id: 'blocks', title: tr('Subnet Blocks', 'Subnetz-Blöcke'), tag: 'Subnetting', color: 'var(--orange)', blurb: tr('A /24 as a 3D board of 256 addresses. Pick the right prefix for every team and fit aligned blocks together without wasting space.', 'Ein /24 als 3D-Brett mit 256 Adressen. Wähle für jedes Team das passende Präfix und setze ausgerichtete Blöcke platzsparend zusammen.'), module: 'subnetting',
    art: `<svg viewBox="0 0 320 180"><rect width="320" height="180" fill="#070a16"/>
      <g transform="translate(96 22)">${Array.from({ length: 64 }, (_, i) => `<rect x="${(i % 8) * 16}" y="${Math.floor(i / 8) * 17}" width="14" height="15" rx="2" fill="#141b33"/>`).join('')}
      <rect x="0" y="0" width="126" height="66" rx="3" fill="#5cf2c2" opacity=".75"/><rect x="0" y="68" width="62" height="32" rx="3" fill="#8b7bff" opacity=".8"/><rect x="64" y="68" width="30" height="15" rx="3" fill="#ff7a45" opacity=".85"/>
      <rect x="64" y="102" width="30" height="15" rx="3" fill="none" stroke="#ffd166" stroke-width="2" stroke-dasharray="3 2"><animate attributeName="y" values="102;85;102" dur="1.6s" repeatCount="indefinite"/></rect></g>
      <text x="20" y="40" fill="#7c86a2" font-family="monospace" font-size="11">/25</text><text x="20" y="100" fill="#7c86a2" font-family="monospace" font-size="11">/26</text><text x="20" y="120" fill="#7c86a2" font-family="monospace" font-size="11">/28</text></svg>` },
  { id: 'dnsdet', title: tr('DNS Detective', 'DNS-Detektiv'), tag: tr('Troubleshooting', 'Fehlersuche'), color: 'var(--yellow)', blurb: tr('Seven real-world DNS outages. Inspect caches, zone files and registry data, accuse the guilty server and pick the fix.', 'Sieben echte DNS-Störungen. Untersuche Caches, Zonendateien und Registry-Daten, überführe den schuldigen Server und wähle die Lösung.'), module: 'dns',
    art: `<svg viewBox="0 0 320 180"><rect width="320" height="180" fill="#070a16"/>
      ${[[50, 120, '#5cf2c2'], [120, 90, '#ffd166'], [190, 40, '#ffd166'], [250, 70, '#ffd166'], [260, 130, '#ff7a45']].map(([x, y, c]) => `<rect x="${x - 14}" y="${y - 14}" width="28" height="28" rx="4" fill="#161d36" stroke="${c}" stroke-width="2"/>`).join('')}
      <path d="M50 120 L120 90 L190 40 M120 90 L250 70 M120 90 L260 130" stroke="#2c3a6a" stroke-width="2" stroke-dasharray="4 3" fill="none"/>
      <g><circle cx="230" cy="110" r="22" fill="none" stroke="#e9edf7" stroke-width="4"/><line x1="246" y1="126" x2="268" y2="150" stroke="#e9edf7" stroke-width="6" stroke-linecap="round"/><animateTransform attributeName="transform" type="translate" values="0 0;-110 -20;-40 -70;0 0" dur="5s" repeatCount="indefinite"/></g></svg>` },
  { id: 'sniffer', title: 'Packet Sniffer', tag: tr('Security · 3D', 'Sicherheit · 3D'), color: 'var(--pink)', blurb: tr('Four captures of office traffic, one attack hidden in each. Filter like in Wireshark, read the packets and catch the port scanner, ARP spoofer, DNS tunnel or SSH brute forcer.', 'Vier Mitschnitte aus dem Büronetz, in jedem versteckt sich ein Angriff. Filtere wie in Wireshark, lies die Pakete und überführe Portscanner, ARP-Spoofer, DNS-Tunnel oder SSH-Brute-Forcer.'), module: 'linux-net',
    art: `<svg viewBox="0 0 320 180"><rect width="320" height="180" fill="#070a16"/>
      <line x1="0" y1="60" x2="320" y2="60" stroke="#2c3a6a" stroke-width="3"/>
      ${[['#4cc9ff', 0], ['#8b7bff', 40], ['#ffd166', 80], ['#ff5c9a', 120], ['#4cc9ff', 160], ['#5cf2c2', 200], ['#8b7bff', 240], ['#ffd166', 280]].map(([c, x]) => `<rect y="52" width="16" height="16" rx="2" fill="${c}"><animate attributeName="x" from="${x - 20}" to="${x + 20}" dur="1.2s" repeatCount="indefinite"/></rect>`).join('')}
      <ellipse cx="160" cy="60" rx="10" ry="26" fill="none" stroke="#5cf2c2" stroke-width="3"/>
      <g font-family="monospace" font-size="10">${[['1', '192.168.1.42', 'TLS', '#8b7bff'], ['2', '192.168.1.77', 'TCP', '#ff5c9a'], ['3', '192.168.1.77', 'TCP', '#ff5c9a'], ['4', '192.168.1.13', 'DNS', '#ffd166']].map(([n, ip, p, c], i) => `<text x="24" y="${108 + i * 17}" fill="#7c86a2">${n}</text><text x="44" y="${108 + i * 17}" fill="${c}">${ip}</text><text x="150" y="${108 + i * 17}" fill="${c}">${p}</text><text x="190" y="${108 + i * 17}" fill="#7c86a2">${p === 'TCP' ? '[SYN]' : '…'}</text>`).join('')}</g></svg>` },
  { id: 'racer', title: 'Congestion Racer', tag: tr('TCP · 3D', 'TCP · 3D'), color: 'var(--orange)', blurb: tr('You are TCP’s congestion window. Hold gas through slow start, squeeze under the path’s capacity and halve fast when duplicate ACKs warn you. Three tracks: fibre, Wi‑Fi and mobile.', 'Du bist das TCP-Staufenster. Gib Gas im Slow Start, bleib knapp unter der Kapazität der Strecke und halbiere schnell, wenn doppelte ACKs warnen. Drei Strecken: Glasfaser, WLAN und Mobilfunk.'), module: 'tcp-udp',
    art: `<svg viewBox="0 0 320 180"><rect width="320" height="180" fill="#070a16"/>
      <path d="M20 150 L40 146 L60 138 L80 122 L100 90 L110 86 L120 82 L130 78 L140 74 L150 70 L160 66 L170 104 L180 100 L190 96 L200 92 L210 88 L220 84 L230 80 L240 76 L250 112 L260 108 L270 104 L280 100 L290 96 L300 92" stroke="#5cf2c2" stroke-width="3" fill="none"/>
      <line x1="20" y1="72" x2="300" y2="72" stroke="#e9edf7" stroke-width="1.5" stroke-dasharray="4 5"/><line x1="20" y1="60" x2="300" y2="60" stroke="#ff7a45" stroke-width="1.5" stroke-dasharray="8 6"/>
      <circle cx="160" cy="66" r="5" fill="#ff5470"/><circle cx="240" cy="76" r="5" fill="#ff5470"/>
      <rect x="140" y="150" width="40" height="14" rx="4" fill="#161d36" stroke="#5cf2c2" stroke-width="2"><animate attributeName="width" values="20;60;30;20" dur="3s" repeatCount="indefinite"/></rect></svg>` },
  { id: 'runner', title: 'Packet Runner', tag: 'Routing', color: 'var(--mint)', blurb: tr('You are an IP packet. Read routing tables, apply longest-prefix match, and reach your destination before TTL hits zero.', 'Du bist ein IP-Paket. Lies Routingtabellen, wende Longest-Prefix-Match an und erreiche dein Ziel, bevor die TTL null wird.'), module: 'routing',
    art: `<svg viewBox="0 0 320 180"><defs><radialGradient id="ga" cx="50%" cy="50%"><stop offset="0" stop-color="#1b2150"/><stop offset="1" stop-color="#05070f"/></radialGradient></defs><rect width="320" height="180" fill="url(#ga)"/>
      <g stroke="#3a4a80" stroke-width="1.5"><line x1="40" y1="90" x2="110" y2="50"/><line x1="40" y1="90" x2="110" y2="130"/><line x1="110" y1="50" x2="190" y2="70"/><line x1="110" y1="130" x2="190" y2="70"/><line x1="110" y1="130" x2="190" y2="140"/><line x1="190" y1="70" x2="270" y2="95"/><line x1="190" y1="140" x2="270" y2="95"/></g>
      <path d="M40 90 L110 130 L190 70 L270 95" stroke="#5cf2c2" stroke-width="3" fill="none" stroke-dasharray="6 5"><animate attributeName="stroke-dashoffset" from="22" to="0" dur="1s" repeatCount="indefinite"/></path>
      ${[[40, 90], [110, 50], [110, 130], [190, 70], [190, 140]].map(([x, y]) => `<g><ellipse cx="${x}" cy="${y}" rx="14" ry="6" fill="#1a2240" stroke="#8b7bff" stroke-width="2"/></g>`).join('')}
      <ellipse cx="270" cy="95" rx="14" ry="6" fill="#1a2240" stroke="#ff7a45" stroke-width="2"/><rect x="262" y="62" width="16" height="12" rx="2" fill="#ff7a45" opacity=".8"/>
      <rect x="183" y="56" width="14" height="14" fill="#5cf2c2" transform="rotate(20 190 63)"><animateTransform attributeName="transform" type="rotate" from="0 190 63" to="360 190 63" dur="4s" repeatCount="indefinite"/></rect></svg>` },
  { id: 'tower', title: 'Encapsulation Elevator', tag: tr('Layers', 'Schichten'), color: 'var(--violet)', blurb: tr('Ride a message down the sender’s stack adding headers, fire it across the wire as bits, then unwrap it layer by layer.', 'Fahre eine Nachricht durch den Stack des Senders, füge Header hinzu, schick sie als Bits über die Leitung und packe sie Schicht für Schicht wieder aus.'), module: 'layers',
    art: `<svg viewBox="0 0 320 180"><rect width="320" height="180" fill="#070a16"/>
      ${['#ff5c9a', '#5cf2c2', '#4cc9ff', '#8b7bff'].map((c, i) => `<rect x="40" y="${30 + i * 30}" width="70" height="24" rx="4" fill="none" stroke="${c}" stroke-width="2" opacity=".8"/><rect x="210" y="${30 + i * 30}" width="70" height="24" rx="4" fill="none" stroke="${c}" stroke-width="2" opacity=".8"/>`).join('')}
      <path d="M75 152 C 140 175, 180 130, 245 152" stroke="#ffd166" stroke-width="3" fill="none"/>
      ${Array.from({ length: 8 }, (_, i) => `<rect x="${100 + i * 15}" y="${150 + Math.sin(i) * 6}" width="5" height="5" fill="${i % 2 ? '#5cf2c2' : '#ffd166'}"><animate attributeName="opacity" values="0;1;0" dur="1.2s" begin="${i * 0.12}s" repeatCount="indefinite"/></rect>`).join('')}
      <g transform="translate(75 92)"><rect x="-16" y="-16" width="32" height="32" fill="#4cc9ff" opacity=".2" stroke="#4cc9ff"/><rect x="-11" y="-11" width="22" height="22" fill="#5cf2c2" opacity=".25" stroke="#5cf2c2"/><rect x="-6" y="-6" width="12" height="12" fill="#fff"/></g></svg>` },
  { id: 'defender', title: 'Firewall Defender', tag: tr('Security', 'Sicherheit'), color: 'var(--orange)', blurb: tr('Packets swarm toward your data center. Read protocol, port and source — zap what the policy forbids, let the rest through.', 'Pakete strömen auf dein Rechenzentrum zu. Lies Protokoll, Port und Quelle – blocke, was die Regeln verbieten, und lass den Rest durch.'), module: 'nat-firewalls',
    art: `<svg viewBox="0 0 320 180"><rect width="320" height="180" fill="#070a16"/><circle cx="160" cy="95" r="44" fill="none" stroke="#5cf2c2" stroke-dasharray="3 5" opacity=".6"><animateTransform attributeName="transform" type="rotate" from="0 160 95" to="360 160 95" dur="20s" repeatCount="indefinite"/></circle>
      ${[0, 1, 2, 3].map((i) => `<rect x="142" y="${74 + i * 11}" width="36" height="8" rx="1" fill="#161d36" stroke="#8b7bff"/>`).join('')}
      ${[[30, 30, '#4cc9ff'], [280, 40, '#ffd166'], [40, 160, '#4cc9ff'], [290, 150, '#ff5470'], [160, 10, '#4cc9ff']].map(([x, y, c], i) => `<rect x="${x}" y="${y}" width="10" height="10" fill="${c}"><animate attributeName="x" from="${x}" to="155" dur="${2.5 + i * 0.4}s" repeatCount="indefinite"/><animate attributeName="y" from="${y}" to="90" dur="${2.5 + i * 0.4}s" repeatCount="indefinite"/></rect>`).join('')}
      <circle cx="270" cy="60" r="16" fill="none" stroke="#ff7a45" stroke-width="2"><animate attributeName="r" values="4;22" dur="1.4s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.4s" repeatCount="indefinite"/></circle></svg>` },
];

/* ======================================================================
   HOME
   ====================================================================== */
export async function home(app, intro = false) {
  const st = store.get();
  if (!intro && (st.xp > 0 || Object.keys(st.done).length)) return learn(app);
  const done = Object.keys(st.done).length;
  const next = MODULES.find((m) => !store.isDone(m.id)) || MODULES[0];
  app.innerHTML = `
  <section class="hero">
    <canvas class="hero-3d" aria-label="${tr('Interactive 3D globe of routers exchanging packets', 'Interaktiver 3D-Globus mit Routern, die Pakete austauschen')}"></canvas>
    <div class="hero-packet-log" id="hero-log"></div>
    <div class="wrap hero-inner">
      <div class="eyebrow">${tr('Interactive networking course', 'Interaktiver Netzwerk-Kurs')}</div>
      <h1>${tr('See the <span class="grad">Internet</span> from the inside.', 'Sieh das <span class="grad">Internet</span> von innen.')}</h1>
      <p class="lead">${tr('PacketCraft teaches computer networking by letting you touch it: flip bits, cut cables, poison a cache, route packets in 3D. Start with the basics, then dive as deep as you like.', 'PacketCraft bringt dir Netzwerktechnik bei, indem du sie anfasst: Bits umschalten, Kabel kappen, Caches vergiften, Pakete in 3D routen. Starte mit den Grundlagen und tauche so tief ein, wie du willst.')}</p>
      <div class="btn-row">
        <a class="btn" href="#/learn/${next.id}">${done ? tr('Continue', 'Weiter') : tr('Start learning', 'Jetzt lernen')} — ${esc(next.title)} →</a>
        <a class="btn ghost" href="#/play">🎮 ${tr('Play the 3D games', '3D-Spiele spielen')}</a>
      </div>
      <div class="hero-stats">
        <div><b>${MODULES.length}</b>${tr('modules', 'Lektionen')}</div>
        <div><b>${WIDGET_COUNT}</b>${tr('interactive labs', 'interaktive Labs')}</div>
        <div><b>${GAMES.length}</b>${tr('3D experiences', '3D-Erlebnisse')}</div>
        <div><b>${done}/${MODULES.length}</b>${tr('completed', 'abgeschlossen')}</div>
      </div>
    </div>
    <div class="hero-hint">⟲ ${tr('drag the globe', 'Globus drehen')}</div>
  </section>
  <div class="wrap" style="margin-top:-40px;position:relative;z-index:2">${todayHTML()}</div>
  <div class="marquee" aria-hidden="true"><div class="marquee-track">${Array(2).fill(['TCP handshake', 'Longest prefix match', 'ARP', 'Subnetting', 'DNS recursion', 'TLS 1.3', 'Dijkstra', 'NAT', 'Congestion control', 'BGP', 'QUIC', 'VLANs', 'IPv6'].map((x) => `<span>${x}</span>`).join('')).join('')}</div></div>

  <section class="section"><div class="wrap">
    <div class="eyebrow">${tr('How it works', 'So funktioniert es')}</div>
    <h2>${tr('Three ways in. Pick your depth.', 'Drei Wege hinein. Du bestimmst die Tiefe.')}</h2>
    <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr));margin-top:32px">
      <div class="card hover"><div class="tag mint">${tr('Learn', 'Lernen')}</div><h3 style="margin-top:14px">${tr('Plain-language lessons', 'Lektionen in klarer Sprache')}</h3><p>${tr('Every concept starts with an analogy and a picture, then a live lab you can break. No prior knowledge needed.', 'Jedes Konzept beginnt mit einer Analogie und einem Bild, dann folgt ein Live-Lab zum Ausprobieren. Kein Vorwissen nötig.')}</p></div>
      <div class="card hover"><div class="tag violet">${tr('Go deep', 'Tiefer gehen')}</div><h3 style="margin-top:14px">${tr('Optional deep dives', 'Optionale Vertiefungen')}</h3><p>${tr('Purple panels open into byte layouts, algorithms, RFC‑level detail, BGP politics and modern protocols like QUIC.', 'Lila Boxen führen zu Byte-Layouts, Algorithmen, RFC-Details, BGP-Politik und modernen Protokollen wie QUIC.')}</p></div>
      <div class="card hover"><div class="tag orange">${tr('Play', 'Spielen')}</div><h3 style="margin-top:14px">${tr('3D games that test you', '3D-Spiele, die dich prüfen')}</h3><p>${tr('Become a packet, defend a data center, ride the protocol stack. Earn XP for everything you master.', 'Werde zum Paket, verteidige ein Rechenzentrum, fahr durch den Protokollstapel. Sammle XP für alles, was du meisterst.')}</p></div>
    </div>
  </div></section>

  <section class="section" style="padding-top:0"><div class="wrap">
    <div style="display:flex;justify-content:space-between;align-items:end;gap:20px;flex-wrap:wrap"><div><div class="eyebrow">${tr('The path', 'Der Lernpfad')}</div><h2 style="margin:0">${tr('From “what is a network” to TLS', 'Von „Was ist ein Netzwerk?“ bis TLS')}</h2></div><a class="btn ghost" href="#/learn">${tr('See all modules →', 'Alle Lektionen →')}</a></div>
    ${pathHTML(true)}
  </div></section>

  <section class="section" style="background:linear-gradient(180deg,transparent,rgba(139,123,255,0.06),transparent)"><div class="wrap split">
    <div class="game-tile">${GAMES.find((g) => g.id === 'runner').art}<div class="play-overlay"><a class="btn" href="#/play/runner">▶ ${tr('Play Packet Runner', 'Packet Runner spielen')}</a></div></div>
    <div>
      <div class="eyebrow">${tr('Playable 3D', 'Spielbares 3D')}</div>
      <h2>${tr('Be the packet.', 'Sei das Paket.')}</h2>
      <p class="lead">${tr('In <b>Packet Runner</b> you fly through a 3D network of routers. Each one shows its routing table — pick the right interface before your TTL runs out.', 'In <b>Packet Runner</b> fliegst du durch ein 3D-Netz aus Routern. Jeder zeigt seine Routingtabelle – wähle das richtige Interface, bevor deine TTL abläuft.')}</p>
      <ul class="feature-list"><li>${tr('Longest-prefix match under time pressure', 'Longest-Prefix-Match unter Zeitdruck')}</li><li>${tr('Default routes, covering /8s and sneaky look-alike /24s', 'Default-Routen, überdeckende /8 und tückisch ähnliche /24')}</li><li>${tr('Five levels, growing networks, a personal best to beat', 'Fünf Level, wachsende Netze, ein Rekord zum Knacken')}</li></ul>
      <div class="btn-row"><a class="btn ghost" href="#/play/tower">Encapsulation Elevator</a><a class="btn ghost" href="#/play/defender">Firewall Defender</a></div>
    </div>
  </div></section>

  <section class="section" style="padding-top:0"><div class="wrap split">
    <div>
      <div class="eyebrow">${tr('New · 3D story', 'Neu · 3D-Story')}</div>
      <h2>${tr('Follow one click across the Internet.', 'Folge einem Klick durchs Internet.')}</h2>
      <p class="lead">${tr('<b>Journey of a Click</b> slows a page load down to human speed. Watch ARP, NAT, a DNS resolver walking the root→TLD→authoritative chain, the TCP handshake, TLS key exchange and HTTP, all as packets flying through a 3D network.', '<b>Reise eines Klicks</b> verlangsamt einen Seitenaufruf auf Menschentempo. Sieh ARP, NAT, einen DNS-Resolver auf dem Weg Root→TLD→autoritativ, den TCP-Handshake, den TLS-Schlüsseltausch und HTTP – alles als Pakete in einem 3D-Netz.')}</p>
      <div class="btn-row"><a class="btn" href="#/play/journey">▶ ${tr('Start the journey', 'Reise starten')}</a><a class="btn ghost" href="#/learn/troubleshooting">⌨️ ${tr('Open the terminal', 'Terminal öffnen')}</a></div>
    </div>
    <a class="game-tile" href="#/play/journey" aria-label="${tr('Journey of a Click', 'Reise eines Klicks')}">${GAMES.find((g) => g.id === 'journey').art}</a>
  </div></section>

  <section class="section"><div class="wrap">
    <div class="eyebrow">${tr('Try it right now', 'Gleich ausprobieren')}</div>
    <h2>${tr('Every lesson has a lab like this one.', 'Jede Lektion hat ein Lab wie dieses.')}</h2>
    <p class="lead">${tr('Pick a topology, then click links to cut them. Watch which machines can still hear the broadcast.', 'Wähle eine Topologie und klicke Verbindungen an, um sie zu kappen. Sieh, welche Geräte den Broadcast noch hören.')}</p>
    <div data-widget="topology"></div>
  </div></section>
  ${footer()}`;
  mountWidgets(app);
  if (webglOK()) {
    const { mountHero } = await import('./three/hero.js');
    mountHero($('.hero-3d', app), $('#hero-log', app));
  }
}

function pathHTML(compact = false) {
  return LEVELS.map((lv) => {
    const mods = MODULES.filter((m) => m.level === lv.id);
    return `<div class="level-band"><h3>${lv.name}</h3><span class="line"></span><span class="mono" style="color:var(--muted);font-size:.8rem">${mods.filter((m) => store.isDone(m.id)).length}/${mods.length}</span></div>
      ${compact ? '' : `<p style="margin-top:-6px">${lv.blurb}</p>`}
      <div class="path-grid">${mods.map((m) => {
        const i = MODULES.indexOf(m) + 1;
        const d = store.isDone(m.id);
        return `<a class="card hover module-card ${d ? 'done' : ''}" href="#/learn/${m.id}" style="--mc:${m.color}">
          <span class="num">${String(i).padStart(2, '0')}</span>
          ${d ? `<span class="check-badge" title="${tr('Completed', 'Abgeschlossen')}">✓</span>` : ''}
          <span class="ico" style="box-shadow:inset 0 0 0 1px ${m.color}33">${m.icon}</span>
          <h3>${esc(m.title)}</h3><p>${esc(m.summary)}</p>
          <div class="meta"><span class="tag">${m.minutes} min</span><span class="tag" style="color:${m.color};border-color:${m.color}44">lab</span>${m.body.includes('deep-dive') ? `<span class="tag violet">${tr('deep dives', 'Vertiefungen')}</span>` : ''}</div></a>`;
      }).join('')}</div>`;
  }).join('');
}

/* ======================================================================
   LEARN: catalog of courses and learning paths
   ====================================================================== */
// the certificate covers the networking courses only
const netLessons = () => MODULES.filter((m) => courseById(m.level).cat === 'net');
const courseStats = (c) => { const ls = lessonsOf(c.id), n = ls.filter((m) => store.isDone(m.id)).length; return { ls, n, all: n === ls.length, min: ls.reduce((t, m) => t + m.minutes, 0) }; };
const bar = (n, of, color) => `<div class="progress-bar"><div style="width:${of ? (n / of) * 100 : 0}%${color ? `;background:${color}` : ''}"></div></div>`;

const hours = (min) => Math.max(1, Math.round(min / 60));
const pathStats = (p) => { const ls = p.courses.flatMap(lessonsOf), n = ls.filter((m) => store.isDone(m.id)).length; return { ls, n, all: n === ls.length, min: ls.reduce((t, m) => t + m.minutes, 0) }; };

function pathCard(p) {
  const { ls, n, min } = pathStats(p), i = PATHS.indexOf(p) + 1;
  const needs = (p.needs || []).map((id) => pathById(id).name).join(', ');
  return `<a class="card hover pc" href="#/path/${p.id}" style="--cc:${p.color}"><div class="pc-head"><span class="cc-ico">${p.icon}</span><div class="cc-txt"><div class="eyebrow">${tr('Path', 'Pfad')} ${i}</div><h3>${esc(p.name)}</h3><p>${esc(p.blurb)}</p>
    <div class="cc-meta"><span>${p.courses.map((c) => courseById(c).icon + ' ' + esc(courseById(c).name)).join(' · ')}</span></div>
    <div class="cc-meta"><span>${n}/${ls.length} ${tr('lessons', 'Lektionen')} · ≈ ${hours(min)} h${needs ? ` · ${tr('best after', 'am besten nach')}: ${esc(needs)}` : ''}</span>${n === ls.length ? '<span style="color:var(--mint)">✓</span>' : ''}</div>${bar(n, ls.length, p.color)}</div></div></a>`;
}

/** The course (chapter) you worked on last (unless finished), else the first open one, and its next lesson. */
function currentCourse() {
  const st = store.get();
  const started = COURSES.filter((c) => lessonsOf(c.id).some((m) => store.isDone(m.id) || st.pos?.[m.id]));
  const lastLesson = moduleById(Object.entries(st.done).sort((x, y) => y[1] - x[1])[0]?.[0]);
  const cur = [courseById(lastLesson?.level), ...started, ...COURSES].find((c) => c && !courseStats(c).all);
  return { started, cur, next: cur && lessonsOf(cur.id).find((m) => !store.isDone(m.id)) };
}

export function learn(app) {
  const { started, cur, next: curNext } = currentCourse();
  const cp = cur && pathOf(cur.id);
  app.innerHTML = `<div class="wrap page-enter" style="padding-top:40px;padding-bottom:80px;max-width:860px">
    ${todayHTML()}
    ${cur ? `<a class="card hover resume" href="#/learn/${curNext.id}" style="--cc:${cp.color}"><span class="cc-ico">${curNext.icon}</span><div style="flex:1;min-width:0"><div class="eyebrow">${started.length ? tr('Continue', 'Weiter geht’s') : tr('Start here', 'Starte hier')} · ${esc(cp.name)}</div><h3>${esc(curNext.title)}</h3>${bar(pathStats(cp).n, pathStats(cp).ls.length, cp.color)}</div><span class="btn small">▶</span></a>` : ''}
    <h2 class="cat-h" id="catalog">${tr('Learning paths', 'Lernpfade')}</h2>
    <p style="color:var(--text-dim);margin:-6px 0 14px">${tr('One path per topic, numbered in the recommended order – but you can start anywhere.', 'Ein Pfad pro Thema, nummeriert in der empfohlenen Reihenfolge – du kannst aber überall einsteigen.')}</p>
    <input class="input cat-q" id="cat-q" type="search" placeholder="${tr('Search paths and lessons…', 'Pfade und Lektionen suchen …')}" aria-label="${tr('Search paths', 'Pfade suchen')}">
    <div class="cat-chips" role="group">${[{ id: '', icon: '✨', name: tr('All', 'Alle') }, ...CATEGORIES].map((k) => `<button class="chip ${k.id ? '' : 'on'}" data-cat="${k.id}">${k.icon} ${esc(k.name)}</button>`).join('')}</div>
    <div id="cat-list" class="pc-grid"></div>
    <p style="text-align:center;margin-top:48px"><a href="#/welcome" style="color:var(--muted)">${tr('About PacketCraft', 'Über PacketCraft')} →</a></p>
  </div>${footer()}`;
  let cat = '';
  const render = () => {
    const q = $('#cat-q', app).value.trim().toLowerCase();
    const hits = PATHS.filter((p) => (!cat || p.cat === cat) && (!q || [p.name, p.blurb, ...p.courses.flatMap((c) => [courseById(c).name, ...lessonsOf(c).map((m) => m.title)])].join(' ').toLowerCase().includes(q)));
    $('#cat-list', app).innerHTML = hits.map(pathCard).join('') || `<p style="color:var(--muted)">${tr('Nothing found.', 'Nichts gefunden.')}</p>`;
  };
  $('#cat-q', app).addEventListener('input', render);
  $('.cat-chips', app).addEventListener('click', (e) => {
    const b = e.target.closest('.chip'); if (!b) return;
    cat = b.dataset.cat; $$('.chip', app).forEach((x) => x.classList.toggle('on', x === b)); render();
  });
  render();
}

/* a course (chapter) opens its path, scrolled to that chapter */
export function course(app, id) {
  const p = pathOf(id);
  return p ? path(app, p.id, id) : notFound(app);
}

/* one learning path = one long trail, chapters in between */
export function path(app, id, focus) {
  const p = pathById(id);
  if (!p) return notFound(app);
  const { ls, n, min } = pathStats(p);
  const next = ls.find((m) => !store.isDone(m.id));
  let side = 0;
  const x = () => [0, 1, 0, -1][side++ % 4]; // gentle zig-zag like a trail
  const node = (m) => {
    const d = store.isDone(m.id), cur = m === next;
    return `<div class="pm-row" style="--x:${x()}">
      <a class="pm-node ${d ? 'done' : ''} ${cur ? 'cur' : ''}" href="#/learn/${m.id}" style="--mc:${m.color}" aria-label="${esc(m.title)}${d ? ` (${tr('done', 'erledigt')})` : ''}">
        ${cur ? `<span class="pm-bubble">${n ? tr('Continue', 'Weiter') : 'Start'}</span>` : ''}
        <span class="pm-ico">${m.icon}</span>${d ? '<span class="pm-check">✓</span>' : ''}
      </a>
      <a class="pm-label" href="#/learn/${m.id}"><b>${esc(m.title)}</b><small>${m.minutes} min${m.body.includes('deep-dive') ? ` · ${tr('deep dives', 'Vertiefungen')}` : ''}</small></a>
    </div>`;
  };
  const chapter = (cid, ci) => {
    const c = courseById(cid), st = courseStats(c);
    return `<div class="pm-chapter" id="ch-${c.id}" style="--tc:${c.color}"><span>${tr('Chapter', 'Kapitel')} ${ci + 1}</span><b>${c.icon} ${esc(c.name)}</b><small>${st.n}/${st.ls.length}</small></div>
      ${st.ls.map(node).join('')}
      <div class="pm-row" style="--x:${x()}"><a class="pm-node chest ${st.all ? 'done' : ''}" href="#/practice/${c.id}" aria-label="${tr('Checkpoint test', 'Abschnittstest')}"><span class="pm-ico">${st.all ? '🏆' : '🎯'}</span></a>
      <a class="pm-label" href="#/practice/${c.id}"><b>${tr('Checkpoint', 'Abschnittstest')}</b><small>${esc(c.name)}</small></a></div>`;
  };
  const links = p.courses.flatMap((c) => courseById(c).links || []);
  const after = PATHS[PATHS.indexOf(p) + 1];
  const needs = (p.needs || []).map(pathById);
  app.innerHTML = `<div class="wrap page-enter" style="padding-top:28px;padding-bottom:80px;max-width:760px">
    <div class="crumbs"><a href="#/learn">${tr('Learn', 'Lernen')}</a><span>/</span><span>${tr('Path', 'Pfad')} ${PATHS.indexOf(p) + 1}</span></div>
    <section class="pm-track">
      <div class="pm-banner" style="--tc:${p.color}"><div><div class="eyebrow">${p.icon} ${tr('Learning path', 'Lernpfad')} · ${ls.length} ${tr('lessons', 'Lektionen')} · ≈ ${hours(min)} h</div><h2>${esc(p.name)}</h2><p>${esc(p.blurb)}</p>
        ${needs.length ? `<p style="margin-top:8px"><small>${tr('Best after', 'Am besten nach')}: ${needs.map((q) => `<a href="#/path/${q.id}">${esc(q.name)}</a>`).join(', ')}</small></p>` : ''}</div><div class="pm-count"><b>${n}/${ls.length}</b>${bar(n, ls.length)}</div></div>
      <div class="pm-trail">${p.courses.map(chapter).join('')}</div>
    </section>
    ${links.length ? `<div class="card" style="margin-top:32px"><div class="eyebrow">${tr('Go further', 'Weiterlernen')}</div><ul class="link-list">${links.map((l) => `<li><a href="${l.url}" target="_blank" rel="noopener">${esc(l.name)} ↗</a>${l.why ? ` <span>– ${esc(l.why)}</span>` : ''}</li>`).join('')}</ul></div>` : ''}
    ${p.next ? `<div class="card pc-next" style="margin-top:20px"><small>${tr('Afterwards, outside PacketCraft:', 'Danach, außerhalb von PacketCraft:')}</small>${p.next.map((l) => `<a href="${l.url}" target="_blank" rel="noopener">${esc(l.name)} ↗</a>`).join('')}</div>` : ''}
    ${after ? `<a class="card hover resume" href="#/path/${after.id}" style="--cc:${after.color};margin-top:20px"><span class="cc-ico">${after.icon}</span><div><div class="eyebrow">${tr('Next path', 'Nächster Pfad')} · ${PATHS.indexOf(after) + 1}</div><h3>${esc(after.name)}</h3></div><span class="btn small ghost">→</span></a>` : ''}
  </div>${footer()}`;
  const target = focus && $(`#ch-${focus}`, app);
  if (target && focus !== p.courses[0]) requestAnimationFrame(() => target.scrollIntoView({ block: 'start' })); // after the router's scroll-to-top
}

/* ======================================================================
   MODULE
   ====================================================================== */
export function module(app, id, all = false) {
  const m = moduleById(id);
  if (!m) return notFound(app);
  if (!all) return lessonSteps(app, m);
  const idx = MODULES.indexOf(m);
  const prev = MODULES[idx - 1], next = MODULES[idx + 1];
  const lvl = LEVELS.find((l) => l.id === m.level);
  app.innerHTML = `<div class="page-enter">
    <div class="module-hero" style="background:radial-gradient(800px 300px at 20% 0%, ${m.color}18, transparent 70%)"><div class="wrap">
      <div class="crumbs"><a href="#/learn">${tr('Learn', 'Lernen')}</a><span>/</span><a href="#/course/${lvl.id}">${esc(lvl.name)}</a><span>/</span><span style="color:var(--text)">${tr('Module', 'Lektion')} ${lessonsOf(lvl.id).indexOf(m) + 1}</span></div>
      <div style="display:flex;gap:20px;align-items:center;flex-wrap:wrap"><span style="font-size:3rem">${m.icon}</span><div><h1 style="font-size:clamp(2rem,4.5vw,3.4rem);margin:0">${esc(m.title)}</h1><p class="lead" style="margin:8px 0 0">${esc(m.summary)}</p></div></div>
      <div class="btn-row" style="margin-top:20px"><span class="tag">${m.minutes} min</span><span class="tag mint">${(m.body.match(/data-widget/g) || []).length} ${tr('interactive labs', 'interaktive Labs')}</span><span class="tag violet">${(m.body.match(/deep-dive/g) || []).length} ${tr('deep dives', 'Vertiefungen')}</span>${store.isDone(m.id) ? `<span class="tag mint">✓ ${tr('completed', 'abgeschlossen')}</span>` : ''}<a class="btn small ghost" href="#/learn/${m.id}">${tr('Step by step', 'Schritt für Schritt')} →</a></div>
    </div></div>
    <div class="wrap module-layout">
      <aside class="toc" id="toc"></aside>
      <article class="prose module-content" id="content">${m.body}
        <section class="quiz" id="quiz"><h2 id="check">${tr('Check yourself', 'Teste dich')}</h2><p>${tr('Answer all three correctly to complete the module. Mistakes become flashcards automatically.', 'Beantworte alle drei richtig, um die Lektion abzuschließen. Fehler werden automatisch zu Karteikarten.')}</p><div id="quiz-body"></div></section>
        <div class="module-nav">
          ${prev ? `<a href="#/learn/${prev.id}"><div class="card hover"><small>← ${tr('Previous', 'Zurück')}</small><h3 style="margin:6px 0 0">${prev.icon} ${esc(prev.title)}</h3></div></a>` : '<span></span>'}
          ${next ? `<a href="#/learn/${next.id}" class="next"><div class="card hover"><small>${tr('Next', 'Weiter')} →</small><h3 style="margin:6px 0 0">${next.icon} ${esc(next.title)}</h3></div></a>` : `<a href="#/challenge" class="next"><div class="card hover"><small>Finale →</small><h3 style="margin:6px 0 0">⚡ ${tr('The Challenge', 'Die Challenge')}</h3></div></a>`}
        </div>
      </article>
    </div>${footer()}</div>`;
  const content = $('#content', app);
  // TOC
  const heads = $$('h2[id]', content);
  const dds = $$('details.deep-dive', content);
  dds.forEach((d, i) => (d.id = 'deep-' + i));
  $('#toc', app).innerHTML = `<h4>${tr('On this page', 'Auf dieser Seite')}</h4>${heads.map((x) => `<a href="#/learn/${m.id}" data-to="${x.id}">${esc(x.textContent)}</a>`).join('')}${dds.length ? `<h4 style="margin-top:20px">${tr('Deep dives', 'Vertiefungen')}</h4>${dds.map((d) => `<a class="deep" href="#/learn/${m.id}" data-to="${d.id}">${esc(d.querySelector('.dd-title').textContent)}</a>`).join('')}` : ''}`;
  $$('#toc a', app).forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    const t = document.getElementById(a.dataset.to);
    if (t.tagName === 'DETAILS') t.open = true;
    t.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
  dds.forEach((d, i) => d.addEventListener('toggle', () => { if (d.open) store.award(`deep-${m.id}-${i}`, 5, tr('Deep dive opened', 'Vertiefung geöffnet')); }));
  mountWidgets(content); mountOS(content, true);
  stackTables(content);
  renderQuiz($('#quiz-body', app), m);
}

/** Phones: tables become stacked cards; each cell gets its column name as a label (no sideways scrolling). */
function stackTables(root) {
  $$('table.tbl', root).forEach((tb) => {
    const rows = [...tb.rows], head = [...rows[0].cells].map((c) => c.textContent.trim());
    if (rows[0].cells[0]?.tagName !== 'TH') return;
    rows[0].classList.add('tbl-head');
    rows.slice(1).forEach((r) => [...r.cells].forEach((c, i) => c.setAttribute('data-label', head[i] || '')));
    tb.classList.add('stack');
  });
}

/* ---------- step-by-step lesson: one section per screen, short checks in between, quiz at the end ---------- */
export function lessonPlan(m) {
  const [main, ...deep] = m.body.split(/(?=<details class="deep-dive")/);
  const secs = main.split(/(?=<h2 )/).filter((s) => s.trim());
  if (secs.length > 1 && !secs[0].startsWith('<h2')) secs.splice(0, 2, secs[0] + secs[1]); // intro text joins the first section
  const steps = [];
  secs.forEach((html) => {
    steps.push({ kind: 'read', html });
    const sid = html.match(/<h2 id="([^"]+)"/)?.[1];
    (m.checks || []).forEach((c, ci) => { if (c.after === sid) steps.push({ kind: 'check', q: c, card: `c:${m.id}:${ci}` }); });
  });
  if (deep.length) steps.push({ kind: 'read', deep: true, html: `<h2>${tr('Deep dives (optional)', 'Vertiefungen (optional)')}</h2><p>${tr('Extra background for the curious. Open what interests you, or just continue.', 'Extra-Hintergrund für Neugierige. Öffne, was dich interessiert, oder mach einfach weiter.')}</p>${deep.join('')}` });
  m.quiz.forEach((q, qi) => steps.push({ kind: 'quiz', q, qi, card: `q:${m.id}:${qi}` }));
  steps.push({ kind: 'end' });
  return steps;
}

function lessonSteps(app, m) {
  const steps = lessonPlan(m);
  const idx = MODULES.indexOf(m), next = MODULES[idx + 1];
  const st = store.get();
  st.pos ||= {}; // older saves have no pos
  // resume where the learner left off; quiz answers aren't kept, so a quiz restarts at its first question
  let i = st.pos[m.id] || 0;
  if (!steps[i] || steps[i].kind === 'end') i = 0;
  else if (steps[i].kind === 'quiz') i = steps.findIndex((s) => s.kind === 'quiz');
  const quizOk = {};
  document.body.classList.add('in-lesson');
  onCleanup(() => document.body.classList.remove('in-lesson'));
  app.innerHTML = `<div class="ls wrap">
    <div class="ls-top"><a class="ls-x" href="#/course/${m.level}" aria-label="${tr('Close lesson', 'Lektion schließen')}">✕</a><div class="ls-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${steps.length - 1}"><div></div></div><a class="ls-all" href="#/learn/${m.id}/all">${tr('Show all', 'Alles anzeigen')}</a></div>
    <article class="prose ls-body" id="ls-body" aria-live="polite"></article>
  </div>
  <div class="ls-foot" id="ls-foot"></div>`;
  const body = $('#ls-body', app), foot = $('#ls-foot', app), bar = $('.ls-bar', app);

  const footNav = (label = tr('Continue', 'Weiter')) => {
    foot.className = 'ls-foot';
    foot.innerHTML = `<div class="ls-foot-in">${i > 0 && steps[i - 1].kind === 'read' && steps[i].kind === 'read' ? `<button class="btn ghost" id="ls-back" aria-label="${tr('Back', 'Zurück')}">←</button>` : '<span></span>'}<button class="btn" id="ls-next">${label}</button></div>`;
    $('#ls-next', foot).onclick = () => go(i + 1);
    const b = $('#ls-back', foot); if (b) b.onclick = () => go(i - 1);
  };

  function go(n) {
    i = Math.max(0, Math.min(n, steps.length - 1));
    st.pos[m.id] = steps[i].kind === 'end' ? 0 : i;
    store.save();
    bar.firstElementChild.style.width = `${(i / (steps.length - 1)) * 100}%`;
    bar.setAttribute('aria-valuenow', i);
    const s = steps[i];
    window.scrollTo(0, 0);
    if (s.kind === 'read') {
      body.innerHTML = (i === 0 ? `<div class="ls-hero"><span class="ls-icon">${m.icon}</span><div><h1>${esc(m.title)}</h1><p class="lead">${esc(m.summary)}</p></div></div>` : '') + s.html;
      mountWidgets(body); mountOS(body); stackTables(body);
      $$('details.deep-dive', body).forEach((d, di) => d.addEventListener('toggle', () => { if (d.open) store.award(`deep-${m.id}-${di}`, 5, tr('Deep dive opened', 'Vertiefung geöffnet')); }));
      footNav();
    } else if (s.kind === 'check' || s.kind === 'quiz') {
      const q = s.q, order = shuffle(q.a.map((_, ai) => ai));
      const nQuiz = m.quiz.length;
      body.innerHTML = `<div class="ls-q"><div class="eyebrow">${s.kind === 'quiz' ? tr(`Final check · ${s.qi + 1}/${nQuiz}`, `Abschluss-Check · ${s.qi + 1}/${nQuiz}`) : tr('Quick check', 'Kurz gecheckt')}</div><h2>${esc(q.q)}</h2>
        <div class="quiz-opts">${order.map((ai) => `<button class="quiz-opt" data-a="${ai}">${esc(q.a[ai])}</button>`).join('')}</div></div>`;
      foot.className = 'ls-foot'; foot.innerHTML = `<div class="ls-foot-in"><span></span><button class="btn" disabled>${tr('Pick an answer', 'Wähle eine Antwort')}</button></div>`;
      $$('.quiz-opt', body).forEach((b) => (b.onclick = () => answer(+b.dataset.a)));
      function answer(ai) {
        const ok = ai === q.c;
        $$('.quiz-opt', body).forEach((o) => { const k = +o.dataset.a; o.disabled = true; if (k === q.c) o.classList.add('right'); else if (k === ai) o.classList.add('wrong'); });
        if (s.kind === 'quiz') quizOk[s.qi] = ok;
        if (!ok) srs.flag(s.card);
        sfx.play(ok ? 'ok' : 'bad');
        foot.className = `ls-foot sheet ${ok ? 'good' : 'bad'}`;
        foot.innerHTML = `<div class="ls-foot-in"><div class="ls-fb"><b>${ok ? tr('Correct!', 'Richtig!') : tr('Not quite.', 'Nicht ganz.')}</b>${ok ? '' : `<div class="ls-right">${tr('Answer', 'Richtig ist')}: ${esc(q.a[q.c])}</div>`}<p>${esc(q.why)}</p></div><button class="btn ${ok ? '' : 'danger'}" id="ls-next">${tr('Continue', 'Weiter')}</button></div>`;
        $('#ls-next', foot).onclick = () => go(i + 1);
        $('#ls-next', foot).focus({ preventScroll: true });
        $('.quiz-opt.right', body).scrollIntoView({ block: 'center', behavior: 'smooth' }); // keep the right answer visible above the sheet
      }
    } else {
      const firstQuiz = steps.findIndex((x) => x.kind === 'quiz');
      const ok = m.quiz.filter((_, qi) => quizOk[qi]).length, all = ok === m.quiz.length;
      if (all) { store.markDone(m.id); store.award(`mod-${m.id}`, 30, `${tr('Module complete', 'Lektion abgeschlossen')}: ${m.title}`); sfx.play('win'); }
      body.innerHTML = `<div class="ls-end"><div class="ls-icon">${all ? '🏁' : '↺'}</div><h1>${all ? tr('Lesson complete!', 'Lektion geschafft!') : `${ok}/${m.quiz.length} ${tr('correct', 'richtig')}`}</h1>
        <p class="lead">${all ? tr('It’s ticked off on your learning path. Its questions now come back as flashcards.', 'Sie ist auf deinem Lernpfad abgehakt. Ihre Fragen kommen ab jetzt als Karteikarten wieder.') : tr('Answer all final questions correctly to complete the lesson. Your mistakes are already flashcards.', 'Beantworte alle Abschlussfragen richtig, um die Lektion abzuschließen. Deine Fehler sind schon Karteikarten.')}</p></div>`;
      foot.className = 'ls-foot';
      foot.innerHTML = `<div class="ls-foot-in">${all ? `<a class="btn ghost" href="#/course/${m.level}">${tr('Path', 'Zum Pfad')}</a>` : ''}${all ? (next?.level === m.level ? `<a class="btn" href="#/learn/${next.id}">${tr('Next lesson', 'Nächste Lektion')} →</a>` : `<a class="btn" href="#/practice/${m.level}">🎯 ${tr('Chapter checkpoint', 'Kapitel-Test')} →</a>`) : `<button class="btn ghost" id="ls-reread">${tr('Read again', 'Noch mal lesen')}</button><button class="btn" id="ls-retry">${tr('Retry the questions', 'Fragen wiederholen')}</button>`}</div>`;
      if (!all) { $('#ls-retry', foot).onclick = () => go(firstQuiz); $('#ls-reread', foot).onclick = () => go(0); }
    }
  }
  go(i);
}

function renderQuiz(root, m) {
  const answered = new Array(m.quiz.length).fill(null);
  root.innerHTML = m.quiz.map((q, qi) => `<div class="quiz-q" data-q="${qi}"><div class="q">${qi + 1}. ${esc(q.q)}</div><div class="quiz-opts">${shuffle(q.a.map((a, ai) => `<button class="quiz-opt" data-a="${ai}">${esc(a)}</button>`)).join('')}</div></div>`).join('') + '<div id="quiz-result"></div>';
  root.addEventListener('click', (e) => {
    const b = e.target.closest('.quiz-opt'); if (!b) return;
    const qEl = b.closest('.quiz-q'); const qi = +qEl.dataset.q; const ai = +b.dataset.a;
    if (answered[qi] !== null) return;
    const q = m.quiz[qi];
    answered[qi] = ai === q.c;
    if (!answered[qi]) srs.flag(`q:${m.id}:${qi}`);
    $$('.quiz-opt', qEl).forEach((o) => { const i = +o.dataset.a; o.disabled = true; if (i === q.c) o.classList.add('right'); else if (i === ai) o.classList.add('wrong'); });
    qEl.insertAdjacentHTML('beforeend', `<div class="quiz-explain">${answered[qi] ? '✓ ' : '✗ '}${esc(q.why)}</div>`);
    if (answered.every((x) => x !== null)) {
      const ok = answered.filter(Boolean).length;
      const res = $('#quiz-result', root);
      if (ok === m.quiz.length) {
        const first = !store.isDone(m.id);
        store.markDone(m.id);
        store.award(`mod-${m.id}`, 30, `${tr('Module complete', 'Lektion abgeschlossen')}: ${m.title}`);
        res.innerHTML = `<div class="callout"><span class="ci">🏁</span><div><p><b>${tr('Module complete!', 'Lektion abgeschlossen!')}</b> ${first ? tr('It’s now marked done on your learning path.', 'Sie ist jetzt auf deinem Lernpfad abgehakt.') : ''} ${tr('Its questions and terms are now in your', 'Ihre Fragen und Begriffe sind jetzt in deinen')} <a href="#/review">${tr('flashcards', 'Karteikarten')}</a>.</p></div></div>`;
      } else {
        res.innerHTML = `<div class="callout warn"><span class="ci">↺</span><div><p>${ok}/${m.quiz.length} ${tr('correct. Review the explanations, then', 'richtig. Lies die Erklärungen und')} <a href="#" id="quiz-retry">${tr('try again', 'versuch es noch mal')}</a>.</p></div></div>`;
        $('#quiz-retry', res).onclick = (e) => { e.preventDefault(); renderQuiz(root, m); };
      }
    }
  }, { once: false });
}

/* ======================================================================
   PLAY
   ====================================================================== */
export function play(app) {
  app.innerHTML = `<div class="wrap page-enter" style="padding-top:56px;padding-bottom:80px">
    <div class="eyebrow">Arcade</div><h1 style="font-size:clamp(2.2rem,5vw,3.6rem)">${tr('Playable 3D', 'Spielbares 3D')}</h1>
    <p class="lead">${tr(`${GAMES.length - 1} games and a 3D story, each built around a real networking skill. Drag to orbit, pinch or scroll to zoom, number keys to answer.`, `${GAMES.length - 1} Spiele und eine 3D-Story, jedes Erlebnis trainiert eine echte Netzwerk-Fähigkeit. Ziehen zum Drehen, Pinch oder Mausrad zum Zoomen, Zahlentasten zum Antworten.`)}</p>
    ${webglOK() ? '' : `<div class="callout warn"><span class="ci">⚠</span><div><p>${tr('Your browser doesn’t seem to support WebGL, which the 3D games need.', 'Dein Browser scheint kein WebGL zu unterstützen, das die 3D-Spiele brauchen.')}</p></div></div>`}
    <div class="games-grid" style="margin-top:32px">${GAMES.map((g) => `<a class="card hover game-card" href="#/play/${g.id}">
      <div class="art">${g.art}</div>
      <div class="body"><div class="btn-row" style="justify-content:space-between"><span class="tag" style="color:${g.color};border-color:currentColor">${g.tag}</span>${store.best(g.id) ? `<span class="mono" style="font-size:.8rem;color:var(--muted)">${tr('best', 'Rekord')} <b style="color:var(--text)">${store.best(g.id)}</b></span>` : ''}</div>
      <h3 style="margin:12px 0 6px;font-size:1.5rem">${g.title}</h3><p style="margin:0">${g.blurb}</p></div></a>`).join('')}</div>
  </div>${footer()}`;
}

export async function game(app, id) {
  const g = GAMES.find((x) => x.id === id);
  if (!g) return notFound(app);
  document.body.style.overflow = 'hidden';
  onCleanup(() => (document.body.style.overflow = ''));
  app.innerHTML = `<div class="game-shell"><canvas class="g3d"></canvas><div class="hud-layer" style="position:absolute;inset:0;pointer-events:none;z-index:4"></div>
    <a href="#/play" class="btn small ghost game-back" aria-label="${tr('Back to arcade', 'Zurück zur Spieleübersicht')}">← Arcade</a>
    <button class="btn small ghost game-mute" aria-label="${tr('Sound on/off', 'Ton an/aus')}">${sfx.muted ? '🔇' : '🔊'}</button></div>`;
  const shell = $('.game-shell', app);
  $('.game-mute', shell).onclick = (e) => { e.currentTarget.textContent = sfx.toggle() ? '🔇' : '🔊'; sfx.play('click'); };
  if (!webglOK()) { shell.innerHTML = `<div class="overlay"><div class="panel"><h2>${tr('WebGL unavailable', 'WebGL nicht verfügbar')}</h2><p>${tr('This game needs WebGL. Try a recent Chrome, Firefox, Safari or Edge.', 'Dieses Spiel braucht WebGL. Probier einen aktuellen Chrome, Firefox, Safari oder Edge.')}</p><a class="btn" href="#/play">${tr('Back', 'Zurück')}</a></div></div>`; return; }
  const loaders = { runner: () => import('./three/runner.js').then((m) => m.mountRunner), tower: () => import('./three/tower.js').then((m) => m.mountTower), defender: () => import('./three/defender.js').then((m) => m.mountDefender), journey: () => import('./three/journey.js').then((m) => m.mountJourney), builder: () => import('./three/builder.js').then((m) => m.mountBuilder), blocks: () => import('./three/subnetblocks.js').then((m) => m.mountSubnetBlocks), dnsdet: () => import('./three/dnsdetective.js').then((m) => m.mountDnsDetective), sniffer: () => import('./three/sniffer.js').then((m) => m.mountSniffer), racer: () => import('./three/racer.js').then((m) => m.mountRacer) };
  const mount = await loaders[id]();
  if (!document.body.contains(shell)) return; // navigated away while loading
  mount(shell);
}

/* ======================================================================
   LAB / TOOLKIT
   ====================================================================== */
export const TOOLS = [
  { id: 'terminal', name: 'Terminal', icon: '⌨️' },
  { id: 'subnet', name: tr('Subnet calculator', 'Subnetzrechner'), icon: '🧮' },
  { id: 'subnet-practice', name: tr('Subnet drills', 'Subnetz-Training'), icon: '🎯' },
  { id: 'bits', name: tr('Binary ↔ IP', 'Binär ↔ IP'), icon: '🔢' },
  { id: 'lpm', name: tr('Route lookup', 'Routensuche'), icon: '🧭' },
  { id: 'dijkstra', name: tr('Shortest paths', 'Kürzeste Wege'), icon: '🗺️' },
  { id: 'tcp', name: tr('TCP tracer', 'TCP-Tracer'), icon: '🤝' },
  { id: 'dns', name: tr('DNS resolver', 'DNS-Resolver'), icon: '📇' },
  { id: 'http', name: tr('HTTP client', 'HTTP-Client'), icon: '🌐' },
  { id: 'firewall', name: tr('Firewall rules', 'Firewall-Regeln'), icon: '🛡️' },
  { id: 'signal', name: tr('Line codes', 'Leitungscodes'), icon: '〰️' },
  { id: 'wifi', name: tr('Wi‑Fi planner', 'WLAN-Planer'), icon: '📶' },
  { id: 'loadbalancer', name: tr('Load balancer', 'Loadbalancer'), icon: '⚖️' },
  { id: 'ipv6', name: 'IPv6', icon: '6️⃣' },
  { id: 'vlan', name: 'VLAN / STP', icon: '🌳' },
  { id: 'vpn', name: 'VPN', icon: '🔐' },
  { id: 'email', name: tr('E-mail trace', 'E-Mail-Weg'), icon: '✉️' },
];
export function lab(app, tool) {
  const cur = TOOLS.find((t) => t.id === tool) || TOOLS[0];
  app.innerHTML = `<div class="wrap page-enter" style="padding-top:56px;padding-bottom:80px">
    <div class="eyebrow">${tr('Toolkit', 'Werkzeuge')}</div><h1 style="font-size:clamp(2.2rem,5vw,3.6rem)">${tr('The network toolkit', 'Der Netzwerk-Werkzeugkasten')}</h1>
    <p class="lead">${tr('Every lab from the course, standalone. Useful as a real calculator long after you finish.', 'Alle Labs aus dem Kurs einzeln. Auch nach dem Kurs als echter Rechner nützlich.')}</p>
    <div class="tool-tabs" style="margin-top:28px">${TOOLS.map((t) => `<a class="btn small ${t.id === cur.id ? '' : 'ghost'}" href="#/lab/${t.id}">${t.icon} ${t.name}</a>`).join('')}<a class="btn small ghost" href="#/glossary">📖 ${tr('Glossary', 'Glossar')}</a></div>
    <div data-widget="${cur.id}"></div>
  </div>${footer()}`;
  mountWidgets(app);
}

/* ======================================================================
   GLOSSARY
   ====================================================================== */
export function glossary(app) {
  const letters = [...new Set(GLOSSARY.map(([t]) => t[0].toUpperCase()))].sort();
  app.innerHTML = `<div class="wrap page-enter" style="padding-top:56px;padding-bottom:80px">
    <div class="eyebrow">${tr('Reference', 'Nachschlagen')}</div><h1 style="font-size:clamp(2.2rem,5vw,3.6rem)">${tr('Glossary', 'Glossar')}</h1>
    <p class="lead">${tr(`${GLOSSARY.length} terms, each linked to the lesson that explains it.`, `${GLOSSARY.length} Begriffe, jeweils mit der Lektion verlinkt, die sie erklärt.`)}</p>
    <div class="gloss-search"><input class="input" id="gq" placeholder="${tr('Search terms… (try “TTL” or “handshake”)', 'Begriffe suchen … (z. B. „TTL“ oder „Handshake“)')}" autocomplete="off"></div>
    <div class="gloss-letters">${letters.map((l) => `<button data-l="${l}">${l}</button>`).join('')}</div>
    <div class="gloss-grid" id="gg"></div>
  </div>${footer()}`;
  let letter = null;
  const render = () => {
    const q = $('#gq', app).value.trim().toLowerCase();
    const list = GLOSSARY.filter(([t, d]) => (!q || t.toLowerCase().includes(q) || d.toLowerCase().includes(q)) && (!letter || t[0].toUpperCase() === letter));
    $('#gg', app).innerHTML = list.map(([t, d, mod]) => {
      const m = moduleById(mod);
      return `<div class="card gloss-item"><h3>${esc(t)}</h3><p>${esc(d)}</p>${m ? `<a href="#/learn/${m.id}" style="font-size:.82rem;display:inline-block;margin-top:10px">${m.icon} ${esc(m.title)} →</a>` : ''}</div>`;
    }).join('') || `<p>${tr('No matches.', 'Keine Treffer.')}</p>`;
  };
  $('#gq', app).addEventListener('input', render);
  $$('.gloss-letters button', app).forEach((b) => b.addEventListener('click', () => {
    letter = letter === b.dataset.l ? null : b.dataset.l;
    $$('.gloss-letters button', app).forEach((x) => x.classList.toggle('on', x.dataset.l === letter));
    render();
  }));
  render();
  $('#gq', app).focus({ preventScroll: true });
}

/* ======================================================================
   CHALLENGE — timed mixed quiz
   ====================================================================== */
function opts4(right, cands, fallback) {
  const out = [String(right)];
  for (const c of [...cands, ...fallback]) { const v = String(c); if (out.length < 4 && !out.includes(v)) out.push(v); }
  return shuffle(out);
}
function generatedQuestions() {
  const qs = [];
  const ports = [['HTTPS', 443], ['SSH', 22], ['DNS', 53], ['HTTP', 80], [tr('SMTP submission', 'SMTP-Einlieferung'), 587], ['RDP', 3389]];
  const [name, port] = pick(ports);
  qs.push({ q: tr(`Which port does ${name} use by default?`, `Welchen Port nutzt ${name} standardmäßig?`), a: opts4(port, shuffle(ports.filter((x) => x[1] !== port)).map((x) => x[1]), []), why: tr(`${name} listens on ${port}.`, `${name} lauscht auf Port ${port}.`), right: String(port) });
  const p = rand(20, 30);
  const s = subnetInfo(((rand(1, 223) << 24) | (rand(0, 255) << 16) | (rand(0, 255) << 8) | rand(0, 255)) >>> 0, p);
  qs.push({ q: tr(`How many usable hosts are in a /${p}?`, `Wie viele nutzbare Hosts hat ein /${p}?`), a: opts4(s.hosts, [s.total, s.hosts * 2 + 2, s.hosts / 2 - 1, s.hosts - 1], [s.hosts + 1, s.total * 2, 1]), why: `2^(32−${p}) − 2 = ${s.hosts}.`, right: String(s.hosts) });
  const ip = intToIp(s.network + rand(1, Math.max(1, s.hosts)));
  qs.push({ q: tr(`What is the network address of ${ip}/${p}?`, `Wie lautet die Netzadresse von ${ip}/${p}?`), a: opts4(intToIp(s.network), [intToIp((s.network + s.total) >>> 0), intToIp(s.broadcast), intToIp(Math.max(0, s.network - s.total))], [intToIp((s.network + 2 * s.total) >>> 0), intToIp(s.network + 1)]), why: tr(`AND the address with the /${p} mask → ${intToIp(s.network)}.`, `Adresse UND /${p}-Maske → ${intToIp(s.network)}.`), right: intToIp(s.network) });
  return qs;
}
export function challenge(app) {
  const bank = [
    ...MODULES.flatMap((m) => m.quiz.map((q, qi) => ({ q: q.q, a: q.a, right: q.a[q.c], why: q.why, mod: m, card: `q:${m.id}:${qi}` }))),
    ...generatedQuestions(), ...generatedQuestions(),
  ];
  const qs = shuffle(bank).slice(0, 12).map((q) => ({ ...q, a: shuffle(q.a) }));
  let i = 0, score = 0, correct = 0, timeLeft = 15, streak = 0, state = 'intro';
  const PER = 15;
  app.innerHTML = `<div class="wrap page-enter" style="padding-top:56px;padding-bottom:80px;max-width:820px">
    <div class="eyebrow">⚡ Challenge</div><h1 style="font-size:clamp(2.2rem,5vw,3.6rem)">${tr('12 questions. 15 seconds each.', '12 Fragen. 15 Sekunden pro Frage.')}</h1>
    <p class="lead">${tr('Questions from every module plus freshly generated subnetting and port puzzles. Faster answers score more; streaks multiply.', 'Fragen aus allen Lektionen plus frisch erzeugte Subnetz- und Port-Rätsel. Schnelle Antworten bringen mehr Punkte, Serien multiplizieren.')}</p>
    <div class="card" id="ch" style="margin-top:28px;padding:clamp(20px,4vw,36px)"></div>
  </div>${footer()}`;
  const box = $('#ch', app);
  const best = store.best('challenge');
  box.innerHTML = `<div style="text-align:center"><div style="font-size:3rem">⚡</div><h2>${tr('Ready?', 'Bereit?')}</h2><p>${best ? `${tr('Your best score', 'Dein Rekord')}: <b style="color:var(--mint)">${best}</b>` : tr('Set your first high score.', 'Stell deinen ersten Rekord auf.')}</p><button class="btn" id="ch-go">${tr('Start the clock', 'Uhr starten')}</button></div>`;
  $('#ch-go', box).onclick = () => { state = 'q'; show(); };

  function show() {
    const q = qs[i];
    timeLeft = PER;
    box.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px" class="mono"><small style="color:var(--muted)">${tr('QUESTION', 'FRAGE')} ${i + 1}/${qs.length}${q.mod ? ` · ${q.mod.icon} ${esc(q.mod.title)}` : ` · 🎲 ${tr('generated', 'generiert')}`}</small><small>${tr('score', 'Punkte')} <b style="color:var(--mint)">${score}</b>${streak > 1 ? ` · 🔥 ×${Math.min(streak, 4)}` : ''}</small></div>
      <div class="progress-bar timer-bar" style="margin-bottom:22px"><div id="ch-t" style="width:100%"></div></div>
      <div class="challenge-q">${esc(q.q)}</div>
      <div class="quiz-opts">${q.a.map((a) => `<button class="quiz-opt" data-a="${esc(a)}">${esc(a)}</button>`).join('')}</div><div id="ch-x"></div>`;
    $$('.quiz-opt', box).forEach((b) => (b.onclick = () => answer(b.dataset.a)));
    state = 'q';
  }
  function answer(a) {
    if (state !== 'q') return;
    state = 'a';
    const q = qs[i];
    const ok = a === String(q.right);
    if (ok) { streak++; correct++; score += Math.round((50 + timeLeft * 10) * Math.min(streak, 4)); } else { streak = 0; if (q.card) srs.flag(q.card); }
    $$('.quiz-opt', box).forEach((b) => { b.disabled = true; if (b.dataset.a === String(q.right)) b.classList.add('right'); else if (b.dataset.a === a) b.classList.add('wrong'); });
    $('#ch-x', box).innerHTML = `<div class="quiz-explain">${a === null ? tr('⏱ Time’s up. ', '⏱ Zeit abgelaufen. ') : ok ? '✓ ' : '✗ '}${esc(q.why)}</div><div class="btn-row" style="margin-top:16px"><button class="btn small" id="ch-n">${i < qs.length - 1 ? tr('Next →', 'Weiter →') : tr('See results', 'Ergebnis ansehen')}</button></div>`;
    $('#ch-n', box).onclick = () => { i++; i < qs.length ? show() : finish(); };
  }
  function finish() {
    state = 'done';
    const isBest = store.setBest('challenge', score);
    store.award('challenge-done', 20, tr('Challenge complete', 'Challenge geschafft'));
    if (correct >= 10) store.award('challenge-10', 40, tr('Network wizard (10+ correct)', 'Netzwerk-Magier (10+ richtig)'));
    const rank = correct >= 11 ? ['🧙', tr('Network wizard', 'Netzwerk-Magier')] : correct >= 8 ? ['🛰', tr('Backbone engineer', 'Backbone-Ingenieur')] : correct >= 5 ? ['📡', tr('Router apprentice', 'Router-Azubi')] : ['🔌', tr('Packet in training', 'Paket in Ausbildung')];
    box.innerHTML = `<div style="text-align:center"><div style="font-size:3.4rem">${rank[0]}</div><h2>${rank[1]}</h2><div class="big-score">${score}</div><p>${correct}/${qs.length} ${tr('correct', 'richtig')}${isBest ? tr(' · 🏆 new best!', ' · 🏆 neuer Rekord!') : ` · ${tr('best', 'Rekord')} ${store.best('challenge')}`}</p><p style="font-size:.9rem">${correct < qs.length ? tr('Missed questions were added to your <a href="#/review">flashcards</a>.', 'Falsche Antworten sind jetzt in deinen <a href="#/review">Karteikarten</a>.') : ''}</p><div class="btn-row" style="justify-content:center"><button class="btn" id="ch-again">${tr('Try again', 'Noch mal')}</button><a class="btn ghost" href="#/learn">${tr('Back to lessons', 'Zurück zu den Lektionen')}</a></div></div>`;
    $('#ch-again', box).onclick = () => challenge(app);
  }
  loop((dt) => {
    if (state !== 'q') return;
    timeLeft -= dt;
    const bar = $('#ch-t', box);
    if (bar) bar.style.width = Math.max(0, (timeLeft / PER) * 100) + '%';
    if (timeLeft <= 0) answer(null);
  });
}

/* ======================================================================
   TODAY (daily goal + streak) and PRACTICE (short sessions with hearts)
   ====================================================================== */
export const GOALS = [10, 30, 50, 100];
/** Daily goal ring, streak and the things worth doing today. */
export function todayHTML() {
  const st = store.get(), xp = todayXP(), done = xp >= st.goal, streak = store.streak();
  const { next } = currentCourse();
  const due = srs.dueIds().length;
  const C = 2 * Math.PI * 34;
  return `<div class="card today">
    <div class="today-ring" title="${xp}/${st.goal} XP"><svg viewBox="0 0 80 80" width="88" height="88"><circle cx="40" cy="40" r="34" class="ring-bg" stroke-width="7"/><circle cx="40" cy="40" r="34" class="ring-fg" stroke-width="7" style="stroke-dasharray:${C};stroke-dashoffset:${C * (1 - Math.min(1, xp / st.goal))};${done ? 'stroke:var(--yellow)' : ''}"/></svg><b>${done ? '✓' : `${xp}<small>/${st.goal}</small>`}</b></div>
    ${isBoost() ? `<div class="boost-tag">⚡ ${tr('Double XP weekend', 'Doppel-XP-Wochenende')}</div>` : ''}
    <div class="today-text">
      <div class="eyebrow">${tr('Today', 'Heute')}</div>
      <h3>${done ? tr('Daily goal reached!', 'Tagesziel erreicht!') : tr(`${st.goal - xp} XP to your daily goal`, `Noch ${st.goal - xp} XP bis zum Tagesziel`)}</h3>
      <p>${streak ? `🔥 <b>${streak}</b> ${tr('day streak', streak === 1 ? 'Tag in Folge' : 'Tage in Folge')}${xp ? '' : tr(' — learn something today to keep it', ' – lerne heute etwas, um sie zu halten')}` : tr('Learn something today to start a streak 🔥', 'Lerne heute etwas, um eine Serie zu starten 🔥')}</p>
    </div>
    <div class="today-actions">
      <a class="btn" href="#/practice">⚡ ${tr('Quick practice', 'Schnelltraining')}</a>
      ${next ? `<a class="btn ghost" href="#/learn/${next.id}">${next.icon} ${tr('Next lesson', 'Nächste Lektion')}</a>` : ''}
      ${due ? `<a class="btn ghost" href="#/review">🗂 ${due} ${tr(due === 1 ? 'card due' : 'cards due', due === 1 ? 'Karte fällig' : 'Karten fällig')}</a>` : ''}
    </div>
  </div>`;
}

export function train(app) {
  const due = srs.dueIds().length;
  const tile = (href, icon, title, text, extra = '') => `<a class="card hover train-tile" href="${href}"><span class="tt-ico">${icon}</span><div><h3>${title}</h3><p>${text}</p>${extra}</div></a>`;
  app.innerHTML = `<div class="wrap page-enter" style="padding-top:40px;padding-bottom:80px;max-width:860px">
    <div class="eyebrow">${tr('Practice', 'Üben')}</div><h1 style="font-size:clamp(2.2rem,5vw,3.4rem)">${tr('Keep it in your head', 'Damit es hängen bleibt')}</h1>
    ${todayHTML()}
    <div class="grid train-grid">
      ${tile('#/practice', '⚡', tr('Quick practice', 'Schnelltraining'), tr('10 questions, 3 lives. Your weak spots come first, mistakes come back.', '10 Fragen, 3 Leben. Deine Schwächen zuerst, Fehler kommen wieder.'))}
      ${tile('#/review', '🗂', tr('Flashcards', 'Karteikarten'), tr('Spaced repetition: every mistake from quizzes and games ends up here.', 'Verteiltes Wiederholen: Jeder Fehler aus Quiz und Spielen landet hier.'), due ? `<span class="tag orange">${due} ${tr('due now', 'jetzt fällig')}</span>` : `<span class="tag mint">${tr('all caught up', 'alles erledigt')}</span>`)}
      ${tile('#/challenge', '⏱', 'Challenge', tr('12 questions against the clock. Streaks multiply your score.', '12 Fragen gegen die Uhr. Serien vervielfachen die Punkte.'), store.best('challenge') ? `<span class="tag violet">${tr('best', 'Rekord')} ${store.best('challenge')}</span>` : '')}
      ${tile('#/leaderboard', '🏆', tr('Leaderboard', 'Bestenliste'), tr('Weekly leagues from Bronze to Diamond: the best move up every Sunday.', 'Wöchentliche Ligen von Bronze bis Diamant: Die Besten steigen jeden Sonntag auf.'))}
      ${tile('#/exam', '🎓', tr('Final exam', 'Abschlussprüfung'), tr(`${EXAM_N} questions from every lesson in ${EXAM_MIN} minutes. Results only at the end.`, `${EXAM_N} Fragen aus allen Lektionen in ${EXAM_MIN} Minuten. Ergebnis erst am Ende.`), store.get().exams.length ? `<span class="tag ${has('exam-pass') ? 'mint' : 'orange'}">${tr('best', 'Bestes')} ${Math.max(...store.get().exams.map((x) => pct(x.score, x.total)))} %</span>` : '')}
    </div>
    <div id="train-duels"></div>
    <h2 style="margin-top:44px">${tr('Checkpoints', 'Abschnittstests')}</h2>
    <div class="grid train-grid">${LEVELS.map((lv) => tile(`#/practice/${lv.id}`, store.get().awarded[`checkpoint-${lv.id}`] ? '🏆' : '🎯', lv.name, lv.blurb)).join('')}</div>
  </div>${footer()}`;
  duelList($('#train-duels', app));
}

const HEARTS = 3, SESSION = 10;
export function practice(app, track) {
  const st = store.get();
  const done = MODULES.filter((m) => store.isDone(m.id));
  const mods = track ? MODULES.filter((m) => m.level === track) : done.length ? done : MODULES.slice(0, 1);
  if (!mods.length) return notFound(app);
  const all = mods.flatMap((m) => m.quiz.map((q, qi) => ({ q: q.q, a: q.a, right: q.a[q.c], why: q.why, mod: m, card: `q:${m.id}:${qi}` })));
  // weak spots first: questions whose flashcard sits in a low Leitner box
  const weak = shuffle(all.filter((q) => (st.cards[q.card]?.box || 9) <= 2)).slice(0, 4);
  const rest = shuffle(all.filter((q) => !weak.includes(q)));
  // ~40 % of a session are typed, matching and ordering exercises for the same lessons
  const exercises = exercisesFor(mods.map((m) => m.id), Math.round(SESSION * 0.4)).map((e) => ({ ...e, mod: moduleById(e.mod) }));
  const choice = [...weak, ...rest, ...generatedQuestions()].slice(0, SESSION - exercises.length).map((q) => ({ ...q, kind: 'choice', a: shuffle(q.a) }));
  const queue = [...choice.slice(0, weak.length), ...shuffle([...choice.slice(weak.length), ...exercises])];
  const total = queue.length;
  let hearts = HEARTS, solved = 0, correct = 0, combo = 0, bestCombo = 0, cur = null, state = 'q';
  const retried = new Set();

  app.innerHTML = `<div class="wrap page-enter" style="padding-top:28px;padding-bottom:80px;max-width:760px">
    <div class="practice-top"><a href="#/" class="icon-btn" aria-label="${tr('Quit practice', 'Training beenden')}">✕</a><div class="progress-bar" style="flex:1;height:12px"><div id="pr-bar" style="width:0%"></div></div><span id="pr-hearts" aria-label="${tr('Lives', 'Leben')}"></span></div>
    <div id="pr" style="margin-top:28px"></div>
  </div>`;
  const box = $('#pr', app);
  const hud = () => {
    $('#pr-bar', app).style.width = `${(solved / total) * 100}%`;
    $('#pr-hearts', app).innerHTML = '❤️'.repeat(hearts) + '<span style="opacity:.3">🖤</span>'.repeat(HEARTS - hearts);
  };
  function show() {
    cur = queue.shift(); state = 'q'; hud();
    box.innerHTML = `<small class="mono" style="color:var(--muted)">${retried.has(cur) ? `🔁 ${tr('Try this one again', 'Diese noch mal')}` : cur.mod ? `${cur.mod.icon} ${esc(cur.mod.title)}` : `🎲 ${tr('generated', 'generiert')}`}${combo >= 3 ? ` · <span style="color:var(--yellow)">🔥 ${combo} ${tr('in a row', 'in Folge')}</span>` : ''}</small>
      <div class="challenge-q" style="margin-top:10px">${esc(cur.q)}</div>
      <div id="pr-body"></div>
      <div id="pr-x"></div>`;
    ({ choice: showChoice, type: showType, match: showMatch, order: showOrder })[cur.kind]($('#pr-body', box));
  }
  function showChoice(el) {
    el.innerHTML = `<div class="quiz-opts">${cur.a.map((a, i) => `<button class="quiz-opt" data-a="${esc(a)}"><kbd>${i + 1}</kbd> ${esc(a)}</button>`).join('')}</div>`;
    $$('.quiz-opt', el).forEach((b) => (b.onclick = () => {
      if (state !== 'q') return;
      const a = b.dataset.a;
      $$('.quiz-opt', el).forEach((x) => { x.disabled = true; if (x.dataset.a === String(cur.right)) x.classList.add('right'); else if (x.dataset.a === a) x.classList.add('wrong'); });
      result(a === String(cur.right));
    }));
  }
  function showType(el) {
    el.innerHTML = `<form class="pr-type"><input class="input" id="pr-in" placeholder="${esc(cur.hint || '')}" autocomplete="off" autocapitalize="off" spellcheck="false" inputmode="${/^\d+$/.test(cur.right) ? 'numeric' : 'text'}" aria-label="${tr('Your answer', 'Deine Antwort')}"><button class="btn">${tr('Check', 'Prüfen')}</button></form>`;
    const input = $('#pr-in', el);
    input.focus({ preventScroll: true });
    $('form', el).onsubmit = (e) => {
      e.preventDefault();
      if (state !== 'q' || !input.value.trim()) return;
      const ok = checkTyped(cur, input.value);
      input.disabled = true; input.classList.add(ok ? 'good' : 'bad');
      result(ok);
    };
  }
  // tap a left item, then its partner on the right; a wrong pair flashes red and counts as a mistake
  function showMatch(el) {
    const rights = shuffle(cur.pairs.map(([, r], i) => [r, i]));
    el.innerHTML = `<div class="pr-match"><div>${cur.pairs.map(([l], i) => `<button class="quiz-opt" data-l="${i}">${esc(l)}</button>`).join('')}</div><div>${rights.map(([r, i]) => `<button class="quiz-opt" data-r="${i}">${esc(r)}</button>`).join('')}</div></div>`;
    let sel = null, left = cur.pairs.length, misses = 0;
    $$('[data-l]', el).forEach((b) => (b.onclick = () => { if (state !== 'q') return; $$('[data-l]', el).forEach((x) => x.classList.remove('sel')); sel = b; b.classList.add('sel'); }));
    $$('[data-r]', el).forEach((b) => (b.onclick = () => {
      if (state !== 'q' || !sel) return;
      if (sel.dataset.l === b.dataset.r) {
        [sel, b].forEach((x) => { x.classList.remove('sel'); x.classList.add('right'); x.disabled = true; });
        sel = null; sfx.play('click');
        if (!--left) result(misses === 0);
      } else {
        misses++; sfx.play('bad');
        b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 500);
      }
    }));
  }
  // tap the steps in order; tap a placed step to put it back
  function showOrder(el) {
    let pool = shuffle(cur.steps.map((t, i) => ({ t, i })));
    if (pool.every((x, k) => x.i === k)) pool.reverse(); // never start already solved
    const line = [];
    const draw = () => {
      el.innerHTML = `<div class="pr-line">${line.length ? line.map((x, k) => `<button class="chip on" data-k="${k}">${k + 1}. ${esc(x.t)}</button>`).join('') : `<span style="color:var(--muted)">${tr('Tap the steps in the right order', 'Tippe die Schritte in der richtigen Reihenfolge an')}</span>`}</div>
        <div class="pr-pool">${pool.map((x, k) => `<button class="chip" data-p="${k}">${esc(x.t)}</button>`).join('')}</div>
        <button class="btn" id="pr-check" ${pool.length ? 'disabled' : ''}>${tr('Check', 'Prüfen')}</button>`;
      $$('[data-p]', el).forEach((b) => (b.onclick = () => { if (state !== 'q') return; line.push(...pool.splice(+b.dataset.p, 1)); draw(); }));
      $$('[data-k]', el).forEach((b) => (b.onclick = () => { if (state !== 'q') return; pool.push(...line.splice(+b.dataset.k, 1)); draw(); }));
      $('#pr-check', el).onclick = () => {
        if (state !== 'q') return;
        const ok = line.every((x, k) => x.i === k);
        $$('.chip', el).forEach((c) => (c.disabled = true));
        $$('[data-k]', el).forEach((c, k) => c.classList.add(line[k].i === k ? 'right' : 'wrong'));
        $('#pr-check', el).remove();
        result(ok);
      };
    };
    draw();
  }
  const solution = () => solutionOf(cur);
  function result(ok) {
    if (state !== 'q') return;
    state = 'a';
    if (ok) { solved++; correct++; combo++; bestCombo = Math.max(bestCombo, combo); sfx.play('ok'); }
    else {
      hearts--; combo = 0; sfx.play('bad');
      if (cur.card) srs.flag(cur.card);
      if (!retried.has(cur)) { retried.add(cur); queue.push(cur); } else solved++; // a mistake comes back once, at the end
    }
    hud();
    const last = hearts <= 0 || !queue.length;
    $('#pr-x', box).innerHTML = `<div class="practice-feedback ${ok ? 'ok' : 'bad'}"><b>${ok ? pick([tr('Correct!', 'Richtig!'), tr('Nice routing!', 'Sauber geroutet!'), tr('Packet delivered!', 'Paket zugestellt!'), 'ACK ✓']) : tr('Not quite.', 'Nicht ganz.')}</b>
      ${ok ? '' : `<div>${tr('Answer', 'Lösung')}: <b>${esc(solution())}</b></div>`}<div class="quiz-explain" style="margin-top:8px">${esc(cur.why)}</div>
      <button class="btn" id="pr-next" style="margin-top:14px">${last ? tr('Finish', 'Abschließen') : tr('Continue', 'Weiter')}</button></div>`;
    $('#pr-next', box).onclick = () => (last ? finish() : show());
    $('#pr-next', box).focus({ preventScroll: true });
    $('#pr-x', box).scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  function finish() {
    state = 'done';
    const survived = hearts > 0, perfect = survived && correct === total && !retried.size;
    const xp = correct * 2 + (survived ? 10 : 0) + (perfect ? 5 : 0);
    hud();
    if (survived) $('#pr-bar', app).style.width = '100%';
    if (xp) store.addXP(xp, tr('Practice', 'Training'));
    if (perfect) store.award('practice-perfect', 20, tr('Flawless practice', 'Fehlerfreies Training'));
    if (track && survived) store.award(`checkpoint-${track}`, 30, tr('Checkpoint passed', 'Abschnittstest bestanden'));
    sfx.play(survived ? 'win' : 'bad');
    box.innerHTML = `<div style="text-align:center">
      <div style="font-size:3.4rem">${perfect ? '🏆' : survived ? '📦' : '💥'}</div>
      <h2>${perfect ? tr('Flawless!', 'Fehlerfrei!') : survived ? tr('Session complete', 'Training geschafft') : tr('Out of lives — packet lost', 'Keine Leben mehr – Paket verloren')}</h2>
      <div class="practice-stats"><div class="card"><small class="mono">XP</small><b style="color:var(--violet)">+${xp}</b></div><div class="card"><small class="mono">${tr('CORRECT', 'RICHTIG')}</small><b style="color:var(--mint)">${correct}/${total}</b></div><div class="card"><small class="mono">${tr('BEST RUN', 'BESTE SERIE')}</small><b style="color:var(--yellow)">${bestCombo}</b></div></div>
      ${retried.size ? `<p style="color:var(--muted)">${tr('Your mistakes were added to your flashcards.', 'Deine Fehler wurden zu deinen Karteikarten hinzugefügt.')}</p>` : ''}
      <div class="btn-row" style="justify-content:center;margin-bottom:28px"><button class="btn" id="pr-again">${tr('Practice again', 'Noch eine Runde')}</button><a class="btn ghost" href="#/">${tr('Done', 'Fertig')}</a></div>
    </div>${todayHTML()}`;
    $('#pr-again', box).onclick = () => practice(app, track);
  }
  const onKey = (e) => {
    if (state === 'q' && cur.kind === 'choice' && e.key >= '1' && e.key <= '4') { const b = $$('.quiz-opt', box)[+e.key - 1]; if (b) b.click(); }
  };
  window.addEventListener('keydown', onKey);
  onCleanup(() => window.removeEventListener('keydown', onKey));
  show();
}

const solutionOf = (q) => ({ match: () => q.pairs.map(([l, r]) => `${l} → ${r}`).join(' · '), order: () => q.steps.join(' → ') }[q.kind]?.() ?? String(q.right));

/* ======================================================================
   EXAM — 40 mixed questions from every lesson, 45 minutes, graded at the end
   ====================================================================== */
const EXAM_N = 40, EXAM_MIN = 45, EXAM_PASS = 0.7;
const pct = (a, b) => Math.round((a / b) * 100);
export function exam(app) {
  const exercises = exercisesFor(MODULES.map((m) => m.id), EXERCISE_COUNT).map((e) => ({ ...e, mod: moduleById(e.mod) }));
  const choice = shuffle(MODULES.flatMap((m) => m.quiz.map((q, qi) => ({ q: q.q, a: shuffle(q.a), right: q.a[q.c], why: q.why, mod: m, card: `q:${m.id}:${qi}`, kind: 'choice' }))));
  const qs = shuffle([...choice.slice(0, EXAM_N - exercises.length), ...exercises]);
  const answers = [], past = store.get().exams;
  let i = 0, started = 0, timer = 0, ans = null;

  app.innerHTML = `<div class="wrap page-enter" style="padding-top:40px;padding-bottom:80px;max-width:780px">
    <div class="eyebrow">🎓 ${tr('Exam', 'Prüfung')}</div>
    <div id="ex"></div>
  </div>${footer()}`;
  const box = $('#ex', app);
  onCleanup(() => clearInterval(timer));
  const best = past.length ? Math.max(...past.map((e) => pct(e.score, e.total))) : 0;
  box.innerHTML = `<h1 style="font-size:clamp(2.2rem,5vw,3.4rem)">${tr('Final exam', 'Abschlussprüfung')}</h1>
    <p class="lead">${tr(`${qs.length} questions from every lesson, ${EXAM_MIN} minutes. You only see what was right at the end, like a real exam.`, `${qs.length} Fragen aus allen Lektionen, ${EXAM_MIN} Minuten. Was richtig war, siehst du erst am Ende – wie in einer echten Prüfung.`)}</p>
    <ul class="exam-rules">
      <li>${tr(`Pass with ${EXAM_PASS * 100} % or more.`, `Bestanden ab ${EXAM_PASS * 100} %.`)}</li>
      <li>${tr('No going back: answer, or skip with “Next”.', 'Kein Zurück: antworten oder mit „Weiter“ überspringen.')}</li>
      <li>${tr('Leaving this page ends the exam without a result.', 'Wer die Seite verlässt, bricht die Prüfung ohne Ergebnis ab.')}</li>
      <li>${tr('Mistakes go to your flashcards.', 'Fehler landen in deinen Karteikarten.')}</li>
    </ul>
    ${best ? `<p>${tr('Your best', 'Dein bestes Ergebnis')}: <b style="color:var(--mint)">${best} %</b></p>` : ''}
    <button class="btn" id="ex-go">${tr('Start exam', 'Prüfung starten')}</button>`;
  $('#ex-go', box).onclick = () => {
    started = Date.now();
    timer = setInterval(tick, 1000);
    show();
  };

  function tick() {
    const left = Math.max(0, EXAM_MIN * 60 - Math.floor((Date.now() - started) / 1000));
    const t = $('#ex-time', box);
    if (t) { t.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`; t.classList.toggle('low', left < 300); }
    if (!left) finish();
  }
  function show() {
    const q = qs[i];
    ans = null;
    box.innerHTML = `<div class="exam-top mono"><span>${tr('QUESTION', 'FRAGE')} ${i + 1}/${qs.length}</span><span>⏱ <b id="ex-time"></b></span><button class="btn small ghost" id="ex-end">${tr('Hand in', 'Abgeben')}</button></div>
      <div class="progress-bar" style="margin:10px 0 24px"><div style="width:${(i / qs.length) * 100}%"></div></div>
      <small class="mono" style="color:var(--muted)">${q.mod.icon} ${esc(q.mod.title)}</small>
      <div class="challenge-q" style="margin-top:10px">${esc(q.q)}</div>
      <div id="ex-body"></div>
      <div class="btn-row" style="margin-top:22px"><button class="btn" id="ex-next">${i < qs.length - 1 ? tr('Next →', 'Weiter →') : tr('Hand in', 'Abgeben')}</button></div>`;
    tick();
    const el = $('#ex-body', box);
    if (q.kind === 'choice') {
      el.innerHTML = `<div class="quiz-opts">${q.a.map((a) => `<button class="quiz-opt" data-a="${esc(a)}">${esc(a)}</button>`).join('')}</div>`;
      $$('.quiz-opt', el).forEach((b) => (b.onclick = () => { $$('.quiz-opt', el).forEach((x) => x.classList.toggle('sel', x === b)); ans = b.dataset.a; }));
    } else if (q.kind === 'type') {
      el.innerHTML = `<form class="pr-type"><input class="input" id="ex-in" placeholder="${esc(q.hint || '')}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${tr('Your answer', 'Deine Antwort')}"></form>`;
      const input = $('#ex-in', el);
      input.oninput = () => (ans = input.value.trim() || null);
      $('form', el).onsubmit = (e) => { e.preventDefault(); next(); };
      input.focus({ preventScroll: true });
    } else if (q.kind === 'match') {
      // one dropdown per left item; the answer is the picked right-item index for each
      const rights = shuffle(q.pairs.map(([, r], k) => [r, k]));
      el.innerHTML = `<div class="exam-match">${q.pairs.map(([l], k) => `<label><span>${esc(l)}</span><select class="input" data-k="${k}"><option value="">—</option>${rights.map(([r, ri]) => `<option value="${ri}">${esc(r)}</option>`).join('')}</select></label>`).join('')}</div>`;
      const sels = $$('select', el);
      sels.forEach((s) => (s.onchange = () => { const v = sels.map((x) => x.value); ans = v.includes('') ? null : v.map(Number); }));
    } else {
      let pool = shuffle(q.steps.map((t, k) => ({ t, k })));
      if (pool.every((x, k) => x.k === k)) pool.reverse();
      const line = [];
      const draw = () => {
        el.innerHTML = `<div class="pr-line">${line.length ? line.map((x, k) => `<button class="chip on" data-k="${k}">${k + 1}. ${esc(x.t)}</button>`).join('') : `<span style="color:var(--muted)">${tr('Tap the steps in the right order', 'Tippe die Schritte in der richtigen Reihenfolge an')}</span>`}</div>
          <div class="pr-pool">${pool.map((x, k) => `<button class="chip" data-p="${k}">${esc(x.t)}</button>`).join('')}</div>`;
        $$('[data-p]', el).forEach((b) => (b.onclick = () => { line.push(...pool.splice(+b.dataset.p, 1)); draw(); }));
        $$('[data-k]', el).forEach((b) => (b.onclick = () => { pool.push(...line.splice(+b.dataset.k, 1)); draw(); }));
        ans = pool.length ? null : line.map((x) => x.k);
      };
      draw();
    }
    const next = () => { answers[i] = ans; i++; i < qs.length ? show() : finish(); };
    $('#ex-next', box).onclick = next;
    $('#ex-end', box).onclick = () => { if (confirm(tr('Hand in now? Unanswered questions count as wrong.', 'Jetzt abgeben? Unbeantwortete Fragen zählen als falsch.'))) finish(); };
  }
  function finish() {
    clearInterval(timer);
    if (i < qs.length) answers[i] = ans; // handed in early or time ran out
    const secs = Math.round((Date.now() - started) / 1000);
    const res = qs.map((q, k) => ({ q, ans: answers[k], ok: checkAnswer(q, answers[k]) }));
    const score = res.filter((r) => r.ok).length, passed = score / qs.length >= EXAM_PASS;
    const st = store.get();
    st.exams = [...st.exams, { t: Date.now(), score, total: qs.length, secs }].slice(-20);
    res.forEach((r) => { if (!r.ok && r.q.card) srs.flag(r.q.card); });
    if (score) store.addXP(score, tr('Exam', 'Prüfung')); else store.save();
    if (passed) store.award('exam-pass', 50, tr('Exam passed', 'Prüfung bestanden'));
    sfx.play(passed ? 'win' : 'bad');
    const bySection = LEVELS.map((lv) => { const rs = res.filter((r) => r.q.mod.level === lv.id); return { lv, n: rs.length, ok: rs.filter((r) => r.ok).length }; }).filter((s) => s.n);
    const weakMods = [...new Set(res.filter((r) => !r.ok).map((r) => r.q.mod))];
    const wrong = res.filter((r) => !r.ok);
    box.innerHTML = `<div style="text-align:center">
        <div style="font-size:3.4rem">${passed ? '🎓' : '📚'}</div>
        <h1>${passed ? tr('Passed!', 'Bestanden!') : tr('Not passed yet', 'Noch nicht bestanden')}</h1>
        <div class="big-score" style="color:${passed ? 'var(--mint)' : 'var(--orange)'}">${pct(score, qs.length)} %</div>
        <p>${score}/${qs.length} ${tr('correct', 'richtig')} · ${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')} min · ${tr('pass mark', 'Bestehensgrenze')} ${EXAM_PASS * 100} %</p>
      </div>
      <h2 style="margin-top:32px">${tr('By section', 'Nach Abschnitt')}</h2>
      <div class="card exam-sections">${bySection.map((s) => `<div><span>${esc(s.lv.name)}</span><div class="progress-bar"><div style="width:${pct(s.ok, s.n)}%;${s.ok / s.n < EXAM_PASS ? 'background:var(--orange)' : ''}"></div></div><b class="mono">${s.ok}/${s.n}</b></div>`).join('')}</div>
      ${weakMods.length ? `<h2 style="margin-top:32px">${tr('Worth repeating', 'Das solltest du wiederholen')}</h2>
      <div class="exam-weak">${weakMods.map((m) => `<a class="chip" href="#/learn/${m.id}">${m.icon} ${esc(m.title)}</a>`).join('')}</div>` : ''}
      ${wrong.length ? `<details class="card exam-wrong" style="margin-top:24px"><summary>${tr(`Show the ${wrong.length} mistakes`, `Die ${wrong.length} Fehler ansehen`)}</summary>${wrong.map((r) => `<div class="exam-miss"><b>${esc(r.q.q)}</b>
        ${r.ans != null && (r.q.kind === 'choice' || r.q.kind === 'type') ? `<div style="color:var(--danger)">✗ ${esc(r.ans)}</div>` : r.ans == null ? `<div style="color:var(--muted)">${tr('not answered', 'nicht beantwortet')}</div>` : ''}
        <div style="color:var(--mint)">✓ ${esc(solutionOf(r.q))}</div><small style="color:var(--text-dim)">${esc(r.q.why)}</small></div>`).join('')}</details>` : ''}
      <div class="btn-row" style="justify-content:center;margin-top:28px"><button class="btn" id="ex-again">${tr('New exam', 'Neue Prüfung')}</button><a class="btn ghost" href="#/train">${tr('Back to practice', 'Zurück zum Üben')}</a></div>`;
    $('#ex-again', box).onclick = () => exam(app);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
}

/* ======================================================================
   LEADERBOARD — weekly XP, leagues (promotion/relegation by rotate_leagues() in supabase/schema.sql)
   ====================================================================== */
export const LEAGUES = [['🥉', 'Bronze'], ['🥈', tr('Silver', 'Silber')], ['🥇', 'Gold'], ['🔷', tr('Sapphire', 'Saphir')], ['♦️', tr('Ruby', 'Rubin')], ['💎', tr('Diamond', 'Diamant')]];
const UP = 0.2; // share that moves up / down each week (same as the SQL)
/** Someone else's avatar (from a profiles row), with their frame. */
const avaOf = (r, cls = '') => `<span class="ava ${cls} ${/^[a-z]+$/.test(r.frame || '') ? `f-${r.frame}` : ''}">${r.avatar_url ? `<img src="${esc(r.avatar_url)}" alt="" referrerpolicy="no-referrer">` : esc((r.display_name || '?')[0].toUpperCase())}</span>`;
export async function leaderboard(app, tab = '') {
  const all = tab === 'all', friends = tab === 'friends';
  const user = acct.currentUser(), st = store.get();
  app.innerHTML = `<div class="wrap page-enter" style="padding-top:40px;padding-bottom:80px;max-width:760px">
    <div class="eyebrow">🏆 ${tr('Leaderboard', 'Bestenliste')}</div><div id="lb"><p style="color:var(--muted)">…</p></div>
  </div>${footer()}`;
  const box = $('#lb', app);
  if (!acct.enabled) { box.innerHTML = `<h1>${tr('Leaderboard', 'Bestenliste')}</h1><p>${tr('This copy of PacketCraft has no accounts configured.', 'Für diese PacketCraft-Version sind keine Konten eingerichtet.')}</p>`; return; }
  const me = user ? await acct.myLeague() : null;
  const league = me?.league ?? 0, showAll = all || friends || !user;
  if (me && league > (st.bestLeague || 0)) { st.bestLeague = league; store.save(); } // unlocks league frames
  const { rows, error } = friends && user ? await acct.friendsBoard() : await acct.board(all || !user ? null : league);
  if (!box.isConnected) return; // navigated away while loading
  if (error) { box.innerHTML = `<h1>${tr('Leaderboard', 'Bestenliste')}</h1><p style="color:var(--muted)">${tr('The leaderboard isn’t set up yet.', 'Die Bestenliste ist noch nicht eingerichtet.')}</p>`; return; }
  // own row with the freshest local XP (the cloud copy lags a moment behind)
  const mine = user && rows.find((r) => r.user_id === user.id);
  if (mine) { mine.week_xp = Math.max(mine.week_xp, weekXP(st.days)); rows.sort((a, b) => b.week_xp - a.week_xp); }
  const n = rows.length, up = Math.max(1, Math.floor(n * UP)), down = n >= 5 ? Math.floor(n * UP) : 0;
  const left = 6 - ((new Date().getDay() + 6) % 7);
  box.innerHTML = `<div class="card lb-head">
      <div class="lb-badge">${showAll && !user ? '🏆' : LEAGUES[league][0]}</div>
      <div>
        <h1>${user ? `${tr('League', 'Liga')} ${LEAGUES[league][1]}` : tr('This week', 'Diese Woche')}</h1>
        <p>${tr(`Earn XP this week. Every Sunday night the top ${UP * 100} % of each league move up, the bottom ${UP * 100} % move down.`, `Sammle diese Woche XP. Jeden Sonntagabend steigen die besten ${UP * 100} % jeder Liga auf, die letzten ${UP * 100} % ab.`)}
          <b>${left ? tr(`${left} day${left > 1 ? 's' : ''} left`, `Noch ${left} ${left > 1 ? 'Tage' : 'Tag'}`) : tr('Ends tonight', 'Endet heute Abend')}</b></p>
        ${me?.last_result ? `<p class="lb-last ${me.last_result > 0 ? 'up' : 'down'}">${me.last_result > 0 ? `⬆ ${tr('Promoted last week!', 'Letzte Woche aufgestiegen!')}` : `⬇ ${tr('Relegated last week', 'Letzte Woche abgestiegen')}`}</p>` : ''}
        ${user ? `<div class="lb-ladder">${LEAGUES.map(([i, nm], k) => `<span class="${k === league ? 'on' : k < league ? 'past' : ''}" title="${nm}">${i}</span>`).join('')}</div>` : ''}
      </div>
    </div>
    ${user ? `<div class="seg lb-tabs"><button data-h="#/leaderboard" class="${all ? '' : 'on'}">${tr('My league', 'Meine Liga')}</button><button data-h="#/leaderboard/friends" class="${friends ? 'on' : ''}">${tr('Friends', 'Freunde')}</button><button data-h="#/leaderboard/all" class="${all ? 'on' : ''}">${tr('Everyone', 'Alle')}</button></div>` : ''}
    ${!user ? `<div class="callout"><span class="ci">☁️</span><div><p>${tr('<a href="#/account">Log in</a> to join the leagues.', '<a href="#/account">Melde dich an</a>, um in den Ligen mitzumachen.')}</p></div></div>`
      : !st.public ? `<div class="callout"><span class="ci">🙈</span><div><p>${tr('You are invisible. Join to show your display name and this week’s XP to others.', 'Du bist unsichtbar. Mach mit, damit andere deinen Anzeigenamen und deine Wochen-XP sehen.')}</p><button class="btn small" id="lb-join">${tr('Join the leaderboard', 'Mitmachen')}</button></div></div>` : ''}
    ${friends && rows.length < 2 ? `<p style="color:var(--muted);margin-top:18px">👋 ${tr('Follow people from the leaderboard (tap a name) to see them here and challenge them to duels.', 'Folge Leuten aus der Bestenliste (Namen antippen), um sie hier zu sehen und zum Duell herauszufordern.')}</p>` : ''}
    ${n ? `<ol class="lb-list">${rows.map((r, i) => `<li class="${r === mine ? 'me' : ''} ${!showAll && i < up ? 'zone-up' : !showAll && i >= n - down ? 'zone-down' : ''}"><span class="lb-rank">${i + 1}</span>${avaOf(r)}<a class="lb-name" href="#/u/${esc(r.user_id)}">${esc(r.display_name)}</a>${showAll ? `<span title="${LEAGUES[r.league][1]}">${LEAGUES[r.league][0]}</span>` : ''}<b class="mono">${r.week_xp} XP</b></li>`).join('')}</ol>
      ${showAll ? '' : `<p class="lb-legend"><span class="zone-up">▲ ${tr('moves up', 'steigt auf')}</span>${down ? `<span class="zone-down">▼ ${tr('moves down', 'steigt ab')}</span>` : ''}</p>`}`
      : `<p style="color:var(--muted);margin-top:24px">${tr('Nobody has earned XP here this week yet. Be the first!', 'Diese Woche hat hier noch niemand XP gesammelt. Fang du an!')} <a href="#/practice">⚡ ${tr('Quick practice', 'Schnelltraining')}</a></p>`}`;
  $$('[data-h]', box).forEach((b) => (b.onclick = () => (location.hash = b.dataset.h)));
  $('#lb-join', box)?.addEventListener('click', async () => { st.public = true; store.save(); await acct.push(); leaderboard(app, tab); });
}

/* ======================================================================
   PUBLIC PROFILE, FRIENDS & DUELS
   ====================================================================== */
const playerName = (p) => p?.display_name || tr('Player', 'Spieler');
export async function userPage(app, id) {
  app.innerHTML = `<div class="wrap page-enter" style="padding-top:56px;padding-bottom:80px;max-width:760px"><div id="up"><p style="color:var(--muted)">…</p></div></div>${footer()}`;
  const box = $('#up', app);
  const [p, follows] = acct.enabled ? await Promise.all([acct.profileOf(id), acct.following()]) : [null, []];
  if (!box.isConnected) return;
  const me = acct.currentUser(); // known only after the client has connected
  if (me?.id === id) { location.replace('#/profile'); return; }
  if (!p) { box.innerHTML = `<h1>${tr('Profile not found', 'Profil nicht gefunden')}</h1><p style="color:var(--muted)">${tr('This player is invisible or doesn’t exist.', 'Diese Person ist unsichtbar oder existiert nicht.')}</p><a class="btn ghost" href="#/leaderboard">🏆 ${tr('Leaderboard', 'Bestenliste')}</a>`; return; }
  const on = follows.includes(id);
  const stat = (label, v, color) => `<div class="card"><small class="mono" style="color:var(--muted)">${label}</small><div class="big-score" style="font-size:2.2rem;margin-top:6px;color:${color}">${v}</div></div>`;
  box.innerHTML = `<div class="card profile-head">${avaOf(p, 'big')}
      <div class="profile-id"><div class="eyebrow">${LEAGUES[p.league][0]} ${tr('League', 'Liga')} ${LEAGUES[p.league][1]}</div><h1>${esc(playerName(p))}</h1></div>
      <div class="btn-row profile-cta">${me ? `<button class="btn ${on ? 'ghost' : ''}" id="up-follow">${on ? `✓ ${tr('Following', 'Folgst du')}` : `+ ${tr('Follow', 'Folgen')}`}</button><button class="btn ghost" id="up-duel">⚔️ ${tr('Challenge to a duel', 'Zum Duell fordern')}</button>` : `<a class="btn ghost" href="#/account">${tr('Log in to follow and duel', 'Anmelden zum Folgen und Duellieren')}</a>`}</div>
      <p id="up-msg" role="status" style="color:var(--danger);margin:0"></p>
    </div>
    <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(140px,1fr));margin-top:20px">
      ${stat(tr('THIS WEEK', 'DIESE WOCHE'), `${p.week_start === weekStart() ? p.week_xp : 0} XP`, 'var(--violet)')}
      ${stat(tr('DAY STREAK', 'TAGE-SERIE'), `${p.streak} 🔥`, 'var(--yellow)')}
      ${stat(tr('TOTAL XP', 'XP GESAMT'), p.total_xp, 'var(--mint)')}
      ${stat(tr('LESSONS', 'LEKTIONEN'), `${p.lessons}/${MODULES.length}`, 'var(--orange)')}
      ${stat(tr('BADGES', 'ABZEICHEN'), `${p.badges}/${BADGES.length}`, 'var(--pink)')}
    </div>`;
  $('#up-follow', box)?.addEventListener('click', async () => { const err = await acct.follow(id, !on); if (err) $('#up-msg', box).textContent = '⚠ ' + err; else userPage(app, id); });
  $('#up-duel', box)?.addEventListener('click', async (e) => {
    e.target.disabled = true;
    const d = await acct.createDuel(id);
    if (typeof d === 'string') { $('#up-msg', box).textContent = '⚠ ' + d; e.target.disabled = false; } else location.hash = `#/duel/${d.id}`;
  });
}

/** Train hub: your last duels (needs an account). */
async function duelList(el) {
  const me = acct.currentUser();
  if (!me) return;
  const duels = await acct.myDuels();
  if (!duels.length || !el.isConnected) return;
  const who = await acct.names(duels.map((d) => (d.challenger === me.id ? d.opponent : d.challenger)));
  if (!el.isConnected) return;
  el.innerHTML = `<h2 style="margin-top:44px">⚔️ ${tr('Duels', 'Duelle')}</h2><div class="duel-list">${duels.map((d) => {
    const mine = d.challenger === me.id, other = who[mine ? d.opponent : d.challenger];
    const my = mine ? d.challenger_score : d.opponent_score, their = mine ? d.opponent_score : d.challenger_score;
    const status = my == null ? `<b style="color:var(--yellow)">${tr('Your turn', 'Du bist dran')}</b>` : their == null ? tr('Waiting…', 'Wartet…') : my > their ? `<b style="color:var(--mint)">${tr('Won', 'Gewonnen')} ${my}:${their}</b>` : my < their ? `<span style="color:var(--orange)">${tr('Lost', 'Verloren')} ${my}:${their}</span>` : `${tr('Draw', 'Unentschieden')} ${my}:${their}`;
    return `<a class="card hover duel-row" href="#/duel/${d.id}">${avaOf(other || {})}<span>${esc(playerName(other))}</span>${status}</a>`;
  }).join('')}</div>`;
}

const DUEL_N = 7;
export async function duel(app, id) {
  app.innerHTML = `<div class="wrap page-enter" style="padding-top:40px;padding-bottom:80px;max-width:760px"><div class="eyebrow">⚔️ ${tr('Duel', 'Duell')}</div><div id="du" class="card" style="margin-top:16px;padding:clamp(20px,4vw,36px)"><p style="color:var(--muted)">…</p></div></div>${footer()}`;
  const box = $('#du', app);
  const d = acct.enabled ? await acct.getDuel(id) : null;
  if (!box.isConnected) return;
  const me = acct.currentUser();
  if (!d) { box.innerHTML = `<h2>${tr('Duel not found', 'Duell nicht gefunden')}</h2><p>${me ? '' : tr('<a href="#/account">Log in</a> to see your duels.', '<a href="#/account">Melde dich an</a>, um deine Duelle zu sehen.')}</p>`; return; }
  const mine = d.challenger === me.id, otherId = mine ? d.opponent : d.challenger;
  const other = (await acct.names([otherId]))[otherId];
  const my = mine ? d.challenger_score : d.opponent_score, their = mine ? d.opponent_score : d.challenger_score;
  if (my != null) return duelResult(box, d, my, their, other);
  // same questions for both players: picked from the seed over every quiz question in lesson order
  const bank = MODULES.flatMap((m) => m.quiz.map((q, qi) => ({ q: q.q, a: shuffle(q.a), right: q.a[q.c], why: q.why, mod: m, card: `q:${m.id}:${qi}` })));
  const qs = seededPicks(d.seed, bank.length, DUEL_N).map((k) => bank[k]);
  box.innerHTML = `<div style="text-align:center"><div class="duel-vs">${acct.avatar()}<b>VS</b>${avaOf(other || {})}</div>
    <h2>${tr('You vs', 'Du gegen')} ${esc(playerName(other))}</h2><p style="color:var(--text-dim)">${tr(`${DUEL_N} questions, the same for both of you. You get one try, so no leaving halfway!`, `${DUEL_N} Fragen, für euch beide dieselben. Du hast einen Versuch, also nicht mittendrin abbrechen!`)}</p>
    <button class="btn" id="du-go">${tr('Start', 'Los geht’s')}</button></div>`;
  let i = 0, score = 0;
  $('#du-go', box).onclick = show;
  function show() {
    const q = qs[i];
    box.innerHTML = `<small class="mono" style="color:var(--muted)">${tr('QUESTION', 'FRAGE')} ${i + 1}/${DUEL_N} · ${q.mod.icon} ${esc(q.mod.title)}</small>
      <div class="progress-bar" style="margin:10px 0 20px"><div style="width:${(i / DUEL_N) * 100}%"></div></div>
      <div class="challenge-q">${esc(q.q)}</div><div class="quiz-opts">${q.a.map((a) => `<button class="quiz-opt" data-a="${esc(a)}">${esc(a)}</button>`).join('')}</div><div id="du-x"></div>`;
    $$('.quiz-opt', box).forEach((b) => (b.onclick = () => {
      const ok = b.dataset.a === String(q.right);
      if (ok) score++; else srs.flag(q.card);
      sfx.play(ok ? 'ok' : 'bad');
      $$('.quiz-opt', box).forEach((x) => { x.disabled = true; if (x.dataset.a === String(q.right)) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
      $('#du-x', box).innerHTML = `<div class="quiz-explain">${ok ? '✓' : '✗'} ${esc(q.why)}</div><button class="btn" id="du-n" style="margin-top:14px">${i < DUEL_N - 1 ? tr('Next →', 'Weiter →') : tr('Finish', 'Abschließen')}</button>`;
      $('#du-n', box).onclick = async () => {
        if (++i < DUEL_N) return show();
        $('#du-n', box).disabled = true;
        const err = await acct.submitDuel(d.id, score);
        if (err) { $('#du-x', box).insertAdjacentHTML('beforeend', `<p style="color:var(--danger)">⚠ ${esc(err)}</p>`); $('#du-n', box).disabled = false; i--; return; }
        store.addXP(score * 2, tr('Duel', 'Duell'));
        duel(app, id);
      };
    }));
  }
}
function duelResult(box, d, my, their, other) {
  const won = their != null && my > their;
  if (won) store.award(`duel-win-${d.id}`, 20, tr('Duel won', 'Duell gewonnen'));
  box.innerHTML = `<div style="text-align:center"><div class="duel-vs">${acct.avatar()}<b>VS</b>${avaOf(other || {})}</div>
    <div class="big-score">${my} : ${their ?? '?'}</div>
    <h2>${their == null ? tr(`Waiting for ${esc(playerName(other))}…`, `Warte auf ${esc(playerName(other))}…`) : won ? `🏆 ${tr('You won!', 'Gewonnen!')}` : my < their ? tr('Lost this time', 'Diesmal verloren') : tr('Draw', 'Unentschieden')}</h2>
    <p style="color:var(--text-dim)">${their == null ? tr('They see the duel in their Practice tab. Come back later for the result.', 'Das Duell erscheint im Üben-Tab deines Gegners. Schau später nach dem Ergebnis.') : ''}</p>
    <div class="btn-row" style="justify-content:center">${their == null ? '' : `<a class="btn" href="#/u/${esc(d.challenger === acct.currentUser().id ? d.opponent : d.challenger)}">⚔️ ${tr('Rematch', 'Revanche')}</a>`}<a class="btn ghost" href="#/train">${tr('Back to practice', 'Zurück zum Üben')}</a></div></div>`;
}

export function notFound(app) {
  app.innerHTML = `<div class="wrap" style="padding:120px 0;text-align:center"><div style="font:800 6rem var(--font-display);color:var(--orange)">404</div><h2>${tr('Destination host unreachable', 'Zielhost nicht erreichbar')}</h2><p>${tr('ICMP type 3 — this route doesn’t exist.', 'ICMP Typ 3 – diese Route gibt es nicht.')}</p><a class="btn" href="#/">${tr('Back to the default route', 'Zurück zur Default-Route')}</a></div>`;
}

/* ======================================================================
   PROFILE & ACHIEVEMENTS
   ====================================================================== */
const has = (id) => !!store.get().awarded[id];
const countPrefix = (p) => Object.keys(store.get().awarded).filter((k) => k.startsWith(p)).length;
const trackDone = (lv) => MODULES.filter((m) => m.level === lv).every((m) => store.isDone(m.id));
export const BADGES = [
  { icon: '🌱', name: tr('First steps', 'Erste Schritte'), desc: tr('Complete any module', 'Schließe eine Lektion ab'), test: () => Object.keys(store.get().done).length >= 1 },
  { icon: '🧱', name: tr('Solid foundations', 'Solides Fundament'), desc: tr('Complete every Foundations module', 'Alle Grundlagen-Lektionen'), test: () => trackDone('foundations') },
  { icon: '⚙️', name: tr('Core engineer', 'Kern-Ingenieur'), desc: tr('Complete every Core module', 'Alle Kernmechanik-Lektionen'), test: () => trackDone('core') },
  { icon: '🌍', name: 'Netizen', desc: tr('Complete the Internet track', 'Die Internet-Spur abschließen'), test: () => trackDone('apps') },
  { icon: '🩺', name: tr('Pro', 'Profi'), desc: tr('Complete the Pro track', 'Die Profi-Spur abschließen'), test: () => trackDone('pro') },
  { icon: '🎓', name: tr('Graduate', 'Absolvent'), desc: tr('Complete all modules', 'Alle Lektionen abschließen'), test: () => MODULES.every((m) => store.isDone(m.id)) },
  { icon: '🤿', name: tr('Deep diver', 'Tiefentaucher'), desc: tr('Open 10 deep dives', '10 Vertiefungen öffnen'), test: () => countPrefix('deep-') >= 10 },
  { icon: '🗂', name: tr('Card collector', 'Kartensammler'), desc: tr('Learn 100 flashcards (box 3+)', '100 Karteikarten gelernt (Fach 3+)'), test: () => srs.learnedCount() >= 100 },
  { icon: '📅', name: tr('Habit', 'Gewohnheit'), desc: tr('Learn 7 days in a row', '7 Tage am Stück lernen'), test: () => store.get().bestStreak >= 7 },
  { icon: '🧮', name: tr('Subnet slayer', 'Subnetz-Bezwinger'), desc: tr('Reach a 5-streak in subnet drills', '5er-Serie im Subnetz-Training'), test: () => has('subnet-win-5') },
  { icon: '🧭', name: 'Packet Runner', desc: tr('Clear all 5 routing levels', 'Alle 5 Routing-Level schaffen'), test: () => has('runner-win') },
  { icon: '🧅', name: tr('Stack master', 'Stack-Meister'), desc: tr('Finish Encapsulation Elevator', 'Encapsulation Elevator beenden'), test: () => has('tower-win') },
  { icon: '🛡️', name: tr('Gatekeeper', 'Torwächter'), desc: tr('Win Firewall Defender', 'Firewall Defender gewinnen'), test: () => has('defender-win') },
  { icon: '🎬', name: tr('Tourist', 'Tourist'), desc: tr('Finish Journey of a Click', 'Die Reise eines Klicks beenden'), test: () => has('journey-done') },
  { icon: '⌨️', name: tr('Terminal master', 'Terminal-Meister'), desc: tr('Finish every terminal mission', 'Alle Terminal-Missionen'), test: () => has('term-all') },
  { icon: '🔥', name: tr('Firewall architect', 'Firewall-Architekt'), desc: tr('Solve the firewall puzzle with ≤ 4 rules', 'Firewall-Rätsel mit ≤ 4 Regeln lösen'), test: () => has('fw-lean') },
  { icon: '⚖️', name: tr('Traffic cop', 'Verkehrspolizist'), desc: tr('Tame a slow server with least-connections', 'Langsamen Server mit Least-Connections bändigen'), test: () => has('lb-lc') },
  { icon: '🏗', name: tr('Network architect', 'Netzwerk-Architekt'), desc: tr('Finish all Network Builder missions', 'Alle Baukasten-Missionen schaffen'), test: () => has('builder-win') },
  { icon: '🧱', name: tr('Address architect', 'Adress-Architekt'), desc: tr('Finish Subnet Blocks', 'Subnetz-Blöcke durchspielen'), test: () => has('blocks-win') },
  { icon: '🕵', name: tr('DNS detective', 'DNS-Detektiv'), desc: tr('Solve every DNS case', 'Alle DNS-Fälle lösen'), test: () => has('dnsdet-win') },
  { icon: '🦈', name: tr('Packet hunter', 'Paketjäger'), desc: tr('Catch all four attackers in Packet Sniffer', 'Alle vier Angreifer im Packet Sniffer überführen'), test: () => has('sniffer-win') },
  { icon: '🏎', name: tr('Congestion racer', 'Stau-Rennfahrer'), desc: tr('Finish all three Congestion Racer tracks', 'Alle drei Strecken im Congestion Racer fahren'), test: () => has('ccr-win') },
  { icon: '⚔️', name: tr('Duelist', 'Duellant'), desc: tr('Win a duel', 'Ein Duell gewinnen'), test: () => countPrefix('duel-win-') >= 1 },
  { icon: '🧙', name: tr('Network wizard', 'Netzwerk-Magier'), desc: tr('10+ correct in the Challenge', '10+ richtig in der Challenge'), test: () => has('challenge-10') },
  { icon: '🎓', name: tr('Certified', 'Geprüft'), desc: tr('Pass the final exam', 'Die Abschlussprüfung bestehen'), test: () => has('exam-pass') },
  { icon: '🌐', name: tr('Status collector', 'Statuscode-Sammler'), desc: tr('Find all 9 HTTP status codes', 'Alle 9 HTTP-Statuscodes finden'), test: () => has('http-9') },
];
acct.setStats(() => ({ badges: BADGES.filter((b) => b.test()).length }));

/* rewards: streak freezes (bought with XP) and avatar frames (unlocked by milestones) */
const FREEZE_COST = 50, FREEZE_MAX = 2;
export const FRAMES = [
  { id: '', name: tr('No frame', 'Kein Rahmen'), test: () => true },
  { id: 'fire', name: tr('Streak', 'Serie'), how: tr('Reach a 7-day streak', '7 Tage Serie erreichen'), test: () => (store.get().bestStreak || 0) >= 7 },
  { id: 'gold', name: 'Gold', how: tr('Reach the Gold league', 'Gold-Liga erreichen'), test: () => (store.get().bestLeague || 0) >= 2 },
  { id: 'diamond', name: tr('Diamond', 'Diamant'), how: tr('Reach the Diamond league', 'Diamant-Liga erreichen'), test: () => (store.get().bestLeague || 0) >= 5 },
  { id: 'duel', name: tr('Duelist', 'Duellant'), how: tr('Win a duel', 'Ein Duell gewinnen'), test: () => countPrefix('duel-win-') >= 1 },
  { id: 'cert', name: tr('Certified', 'Geprüft'), how: tr('Pass the final exam', 'Die Abschlussprüfung bestehen'), test: () => has('exam-pass') },
  { id: 'grad', name: tr('Graduate', 'Absolvent'), how: tr('Finish every lesson', 'Alle Lektionen abschließen'), test: () => MODULES.every((m) => store.isDone(m.id)) },
];

/** Last 7 days of XP as bars; days that met the goal glow. */
function weekBars(st) {
  const now = new Date();
  const days = Array.from({ length: 7 }, (_, i) => new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6 + i));
  const max = Math.max(st.goal, ...days.map((d) => st.days[dayKey(d)] || 0));
  return days.map((d) => { const xp = st.days[dayKey(d)] || 0; return `<div class="wb ${xp >= st.goal ? 'met' : ''}" title="${xp} XP"><b>${xp || ''}</b><span style="height:${Math.max(3, (xp / max) * 100)}%"></span><small>${d.toLocaleDateString(lang, { weekday: 'short' }).slice(0, 2)}</small></div>`; }).join('');
}

export function profile(app) {
  const st = store.get();
  const { lvl, into, need } = levelInfo();
  const earned = BADGES.filter((b) => b.test());
  const done = Object.keys(st.done).length;
  const allDone = netLessons().every((m) => store.isDone(m.id));
  const next = MODULES.find((m) => !store.isDone(m.id));
  const user = acct.currentUser();
  const since = acct.memberSince();
  const stat = (label, value, color, extra = '') => `<div class="card"><small class="mono" style="color:var(--muted)">${label}</small><div class="big-score" style="font-size:2.6rem;margin:6px 0 10px;color:${color}">${value}</div>${extra}</div>`;
  app.innerHTML = `<div class="wrap page-enter" style="padding-top:56px;padding-bottom:80px">
    <div class="card profile-head">
      ${acct.avatar('big')}
      <div class="profile-id">
        <div class="eyebrow">${tr('Profile', 'Profil')} · Level ${lvl}</div>
        <h1>${esc(acct.displayName())}</h1>
        <small class="mono" style="color:var(--muted)">${user ? `${esc(user.email)}${since ? ` · ${tr('member since', 'dabei seit')} ${since.toLocaleDateString(lang, { month: 'long', year: 'numeric' })}` : ''}` : tr('Guest: progress is saved in this browser only', 'Gast: Fortschritt nur in diesem Browser gespeichert')}</small>
        <div class="progress-bar" style="margin-top:14px"><div style="width:${(into / need) * 100}%"></div></div>
        <small class="mono" style="color:var(--muted)">${into}/${need} XP ${tr('to level', 'bis Level')} ${lvl + 1}</small>
      </div>
      <div class="btn-row profile-cta">
        ${next ? `<a class="btn" href="#/learn/${next.id}">${tr('Continue', 'Weiter')}: ${next.icon} ${esc(next.title)} →</a>` : `<a class="btn" href="#/certificate">🎓 ${tr('Your certificate', 'Dein Zertifikat')}</a>`}
        ${acct.enabled && !user ? `<a class="btn ghost" href="#/account">☁️ ${tr('Log in to sync', 'Anmelden & synchronisieren')}</a>` : ''}
      </div>
    </div>
    <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(140px,1fr));margin:20px 0 8px">
      ${stat(tr('TOTAL XP', 'XP GESAMT'), st.xp, 'var(--violet)', `<small class="mono" style="color:var(--muted)">${Object.keys(st.awarded).length} ${tr('achievements', 'Erfolge')}</small>`)}
      ${stat(tr('LESSONS', 'LEKTIONEN'), `${done}/${MODULES.length}`, 'var(--orange)', `<div class="progress-bar"><div style="width:${(done / MODULES.length) * 100}%;background:linear-gradient(90deg,var(--orange),var(--pink))"></div></div>`)}
      ${stat(tr('BADGES', 'ABZEICHEN'), `${earned.length}/${BADGES.length}`, 'var(--mint)')}
      ${stat(tr('DAY STREAK', 'TAGE-SERIE'), `${store.streak()} 🔥`, 'var(--yellow)', `<small class="mono" style="color:var(--muted)">${srs.learnedCount()} ${tr('cards learned', 'Karten gelernt')}</small>`)}
    </div>
    <div class="card week"><div><small class="mono" style="color:var(--muted)">${tr('THIS WEEK', 'DIESE WOCHE')}</small> <small class="mono" style="color:var(--yellow);margin-left:8px">🔥 ${store.streak()} ${tr('day streak', 'Tage Serie')} · ${tr('goal', 'Ziel')} ${st.goal} XP</small></div><div class="week-bars">${weekBars(st)}</div></div>
    ${st.exams.length ? `<div class="card exam-hist"><small class="mono" style="color:var(--muted)">${tr('EXAMS', 'PRÜFUNGEN')}</small>${st.exams.slice(-5).reverse().map((x) => `<div><span>${new Date(x.t).toLocaleDateString(lang)}</span><b style="color:${x.score / x.total >= EXAM_PASS ? 'var(--mint)' : 'var(--orange)'}">${pct(x.score, x.total)} %</b><small class="mono" style="color:var(--muted)">${x.score}/${x.total} · ${Math.round(x.secs / 60)} min</small></div>`).join('')}<a href="#/exam">${tr('Take the exam →', 'Zur Prüfung →')}</a></div>` : ''}
    ${allDone ? `<div class="callout"><span class="ci">🎓</span><div><p><b>${tr('You finished the networking course!', 'Du hast den Netzwerkkurs abgeschlossen!')}</b> <a href="#/certificate">${tr('Get your certificate →', 'Hol dir dein Zertifikat →')}</a></p></div></div>` : `<p style="color:var(--muted)">🎓 ${tr(`Finish all ${netLessons().length} networking lessons to unlock your certificate.`, `Schließe alle ${netLessons().length} Netzwerk-Lektionen ab, um dein Zertifikat freizuschalten.`)}</p>`}
    <h2>${tr('Badges', 'Abzeichen')}</h2>
    <div class="badge-grid">${[...earned, ...BADGES.filter((b) => !earned.includes(b))].map((b) => { const ok = earned.includes(b); return `<div class="badge ${ok ? 'on' : ''}"><div class="badge-ico">${ok ? b.icon : '🔒'}</div><b>${b.name}</b><small>${b.desc}</small></div>`; }).join('')}</div>
    <h2 style="margin-top:48px">${tr('High scores', 'Rekorde')}</h2>
    <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">${[...GAMES.filter((g) => g.id !== 'journey').map((g) => [g.id, g.title]), ['challenge', 'Challenge']].map(([id, n]) => `<a class="card hover" href="#/${id === 'challenge' ? 'challenge' : 'play/' + id}" style="color:var(--text)"><small class="mono" style="color:var(--muted)">${esc(n).toUpperCase()}</small><div style="font:800 2rem var(--font-display);margin-top:6px">${store.best(id) || '—'}</div></a>`).join('')}</div>
    <h2 style="margin-top:48px">${tr('Lessons', 'Lektionen')}</h2>
    <div class="tbl-wrap"><table class="tbl">${MODULES.map((m) => `<tr><td>${m.icon} <a href="#/learn/${m.id}">${esc(m.title)}</a></td><td>${LEVELS.find((l) => l.id === m.level).name}</td><td>${store.isDone(m.id) ? `<span style="color:var(--mint)">✓ ${new Date(st.done[m.id]).toLocaleDateString(lang)}</span>` : `<span style="color:var(--muted)">${tr('not yet', 'noch nicht')}</span>`}</td></tr>`).join('')}</table></div>
    <h2 style="margin-top:48px">${tr('Rewards', 'Belohnungen')}</h2>
    <div class="card shop-freeze"><span class="tt-ico">🧊</span><div><h3>${tr('Streak freeze', 'Serien-Schutz')} <small class="mono" style="color:var(--muted)">${st.freezes || 0}/${FREEZE_MAX}</small></h3>
      <p>${tr('Missed a day? A freeze is used automatically and your streak survives. One freeze covers one day.', 'Einen Tag verpasst? Ein Schutz wird automatisch eingesetzt und deine Serie bleibt. Ein Schutz deckt einen Tag ab.')}</p></div>
      <button class="btn" id="pf-freeze" ${(st.freezes || 0) >= FREEZE_MAX || st.xp < FREEZE_COST ? 'disabled' : ''}>${(st.freezes || 0) >= FREEZE_MAX ? tr('Full', 'Voll') : tr(`Buy for ${FREEZE_COST} XP`, `Für ${FREEZE_COST} XP kaufen`)}</button></div>
    <div class="frames">${FRAMES.map((f) => { const ok = f.test(); return `<button class="frame-opt ${(st.frame || '') === f.id ? 'on' : ''}" data-f="${f.id}" ${ok ? '' : 'disabled'} title="${esc(f.how || '')}"><span class="ava ${f.id ? `f-${f.id}` : ''}">${ok ? '' : '🔒'}</span><b>${f.name}</b>${ok ? '' : `<small>${f.how}</small>`}</button>`; }).join('')}</div>
    <h2 style="margin-top:48px">${tr('Settings', 'Einstellungen')}</h2>
    <div class="card" style="display:flex;flex-direction:column;gap:16px;max-width:560px">
      <div class="field"><label>${tr('Daily goal', 'Tagesziel')}</label><div class="seg" id="pf-goal">${GOALS.map((g) => `<button data-g="${g}" class="${st.goal === g ? 'on' : ''}">${g} XP</button>`).join('')}</div></div>
      <div class="field"><label>${tr('My computer (for install guides)', 'Mein Computer (für Anleitungen)')}</label><div class="seg" id="pf-os">${OSES.map((o) => `<button data-os="${o.id}" class="${myOS() === o.id ? 'on' : ''}">${o.name}</button>`).join('')}</div></div>
      ${user ? `<div class="field"><label>${tr('Leaderboard', 'Bestenliste')}</label><div class="seg" id="pf-public"><button data-p="0" class="${st.public ? '' : 'on'}">🙈 ${tr('Invisible', 'Unsichtbar')}</button><button data-p="1" class="${st.public ? 'on' : ''}">🏆 ${tr('Show me', 'Mitmachen')}</button></div></div>` : ''}
      <div class="field"><label for="pf-name">${tr('Display name (on your certificate and, if you join, the leaderboard)', 'Anzeigename (auf dem Zertifikat und, wenn du mitmachst, in der Bestenliste)')}</label><input class="input" id="pf-name" maxlength="60" value="${esc(st.name || '')}" placeholder="${esc(acct.displayName())}"></div>
      ${pwa.installed() ? '' : pwa.canPrompt() ? `<div class="field"><label>${tr('App', 'App')}</label><button class="btn" id="pf-install" style="align-self:flex-start">📲 ${tr('Install PacketCraft as an app', 'PacketCraft als App installieren')}</button></div>` : pwa.isIOS() ? `<div class="field"><label>${tr('App', 'App')}</label><p style="margin:0;color:var(--text-dim)">📲 ${tr('In Safari tap <b>Share</b> → <b>Add to Home Screen</b> to use PacketCraft like an app, also offline.', 'Tippe in Safari auf <b>Teilen</b> → <b>Zum Home-Bildschirm</b>, um PacketCraft wie eine App zu nutzen – auch offline.')}</p></div>` : ''}
      <div class="btn-row">
        ${user ? `<button class="btn ghost" id="pf-out">${tr('Log out', 'Abmelden')}</button>` : ''}
        <button class="btn ghost" id="pf-export">⬇ ${tr('Export progress (JSON)', 'Fortschritt exportieren (JSON)')}</button>
        <button class="btn ghost" id="pf-reset" style="color:var(--danger)">${tr('Reset my progress', 'Meinen Fortschritt zurücksetzen')}</button>
        ${user ? `<button class="btn ghost" id="pf-delete" style="color:var(--danger)">${tr('Delete my account', 'Mein Konto löschen')}</button>` : ''}
      </div>
    </div>
  </div>${footer()}`;
  const name = $('#pf-name', app);
  name.addEventListener('change', () => { st.name = name.value.trim().slice(0, 60); store.save(); toast(tr('Name saved', 'Name gespeichert')); profile(app); });
  $('#pf-out', app)?.addEventListener('click', () => acct.logout());
  $('#pf-freeze', app).addEventListener('click', () => { st.xp -= FREEZE_COST; st.freezes = (st.freezes || 0) + 1; store.save(); toast(`🧊 ${tr('Streak freeze bought', 'Serien-Schutz gekauft')}`, 'xp'); profile(app); });
  $$('.frame-opt:not([disabled])', app).forEach((b) => (b.onclick = () => { st.frame = b.dataset.f; store.save(); acct.refreshAvatar(); profile(app); }));
  $$('#pf-public button', app).forEach((b) => (b.onclick = () => { st.public = b.dataset.p === '1'; store.save(); profile(app); }));
  $$('#pf-os button', app).forEach((b) => (b.onclick = () => { st.os = b.dataset.os; store.save(); profile(app); }));
  $$('#pf-goal button', app).forEach((b) => (b.onclick = () => { st.goal = +b.dataset.g; store.save(); profile(app); }));
  $('#pf-install', app)?.addEventListener('click', async () => { if (await pwa.promptInstall()) toast(tr('Installed!', 'Installiert!'), 'xp'); profile(app); });
  $('#pf-export', app).addEventListener('click', () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(store.get(), null, 2)], { type: 'application/json' }));
    a.download = `packetcraft-${dayKey()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
  $('#pf-delete', app)?.addEventListener('click', async () => {
    if (!confirm(tr('Delete your account and all progress saved in it? This cannot be undone.', 'Konto und den gesamten darin gespeicherten Fortschritt löschen? Das kann nicht rückgängig gemacht werden.'))) return;
    const err = await acct.deleteAccount();
    if (err) toast(`⚠ ${esc(err)}`); else { toast(tr('Account deleted', 'Konto gelöscht')); location.hash = '#/'; }
  });
  $('#pf-reset', app).addEventListener('click', () => { if (confirm(tr('Reset all XP and progress? This cannot be undone.', 'Alle XP und Fortschritte zurücksetzen? Das kann nicht rückgängig gemacht werden.'))) { store.reset(); toast(tr('Progress reset', 'Fortschritt zurückgesetzt')); profile(app); } });
}

/* ======================================================================
   FLASHCARDS (Leitner review)
   ====================================================================== */
// Card ids use the English glossary term so they survive a language switch.
function cardContent(id) {
  if (id.startsWith('g:')) {
    const i = GLOSSARY_EN.findIndex(([t]) => t === id.slice(2));
    if (i < 0) return null;
    const [term, def, mod] = GLOSSARY[i];
    return { kind: tr('Term', 'Begriff'), front: `<b class="fc-term">${esc(term)}</b><span class="fc-hint">${tr('What does it mean?', 'Was bedeutet das?')}</span>`, back: esc(def), mod };
  }
  const [kind, mod, qi] = id.split(':');
  const q = (kind === 'c' ? moduleById(mod)?.checks : moduleById(mod)?.quiz)?.[+qi];
  if (!q) return null;
  return { kind: tr('Question', 'Frage'), front: esc(q.q), back: `<b>${esc(q.a[q.c])}</b><br><span style="color:var(--text-dim)">${esc(q.why)}</span>`, mod };
}
function candidateIds() {
  const done = MODULES.filter((m) => store.isDone(m.id));
  const mods = done.length ? done : [MODULES.find((m) => !store.isDone(m.id)) || MODULES[0]];
  const ids = new Set(mods.map((m) => m.id));
  return [...mods.flatMap((m) => m.quiz.map((_, qi) => `q:${m.id}:${qi}`)), ...GLOSSARY_EN.filter(([, , mod]) => ids.has(mod)).map(([t]) => `g:${t}`)];
}
export function account(app) {
  acct.page(app, footer());
}

export function updateDueBadge() {
  const b = document.getElementById('due-badge');
  if (!b) return;
  const n = srs.dueIds().length;
  b.hidden = !n;
  b.textContent = n > 99 ? '99+' : String(n);
}

export function review(app) {
  const st = store.get();
  const queue = [...srs.dueIds(), ...srs.freshIds(candidateIds()).map((id) => ({ fresh: id }))]
    .map((x) => (typeof x === 'string' ? { id: x } : { id: x.fresh, fresh: true }))
    .filter((c) => cardContent(c.id));
  let cur = null, flipped = false, sessionXP = 0;
  app.innerHTML = `<div class="wrap page-enter" style="padding-top:56px;padding-bottom:80px;max-width:760px">
    <div class="eyebrow">${tr('Learning system', 'Lernsystem')}</div><h1 style="font-size:clamp(2.2rem,5vw,3.6rem)">${tr('Flashcards', 'Karteikarten')}</h1>
    <p class="lead">${tr('Spaced repetition: cards you know come back later and later, mistakes come back today. Every wrong answer in quizzes and games lands here automatically.', 'Verteiltes Wiederholen: Bekannte Karten kommen immer später wieder, Fehler noch heute. Jede falsche Antwort aus Quiz und Spielen landet automatisch hier.')}</p>
    <div class="fc-stats" id="fc-stats"></div>
    <div id="fc-area"></div>
    <details class="deep-dive" style="margin-top:32px"><summary><span class="tag violet">?</span> <span class="dd-title">${tr('How the boxes work', 'So funktionieren die Fächer')}</span><span class="chev">▶</span></summary><div class="dd-body"><p>${tr('Every card sits in one of 5 boxes. Knowing it moves it one box up; a mistake sends it back to box 1.', 'Jede Karte liegt in einem von 5 Fächern. Gewusst schiebt sie ein Fach weiter, ein Fehler zurück in Fach 1.')}</p>
      <div class="tbl-wrap"><table class="tbl"><tr><th>${tr('Box', 'Fach')}</th>${[1, 2, 3, 4, 5].map((b) => `<td>${b}</td>`).join('')}</tr><tr><th>${tr('Next review', 'Nächste Wiederholung')}</th>${srs.INTERVAL_DAYS.slice(1).map((d) => `<td>${d ? tr(`in ${d} d`, `in ${d} T.`) : tr('today', 'heute')}</td>`).join('')}</tr></table></div>
      <p>${tr(`New cards come from modules you completed (${srs.NEW_PER_DAY} per day).`, `Neue Karten kommen aus abgeschlossenen Lektionen (${srs.NEW_PER_DAY} pro Tag).`)}</p></div></details>
  </div>${footer()}`;
  const area = $('#fc-area', app);

  function stats() {
    const xp = todayXP();
    const boxes = [1, 2, 3, 4, 5].map((b) => Object.values(st.cards).filter((c) => c.box === b).length);
    $('#fc-stats', app).innerHTML = `
      <div><small>${tr('LEFT TODAY', 'HEUTE OFFEN')}</small><b>${queue.length + (cur ? 1 : 0)}</b></div>
      <div><small>${tr('DAILY GOAL', 'TAGESZIEL')}</small><b>${Math.min(xp, st.goal)}/${st.goal} XP</b><div class="progress-bar"><div style="width:${Math.min(100, (xp / st.goal) * 100)}%"></div></div></div>
      <div><small>${tr('THIS SESSION', 'DIESE RUNDE')}</small><b>${sessionXP ? `+${sessionXP} XP` : '—'}</b></div>
      <div><small>${tr('BOXES 1–5', 'FÄCHER 1–5')}</small><div class="fc-boxes">${boxes.map((n, i) => `<span title="${tr('Box', 'Fach')} ${i + 1}" style="height:${8 + Math.min(40, n * 2)}px"></span>`).join('')}</div></div>`;
    updateDueBadge();
  }
  function next() {
    cur = queue.shift() || null;
    flipped = false;
    stats();
    if (!cur) {
      area.innerHTML = `<div class="card" style="text-align:center;padding:40px 24px"><div style="font-size:3rem">🎉</div><h2>${tr('All caught up!', 'Alles erledigt!')}</h2><p>${Object.keys(st.done).length ? tr('Come back tomorrow for the next cards. Want more? Complete another module or play a game.', 'Komm morgen für die nächsten Karten wieder. Mehr? Schließ eine weitere Lektion ab oder spiel ein Spiel.') : tr('Complete your first module to unlock more cards.', 'Schließ deine erste Lektion ab, um mehr Karten freizuschalten.')}</p><div class="btn-row" style="justify-content:center"><a class="btn" href="#/learn">${tr('Lessons', 'Lektionen')}</a><a class="btn ghost" href="#/play">${tr('Games', 'Spiele')}</a></div></div>`;
      return;
    }
    const c = cardContent(cur.id);
    const m = moduleById(c.mod);
    const box = st.cards[cur.id]?.box;
    area.innerHTML = `<div class="flashcard" id="fc" tabindex="0" role="button" aria-label="${tr('Flip card', 'Karte umdrehen')}">
        <div class="fc-meta"><span class="tag ${cur.fresh ? 'mint' : 'violet'}">${cur.fresh ? tr('new', 'neu') : `${tr('box', 'Fach')} ${box}`}</span><span>${c.kind}${m ? ` · ${m.icon} ${esc(m.title)}` : ''}</span></div>
        <div class="fc-inner"><div class="fc-face fc-front">${c.front}</div><div class="fc-face fc-back">${c.back}${m ? `<a href="#/learn/${m.id}" class="fc-link">${tr('Open lesson', 'Zur Lektion')} →</a>` : ''}</div></div>
        <div class="fc-tap">${tr('Tap or press Space to flip', 'Tippen oder Leertaste zum Umdrehen')}</div>
      </div>
      <div class="btn-row fc-actions" id="fc-actions" hidden><button class="btn orange" id="fc-no">↺ ${tr('Again', 'Nochmal')} <kbd>1</kbd></button><button class="btn" id="fc-yes">✓ ${tr('Got it', 'Gewusst')} <kbd>2</kbd></button></div>`;
    const card = $('#fc', area);
    card.onclick = (e) => { if (!e.target.closest('a')) flip(); };
    $('#fc-no', area).onclick = () => grade(false);
    $('#fc-yes', area).onclick = () => grade(true);
  }
  function flip() {
    if (!cur || flipped) return;
    flipped = true;
    $('#fc', area).classList.add('flipped');
    $('#fc-actions', area).hidden = false;
  }
  function grade(ok) {
    if (!cur || !flipped) return;
    if (cur.fresh) srs.markFresh();
    srs.answer(cur.id, ok);
    if (!ok) queue.push({ id: cur.id }); // mistakes come back in this session
    if (ok) { store.addXP(2, '', true); sessionXP += 2; }
    next();
    if (!cur && sessionXP) toast(`<span>${tr('Flashcards done', 'Karteikarten erledigt')}</span> <b>+${sessionXP} XP</b>`, 'xp');
  }
  const onKey = (e) => {
    if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) return;
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); }
    else if (e.key === '1') grade(false);
    else if (e.key === '2') grade(true);
  };
  window.addEventListener('keydown', onKey);
  onCleanup(() => window.removeEventListener('keydown', onKey));
  next();
}

/* ======================================================================
   CERTIFICATE
   ====================================================================== */
export function certificate(app) {
  const st = store.get();
  const NET = netLessons(), done = NET.filter((m) => store.isDone(m.id)).length;
  if (done < NET.length) {
    app.innerHTML = `<div class="wrap" style="padding:100px 0;text-align:center;max-width:640px"><div style="font-size:3rem">🎓</div><h2>${tr('Not quite yet', 'Noch nicht ganz')}</h2><p>${tr(`You completed ${done} of ${NET.length} modules. Finish them all to unlock your certificate.`, `Du hast ${done} von ${NET.length} Lektionen abgeschlossen. Schließ alle ab, um dein Zertifikat freizuschalten.`)}</p><div class="progress-bar" style="margin:20px auto;max-width:400px"><div style="width:${(done / NET.length) * 100}%"></div></div><a class="btn" href="#/learn">${tr('Continue learning', 'Weiterlernen')}</a></div>`;
    return;
  }
  const last = Math.max(...Object.values(st.done));
  const { lvl } = levelInfo();
  app.innerHTML = `<div class="wrap page-enter" style="padding:40px 0 80px">
    <div class="no-print btn-row" style="justify-content:center;margin-bottom:24px"><input class="input" id="cert-name" placeholder="${tr('Your name', 'Dein Name')}" value="${esc(st.name || '')}" style="max-width:320px"><button class="btn" id="cert-print">🖨 ${tr('Print / save as PDF', 'Drucken / als PDF speichern')}</button></div>
    <div class="certificate">
      <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true"><circle cx="18" cy="20" r="6" fill="#5cf2c2"/><circle cx="46" cy="20" r="6" fill="#8b7bff"/><circle cx="32" cy="46" r="6" fill="#ff7a45"/><path d="M18 20L46 20L32 46Z" fill="none" stroke="currentColor" stroke-width="3"/></svg>
      <div class="eyebrow" style="justify-content:center">${tr('Certificate of completion', 'Abschlusszertifikat')}</div>
      <p>${tr('This certifies that', 'Hiermit wird bestätigt, dass')}</p>
      <h1 id="cert-show">${esc(st.name || tr('Your name', 'Dein Name'))}</h1>
      <p>${tr(`has completed all ${NET.length} modules of the PacketCraft networking course: from bits on the wire to routing, TCP, DNS, TLS and running services at scale.`, `alle ${NET.length} Lektionen des PacketCraft-Netzwerkkurses abgeschlossen hat: von Bits auf der Leitung über Routing, TCP, DNS und TLS bis zum Betrieb von Diensten im großen Maßstab.`)}</p>
      <div class="cert-row"><div><small>${tr('Date', 'Datum')}</small><b>${new Date(last).toLocaleDateString(lang)}</b></div><div><small>Level</small><b>${lvl}</b></div><div><small>XP</small><b>${st.xp}</b></div></div>
    </div>
  </div>`;
  const input = $('#cert-name', app);
  input.addEventListener('input', () => { st.name = input.value.slice(0, 60); store.save(); $('#cert-show', app).textContent = st.name || tr('Your name', 'Dein Name'); });
  $('#cert-print', app).onclick = () => window.print();
  store.award('certificate', 50, tr('Course complete!', 'Kurs abgeschlossen!'));
}
