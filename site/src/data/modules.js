import { lang, tr } from '../i18n.js';

// Lesson order (both language files must contain exactly these ids; checked by scripts/selftest.mjs).
export const ORDER = ['what-is-a-network', 'layers', 'bits-on-the-wire', 'wifi', 'ip-addresses', 'subnetting', 'ipv6', 'switching', 'vlans', 'routing', 'tcp-udp', 'dns', 'http-tls', 'nat-firewalls', 'email', 'vpn', 'troubleshooting', 'scale', 'linux-net', 'bgp', 'containers', 'cloud-vpc'];

export const LEVELS = [
  { id: 'foundations', name: tr('Foundations', 'Grundlagen'), blurb: tr('What a network is, how data is layered, and how bits travel.', 'Was ein Netzwerk ist, wie Daten geschichtet werden und wie Bits reisen.') },
  { id: 'core', name: tr('Core mechanics', 'Kernmechanik'), blurb: tr('Addressing, switching, routing and reliable transport.', 'Adressierung, Switching, Routing und zuverlässiger Transport.') },
  { id: 'apps', name: tr('The Internet you use', 'Das Internet, das du nutzt'), blurb: tr('Names, the web, encryption and keeping networks safe.', 'Namen, das Web, Verschlüsselung und sichere Netze.') },
  { id: 'pro', name: tr('Pro track', 'Profi-Spur'), blurb: tr('Diagnose problems like an engineer and run services at scale.', 'Fehler wie ein Profi finden und Dienste im großen Maßstab betreiben.') },
];

// Only the active language is downloaded (top-level await, build target es2022).
const list = lang === 'de' ? (await import('./modules.de.js')).MODULES_DE : (await import('./modules.en.js')).MODULES_EN;
export const MODULES = ORDER.map((id) => list.find((m) => m.id === id));
export const moduleById = (id) => MODULES.find((m) => m.id === id);
