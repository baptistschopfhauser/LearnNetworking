// A tiny simulated bash for the Linux lessons: virtual file system, permissions, sudo, pipes and redirects.
// Pure logic (no DOM) so scripts/selftest.mjs can test it. Output is plain text; the widget escapes it.

const now = 'Dec  3 10:00';

/** spec: { '/path/file': 'text' | { text, mode, owner }, '/path/dir/': {} | { mode, owner } } */
export function makeFS(spec) {
  const root = { type: 'd', mode: 'rwxr-xr-x', owner: 'root', kids: {} };
  for (const [path, v] of Object.entries(spec)) {
    const isDir = path.endsWith('/');
    const parts = path.split('/').filter(Boolean);
    let node = root;
    parts.forEach((p, i) => {
      const last = i === parts.length - 1;
      if (last && !isDir) {
        const o = typeof v === 'string' ? { text: v } : v;
        node.kids[p] = { type: 'f', mode: o.mode || 'rw-r--r--', owner: o.owner || 'ada', text: o.text || '' };
      } else {
        node.kids[p] ||= { type: 'd', mode: (last && v.mode) || 'rwxr-xr-x', owner: (last && v.owner) || (parts[0] === 'home' && i > 0 ? 'ada' : 'root'), kids: {} };
        node = node.kids[p];
      }
    });
  }
  return root;
}

