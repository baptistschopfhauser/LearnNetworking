import { $, widgetShell, store, esc } from '../core.js';
import { tr } from '../i18n.js';
// Real Python in the browser (Pyodide, loaded on the first Run). <div data-widget="python" data-task="id">
// Runs in a Web Worker so an endless loop can be stopped by killing the worker.

const PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
const WORKER = `importScripts('${PYODIDE}pyodide.js');
const ready = loadPyodide({ indexURL: '${PYODIDE}' });
ready.then(() => postMessage({ ready: true }), (e) => postMessage({ fatal: String(e) }));
const short = (e) => { const l = String(e.message || e).trim().split('\\n'), i = l.findIndex((x) => x.includes('File "<exec>"')); return (i < 0 ? l.slice(-3) : l.slice(i)).join('\\n'); };
onmessage = async (e) => {
  const py = await ready; let out = '';
  py.setStdout({ batched: (s) => { out += s + '\\n'; } }); py.setStderr({ batched: (s) => { out += s + '\\n'; } });
  const ns = py.globals.get('dict')();
  try { py.runPython(e.data.setup || '', { globals: ns }); py.runPython(e.data.code, { globals: ns }); }
  catch (err) { postMessage({ out, err: short(err) }); ns.destroy(); return; }
  let ok = null, terr = '';
  ns.set('__out__', out);
  if (e.data.test) { try { ok = py.runPython(e.data.test, { globals: ns }) === true; } catch (err) { ok = false; terr = short(err); } }
  postMessage({ out, ok, terr }); ns.destroy();
};`;

const LOG = `Dec  3 09:12:01 sshd[812]: Failed password for root from 203.0.113.9
Dec  3 09:12:04 sshd[812]: Failed password for root from 203.0.113.9
Dec  3 09:20:44 sshd[901]: Accepted password for ada from 192.168.1.42
Dec  3 09:31:10 sshd[955]: Failed password for root from 198.51.100.4
Dec  3 09:31:13 sshd[955]: Failed password for ubuntu from 198.51.100.4
Dec  3 09:55:19 sshd[1022]: Failed password for root from 203.0.113.9
Dec  3 09:55:22 sshd[1022]: Failed password for test from 203.0.113.9
Dec  3 10:02:51 sshd[1100]: Failed password for ada from 192.168.1.50
Dec  3 10:02:58 sshd[1100]: Accepted password for ada from 192.168.1.50`;
const SETUP_LOG = `LOG = """${LOG}"""\n`;
// A pretend lab host: the browser cannot open real TCP sockets.
const SETUP_PORTS = `def check_port(host, port):
    """Simulated: is a TCP port open on your lab machine?"""
    if host != "192.168.56.10":
        raise ConnectionError("not your lab machine – only scan 192.168.56.10")
    return port in (22, 80, 8080)
`;

