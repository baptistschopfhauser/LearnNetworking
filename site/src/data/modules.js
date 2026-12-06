import { lang, tr } from '../i18n.js';

// Lesson order (both language files must contain exactly these ids; checked by scripts/selftest.mjs).
export const ORDER = ['what-is-a-network', 'layers', 'bits-on-the-wire', 'wifi', 'ip-addresses', 'subnetting', 'ipv6', 'switching', 'vlans', 'routing', 'tcp-udp', 'dns', 'http-tls', 'nat-firewalls', 'email', 'vpn', 'troubleshooting', 'scale', 'linux-net', 'bgp', 'containers', 'cloud-vpc', 'linux-vm', 'linux-files', 'linux-grep', 'linux-perms'];

// A course is a short trail of lessons (lesson.level = course id). Courses live in categories and can be chained
// into learning paths, so the catalog stays usable with many courses (search + category filter).
export const CATEGORIES = [
  { id: 'net', icon: '🌐', name: tr('Networking', 'Netzwerke') },
  { id: 'linux', icon: '🐧', name: tr('Linux & Shell', 'Linux & Shell') },
  { id: 'web', icon: '🛡️', name: tr('Web & Security', 'Web & Security') },
  { id: 'code', icon: '🐍', name: tr('Programming', 'Programmieren') },
];
export const COURSES = [
  { id: 'foundations', cat: 'net', icon: '🧱', color: '#4cc9ff', name: tr('Networking foundations', 'Netzwerk-Grundlagen'), blurb: tr('What a network is, how data is layered, and how bits travel.', 'Was ein Netzwerk ist, wie Daten geschichtet werden und wie Bits reisen.') },
  { id: 'core', cat: 'net', icon: '⚙️', color: '#5cf2c2', name: tr('Core mechanics', 'Kernmechanik'), blurb: tr('Addressing, switching, routing and reliable transport.', 'Adressierung, Switching, Routing und zuverlässiger Transport.') },
  { id: 'apps', cat: 'net', icon: '🌍', color: '#8b7bff', name: tr('The Internet you use', 'Das Internet, das du nutzt'), blurb: tr('Names, the web, encryption and keeping networks safe.', 'Namen, das Web, Verschlüsselung und sichere Netze.') },
  { id: 'linux', cat: 'linux', icon: '🐧', color: '#ffd166', name: tr('Linux basics', 'Linux-Grundlagen'), blurb: tr('Set up Ubuntu in a VM and really understand the shell: files, grep, pipes, permissions, sudo.', 'Ubuntu in einer VM einrichten und die Shell wirklich verstehen: Dateien, grep, Pipes, Rechte, sudo.'),
    links: [
      { name: 'OverTheWire: Bandit', url: 'https://overthewire.org/wargames/bandit/', why: tr('a free shell game, level by level', 'ein kostenloses Shell-Spiel, Level für Level') },
      { name: 'TryHackMe: Linux Fundamentals', url: 'https://tryhackme.com/room/linuxfundamentalspart1', why: tr('guided rooms with a real Linux in the browser', 'geführte Räume mit echtem Linux im Browser') },
      { name: 'Ubuntu Server', url: 'https://ubuntu.com/download/server' },
    ] },
  { id: 'pro', cat: 'net', icon: '🩺', color: '#ff7a45', name: tr('Pro track', 'Profi-Spur'), blurb: tr('Diagnose problems like an engineer and run services at scale.', 'Fehler wie ein Profi finden und Dienste im großen Maßstab betreiben.') },
];
export const LEVELS = COURSES; // older code and saved checkpoint ids use "level"
export const PATHS = [
  { id: 'network-engineer', icon: '🛰', name: tr('Network engineer', 'Netzwerk-Profi'), blurb: tr('Everything about networks, from the first cable to BGP and the cloud.', 'Alles über Netzwerke, vom ersten Kabel bis BGP und Cloud.'), courses: ['foundations', 'core', 'apps', 'pro'] },
  { id: 'cyber-start', icon: '🛡️', name: tr('Getting into cybersecurity', 'Einstieg in Cybersecurity'), blurb: tr('Linux, networking basics, how websites work, your own hacking lab and automation – in a sensible order.', 'Linux, Netzwerk-Grundlagen, wie Websites funktionieren, ein eigenes Hacking-Labor und Automatisierung – in sinnvoller Reihenfolge.'), courses: ['linux', 'foundations', 'apps'],
    next: [{ name: 'TryHackMe: Pre Security', url: 'https://tryhackme.com/path/outline/presecurity' }, { name: 'TryHackMe: Cyber Security 101', url: 'https://tryhackme.com/path/outline/cybersecurity101' }, { name: 'PortSwigger Web Security Academy', url: 'https://portswigger.net/web-security' }] },
];

// Only the active language is downloaded (top-level await, build target es2022).
const list = lang === 'de' ? (await import('./modules.de.js')).MODULES_DE : (await import('./modules.en.js')).MODULES_EN;
export const MODULES = ORDER.map((id) => list.find((m) => m.id === id));
export const moduleById = (id) => MODULES.find((m) => m.id === id);
export const courseById = (id) => COURSES.find((c) => c.id === id);
export const lessonsOf = (cid) => MODULES.filter((m) => m.level === cid);
