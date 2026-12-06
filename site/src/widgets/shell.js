import { $, widgetShell, store, esc } from '../core.js';
import { tr } from '../i18n.js';
import { createShell } from '../shell.js';
// Simulated Ubuntu shell for the Linux and Bash lessons. <div data-widget="shell" data-set="nav|grep|perms|bash">

const AUTH = [
  'Dec  3 09:12:01 ubuntu sshd[812]: Failed password for root from 203.0.113.9 port 51022 ssh2',
  'Dec  3 09:12:04 ubuntu sshd[812]: Failed password for root from 203.0.113.9 port 51023 ssh2',
  'Dec  3 09:12:07 ubuntu sshd[812]: Failed password for admin from 203.0.113.9 port 51030 ssh2',
  'Dec  3 09:20:44 ubuntu sshd[901]: Accepted password for ada from 192.168.1.42 port 50110 ssh2',
  'Dec  3 09:31:10 ubuntu sshd[955]: Failed password for root from 198.51.100.4 port 40001 ssh2',
  'Dec  3 09:31:13 ubuntu sshd[955]: Failed password for ubuntu from 198.51.100.4 port 40002 ssh2',
  'Dec  3 09:40:02 ubuntu sudo:      ada : TTY=pts/0 ; PWD=/home/ada ; USER=root ; COMMAND=/usr/bin/apt update',
  'Dec  3 09:55:19 ubuntu sshd[1022]: Failed password for root from 203.0.113.9 port 51100 ssh2',
  'Dec  3 09:55:22 ubuntu sshd[1022]: Failed password for test from 203.0.113.9 port 51101 ssh2',
  'Dec  3 10:02:51 ubuntu sshd[1100]: Failed password for ada from 192.168.1.50 port 50200 ssh2',
  'Dec  3 10:02:58 ubuntu sshd[1100]: Accepted password for ada from 192.168.1.50 port 50200 ssh2',
].join('\n') + '\n';
const ACCESS = [
  ['93.184.215.14', 'GET /', 200], ['203.0.113.9', 'GET /wp-login.php', 404], ['203.0.113.9', 'GET /.env', 404], ['192.168.1.42', 'GET /shop', 200],
  ['198.51.100.4', 'POST /login', 401], ['198.51.100.4', 'POST /login', 401], ['198.51.100.4', 'POST /login', 200], ['93.184.215.14', 'GET /favicon.ico', 200],
  ['203.0.113.9', 'GET /admin', 403], ['192.168.1.42', 'GET /api/cart', 500], ['10.0.0.5', 'GET /', 200], ['203.0.113.9', 'GET /phpmyadmin', 404],
].map(([ip, req, code], i) => `${ip} - - [03/Dec/2026:10:${String(10 + i).padStart(2, '0')}:00 +0000] "${req} HTTP/1.1" ${code} ${[512, 0, 0, 2048, 128][i % 5]}`).join('\n') + '\n';

const FS = {
  '/home/ada/notes.txt': 'Ideas:\n- learn Linux\n- set up the Juice Shop lab\n- password manager!\n',
  '/home/ada/todo.md': '# TODO\n- [x] install Ubuntu\n- [ ] learn grep\n- [ ] chmod quiz\n',
  '/home/ada/.bashrc': '# ~/.bashrc\nalias ll="ls -l"\n',
  '/home/ada/.ssh/': { mode: 'rwx------' },
  '/home/ada/.ssh/id_ed25519': { text: '-----BEGIN OPENSSH PRIVATE KEY-----\n(secret)\n', mode: 'rw-------' },
  '/home/ada/Documents/report.txt': 'Quarterly report\nServer uptime: 99.9%\nIncidents: 2\n',
  '/home/ada/Documents/diary.txt': 'Dear diary, today I learned chmod.\n',
  '/home/ada/Downloads/ubuntu-24.04-live-server-amd64.iso': '(binary)',
  '/home/ada/projects/website/index.html': '<!doctype html>\n<title>My shop</title>\n<h1>Hello</h1>\n',
  '/home/ada/projects/website/app.log': 'INFO  server started on :8080\nINFO  GET /\nERROR database timeout\nINFO  GET /shop\nerror cache miss storm\nWARN  slow request 2.1s\nERROR database timeout\n',
  '/home/ada/scripts/backup.sh': '#!/bin/bash\n# copies notes into backup/\nmkdir -p backup\ncp notes.txt backup/\necho "backup done for $USER"\n',
  '/home/ada/scripts/hello.sh': { text: '#!/bin/bash\necho "Hello, $1!"\n', mode: 'rwxr-xr-x' },
  '/var/log/auth.log': { text: AUTH, owner: 'root', mode: 'rw-r-----' },
  '/var/log/syslog': 'Dec  3 09:00:01 ubuntu systemd[1]: Started Daily apt download activities.\nDec  3 09:05:00 ubuntu kernel: eth0: link up 1000Mbps\n',
  '/var/log/nginx/access.log': ACCESS,
  '/etc/hosts': '127.0.0.1 localhost\n127.0.1.1 ubuntu\n192.168.1.20 nas.home\n',
  '/etc/passwd': 'root:x:0:0:root:/root:/bin/bash\nada:x:1000:1000:Ada:/home/ada:/bin/bash\n',
  '/etc/shadow': { text: 'root:$y$j9T$…:20000:0:99999:7:::\nada:$y$j9T$…:20000:0:99999:7:::\n', owner: 'root', mode: 'rw-------' },
  '/root/': { mode: 'rwx------' },
  '/root/flag.txt': { text: 'You found the root flag. With sudo you are the admin – use it carefully.\n', owner: 'root', mode: 'rw-------' },
  '/usr/bin/': {},
  '/tmp/': { mode: 'rwxrwxrwx' },
};