const TASKS = {
  vars: {
    t: tr('Change the values so it prints: Router R1 has 4 ports', 'Ändere die Werte, sodass ausgegeben wird: Router R1 hat 4 Ports'),
    code: tr('name = "R1"\nports = 2\nprint(f"Router {name} has {ports} ports")\n', 'name = "R1"\nports = 2\nprint(f"Router {name} hat {ports} Ports")\n'),
    hint: tr('Only the number in ports = ... needs to change.', 'Nur die Zahl bei ports = ... muss sich ändern.'),
    test: tr(`"Router R1 has 4 ports" in __out__`, `"Router R1 hat 4 Ports" in __out__`),
  },
  loop: {
    t: tr('Count the failed logins and print the number', 'Zähle die fehlgeschlagenen Logins und gib die Zahl aus'),
    code: tr('logins = ["ok", "fail", "fail", "ok", "fail", "fail"]\nfails = 0\nfor x in logins:\n    # TODO: if x is "fail", add 1 to fails\n    pass\nprint(fails)\n', 'logins = ["ok", "fail", "fail", "ok", "fail", "fail"]\nfails = 0\nfor x in logins:\n    # TODO: wenn x "fail" ist, erhöhe fails um 1\n    pass\nprint(fails)\n'),
    hint: 'if x == "fail":\n        fails += 1',
    test: 'fails == 4',
  },
  func: {
    t: tr('Finish is_private(ip): True for 10.x.x.x and 192.168.x.x', 'Vervollständige is_private(ip): True für 10.x.x.x und 192.168.x.x'),
    code: tr('def is_private(ip):\n    # TODO: return True for private addresses\n    return False\n\nfor ip in ["10.0.0.5", "8.8.8.8", "192.168.1.20", "203.0.113.9"]:\n    print(ip, is_private(ip))\n', 'def is_private(ip):\n    # TODO: True für private Adressen zurückgeben\n    return False\n\nfor ip in ["10.0.0.5", "8.8.8.8", "192.168.1.20", "203.0.113.9"]:\n    print(ip, is_private(ip))\n'),
    hint: 'return ip.startswith("10.") or ip.startswith("192.168.")',
    test: 'all([is_private("10.1.2.3"), is_private("192.168.0.1"), not is_private("8.8.8.8"), not is_private("192.169.0.1"), not is_private("110.0.0.1")])',
  },
  logparse: {
    t: tr('Build a dict fails = {ip: number of failed logins}', 'Baue ein Dictionary fails = {ip: Anzahl fehlgeschlagener Logins}'),
    setup: SETUP_LOG,
    code: tr('# LOG holds the lines of /var/log/auth.log\nfails = {}\nfor line in LOG.splitlines():\n    if "Failed password" in line:\n        ip = line.split()[-1]   # last word = IP address\n        # TODO: count this ip in fails\nprint(fails)\n', '# LOG enthält die Zeilen von /var/log/auth.log\nfails = {}\nfor line in LOG.splitlines():\n    if "Failed password" in line:\n        ip = line.split()[-1]   # letztes Wort = IP-Adresse\n        # TODO: diese ip in fails zählen\nprint(fails)\n'),
    hint: 'fails[ip] = fails.get(ip, 0) + 1',
    test: 'fails == {"203.0.113.9": 4, "198.51.100.4": 2, "192.168.1.50": 1}',
  },
  ports: {
    t: tr('Collect the open ports of your lab machine 192.168.56.10 in open_ports', 'Sammle die offenen Ports deiner Labor-VM 192.168.56.10 in open_ports'),
    setup: SETUP_PORTS,
    code: tr('host = "192.168.56.10"   # your own lab VM\nopen_ports = []\nfor port in [21, 22, 25, 80, 443, 3306, 8080]:\n    # TODO: if check_port(host, port) is True, append port\n    pass\nprint("open:", open_ports)\n', 'host = "192.168.56.10"   # deine eigene Labor-VM\nopen_ports = []\nfor port in [21, 22, 25, 80, 443, 3306, 8080]:\n    # TODO: wenn check_port(host, port) True ist, port anhängen\n    pass\nprint("offen:", open_ports)\n'),
    hint: 'if check_port(host, port):\n        open_ports.append(port)',
    test: 'open_ports == [22, 80, 8080]',
  },
  report: {
    t: tr('Print a report: the IP with the most failed logins and its count', 'Gib einen Bericht aus: die IP mit den meisten Fehlversuchen und deren Anzahl'),
    setup: SETUP_LOG,
    code: tr('from collections import Counter\n\nips = [l.split()[-1] for l in LOG.splitlines() if "Failed password" in l]\ncounts = Counter(ips)\n\nprint("== SSH report ==")\nprint("failed logins:", len(ips))\n# TODO: print the top IP and its count, e.g. with counts.most_common(1)\n', 'from collections import Counter\n\nips = [l.split()[-1] for l in LOG.splitlines() if "Failed password" in l]\ncounts = Counter(ips)\n\nprint("== SSH-Bericht ==")\nprint("Fehlversuche:", len(ips))\n# TODO: Top-IP und Anzahl ausgeben, z. B. mit counts.most_common(1)\n'),
    hint: 'ip, n = counts.most_common(1)[0]\nprint("top:", ip, n)',
    test: '"203.0.113.9" in __out__ and "4" in __out__.split("203.0.113.9", 1)[1]',
  },
};
export const PY_TASKS = Object.keys(TASKS);

let worker = null, ready = null;
function boot() {
  if (worker) return ready;
  worker = new Worker(URL.createObjectURL(new Blob([WORKER], { type: 'text/javascript' })));
  ready = new Promise((res, rej) => {
    worker.onmessage = (e) => (e.data.ready ? res() : rej(new Error(e.data.fatal)));
    worker.onerror = (e) => rej(new Error(e.message || 'worker failed'));
  }).catch((e) => { worker?.terminate(); worker = null; throw e; });
  return ready;
}
function run(job, ms = 10000) {
  return new Promise((res) => {
    const timer = setTimeout(() => { worker.terminate(); worker = null; res({ timeout: true }); }, ms);
    worker.onmessage = (e) => { clearTimeout(timer); res(e.data); };
    worker.postMessage(job);
  });
}

