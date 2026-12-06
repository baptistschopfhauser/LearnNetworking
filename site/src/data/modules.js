import { lang, tr } from '../i18n.js';

// Lesson order = recommended path order (both language files must contain exactly these ids; checked by scripts/selftest.mjs).
export const ORDER = ['linux-vm', 'linux-files', 'linux-grep', 'linux-perms', 'bash-scripts', 'what-is-a-network', 'layers', 'bits-on-the-wire', 'wifi', 'ip-addresses', 'subnetting', 'ipv6', 'switching', 'vlans', 'routing', 'tcp-udp', 'dns', 'http-tls', 'nat-firewalls', 'email', 'vpn', 'troubleshooting', 'scale', 'linux-net', 'bgp', 'containers', 'cloud-vpc', 'web-sessions', 'web-devtools', 'wireshark', 'hack-lab', 'burp', 'web-vulns', 'python-basics', 'python-net'];

// A learning path is one long trail per topic; its chapters are courses (lesson.level = course id).
// Every course belongs to exactly one path; a new topic gets a new path. Arrays are in the recommended order.
export const CATEGORIES = [
  { id: 'net', icon: '🌐', name: tr('Networking', 'Netzwerke') },
  { id: 'linux', icon: '🐧', name: tr('Linux & Shell', 'Linux & Shell') },
  { id: 'web', icon: '🛡️', name: tr('Web & Security', 'Web & Security') },
  { id: 'code', icon: '🐍', name: tr('Programming', 'Programmieren') },
];
export const COURSES = [
  { id: 'linux', cat: 'linux', icon: '🐧', color: '#ffd166', name: tr('Linux & Bash basics', 'Linux- & Bash-Grundlagen'), blurb: tr('Set up Ubuntu in a VM and really understand the shell: files, grep, pipes, permissions, sudo and your first scripts.', 'Ubuntu in einer VM einrichten und die Shell wirklich verstehen: Dateien, grep, Pipes, Rechte, sudo und erste Skripte.'),
    links: [
      { name: 'OverTheWire: Bandit', url: 'https://overthewire.org/wargames/bandit/', why: tr('a free shell game, level by level', 'ein kostenloses Shell-Spiel, Level für Level') },
      { name: 'TryHackMe: Linux Fundamentals', url: 'https://tryhackme.com/room/linuxfundamentalspart1', why: tr('guided rooms with a real Linux in the browser', 'geführte Räume mit echtem Linux im Browser') },
      { name: 'Ubuntu Server', url: 'https://ubuntu.com/download/server' },
      { name: 'ShellCheck', url: 'https://www.shellcheck.net/', why: tr('finds mistakes in your Bash scripts', 'findet Fehler in deinen Bash-Skripten') },
    ] },
  { id: 'foundations', cat: 'net', icon: '🧱', color: '#4cc9ff', name: tr('Networking foundations', 'Netzwerk-Grundlagen'), blurb: tr('What a network is, how data is layered, and how bits travel.', 'Was ein Netzwerk ist, wie Daten geschichtet werden und wie Bits reisen.') },
  { id: 'core', cat: 'net', icon: '⚙️', color: '#5cf2c2', name: tr('Core mechanics', 'Kernmechanik'), blurb: tr('Addressing, switching, routing and reliable transport.', 'Adressierung, Switching, Routing und zuverlässiger Transport.') },
  { id: 'apps', cat: 'net', icon: '🌍', color: '#8b7bff', name: tr('The Internet you use', 'Das Internet, das du nutzt'), blurb: tr('Names, the web, encryption and keeping networks safe.', 'Namen, das Web, Verschlüsselung und sichere Netze.') },
  { id: 'pro', cat: 'net', icon: '🩺', color: '#ff7a45', name: tr('Pro track', 'Profi-Spur'), blurb: tr('Diagnose problems like an engineer and run services at scale.', 'Fehler wie ein Profi finden und Dienste im großen Maßstab betreiben.') },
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
  { id: 'automation', cat: 'code', icon: '🐍', color: '#7ee787', name: tr('Python basics & first tools', 'Python-Grundlagen & erste Werkzeuge'), blurb: tr('Variables, loops and functions, then a log analyser, a port checker and a report – real Python runs right in the browser.', 'Variablen, Schleifen und Funktionen, dann ein Log-Auswerter, ein Port-Checker und ein Bericht – echtes Python läuft direkt im Browser.'),
    links: [
      { name: 'Python Tutorial', url: 'https://docs.python.org/3/tutorial/', why: tr('the official tutorial', 'das offizielle Tutorial') },
      { name: 'Automate the Boring Stuff', url: 'https://automatetheboringstuff.com/', why: tr('free book, very practical', 'kostenloses Buch, sehr praktisch') },
    ] },
];
export const LEVELS = COURSES; // older code and saved checkpoint ids use "level"
export const PATHS = [
  { id: 'linux', cat: 'linux', icon: '🐧', color: '#ffd166', name: tr('Linux & Shell', 'Linux & Shell'), blurb: tr('Your own Ubuntu in a VM, the command line, permissions and Bash scripts – the toolbox for everything after.', 'Dein eigenes Ubuntu in einer VM, die Kommandozeile, Rechte und Bash-Skripte – das Werkzeug für alles Weitere.'), courses: ['linux'] },
  { id: 'network', cat: 'net', icon: '🌐', color: '#4cc9ff', name: tr('Networking', 'Netzwerke'), blurb: tr('From the first cable to IP, routing, DNS and HTTPS, up to BGP, containers and the cloud.', 'Vom ersten Kabel über IP, Routing, DNS und HTTPS bis zu BGP, Containern und der Cloud.'), courses: ['foundations', 'core', 'apps', 'pro'] },
  { id: 'websec', cat: 'web', icon: '🛡️', color: '#ff5c9a', name: tr('Web & Security', 'Web & Security'), blurb: tr('How websites remember you, what DevTools and Wireshark show, and how to attack your own lab legally.', 'Wie Websites dich wiedererkennen, was DevTools und Wireshark zeigen und wie du dein eigenes Labor legal angreifst.'), courses: ['web', 'security'], needs: ['linux', 'network'],
    next: [{ name: 'TryHackMe: Pre Security', url: 'https://tryhackme.com/path/outline/presecurity' }, { name: 'TryHackMe: Cyber Security 101', url: 'https://tryhackme.com/path/outline/cybersecurity101' }, { name: 'PortSwigger Web Security Academy', url: 'https://portswigger.net/web-security' }] },
  { id: 'python', cat: 'code', icon: '🐍', color: '#7ee787', name: tr('Python', 'Python'), blurb: tr('Programming from zero to small security tools – with real Python in the browser.', 'Programmieren von null bis zu kleinen Security-Werkzeugen – mit echtem Python im Browser.'), courses: ['automation'], needs: ['linux', 'network'] },
];
export const pathById = (id) => PATHS.find((p) => p.id === id);
export const pathOf = (courseId) => PATHS.find((p) => p.courses.includes(courseId));

// Only the active language is downloaded (top-level await, build target es2022).
const list = lang === 'de' ? (await import('./modules.de.js')).MODULES_DE : (await import('./modules.en.js')).MODULES_EN;
export const MODULES = ORDER.map((id) => list.find((m) => m.id === id));
export const moduleById = (id) => MODULES.find((m) => m.id === id);
export const courseById = (id) => COURSES.find((c) => c.id === id);
export const lessonsOf = (cid) => MODULES.filter((m) => m.level === cid);
