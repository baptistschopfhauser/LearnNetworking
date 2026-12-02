// Pure game rules (no DOM, no three.js) — used by the 3D games and scripts/selftest.mjs.

/* ---------------- Subnet Blocks ---------------- */
/** Smallest prefix (within a /24) whose usable hosts cover `hosts`. */
export function prefixFor(hosts) {
  for (let p = 30; p >= 24; p--) if (2 ** (32 - p) - 2 >= hosts) return p;
  return null;
}
export const blockSize = (prefix) => 2 ** (32 - prefix);
/** A block of `size` addresses must start at a multiple of its size. */
export const alignedStart = (cell, size) => Math.floor(cell / size) * size;
/** used: array of [start, size]; true if [start, start+size) is free and inside the /24. */
export function fits(used, start, size) {
  if (start < 0 || start + size > 256 || start % size !== 0) return false;
  return used.every(([s, n]) => start + size <= s || s + n <= start);
}
/** Lowest free aligned start for a block, or -1 if it doesn't fit anywhere. */
export function firstFit(used, size) {
  for (let s = 0; s + size <= 256; s += size) if (fits(used, s, size)) return s;
  return -1;
}

/* ---------------- Network Builder ---------------- */
// devices: [{ id, type: 'pc'|'server'|'switch'|'router'|'internet' }], cables: [[idA, idB], ...]
export const PORTS = { pc: 1, server: 1, switch: 8, router: 4, internet: 2 };
export const COST = { switch: 30, router: 80, cable: 5 };

/** Why a cable can't be added, or null if it's allowed. */
export function cableError(devices, cables, a, b) {
  if (a === b) return 'self';
  const A = devices.find((d) => d.id === a), B = devices.find((d) => d.id === b);
  if (!A || !B) return 'missing';
  if (cables.some(([x, y]) => (x === a && y === b) || (x === b && y === a))) return 'duplicate';
  const used = (id) => cables.filter(([x, y]) => x === id || y === id).length;
  if (used(a) >= PORTS[A.type] || used(b) >= PORTS[B.type]) return 'ports';
  if ((A.type === 'internet' && B.type !== 'router') || (B.type === 'internet' && A.type !== 'router')) return 'internet-needs-router';
  const end = (t) => t === 'pc' || t === 'server';
  if (end(A.type) && end(B.type)) return 'need-switch';
  return null;
}

function adjacency(devices, cables, skip = -1) {
  const adj = new Map(devices.map((d) => [d.id, []]));
  cables.forEach(([a, b], i) => { if (i !== skip) { adj.get(a)?.push(b); adj.get(b)?.push(a); } });
  return adj;
}
/** Set of device ids reachable from `from` (all layers). */
export function reachable(devices, cables, from, skip = -1) {
  const adj = adjacency(devices, cables, skip);
  const seen = new Set([from]), q = [from];
  while (q.length) for (const n of adj.get(q.shift()) || []) if (!seen.has(n)) { seen.add(n); q.push(n); }
  return seen;
}
/** Layer-2 segments: groups of pc/server/switch connected without crossing a router. */
export function segments(devices, cables) {
  const l2 = (id) => { const t = devices.find((d) => d.id === id)?.type; return t === 'pc' || t === 'server' || t === 'switch'; };
  const seen = new Set(), out = [];
  for (const d of devices) {
    if (!l2(d.id) || seen.has(d.id)) continue;
    const seg = [], q = [d.id]; seen.add(d.id);
    while (q.length) {
      const u = q.shift(); seg.push(u);
      for (const [a, b] of cables) {
        const v = a === u ? b : b === u ? a : null;
        if (v != null && l2(v) && !seen.has(v)) { seen.add(v); q.push(v); }
      }
    }
    out.push(seg);
  }
  return out;
}
/** Segment index of a device (pc/server/switch), or -1. */
export const segmentOf = (segs, id) => segs.findIndex((s) => s.includes(id));
/** A segment gets addresses (DHCP from a router) only if a router is cabled into it. */
export function segmentHasRouter(devices, cables, seg) {
  return cables.some(([a, b]) => (seg.includes(a) && devices.find((d) => d.id === b)?.type === 'router') || (seg.includes(b) && devices.find((d) => d.id === a)?.type === 'router'));
}
/** True if every device in `ids` can reach `target`, even after any single infrastructure cable fails. */
export function survivesAnyCableCut(devices, cables, ids, target) {
  const infra = (id) => ['switch', 'router', 'internet'].includes(devices.find((d) => d.id === id)?.type);
  return cables.every(([a, b], i) => !(infra(a) && infra(b)) || ids.every((id) => reachable(devices, cables, id, i).has(target)));
}
export const cost = (devices, cables) => devices.reduce((s, d) => s + (d.placed ? COST[d.type] || 0 : 0), 0) + cables.length * COST.cable;