const H = '/home/ada';
const ok = (r) => !r.err;
const SETS = {
  nav: [
    { id: 'pwd', t: tr('Show where you are', 'Zeig an, wo du gerade bist'), hint: 'pwd', test: (sh, l) => l === 'pwd' },
    { id: 'ls', t: tr('List the files in your home folder', 'Liste die Dateien in deinem Home-Ordner auf'), hint: 'ls', test: (sh, l, r) => /^ls\b/.test(l) && sh.cwd === H && ok(r) },
    { id: 'hidden', t: tr('Show the hidden files too', 'Zeig auch die versteckten Dateien'), hint: 'ls -a', test: (sh, l, r) => /^ls\b.*-\w*a/.test(l) && ok(r) },
    { id: 'cd', t: tr('Go into projects/website', 'Wechsle in projects/website'), hint: 'cd projects/website', test: (sh) => sh.cwd === H + '/projects/website' },
    { id: 'up', t: tr('Go up one folder (to projects)', 'Geh einen Ordner nach oben (zu projects)'), hint: 'cd ..', test: (sh, l) => /^cd\b/.test(l) && sh.cwd === H + '/projects' },
    { id: 'home', t: tr('Jump straight back home', 'Spring direkt nach Hause zurück'), hint: 'cd ~', test: (sh, l) => /^cd(\s+~)?$/.test(l) && sh.cwd === H },
    { id: 'cat', t: tr('Read notes.txt', 'Lies notes.txt'), hint: 'cat notes.txt', test: (sh, l, r) => /^(cat|less|head|tail)\b.*notes\.txt/.test(l) && ok(r) },
    { id: 'mkdir', t: tr('Create a folder called backup in your home', 'Leg im Home-Ordner einen Ordner backup an'), hint: 'mkdir backup', test: (sh) => sh.get(H + '/backup')?.type === 'd' },
    { id: 'find', t: tr('Find every .log file on the system', 'Finde alle .log-Dateien im ganzen System'), hint: 'find / -name "*.log"', test: (sh, l, r) => /^find\b.*-i?name.*log/.test(l) && /auth\.log/.test(r.out) },
  ],
  grep: [
    { id: 'g1', t: tr('Show the lines containing ERROR in app.log', 'Zeig die Zeilen mit ERROR in app.log'), hint: 'grep ERROR projects/website/app.log', test: (sh, l, r) => /^grep\b.*error.*app\.log/i.test(l) && /ERROR/.test(r.out) },
    { id: 'gi', t: tr('Same, but ignore upper/lower case', 'Dasselbe, aber ohne auf Groß-/Kleinschreibung zu achten'), hint: 'grep -i error projects/website/app.log', test: (sh, l, r) => /^grep\b.*-\w*i/.test(l) && /cache miss/.test(r.out) },
    { id: 'gc', t: tr('Only count the ERROR lines', 'Zähl nur die ERROR-Zeilen'), hint: 'grep -c ERROR projects/website/app.log', test: (sh, l, r) => /^grep\b.*-\w*c/.test(l) && /^\d+/.test(r.out) },
    { id: 'gauth', t: tr('Show failed SSH logins in /var/log/auth.log (needs sudo)', 'Zeig fehlgeschlagene SSH-Logins in /var/log/auth.log (braucht sudo)'), hint: 'sudo grep Failed /var/log/auth.log', test: (sh, l, r) => /grep\b.*failed.*auth\.log/i.test(l) && /Failed/.test(r.out) },
    { id: 'pipe', t: tr('Pipe it: count the failed logins with | wc -l', 'Mit Pipe: Zähl die Fehlversuche mit | wc -l'), hint: 'sudo grep Failed /var/log/auth.log | wc -l', test: (sh, l, r) => /grep.*\|\s*wc -l/.test(l) && /^\d+/.test(r.out) },
    { id: 'top', t: tr('Which IP tried most often? (cut, sort, uniq -c)', 'Welche IP hat es am häufigsten versucht? (cut, sort, uniq -c)'), hint: 'sudo grep Failed /var/log/auth.log | cut -d " " -f 12 | sort | uniq -c | sort -rn', test: (sh, l, r) => /uniq -c/.test(l) && /203\.0\.113\.9/.test(r.out.split('\n')[0] || '') },
    { id: 'save', t: tr('Save the ERROR lines into errors.txt', 'Speichere die ERROR-Zeilen in errors.txt'), hint: 'grep ERROR projects/website/app.log > errors.txt', test: (sh) => /ERROR/.test(sh.get(sh.abs('errors.txt'))?.text || sh.get(H + '/errors.txt')?.text || '') },
  ],
  perms: [
    { id: 'who', t: tr('Who are you? Show your user and groups', 'Wer bist du? Zeig deinen Benutzer und deine Gruppen'), hint: 'id', test: (sh, l) => /^(id|whoami)$/.test(l) },
    { id: 'll', t: tr('Look at the permissions in scripts/', 'Sieh dir die Rechte in scripts/ an'), hint: 'ls -l scripts', test: (sh, l, r) => /^ls\b.*-\w*l/.test(l) && /backup\.sh/.test(r.out) },
    { id: 'denied', t: tr('Try to run scripts/backup.sh (it will fail)', 'Versuch scripts/backup.sh zu starten (klappt noch nicht)'), hint: './scripts/backup.sh', test: (sh, l, r) => /backup\.sh/.test(l) && /Permission denied/.test(r.err) },
    { id: 'x', t: tr('Make backup.sh executable for you', 'Mach backup.sh für dich ausführbar'), hint: 'chmod u+x scripts/backup.sh', test: (sh) => sh.get(H + '/scripts/backup.sh')?.mode[2] === 'x' },
    { id: 'run', t: tr('Now run it', 'Jetzt starte es'), hint: './scripts/backup.sh', test: (sh, l, r) => /backup\.sh/.test(l) && /backup done/.test(r.out) },
    { id: 'private', t: tr('Make Documents/diary.txt readable only by you (600)', 'Mach Documents/diary.txt nur für dich lesbar (600)'), hint: 'chmod 600 Documents/diary.txt', test: (sh) => sh.get(H + '/Documents/diary.txt')?.mode === 'rw-------' },
    { id: 'root', t: tr('Read /root/flag.txt – only root may', 'Lies /root/flag.txt – das darf nur root'), hint: 'sudo cat /root/flag.txt', test: (sh, l, r) => /flag\.txt/.test(l) && /root flag/.test(r.out) },
    { id: 'apt', t: tr('Install the program htop, then start it', 'Installiere das Programm htop und starte es'), hint: 'sudo apt install htop', test: (sh, l, r) => /^htop/.test(l) && ok(r) },
  ],
  bash: [
    { id: 'codes', t: tr('Which HTTP status codes appear in /var/log/nginx/access.log, and how often?', 'Welche HTTP-Statuscodes stehen in /var/log/nginx/access.log und wie oft?'), hint: 'cut -d " " -f 9 /var/log/nginx/access.log | sort | uniq -c', test: (sh, l, r) => /uniq -c/.test(l) && /\b404\b/.test(r.out) && !/HTTP/.test(r.out) },
    { id: 'bad', t: tr('Show only the requests of 203.0.113.9', 'Zeig nur die Anfragen von 203.0.113.9'), hint: 'grep 203.0.113.9 /var/log/nginx/access.log', test: (sh, l, r) => /grep\b.*203\.0\.113\.9/.test(l) && /phpmyadmin/.test(r.out) },
    { id: 'var', t: tr('Store a name in a variable and print it', 'Speichere einen Namen in einer Variable und gib ihn aus'), hint: 'NAME=Ada  →  echo "Hi $NAME"', test: (sh, l, r) => /^echo\b.*\$\w+/.test(sh.history[sh.history.length - 1] || '') && Object.keys(sh.vars).some((v) => /^[A-Za-z_]/.test(v)) && r.out.trim().length > 2 },
    { id: 'arg', t: tr('Run scripts/hello.sh with your name as argument', 'Starte scripts/hello.sh mit deinem Namen als Argument'), hint: './scripts/hello.sh Ada', test: (sh, l, r) => /hello\.sh\s+\S/.test(l) && /Hello, \S/.test(r.out) },
    { id: 'write', t: tr('Write your own script report.sh with echo >> (one command per line)', 'Schreib ein eigenes Skript report.sh mit echo >> (ein Befehl pro Zeile)'), hint: `echo 'grep -c ERROR projects/website/app.log' >> report.sh`, test: (sh) => (sh.get(H + '/report.sh')?.text || '').trim().split('\n').length >= 1 && !!sh.get(H + '/report.sh')?.text.trim() },
    { id: 'runown', t: tr('Make report.sh executable and run it', 'Mach report.sh ausführbar und starte es'), hint: 'chmod +x report.sh  →  ./report.sh', test: (sh, l, r) => /report\.sh/.test(l) && /^\.?\.?\/?.*report\.sh/.test(l) && !/^(chmod|echo|cat)/.test(l) && ok(r) && r.out.length > 0 },
  ],
};

