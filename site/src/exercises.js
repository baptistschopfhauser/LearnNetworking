// Practice exercises beyond multiple choice (pure, no DOM; checked by scripts/selftest.mjs).
//   type:  { kind: 'type', q, right, hint?, why, mod }            the learner types the answer
//   match: { kind: 'match', q, pairs: [[left, right], ...], why, mod }   connect each left item to its right item
//   order: { kind: 'order', q, steps: [...correct order], why, mod }      put the steps in order
import { tr } from './i18n.js';
import { subnetInfo, intToIp, ipToInt, rand, pick, shuffle } from './core.js';
import { expand6, compress6 } from './net6.js';

const randIp = () => ((rand(1, 223) << 24) | (rand(0, 255) << 16) | (rand(0, 255) << 8) | rand(0, 255)) >>> 0;

/* ---------------- type the answer ---------------- */
function typeNetwork() {
  const p = rand(20, 29), s = subnetInfo(randIp(), p);
  const ip = intToIp((s.network + rand(1, s.hosts)) >>> 0);
  return { kind: 'type', mod: 'subnetting', q: tr(`Type the network address of ${ip}/${p}.`, `Tippe die Netzadresse von ${ip}/${p} ein.`), right: intToIp(s.network), hint: 'a.b.c.d',
    why: tr(`AND the address with the /${p} mask (${intToIp(s.mask)}): ${intToIp(s.network)}.`, `Adresse UND /${p}-Maske (${intToIp(s.mask)}): ${intToIp(s.network)}.`) };
}
function typeBroadcast() {
  const p = rand(22, 29), s = subnetInfo(randIp(), p);
  const ip = intToIp((s.network + rand(1, s.hosts)) >>> 0);
  return { kind: 'type', mod: 'subnetting', q: tr(`Type the broadcast address of ${ip}/${p}.`, `Tippe die Broadcast-Adresse von ${ip}/${p} ein.`), right: intToIp(s.broadcast), hint: 'a.b.c.d',
    why: tr(`Set all ${32 - p} host bits to 1: ${intToIp(s.broadcast)}.`, `Alle ${32 - p} Host-Bits auf 1 setzen: ${intToIp(s.broadcast)}.`) };
}
function typeHosts() {
  const p = rand(20, 30), hosts = 2 ** (32 - p) - 2;
  return { kind: 'type', mod: 'subnetting', q: tr(`How many usable host addresses does a /${p} have?`, `Wie viele nutzbare Host-Adressen hat ein /${p}?`), right: String(hosts), hint: '123',
    why: `2^(32 − ${p}) − 2 = ${hosts}. ${tr('Network and broadcast address are not usable.', 'Netz- und Broadcast-Adresse sind nicht nutzbar.')}` };
}
function typeIpv6() {
  // a realistic address with a run of zero groups and some leading zeros
  const groups = ['2001', '0db8', pick(['0000', '00a1', '0c00']), ...Array(rand(2, 4)).fill('0000')];
  while (groups.length < 8) groups.push(pick(['0001', '00ff', '0abc', '1234', '0000']));
  groups[7] = pick(['0001', '00ff', '0abc', '1234']); // end on a real interface id
  const full = groups.join(':');
  return { kind: 'type', mod: 'ipv6', q: tr(`Write ${full} in its shortest form.`, `Schreibe ${full} in der kürzesten Form.`), right: compress6(groups), hint: '2001:db8::1',
    why: tr('Drop leading zeros in each group, then replace the longest run of zero groups with :: (only once).', 'Führende Nullen jeder Gruppe weglassen, dann die längste Folge von Null-Gruppen durch :: ersetzen (nur einmal).') };
}

/** Is the typed input correct? Spaces and letter case don't matter; IPv6 must be the exact shortest form. */
export function checkTyped(ex, input) {
  const v = String(input).trim().toLowerCase().replace(/\s+/g, '');
  if (ex.mod === 'ipv6') return v === ex.right;
  if (/^\d+$/.test(ex.right)) return /^\d+$/.test(v) && Number(v) === Number(ex.right);
  const n = ipToInt(v);
  return n !== null && intToIp(n) === ex.right;
}

/** Is an answer right (exam mode, graded at the end)? choice/type: the text; match: the right-item index picked for each left item; order: original step indices in the chosen order. */
export function checkAnswer(q, ans) {
  if (ans == null) return false;
  if (q.kind === 'type') return checkTyped(q, ans);
  if (q.kind === 'match') return ans.length === q.pairs.length && ans.every((r, i) => r === i);
  if (q.kind === 'order') return ans.length === q.steps.length && ans.every((s, k) => s === k);
  return ans === String(q.right);
}