export function python(mount, data = {}) {
  const id = TASKS[data.task] ? data.task : 'vars', task = TASKS[id];
  const w = widgetShell('python3 · ' + id + '.py', { foot: `<span>${tr('Real Python 3, running in your browser. The first start downloads it once (~10 MB).', 'Echtes Python 3, direkt in deinem Browser. Beim ersten Start wird es einmalig geladen (~10 MB).')}</span>` });
  mount.appendChild(w);
  const body = $('.widget-body', w);
  const isDone = () => !!store.get().awarded['py-' + id];
  body.innerHTML = `<p class="py-task"><span class="tag ${isDone() ? 'mint' : ''}">${isDone() ? '✓' : tr('Task', 'Aufgabe')}</span> ${esc(task.t)}</p>
    <textarea class="py-ed mono" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="${tr('Python code', 'Python-Code')}"></textarea>
    <div class="btn-row"><button class="btn small py-run">▶ ${tr('Run', 'Ausführen')}</button><button class="btn small ghost py-hint">💡 ${tr('Hint', 'Tipp')}</button><button class="btn small ghost py-reset">↺ ${tr('Reset', 'Zurücksetzen')}</button></div>
    <pre class="code py-out" aria-live="polite"></pre>`;
  const ed = $('.py-ed', body), out = $('.py-out', body), btn = $('.py-run', body);
  const fit = () => { ed.style.height = 'auto'; ed.style.height = ed.scrollHeight + 4 + 'px'; };
  const reset = () => { ed.value = task.code; fit(); out.innerHTML = `<span class="c">${tr('# Output appears here.', '# Hier erscheint die Ausgabe.')}</span>`; };
  reset();
  ed.addEventListener('input', fit);
  ed.addEventListener('keydown', (e) => {
    if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); ed.setRangeText('    ', ed.selectionStart, ed.selectionEnd, 'end'); }
    else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); btn.click(); }
  });
  $('.py-reset', body).addEventListener('click', reset);
  $('.py-hint', body).addEventListener('click', () => { out.innerHTML = `<span class="c">${tr('# Hint:', '# Tipp:')}</span>\n${esc(task.hint)}`; });
  btn.addEventListener('click', async () => {
    btn.disabled = true;
    try {
      if (!worker) { out.innerHTML = `<span class="c">${tr('# Loading Python … (only the first time)', '# Python wird geladen … (nur beim ersten Mal)')}</span>`; await boot(); }
      else await ready;
      out.innerHTML = `<span class="c">${tr('# Running …', '# Läuft …')}</span>`;
      const r = await run({ setup: task.setup, code: ed.value, test: task.test }); // tests may read __out__ (what was printed)
      if (r.timeout) { out.innerHTML = `<span class="r">${tr('Stopped after 10 s – is there an endless loop?', 'Nach 10 s abgebrochen – gibt es eine Endlosschleife?')}</span>`; return; }
      let html = r.out ? esc(r.out.replace(/\n$/, '')) : `<span class="c">${tr('(no output)', '(keine Ausgabe)')}</span>`;
      if (r.err) html += `\n<span class="r">${esc(r.err)}</span>`;
      else if (r.ok) {
        html += `\n<span class="g">✓ ${tr('Task solved!', 'Aufgabe gelöst!')}</span>`;
        if (!isDone()) { store.award('py-' + id, 15, 'Python: ' + task.t); const tag = $('.py-task .tag', body); tag.className = 'tag mint'; tag.textContent = '✓'; }
      } else html += `\n<span class="c">${tr('# Runs – but the task is not solved yet.', '# Läuft – aber die Aufgabe ist noch nicht gelöst.')}${r.terr ? ' (' + esc(r.terr) + ')' : ''}</span>`;
      out.innerHTML = html;
    } catch (e) {
      out.innerHTML = `<span class="r">${tr('Could not load Python. Are you offline? ', 'Python konnte nicht geladen werden. Bist du offline? ')}(${esc(e.message)})</span>`;
    } finally { btn.disabled = false; }
  });
}