export function shell(mount, data = {}) {
  const set = SETS[data.set] ? data.set : 'nav';
  const missions = SETS[set];
  const sh = createShell(FS);
  const w = widgetShell('ada@ubuntu: ~', { foot: `<span>${tr('Simulated Ubuntu – try anything, nothing can break. <b>help</b> lists commands, ↑ repeats, Tab completes.', 'Simuliertes Ubuntu – probier alles aus, nichts kann kaputtgehen. <b>help</b> zeigt Befehle, ↑ wiederholt, Tab ergänzt.')}</span>` });
  mount.appendChild(w);
  const body = $('.widget-body', w);
  body.style.padding = '0';
  body.innerHTML = `<div class="term-grid">
    <div class="term"><div class="sh-out"></div><div class="term-line"><span class="term-ps"></span><input autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="${tr('shell input', 'Eingabe Terminal')}"></div></div>
    <aside class="term-missions"><h4>${tr('Missions', 'Missionen')} <span class="tag mint sh-count"></span></h4><ol class="sh-ms"></ol></aside>
  </div>`;
  const out = $('.sh-out', body), input = $('input', body), term = $('.term', body), ps = $('.term-ps', body);
  const key = (m) => `sh-${set}-${m.id}`;
  const done = new Set(missions.filter((m) => store.get().awarded[key(m)]).map((m) => m.id));
  const renderMissions = () => {
    $('.sh-ms', body).innerHTML = missions.map((m) => `<li class="${done.has(m.id) ? 'ok' : ''}"><span>${esc(m.t)}</span><button class="term-hint" data-h="${esc(m.hint)}" title="${tr('Show hint', 'Tipp zeigen')}">?</button></li>`).join('');
    $('.sh-count', body).textContent = `${done.size}/${missions.length}`;
  };
  const print = (html) => { const d = document.createElement('div'); d.innerHTML = html; out.appendChild(d); term.scrollTop = term.scrollHeight; };
  const setPs = () => { ps.textContent = sh.prompt(); $('.title', w).textContent = sh.prompt().slice(0, -1); };
  print(`<span class="t">${tr('Ubuntu 24.04 LTS (simulated). Your missions are on the right – or below on a phone.', 'Ubuntu 24.04 LTS (simuliert). Deine Missionen stehen rechts – auf dem Handy darunter.')}</span>`);
  renderMissions(); setPs();

  body.addEventListener('click', (e) => {
    const b = e.target.closest('.term-hint');
    if (b) { print(`<span class="t">${tr('hint', 'Tipp')}:</span> <span class="y">${esc(b.dataset.h)}</span>`); input.focus(); return; }
    if (e.target.closest('.term')) input.focus({ preventScroll: true });
  });
  let hi = 0;
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const line = input.value.trim(); input.value = '';
      print(`<span class="term-ps">${esc(sh.prompt())}</span> ${esc(line)}`);
      const r = sh.run(line);
      if (sh.clear) out.innerHTML = '';
      if (r.out) print(`<pre class="sh-pre">${esc(r.out.replace(/\n$/, ''))}</pre>`);
      if (r.err) print(`<pre class="sh-pre r">${esc(r.err)}</pre>`);
      hi = sh.history.length;
      for (const m of missions) if (!done.has(m.id) && line && m.test(sh, line, r)) {
        done.add(m.id); renderMissions();
        store.award(key(m), 10, `Mission: ${m.t}`);
        print(`<span class="g">✓ ${esc(m.t)}</span>`);
        if (done.size === missions.length) store.award(`sh-${set}-all`, 20, tr('All missions solved!', 'Alle Missionen gelöst!'));
      }
      setPs();
    } else if (e.key === 'ArrowUp') { e.preventDefault(); if (hi > 0) input.value = sh.history[--hi]; }
    else if (e.key === 'ArrowDown') { e.preventDefault(); hi = Math.min(sh.history.length, hi + 1); input.value = sh.history[hi] || ''; }
    else if (e.key === 'Tab') {
      e.preventDefault();
      const words = input.value.split(' '), last = words.pop();
      const m = sh.complete(last);
      if (m.length === 1) input.value = [...words, m[0]].join(' ');
      else if (m.length > 1) print(`<span class="t">${esc(m.join('  '))}</span>`);
    } else if (e.key === 'l' && e.ctrlKey) { e.preventDefault(); out.innerHTML = ''; }
  });
}