/* ---------------- match pairs ---------------- */
const PORTS = [['HTTP', '80'], ['HTTPS', '443'], ['SSH', '22'], ['DNS', '53'], ['SMTP', '25'], ['RDP', '3389'], ['DHCP (server)', '67'], ['NTP', '123'], ['IMAPS', '993'], ['Telnet', '23']];
function matchPorts() {
  return { kind: 'match', mod: 'tcp-udp', q: tr('Match each service to its default port.', 'Ordne jedem Dienst seinen Standard-Port zu.'), pairs: shuffle(PORTS).slice(0, 4),
    why: tr('Well-known ports let clients find a service without asking: the server listens there by default.', 'Bekannte Ports lassen Clients einen Dienst finden, ohne zu fragen: Der Server lauscht standardmäßig dort.') };
}
function matchLayers() {
  const layers = [
    [tr('Fibre light pulses', 'Lichtimpulse in Glasfaser'), tr('1 · Physical', '1 · Bitübertragung')],
    [pick(['Ethernet', 'Wi‑Fi (802.11)']), tr('2 · Data link', '2 · Sicherung')],
    [pick(['IP', 'ICMP']), tr('3 · Network', '3 · Vermittlung')],
    [pick(['TCP', 'UDP']), tr('4 · Transport', '4 · Transport')],
    [pick(['HTTP', 'DNS', 'SMTP']), tr('7 · Application', '7 · Anwendung')],
  ];
  return { kind: 'match', mod: 'layers', q: tr('Match each protocol to its OSI layer.', 'Ordne jedes Protokoll seiner OSI-Schicht zu.'), pairs: shuffle(layers).slice(0, 4),
    why: tr('Each layer adds one job: signals (1), frames to the next hop (2), addresses across networks (3), ports and reliability (4), the app’s own messages (7).', 'Jede Schicht hat eine Aufgabe: Signale (1), Rahmen zum nächsten Hop (2), Adressen über Netze hinweg (3), Ports und Zuverlässigkeit (4), die Nachrichten der App (7).') };
}
function matchRecords() {
  const recs = [['A', tr('name → IPv4 address', 'Name → IPv4-Adresse')], ['AAAA', tr('name → IPv6 address', 'Name → IPv6-Adresse')], ['MX', tr('where to deliver e-mail', 'wohin E-Mails gehen')], ['CNAME', tr('alias for another name', 'Alias für einen anderen Namen')], ['NS', tr('which servers answer for a zone', 'welche Server für eine Zone antworten')], ['TXT', tr('free text (e.g. SPF)', 'freier Text (z. B. SPF)')]];
  return { kind: 'match', mod: 'dns', q: tr('Match each DNS record type to what it does.', 'Ordne jedem DNS-Eintragstyp seine Aufgabe zu.'), pairs: shuffle(recs).slice(0, 4),
    why: tr('Record types tell resolvers what kind of answer they hold.', 'Eintragstypen sagen Resolvern, welche Art von Antwort sie enthalten.') };
}

/* ---------------- put in order ---------------- */
const SEQUENCES = [
  { mod: 'tcp-udp', q: tr('Put the TCP connection setup in order.', 'Bring den TCP-Verbindungsaufbau in die richtige Reihenfolge.'), steps: ['SYN', 'SYN-ACK', 'ACK', tr('Data', 'Daten')],
    why: tr('Three-way handshake: both sides pick and confirm sequence numbers before any data flows.', 'Drei-Wege-Handschlag: Beide Seiten wählen und bestätigen Sequenznummern, bevor Daten fließen.') },
  { mod: 'ip-addresses', q: tr('Put the DHCP steps in order (DORA).', 'Bring die DHCP-Schritte in die richtige Reihenfolge (DORA).'), steps: ['Discover', 'Offer', 'Request', 'Acknowledge'],
    why: tr('The client shouts Discover, servers Offer, the client Requests one offer, that server Acknowledges.', 'Der Client ruft Discover, Server machen ein Offer, der Client wählt per Request, der Server bestätigt mit Acknowledge.') },
  { mod: 'dns', q: tr('Order the steps of a DNS lookup for an uncached name.', 'Ordne die Schritte einer DNS-Abfrage für einen nicht gecachten Namen.'), steps: [tr('Laptop asks the resolver', 'Laptop fragt den Resolver'), tr('Resolver asks a root server', 'Resolver fragt einen Root-Server'), tr('Resolver asks the TLD server', 'Resolver fragt den TLD-Server'), tr('Resolver asks the authoritative server', 'Resolver fragt den autoritativen Server'), tr('Resolver answers the laptop', 'Resolver antwortet dem Laptop')],
    why: tr('Root points to the TLD, the TLD points to the authoritative server, which has the real answer.', 'Root verweist auf den TLD, der TLD auf den autoritativen Server, der die echte Antwort hat.') },
  { mod: 'http-tls', q: tr('Order what happens when you open https://example.com for the first time.', 'Ordne, was beim ersten Öffnen von https://example.com passiert.'), steps: [tr('DNS lookup', 'DNS-Abfrage'), tr('TCP handshake', 'TCP-Handschlag'), tr('TLS handshake', 'TLS-Handschlag'), tr('HTTP request', 'HTTP-Anfrage')],
    why: tr('Name → address first, then a connection, then encryption, and only then the request itself.', 'Erst Name → Adresse, dann Verbindung, dann Verschlüsselung und erst dann die eigentliche Anfrage.') },
  { mod: 'layers', q: tr('A web request leaves your laptop. Order the headers as they are added.', 'Eine Web-Anfrage verlässt deinen Laptop. Ordne die Header, wie sie hinzukommen.'), steps: ['HTTP', 'TCP', 'IP', 'Ethernet'],
    why: tr('Encapsulation goes top-down: each lower layer wraps everything above it.', 'Kapselung geht von oben nach unten: Jede tiefere Schicht verpackt alles darüber.') },
];
const order = (s) => ({ kind: 'order', ...s });

const ALL = [
  ['subnetting', typeNetwork], ['subnetting', typeBroadcast], ['subnetting', typeHosts], ['ipv6', typeIpv6],
  ['tcp-udp', matchPorts], ['layers', matchLayers], ['dns', matchRecords],
  ...SEQUENCES.map((s) => [s.mod, () => order(s)]),
];

/** Up to `n` exercises for the given lesson ids (one per generator, shuffled). */
export function exercisesFor(modIds, n) {
  const ids = new Set(modIds);
  return shuffle(ALL.filter(([m]) => ids.has(m))).slice(0, n).map(([, make]) => make());
}
export const EXERCISE_COUNT = ALL.length;