/* ---------------- Packet Sniffer ---------------- */
export const ATTACKS = ['portscan', 'arpspoof', 'dnstunnel', 'bruteforce'];

/**
 * A capture of normal LAN traffic with one attack mixed in.
 * Returns { packets, attacker, type, suspects }; each packet:
 * { no, t, src, dst, proto, len, info, l4: 'tcp'|'udp'|null, sport, dport, flags, eth }.
 */
export function sniffCase(type, rnd = Math.random) {
  const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
  const used = new Set([1, 5]);
  const host = () => { let o; do o = ri(10, 240); while (used.has(o)); used.add(o); return `192.168.1.${o}`; };
  const hex = () => ri(0, 255).toString(16).padStart(2, '0');
  const macs = {};
  const mac = (ip) => (ip.startsWith('192.168.1.') ? (macs[ip] ||= `3c:22:fb:${hex()}:${hex()}:${hex()}`) : mac('192.168.1.1'));
  const GW = '192.168.1.1', SRV = '192.168.1.5';
  const clients = [host(), host(), host()];
  const attacker = type === 'bruteforce' ? `203.0.113.${ri(2, 250)}` : host();
  const raw = [];
  let t = 0;
  const add = (p) => raw.push({ l4: null, sport: 0, dport: 0, flags: '', len: 66, eth: mac(p.src), t: (t += 0.002 + rnd() * 0.12), ...p });
  const tcp = (src, dst, sport, dport, flags, info = '', proto = 'TCP', len = 66) =>
    add({ src, dst, proto, l4: 'tcp', sport, dport, flags, len, info: info || `${sport} → ${dport} [${flags}]` });
  const dns = (src, name, qtype = 'A', answer = '93.184.215.14') => {
    const id = ri(0, 0xffff).toString(16).padStart(4, '0'), sp = ri(30000, 60000);
    add({ src, dst: GW, proto: 'DNS', l4: 'udp', sport: sp, dport: 53, len: 74, info: `Standard query 0x${id} ${qtype} ${name}` });
    add({ src: GW, dst: src, proto: 'DNS', l4: 'udp', sport: 53, dport: sp, len: 90, info: `Standard query response 0x${id} ${qtype} ${name} ${qtype} ${answer}` });
  };
  const arpAsk = (who, tell) => add({ src: tell, dst: 'Broadcast', proto: 'ARP', len: 42, info: `Who has ${who}? Tell ${tell}` });
  const arpIs = (ip, by, to) => add({ src: by, dst: to, proto: 'ARP', len: 42, eth: mac(by), info: `${ip} is at ${mac(by)}` });
  const https = (c) => {
    const ip = `${[93, 151, 142, 104][ri(0, 3)]}.${ri(1, 250)}.${ri(1, 250)}.${ri(1, 250)}`, sp = ri(49152, 65000);
    tcp(c, ip, sp, 443, 'SYN'); tcp(ip, c, 443, sp, 'SYN, ACK'); tcp(c, ip, sp, 443, 'ACK');
    tcp(c, ip, sp, 443, 'PSH, ACK', 'Client Hello (SNI=' + ['www.wikipedia.org', 'mail.example.com', 'cdn.jsdelivr.net', 'api.github.com'][ri(0, 3)] + ')', 'TLS', 583);
    tcp(ip, c, 443, sp, 'PSH, ACK', 'Server Hello, Change Cipher Spec, Application Data', 'TLS', 1514);
    tcp(c, ip, sp, 443, 'PSH, ACK', 'Application Data', 'TLS', ri(120, 900));
  };
  const SITES = ['www.wikipedia.org', 'mail.example.com', 'cdn.jsdelivr.net', 'api.github.com', 'time.cloudflare.com'];
  const background = () => {
    const c = clients[ri(0, 2)], r = rnd();
    if (r < 0.35) dns(c, SITES[ri(0, SITES.length - 1)]);
    else if (r < 0.8) https(c);
    else if (r < 0.9) { arpAsk(GW, c); arpIs(GW, GW, c); }
    else { const sp = ri(49152, 65000); tcp(c, SRV, sp, 22, 'PSH, ACK', 'Client: Encrypted packet (len=64)', 'SSH', 130); tcp(SRV, c, 22, sp, 'PSH, ACK', 'Server: Encrypted packet (len=64)', 'SSH', 130); }
  };
  const attack = {
    portscan: () => {
      const victim = [SRV, clients[0]][ri(0, 1)], sp = ri(40000, 60000);
      const ports = [21, 22, 23, 25, 53, 80, 110, 135, 139, 143, 443, 445, 993, 3306, 3389, 5432, 8080];
      return ports.map((p) => () => { tcp(attacker, victim, sp, p, 'SYN', '', 'TCP', 58); if ([22, 80].includes(p)) { tcp(victim, attacker, p, sp, 'SYN, ACK'); tcp(attacker, victim, sp, p, 'RST'); } else tcp(victim, attacker, p, sp, 'RST, ACK', '', 'TCP', 54); });
    },
    arpspoof: () => [() => { arpAsk(GW, attacker); arpIs(GW, GW, attacker); arpIs(attacker, attacker, GW); },
      ...Array.from({ length: 9 }, (_, i) => () => arpIs(GW, attacker, clients[i % 3]))],
    dnstunnel: () => Array.from({ length: 12 }, () => () => {
      const chunk = Array.from({ length: 52 }, () => 'abcdefghijklmnopqrstuvwxyz234567'[ri(0, 31)]).join('');
      dns(attacker, `${chunk}.t.exfil-cdn.net`, 'TXT', `"${Array.from({ length: 24 }, () => 'abcdef0123456789'[ri(0, 15)]).join('')}"`);
    }),
    bruteforce: () => Array.from({ length: 11 }, () => () => {
      const sp = ri(40000, 60000);
      tcp(attacker, SRV, sp, 22, 'SYN'); tcp(SRV, attacker, 22, sp, 'SYN, ACK');
      tcp(attacker, SRV, sp, 22, 'PSH, ACK', 'Client: Protocol (SSH-2.0-libssh_0.9.6)', 'SSH', 87);
      tcp(SRV, attacker, 22, sp, 'PSH, ACK', 'Server: Encrypted packet (len=52) · auth failed', 'SSH', 118);
      tcp(SRV, attacker, 22, sp, 'FIN, ACK');
    }),
  }[type]();
  // interleave: attack steps spread between bursts of normal traffic
  for (let i = 0; i < 6; i++) background();
  for (const step of attack) { step(); for (let k = ri(0, 2); k > 0; k--) background(); }
  for (let i = 0; i < 4; i++) background();
  const packets = raw.map((p, i) => ({ ...p, no: i + 1, t: +p.t.toFixed(3) }));
  const suspects = [...new Set([GW, SRV, ...clients, attacker])].sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
  return { packets, attacker, type, suspects };
}