const can = (node, user, bit) => user === 'root' || (node.owner === user ? node.mode.slice(0, 3) : node.mode.slice(6, 9)).includes(bit);
const globRe = (g) => new RegExp('^' + g.replace(/[.+^${}()|\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$');

/** Split a command line into words; quotes keep spaces and stop glob expansion. */
export function tokenize(line) {
  const out = []; let cur = null, q = null;
  for (const ch of line) {
    if (q) { if (ch === q) q = null; else cur.s += ch; continue; }
    if (ch === '"' || ch === "'") { cur ||= { s: '', quoted: true }; cur.quoted = true; q = ch; continue; }
    if (/\s/.test(ch)) { if (cur) out.push(cur); cur = null; continue; }
    if (ch === '|' || ch === '>') { if (cur) out.push(cur); cur = null; const prev = out[out.length - 1]; if (ch === '>' && prev?.op === '>') prev.op = '>>'; else out.push({ op: ch }); continue; }
    cur ||= { s: '', quoted: false }; cur.s += ch;
  }
  if (cur) out.push(cur);
  return out;
}

export function createShell(spec, { user = 'ada', host = 'ubuntu' } = {}) {
  const fs = makeFS(spec);
  const home = `/home/${user}`;
  const sh = { fs, user, host, cwd: home, home, oldcwd: home, history: [], vars: {}, last: '' };

  const abs = (p) => {
    if (!p || p === '~') return home;
    if (p.startsWith('~/')) p = home + p.slice(1);
    const parts = (p.startsWith('/') ? [] : sh.cwd.split('/').filter(Boolean));
    for (const x of p.split('/')) { if (!x || x === '.') continue; if (x === '..') parts.pop(); else parts.push(x); }
    return '/' + parts.join('/');
  };
  const get = (p) => { let n = fs; for (const x of abs(p).split('/').filter(Boolean)) { if (n.type !== 'd' || !n.kids[x]) return null; n = n.kids[x]; } return n; };
  const parentOf = (p) => { const a = abs(p); const i = a.lastIndexOf('/'); return [get(a.slice(0, i) || '/'), a.slice(i + 1)]; };
  sh.get = get; sh.abs = abs;

  function walk(path, fn) { const n = get(path); if (!n) return; fn(path, n); if (n.type === 'd') for (const k of Object.keys(n.kids).sort()) walk((path === '/' ? '' : path) + '/' + k, fn); }

  function expand(words) { // unquoted * and ? match files in their directory
    return words.flatMap((w) => {
      if (w.quoted || !/[*?]/.test(w.s)) return [w.s];
      const i = w.s.lastIndexOf('/'), dir = i < 0 ? '.' : w.s.slice(0, i) || '/', pat = w.s.slice(i + 1);
      const d = get(dir), re = globRe(pat);
      const hits = d?.type === 'd' ? Object.keys(d.kids).filter((k) => !k.startsWith('.') && re.test(k)).sort().map((k) => (i < 0 ? k : w.s.slice(0, i + 1) + k)) : [];
      return hits.length ? hits : [w.s];
    });
  }

  function readFile(cmd, p, u) {
    const n = get(p);
    if (!n) throw new Error(`${cmd}: ${p}: No such file or directory`);
    if (n.type === 'd') throw new Error(`${cmd}: ${p}: Is a directory`);
    if (!can(n, u, 'r')) throw new Error(`${cmd}: ${p}: Permission denied`);
    return n.text;
  }
  function writeFile(cmd, p, text, append, u) {
    const n = get(p);
    if (n) {
      if (n.type === 'd') throw new Error(`bash: ${p}: Is a directory`);
      if (!can(n, u, 'w')) throw new Error(`bash: ${p}: Permission denied`);
      n.text = append ? n.text + text : text; return;
    }
    const [dir, name] = parentOf(p);
    if (!dir) throw new Error(`${cmd}: ${p}: No such file or directory`);
    if (!can(dir, u, 'w')) throw new Error(`${cmd}: ${p}: Permission denied`);
    dir.kids[name] = { type: 'f', mode: 'rw-r--r--', owner: u, text };
  }
  const lines = (t) => (t === '' ? [] : t.replace(/\n$/, '').split('\n'));
  const flags = (args) => { const f = new Set(), rest = []; for (const a of args) if (/^-[a-zA-Z]+$/.test(a)) [...a.slice(1)].forEach((c) => f.add(c)); else rest.push(a); return [f, rest]; };
  const numOpt = (args, def) => { const i = args.indexOf('-n'); if (i >= 0) { const n = +args[i + 1]; args.splice(i, 2); return n; } const j = args.findIndex((a) => /^-\d+$/.test(a)); if (j >= 0) return +args.splice(j, 1)[0].slice(1); return def; };
  const lsLine = (name, n) => `${n.type === 'd' ? 'd' : '-'}${n.mode} 1 ${n.owner.padEnd(4)} ${n.owner.padEnd(4)} ${String(n.type === 'd' ? 4096 : n.text.length).padStart(5)} ${now} ${name}`;

  const CMDS = {
    pwd: () => sh.cwd + '\n',
    whoami: (a, i, u) => u + '\n',
    id: (a, i, u) => (u === 'root' ? 'uid=0(root) gid=0(root) groups=0(root)\n' : `uid=1000(${u}) gid=1000(${u}) groups=1000(${u}),27(sudo)\n`),
    hostname: () => host + '\n',
    echo: (a) => a.join(' ').replace(/\$(\w+)/g, (_, v) => sh.vars[v] ?? (v === 'USER' ? user : v === 'HOME' ? home : '')) + '\n',
    clear: () => { sh.clear = true; return ''; },
    history: () => sh.history.map((h, i) => `${String(i + 1).padStart(5)}  ${h}`).join('\n') + '\n',
    cd: (a) => {
      const t = a[0] === '-' ? sh.oldcwd : a[0] || home;
      const n = get(t);
      if (!n) throw new Error(`bash: cd: ${a[0]}: No such file or directory`);
      if (n.type !== 'd') throw new Error(`bash: cd: ${a[0]}: Not a directory`);
      if (!can(n, sh.curUser, 'x')) throw new Error(`bash: cd: ${a[0]}: Permission denied`);
      sh.oldcwd = sh.cwd; sh.cwd = abs(t); return a[0] === '-' ? sh.cwd + '\n' : '';
    },
    ls: (args, i, u) => {
      const [f, rest] = flags(args);
      const targets = rest.length ? rest : ['.'];
      const plain = targets.filter((t) => get(t)?.type === 'f');
      const fileOut = plain.length ? [plain.map((t) => (f.has('l') ? lsLine(t, get(t)) : t)).join(f.has('l') ? '\n' : '  ')] : [];
      return fileOut.concat(targets.filter((t) => get(t)?.type !== 'f').map((t) => {
        const n = get(t);
        if (!n) throw new Error(`ls: cannot access '${t}': No such file or directory`);
        if (!can(n, u, 'r')) throw new Error(`ls: cannot open directory '${t}': Permission denied`);
        const names = Object.keys(n.kids).filter((k) => f.has('a') || !k.startsWith('.')).sort();
        if (f.has('a')) names.unshift('.', '..');
        const body = f.has('l') ? [`total ${names.length * 4}`, ...names.map((k) => lsLine(k, n.kids[k] || n))].join('\n') : names.map((k) => (n.kids[k]?.type === 'd' ? k + '/' : k)).join('  ');
        return (targets.length > 1 ? `${t}:\n` : '') + body;
      })).filter((x) => x !== '').join('\n\n') + '\n';
    },
    cat: (a, input, u) => (a.length ? a.map((p) => readFile('cat', p, u)).join('') : input),
    head: (args, input, u) => { const n = numOpt(args, 10); return lines(args.length ? readFile('head', args[0], u) : input).slice(0, n).join('\n') + '\n'; },
    tail: (args, input, u) => { const n = numOpt(args, 10); return lines(args.length ? readFile('tail', args[0], u) : input).slice(-n).join('\n') + '\n'; },
    wc: (args, input, u) => {
      const [f, rest] = flags(args);
      const t = rest.length ? readFile('wc', rest[0], u) : input;
      const l = lines(t).length, w = t.split(/\s+/).filter(Boolean).length;
      return (f.has('l') ? `${l}` : f.has('w') ? `${w}` : `${l} ${w} ${t.length}`) + (rest[0] ? ' ' + rest[0] : '') + '\n';
    },
    sort: (args, input, u) => {
      const [f, rest] = flags(args);
      let ls = lines(rest.length ? readFile('sort', rest[0], u) : input);
      ls = f.has('n') ? ls.sort((x, y) => parseFloat(x) - parseFloat(y)) : ls.sort();
      if (f.has('r')) ls.reverse();
      if (f.has('u')) ls = [...new Set(ls)];
      return ls.join('\n') + '\n';
    },
    uniq: (args, input, u) => {
      const [f, rest] = flags(args);
      const out = [];
      for (const l of lines(rest.length ? readFile('uniq', rest[0], u) : input)) { const last = out[out.length - 1]; if (last && last[1] === l) last[0]++; else out.push([1, l]); }
      return out.map(([n, l]) => (f.has('c') ? `${String(n).padStart(7)} ${l}` : l)).join('\n') + '\n';
    },
    cut: (args, input, u) => {
      let d = '\t', fl = 1; const rest = [];
      for (let k = 0; k < args.length; k++) {
        const a = args[k];
        if (a === '-d') d = args[++k]; else if (a.startsWith('-d')) d = a.slice(2);
        else if (a === '-f') fl = args[++k]; else if (a.startsWith('-f')) fl = a.slice(2); else rest.push(a);
      }
      const fields = String(fl).split(',').map(Number);
      return lines(rest.length ? readFile('cut', rest[0], u) : input).map((l) => { const p = l.split(d); return fields.map((x) => p[x - 1] ?? '').join(d); }).join('\n') + '\n';
    },
    grep: (args, input, u) => {
      const [f, rest] = flags(args);
      if (!rest.length) throw new Error('usage: grep [-i -n -v -c -r -l] PATTERN [FILE...]');
      const [pat, ...files] = rest;
      let re; try { re = new RegExp(pat, f.has('i') ? 'i' : ''); } catch { re = new RegExp(pat.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), f.has('i') ? 'i' : ''); }
      const srcs = [];
      if (!files.length && !f.has('r')) srcs.push(['', input]);
      for (const p of files.length ? files : f.has('r') ? ['.'] : []) {
        const n = get(p);
        if (!n) throw new Error(`grep: ${p}: No such file or directory`);
        if (n.type === 'd') { if (!f.has('r')) throw new Error(`grep: ${p}: Is a directory`); walk(abs(p), (path, x) => { if (x.type === 'f' && can(x, u, 'r')) srcs.push([p === '.' ? path.replace(sh.cwd + '/', '') : path, x.text]); }); }
        else srcs.push([p, readFile('grep', p, u)]);
      }
      const named = srcs.length > 1 || f.has('r');
      const out = [];
      for (const [name, text] of srcs) {
        const hits = lines(text).map((l, k) => [l, k + 1]).filter(([l]) => re.test(l) !== f.has('v'));
        if (f.has('l')) { if (hits.length) out.push(name); continue; }
        if (f.has('c')) { out.push((named ? name + ':' : '') + hits.length); continue; }
        hits.forEach(([l, k]) => out.push((named ? name + ':' : '') + (f.has('n') ? k + ':' : '') + l));
      }
      return out.length ? out.join('\n') + '\n' : '';
    },
    find: (args, input, u) => {
      let start = '.', name = null, type = null;
      for (let k = 0; k < args.length; k++) {
        if (args[k] === '-name' || args[k] === '-iname') name = new RegExp(globRe(args[++k]).source, args[k - 1] === '-iname' ? 'i' : '');
        else if (args[k] === '-type') type = args[++k];
        else if (!args[k].startsWith('-')) start = args[k];
      }
      if (!get(start)) throw new Error(`find: '${start}': No such file or directory`);
      const out = [], errs = [];
      const go = (path, shown, n) => {
        const base = path.split('/').pop() || '/';
        if ((!name || name.test(base)) && (!type || n.type === type)) out.push(shown);
        if (n.type === 'd') {
          if (!can(n, u, 'r')) { errs.push(`find: '${shown}': Permission denied`); return; }
          for (const k of Object.keys(n.kids).sort()) go((path === '/' ? '' : path) + '/' + k, (shown === '/' ? '' : shown) + '/' + k, n.kids[k]);
        }
      };
      go(abs(start), start, get(start));
      sh.stderr = errs;
      return out.length ? out.join('\n') + '\n' : '';
    },
    mkdir: (args, i, u) => {
      const [f, rest] = flags(args);
      for (const p of rest) {
        if (get(p)) { if (f.has('p')) continue; throw new Error(`mkdir: cannot create directory '${p}': File exists`); }
        const [dir, nm] = parentOf(p);
        if (!dir) { if (!f.has('p')) throw new Error(`mkdir: cannot create directory '${p}': No such file or directory`); CMDS.mkdir(['-p', abs(p).split('/').slice(0, -1).join('/')], i, u); return CMDS.mkdir(['-p', p], i, u); }
        if (!can(dir, u, 'w')) throw new Error(`mkdir: cannot create directory '${p}': Permission denied`);
        dir.kids[nm] = { type: 'd', mode: 'rwxr-xr-x', owner: u, kids: {} };
      }
      return '';
    },
    touch: (args, i, u) => { for (const p of args) if (!get(p)) writeFile('touch', p, '', false, u); return ''; },
    rm: (args, i, u) => {
      const [f, rest] = flags(args);
      for (const p of rest) {
        const n = get(p);
        if (!n) { if (f.has('f')) continue; throw new Error(`rm: cannot remove '${p}': No such file or directory`); }
        if (n.type === 'd' && !f.has('r')) throw new Error(`rm: cannot remove '${p}': Is a directory`);
        const [dir, nm] = parentOf(p);
        if (!can(dir, u, 'w')) throw new Error(`rm: cannot remove '${p}': Permission denied`);
        delete dir.kids[nm];
      }
      return '';
    },
    cp: (args, i, u) => {
      const [, [src, dst]] = flags(args);
      if (!dst) throw new Error('usage: cp SOURCE DEST');
      const text = readFile('cp', src, u);
      const d = get(dst);
      writeFile('cp', d?.type === 'd' ? `${dst}/${abs(src).split('/').pop()}` : dst, text, false, u);
      return '';
    },
    mv: (args, i, u) => {
      const [src, dst] = args;
      const n = get(src);
      if (!n) throw new Error(`mv: cannot stat '${src}': No such file or directory`);
      const d = get(dst);
      const [from, nm] = parentOf(src);
      const [to, newName] = d?.type === 'd' ? [d, nm] : parentOf(dst);
      if (!to) throw new Error(`mv: cannot move '${src}' to '${dst}': No such file or directory`);
      if (!can(from, u, 'w') || !can(to, u, 'w')) throw new Error(`mv: cannot move '${src}': Permission denied`);
      delete from.kids[nm]; to.kids[newName] = n; return '';
    },
    chmod: (args, i, u) => {
      const [mode, ...files] = args;
      if (!files.length) throw new Error('usage: chmod MODE FILE');
      for (const p of files) {
        const n = get(p);
        if (!n) throw new Error(`chmod: cannot access '${p}': No such file or directory`);
        if (u !== 'root' && n.owner !== u) throw new Error(`chmod: changing permissions of '${p}': Operation not permitted`);
        n.mode = applyMode(n.mode, mode);
      }
      return '';
    },
    chown: (args, i, u) => {
      const [owner, ...files] = args;
      if (u !== 'root') throw new Error(`chown: changing ownership of '${files[0]}': Operation not permitted`);
      files.forEach((p) => { const n = get(p); if (!n) throw new Error(`chown: cannot access '${p}': No such file or directory`); n.owner = owner.split(':')[0]; });
      return '';
    },
    apt: (args, i, u) => {
      if (args[0] !== 'install' && args[0] !== 'update') return 'usage: apt install PACKAGE | apt update\n';
      if (u !== 'root') throw new Error('E: Could not open lock file /var/lib/dpkg/lock-frontend - open (13: Permission denied)\nE: Unable to acquire the dpkg frontend lock, are you root?');
      if (args[0] === 'update') return 'Hit:1 http://archive.ubuntu.com/ubuntu noble InRelease\nReading package lists... Done\n';
      const pkg = args.filter((a) => !a.startsWith('-'))[1] || '';
      if (pkg) writeFile('apt', `/usr/bin/${pkg}`, '#!/bin/bash\necho "' + pkg + ' is installed"\n', false, 'root'), (get(`/usr/bin/${pkg}`).mode = 'rwxr-xr-x');
      return `Reading package lists... Done\nSetting up ${pkg} ...\n`;
    },
    man: (a) => (MAN[a[0]] ? `${a[0]} – ${MAN[a[0]]}\n` : `No manual entry for ${a[0] || '?'}\n`),
    help: () => Object.keys(MAN).join('  ') + '\n',
  };
  CMDS.less = CMDS.more = CMDS.cat;

  function runScript(path, args, u) {
    const n = get(path);
    if (!n) throw new Error(`bash: ${path}: No such file or directory`);
    if (!can(n, u, 'x')) throw new Error(`bash: ${path}: Permission denied`);
    const saved = { ...sh.vars };
    args.forEach((a, k) => (sh.vars[k + 1] = a));
    let out = '';
    for (const l of lines(n.text)) { const t = l.trim(); if (!t || t.startsWith('#')) continue; out += exec(t, u); }
    sh.vars = saved;
    return out;
  }

  function exec(line, asUser = sh.user) {
    line = line.replace(/\$\{?(\w+)\}?/g, (m, v) => (v in sh.vars ? sh.vars[v] : v === 'USER' ? user : v === 'HOME' ? home : v === 'PWD' ? sh.cwd : m));
    const assign = line.match(/^(\w+)=(.*)$/);
    if (assign) { sh.vars[assign[1]] = assign[2].replace(/^["']|["']$/g, ''); return ''; }
    const toks = tokenize(line);
    const segs = [[]]; let redirect = null;
    for (let k = 0; k < toks.length; k++) {
      const t = toks[k];
      if (t.op === '|') segs.push([]);
      else if (t.op) { redirect = { append: t.op === '>>', file: toks[++k]?.s }; }
      else segs[segs.length - 1].push(t);
    }
    let data = '';
    for (const seg of segs) {
      let words = expand(seg), u = asUser;
      if (words[0] === 'sudo') { words = words.slice(1); u = 'root'; }
      if (!words.length) continue;
      const [cmd, ...args] = words;
      sh.curUser = u;
      if (cmd.includes('/')) data = runScript(cmd, args, u);
      else if (CMDS[cmd]) data = CMDS[cmd](args, data, u);
      else if (get(`/usr/bin/${cmd}`)) data = runScript(`/usr/bin/${cmd}`, args, u);
      else throw new Error(`${cmd}: command not found`);
    }
    if (redirect) { if (!redirect.file) throw new Error('bash: syntax error near unexpected token `newline\''); writeFile('bash', redirect.file, data, redirect.append, asUser); return ''; }
    return data;
  }

  /** Run one command line; returns { out, err } as text. */
  sh.run = (line) => {
    line = line.trim();
    sh.clear = false; sh.stderr = [];
    if (!line) return { out: '', err: '' };
    sh.history.push(line);
    try { const out = exec(line); sh.last = out; return { out, err: sh.stderr.join('\n') }; } catch (e) { sh.last = ''; return { out: '', err: e.message }; }
  };
  sh.prompt = () => `${sh.user}@${host}:${sh.cwd === home ? '~' : sh.cwd.startsWith(home + '/') ? '~' + sh.cwd.slice(home.length) : sh.cwd}$`;
  sh.complete = (word) => {
    const i = word.lastIndexOf('/'), dir = i < 0 ? '.' : word.slice(0, i) || '/', d = get(dir);
    if (d?.type !== 'd') return [];
    return Object.keys(d.kids).filter((k) => k.startsWith(word.slice(i + 1))).map((k) => word.slice(0, i + 1) + k + (d.kids[k].type === 'd' ? '/' : ''));
  };
  return sh;
}

/** chmod: 755 or u+x / go-w / a=r */
export function applyMode(mode, spec) {
  if (/^[0-7]{3}$/.test(spec)) return [...spec].map((d) => ['r', 'w', 'x'].map((c, k) => (+d & (4 >> k) ? c : '-')).join('')).join('');
  const m = spec.match(/^([ugoa]*)([+\-=])([rwx]+)$/);
  if (!m) throw new Error(`chmod: invalid mode: '${spec}'`);
  const who = (m[1] || 'a').replace('a', 'ugo');
  const bits = [...mode];
  [...who].forEach((w) => {
    const off = { u: 0, g: 3, o: 6 }[w];
    ['r', 'w', 'x'].forEach((c, k) => {
      if (m[2] === '=') bits[off + k] = m[3].includes(c) ? c : '-';
      else if (m[3].includes(c)) bits[off + k] = m[2] === '+' ? c : '-';
    });
  });
  return bits.join('');
}

const MAN = {
  pwd: 'print the current directory', ls: 'list files (-l details, -a hidden)', cd: 'change directory (.., ~, -)', cat: 'print a file', less: 'read a file',
  head: 'first lines (-n N)', tail: 'last lines (-n N)', grep: 'search text (-i -n -v -c -r -l)', find: 'search files (-name, -type f|d)', wc: 'count lines/words (-l)',
  sort: 'sort lines (-n -r -u)', uniq: 'merge repeated lines (-c counts)', cut: 'pick columns (-d SEP -f N)', echo: 'print text', mkdir: 'make a directory (-p)',
  touch: 'create an empty file', cp: 'copy', mv: 'move or rename', rm: 'remove (-r folders)', chmod: 'change permissions (755, u+x)', chown: 'change owner (root only)',
  sudo: 'run one command as root', apt: 'install software (needs sudo)', whoami: 'your user name', id: 'your user and groups', history: 'commands you typed', clear: 'clear the screen', man: 'short help',
};
