import './styles.css';
import { $, $$, renderXP, runCleanups, store } from './core.js';
import * as pages from './pages.js';
import { initPalette } from './palette.js';
import { lang, tr, setLang } from './i18n.js';
import * as account from './account.js';
import './pwa.js';

const app = $('#app');

const routes = [
  [/^\/?$/, () => pages.home(app), 'learn'],
  [/^\/welcome\/?$/, () => pages.home(app, true), ''],
  [/^\/learn\/?$/, () => pages.learn(app), 'learn'],
  [/^\/course\/([\w-]+)$/, (m) => pages.course(app, m[1]), 'learn'],
  [/^\/path\/([\w-]+)$/, (m) => pages.path(app, m[1]), 'learn'],
  [/^\/learn\/([\w-]+)(\/all)?$/, (m) => pages.module(app, m[1], !!m[2]), 'learn'],
  [/^\/play\/?$/, () => pages.play(app), 'play'],
  [/^\/play\/([\w-]+)$/, (m) => pages.game(app, m[1]), 'play'],
  [/^\/lab\/?$/, () => pages.lab(app), 'lab'],
  [/^\/lab\/([\w-]+)$/, (m) => pages.lab(app, m[1]), 'lab'],
  [/^\/glossary\/?$/, () => pages.glossary(app), 'lab'],
  [/^\/challenge\/?$/, () => pages.challenge(app), 'train'],
  [/^\/train\/?$/, () => pages.train(app), 'train'],
  [/^\/practice\/?$/, () => pages.practice(app), 'train'],
  [/^\/practice\/([\w-]+)$/, (m) => pages.practice(app, m[1]), 'train'],
  [/^\/leaderboard(?:\/(all|friends))?\/?$/, (m) => pages.leaderboard(app, m[1] || ''), 'train'],
  [/^\/u\/([\w-]+)$/, (m) => pages.userPage(app, m[1]), 'train'],
  [/^\/duel\/([\w-]+)$/, (m) => pages.duel(app, m[1]), 'train'],
  [/^\/exam\/?$/, () => pages.exam(app), 'train'],
  [/^\/profile\/?$/, () => pages.profile(app), 'profile'],
  [/^\/review\/?$/, () => pages.review(app), 'train'],
  [/^\/certificate\/?$/, () => pages.certificate(app), 'profile'],
  [/^\/account\/?$/, () => pages.account(app), 'account'],
];

function route() {
  const path = location.hash.replace(/^#/, '') || '/';
  runCleanups();
  app.innerHTML = '';
  let matched = false;
  for (const [re, fn, nav] of routes) {
    const m = path.match(re);
    if (m) {
      matched = true;
      $$('#nav a').forEach((a) => a.classList.toggle('active', a.dataset.nav === nav));
      fn(m);
      break;
    }
  }
  if (!matched) pages.notFound(app);
  window.scrollTo({ top: 0, behavior: 'instant' });
  app.focus({ preventScroll: true });
  const titles = { profile: tr('Profile', 'Profil'), learn: tr('Learn', 'Lernen'), course: tr('Learning path', 'Lernpfad'), path: tr('Learning path', 'Lernpfad'), play: tr('Play 3D', '3D-Spiele'), lab: tr('Toolkit', 'Werkzeuge'), glossary: tr('Glossary', 'Glossar'), challenge: 'Challenge', review: tr('Flashcards', 'Karteikarten'), certificate: tr('Certificate', 'Zertifikat'), account: tr('Account', 'Konto'), practice: tr('Practice', 'Training'), train: tr('Practice', 'Üben'), exam: tr('Exam', 'Prüfung'), leaderboard: tr('Leaderboard', 'Bestenliste'), u: tr('Player', 'Spieler'), duel: tr('Duel', 'Duell'), welcome: 'PacketCraft' };
  const seg = path.split('/')[1];
  document.title = titles[seg] ? `${titles[seg]} · PacketCraft` : tr('PacketCraft — Learn Networking by Playing', 'PacketCraft — Netzwerke spielerisch lernen');
  pages.updateDueBadge();
}

// static header text: swap to German where the markup provides it (keeps child elements like the badge)
if (lang === 'de') $$('[data-de]').forEach((el) => { el.firstChild.textContent = el.dataset.de + (el.childElementCount ? ' ' : ''); });
document.documentElement.lang = lang;
$('#lang-btn').textContent = lang === 'de' ? 'EN' : 'DE';
$('#lang-btn').title = tr('Auf Deutsch umschalten', 'Switch to English');
$('#lang-btn').addEventListener('click', () => setLang(lang === 'de' ? 'en' : 'de'));

window.addEventListener('hashchange', route);
renderXP();
store.useFreezes();
const openPalette = initPalette(pages.GAMES, pages.TOOLS);
$('#search-btn').addEventListener('click', openPalette);
account.init();
route();