/**
 * Tiny Wireshark-style display filter: protocol names (tcp, udp, arp, dns, tls, ssh),
 * ip.src/ip.dst/ip.addr == a, eth.src == mac, tcp.port/udp.port/port == n, tcp.flags.syn == 1,
 * `!term`, `&&`, `||`. Returns a predicate, or null if the filter doesn't parse.
 */
export function parseFilter(text) {
  const f = text.trim().toLowerCase();
  if (!f) return () => true;
  const term = (s) => {
    s = s.trim();
    if (s.startsWith('!')) { const inner = term(s.slice(1)); return inner && ((p) => !inner(p)); }
    if (['tcp', 'udp'].includes(s)) return (p) => p.l4 === s;
    if (['arp', 'dns', 'tls', 'ssh'].includes(s)) return (p) => p.proto.toLowerCase() === s;
    const m = s.match(/^([a-z.]+)\s*==\s*(\S+)$/);
    if (!m) return null;
    const [, k, v] = m;
    const isIp = (p) => p.proto !== 'ARP';
    if (k === 'ip.src') return (p) => isIp(p) && p.src === v;
    if (k === 'ip.dst') return (p) => isIp(p) && p.dst === v;
    if (k === 'ip.addr') return (p) => isIp(p) && (p.src === v || p.dst === v);
    if (k === 'eth.src') return (p) => p.eth === v;
    if (['tcp.port', 'udp.port', 'port'].includes(k) && /^\d+$/.test(v)) {
      const l4 = k === 'port' ? null : k.slice(0, 3);
      return (p) => (!l4 || p.l4 === l4) && (p.sport === +v || p.dport === +v);
    }
    if (k === 'tcp.flags.syn' && /^[01]$/.test(v)) return (p) => p.l4 === 'tcp' && /\bSYN\b/.test(p.flags) === (v === '1');
    return null;
  };
  const ors = f.split('||').map((o) => o.split('&&').map(term));
  if (ors.some((a) => a.some((x) => !x))) return null;
  return (p) => ors.some((a) => a.every((x) => x(p)));
}

