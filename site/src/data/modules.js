import { lang, tr } from '../i18n.js';

// Lesson order (both language files must contain exactly these ids; checked by scripts/selftest.mjs).
export const ORDER = ['what-is-a-network', 'layers', 'bits-on-the-wire', 'wifi', 'ip-addresses', 'subnetting', 'ipv6', 'switching', 'vlans', 'routing', 'tcp-udp', 'dns', 'http-tls', 'nat-firewalls', 'email', 'vpn', 'troubleshooting', 'scale', 'linux-net', 'bgp', 'containers', 'cloud-vpc', 'linux-vm', 'linux-files', 'linux-grep', 'linux-perms', 'web-sessions', 'web-devtools', 'wireshark', 'hack-lab', 'burp', 'web-vulns', 'bash-scripts', 'python-basics', 'python-net'];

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
  { id: 'web', cat: 'web', icon: '🍪', color: '#ff5c9a', name: tr('Understanding the web', 'Web verstehen'), blurb: tr('Cookies, sessions and login, browser DevTools and Wireshark: see what really happens.', 'Cookies, Sessions und Login, Browser-DevTools und Wireshark: sehen, was wirklich passiert.'),
    links: [
      { name: 'MDN: HTTP cookies', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies' },
      { name: 'Wireshark', url: 'https://www.wireshark.org/', why: tr('docs and sample captures', 'Doku und Beispiel-Mitschnitte') },
      { name: 'PortSwigger Web Security Academy', url: 'https://portswigger.net/web-security', why: tr('free labs for every topic', 'kostenlose Labs zu jedem Thema') },
    ] },
  { id: 'security', cat: 'web', icon: '🧪', color: '#8b7bff', name: tr('Security in practice', 'Security-Praxis'), blurb: tr('Your own legal hacking lab with Docker, Juice Shop and Burp – SQL injection, XSS and access control.', 'Dein eigenes legales Hacking-Labor mit Docker, Juice Shop und Burp – SQL-Injection, XSS und Zugriffskontrolle.'),
    links: [
      { name: 'OWASP Juice Shop', url: 'https://owasp.org/www-project-juice-shop/' },
      { name: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten/' },
      { name: 'Burp Suite Community', url: 'https://portswigger.net/burp/communitydownload' },
      { name: 'TryHackMe: OWASP Top 10', url: 'https://tryhackme.com/room/owasptop102021', why: tr('guided room on the same topics', 'geführter Raum zu denselben Themen') },
    ] },
  { id: 'automation', cat: 'code', icon: '🐍', color: '#7ee787', name: tr('Automating with Bash & Python', 'Automatisieren mit Bash & Python'), blurb: tr('Write scripts and small Python tools – real Python runs right in the browser.', 'Skripte schreiben und kleine Python-Werkzeuge bauen – echtes Python läuft direkt im Browser.'),
    links: [
      { name: 'Python Tutorial', url: 'https://docs.python.org/3/tutorial/', why: tr('the official tutorial', 'das offizielle Tutorial') },
      { name: 'Automate the Boring Stuff', url: 'https://automatetheboringstuff.com/', why: tr('free book, very practical', 'kostenloses Buch, sehr praktisch') },
      { name: 'ShellCheck', url: 'https://www.shellcheck.net/', why: tr('finds mistakes in your Bash scripts', 'findet Fehler in deinen Bash-Skripten') },
    ] },
  { id: 'pro', cat: 'net', icon: '🩺', color: '#ff7a45', name: tr('Pro track', 'Profi-Spur'), blurb: tr('Diagnose problems like an engineer and run services at scale.', 'Fehler wie ein Profi finden und Dienste im großen Maßstab betreiben.') },
];
export const LEVELS = COURSES; // older code and saved checkpoint ids use "level"
export const PATHS = [
  { id: 'network-engineer', icon: '🛰', name: tr('Network engineer', 'Netzwerk-Profi'), blurb: tr('Everything about networks, from the first cable to BGP and the cloud.', 'Alles über Netzwerke, vom ersten Kabel bis BGP und Cloud.'), courses: ['foundations', 'core', 'apps', 'pro'] },
  { id: 'cyber-start', icon: '🛡️', name: tr('Getting into cybersecurity', 'Einstieg in Cybersecurity'), blurb: tr('Linux, networking basics, how websites work, your own hacking lab and automation – in a sensible order.', 'Linux, Netzwerk-Grundlagen, wie Websites funktionieren, ein eigenes Hacking-Labor und Automatisierung – in sinnvoller Reihenfolge.'), courses: ['linux', 'foundations', 'apps', 'web', 'security', 'automation'],
    next: [{ name: 'TryHackMe: Pre Security', url: 'https://tryhackme.com/path/outline/presecurity' }, { name: 'TryHackMe: Cyber Security 101', url: 'https://tryhackme.com/path/outline/cybersecurity101' }, { name: 'PortSwigger Web Security Academy', url: 'https://portswigger.net/web-security' }] },
];

// Only the active language is downloaded (top-level await, build target es2022).
const list = lang === 'de' ? (await import('./modules.de.js')).MODULES_DE : (await import('./modules.en.js')).MODULES_EN;
export const MODULES = ORDER.map((id) => list.find((m) => m.id === id));
export const moduleById = (id) => MODULES.find((m) => m.id === id);
export const courseById = (id) => COURSES.find((c) => c.id === id);
export const lessonsOf = (cid) => MODULES.filter((m) => m.level === cid);