/* ---------------- Congestion Racer (TCP Reno) ---------------- */
export const ccInit = () => ({ cwnd: 1, ssthresh: 64, phase: 'slow', sent: 0, lost: 0 });
/**
 * One round trip. Sends `cwnd` segments over a path of `cap` segments per RTT plus `buffer` queue.
 * gas = grow the window this RTT. A drop (overflow or `randomLoss`) moves to phase 'loss',
 * where the sender must react: ccFastRecovery (3 dup ACKs seen) or ccTimeout.
 */
export function ccTick(s, gas, cap, buffer, randomLoss = false) {
  if (s.phase === 'loss') return s;
  const over = s.cwnd > cap + buffer;
  const n = { ...s, sent: s.sent + Math.min(s.cwnd, cap) };
  if (over || randomLoss) return { ...n, phase: 'loss', lost: s.lost + (over ? Math.ceil(s.cwnd - cap - buffer) : 1) };
  if (!gas) return n;
  if (s.phase === 'slow') {
    n.cwnd = Math.min(s.cwnd * 2, Math.max(s.ssthresh, s.cwnd + 1));
    if (n.cwnd >= s.ssthresh) n.phase = 'avoid';
  } else n.cwnd = s.cwnd + 1;
  return n;
}
export const ccFastRecovery = (s) => { const h = Math.max(2, Math.floor(s.cwnd / 2)); return { ...s, cwnd: h, ssthresh: h, phase: 'avoid' }; };
export const ccTimeout = (s) => ({ ...s, ssthresh: Math.max(2, Math.floor(s.cwnd / 2)), cwnd: 1, phase: 'slow' });
/** Path capacity (segments per RTT) of each track at round trip `i`, and its random-loss rate. */
export const TRACKS = {
  fibre: { cap: () => 40, buffer: 10, loss: 0 },
  wifi: { cap: (i) => Math.round(30 + 12 * Math.sin(i / 5)), buffer: 8, loss: 0 },
  mobile: { cap: (i) => Math.round(22 + 8 * Math.sin(i / 3.5) + 4 * Math.sin(i / 1.7)), buffer: 6, loss: 0.04 },
};
