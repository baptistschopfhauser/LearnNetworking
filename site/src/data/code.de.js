import { analogy, note, warn, deep, os, todo } from './blocks.js';

// Kurs „Automatisieren mit Bash & Python“ (gleiche ids wie code.en.js)
export const CODE_DE = [
  /* ============================================================ */
  {
    id: 'bash-scripts', level: 'automation', icon: '📜', color: '#7ee787', minutes: 14,
    title: 'Bash-Skripte: Befehle automatisieren',
    summary: 'Aus einzelnen Befehlen werden Skripte: Variablen, Argumente, Bedingungen, Schleifen – und ein Log-Auswerter.',
    body: `
<h2 id="why">Warum Skripte?</h2>
<p>Alles, was du in der Shell zweimal tippst, kannst du in eine Datei schreiben und mit einem Befehl wiederholen. Ein <strong>Bash-Skript</strong> ist genau das: eine Textdatei voller Befehle, die nacheinander ausgeführt werden. Admins und Security-Leute nutzen sie täglich für Backups, Log-Auswertungen und Checks.</p>
${analogy('Ein Skript ist ein Kochrezept: Statt jedes Mal zu überlegen, was als Nächstes kommt, folgst du den aufgeschriebenen Schritten – und jemand anderes kann es genauso nachkochen.')}

<h2 id="first">Dein erstes Skript</h2>
<pre class="code"><span class="c">#!/bin/bash</span>
<span class="c"># report.sh – zählt Fehler im Log</span>
echo "Fehler heute:"
grep -c ERROR /var/log/app.log</pre>
<ul>
<li>Die erste Zeile <code>#!/bin/bash</code> (<em>Shebang</em>) sagt dem System, welches Programm das Skript ausführt.</li>
<li><code>chmod +x report.sh</code> macht es ausführbar (siehe Lektion „Rechte, sudo &amp; Pakete“).</li>
<li><code>./report.sh</code> startet es. Das <code>./</code> heißt „hier im aktuellen Ordner“.</li>
</ul>

<h2 id="vars">Variablen und Argumente</h2>
<pre class="code">NAME="Ada"                 <span class="c"># kein Leerzeichen um das =</span>
echo "Hallo $NAME"
LOG=/var/log/nginx/access.log
echo "Zeilen: $(wc -l &lt; $LOG)"   <span class="c"># $( ) setzt die Ausgabe eines Befehls ein</span>

echo "Erstes Argument: $1"  <span class="c"># ./skript.sh Ada  →  $1 = Ada</span></pre>
<p><code>$1</code>, <code>$2</code> … sind die Argumente, die du beim Start mitgibst. So wird ein Skript wiederverwendbar: <code>./check.sh 192.168.1.1</code>.</p>

<h2 id="logic">Bedingungen und Schleifen</h2>
<pre class="code">if [ -z "$1" ]; then         <span class="c"># -z: ist leer?</span>
  echo "Benutzung: $0 &lt;logdatei&gt;"
  exit 1
fi

for ip in 192.168.1.1 192.168.1.20 8.8.8.8; do
  if ping -c 1 -W 1 "$ip" &gt; /dev/null; then
    echo "$ip erreichbar"
  else
    echo "$ip antwortet nicht"
  fi
done</pre>
${note('Jeder Befehl hat einen <strong>Exit-Code</strong>: 0 heißt Erfolg, alles andere Fehler. <code>if</code> prüft genau diesen Code – deshalb funktioniert <code>if ping …</code> direkt.')}

<h2 id="lab">Übung im Terminal</h2>
<p>Werte ein Webserver-Log aus und schreib dein erstes eigenes Skript – im simulierten Ubuntu:</p>
<div data-widget="shell" data-set="bash"></div>
${warn('Skripte aus dem Internet erst lesen, dann ausführen. Besonders <code>curl … | bash</code> führt fremden Code mit deinen Rechten aus.')}

${deep('Gute Gewohnheiten für robuste Skripte', `
<p>Schreib <code>set -euo pipefail</code> unter die Shebang-Zeile: Das Skript bricht dann bei Fehlern ab (<code>-e</code>), bei unbekannten Variablen (<code>-u</code>) und wenn ein Teil einer Pipe scheitert. Setz Variablen immer in Anführungszeichen (<code>"$1"</code>), sonst zerbrechen Dateinamen mit Leerzeichen. Und prüf deine Skripte mit <strong>shellcheck</strong> – das Tool findet typische Fehler automatisch.</p>`)}
`,
    checks: [
      { after: 'first', q: 'Wozu dient die Zeile #!/bin/bash am Anfang?', a: ['Sie legt fest, welches Programm das Skript ausführt', 'Sie ist ein normaler Kommentar ohne Wirkung', 'Sie macht das Skript ausführbar'], c: 0, why: 'Die Shebang-Zeile wählt den Interpreter. Ausführbar macht erst chmod +x.' },
      { after: 'vars', q: 'Du startest ./scan.sh 10.0.0.1. Was steht in $1?', a: ['10.0.0.1', './scan.sh', 'Nichts'], c: 0, why: '$1 ist das erste Argument; $0 wäre der Name des Skripts.' },
      { after: 'logic', q: 'Welcher Exit-Code bedeutet Erfolg?', a: ['0', '1', '255'], c: 0, why: 'In der Shell ist 0 Erfolg, jede andere Zahl ein Fehler.' },
    ],
    quiz: [
      { q: 'Warum schlägt NAME = "Ada" fehl?', a: ['In Bash darf um das = kein Leerzeichen stehen', 'Namen müssen kleingeschrieben sein', 'Anführungszeichen sind verboten', 'Es schlägt nicht fehl'], c: 0, why: 'Mit Leerzeichen hält Bash NAME für einen Befehl.' },
      { q: 'Was macht $(wc -l < datei)?', a: ['Setzt die Ausgabe des Befehls an dieser Stelle ein', 'Löscht die Datei', 'Startet eine Schleife', 'Kommentiert die Zeile aus'], c: 0, why: 'Command Substitution: Die Ausgabe wird Teil des Textes.' },
      { q: 'Was bewirkt set -e in einem Skript?', a: ['Das Skript bricht beim ersten Fehler ab', 'Es aktiviert Farben', 'Es macht das Skript schneller', 'Es setzt eine Variable e'], c: 0, why: 'Sonst läuft ein Skript nach einem Fehler einfach weiter – oft mit bösen Folgen.' },
      { q: 'Warum ist curl https://… | bash riskant?', a: ['Es führt fremden Code ungeprüft mit deinen Rechten aus', 'curl ist veraltet', 'Es funktioniert nur unter Windows', 'Es ist nicht riskant'], c: 0, why: 'Erst herunterladen und lesen, dann ausführen.' },
    ],
  },
  /* ============================================================ */
  {
    id: 'python-basics', level: 'automation', icon: '🐍', color: '#7ee787', minutes: 15,
    title: 'Python-Grundlagen',
    summary: 'Variablen, Listen, Schleifen und Funktionen – mit echtem Python direkt hier im Browser.',
    body: `
<h2 id="why">Warum Python?</h2>
<p>Bash ist super für kurze Befehlsketten. Sobald du Daten verarbeiten, rechnen oder Bedingungen verschachteln willst, wird es mühsam. <strong>Python</strong> liest sich fast wie Englisch, läuft überall und ist die Standardsprache für Automatisierung, Security-Tools und Datenanalyse.</p>
${os({
  win: `<p>Installiere Python von <a href="https://www.python.org/downloads/" target="_blank" rel="noopener">python.org</a> und setz beim Installer den Haken <b>„Add python.exe to PATH“</b>. Dann in PowerShell: <code>python --version</code>.</p>`,
  mac: `<p>Im Terminal <code>python3 --version</code> eingeben – macOS bietet dann an, die Entwicklerwerkzeuge samt Python zu installieren. Alternativ <code>brew install python</code>.</p>`,
  linux: `<p>Ubuntu bringt Python 3 schon mit: <code>python3 --version</code>. Für Zusatzpakete: <code>sudo apt install python3-pip python3-venv</code>.</p>`,
})}
${note('Für diese Lektion brauchst du nichts zu installieren: Die Code-Felder unten führen echtes Python in deinem Browser aus.')}

<h2 id="vars">Variablen und Ausgabe</h2>
<p>Eine Variable ist ein Name für einen Wert. Mit einem <em>f-String</em> (<code>f"…{name}…"</code>) baust du Werte in Text ein:</p>
<div data-widget="python" data-task="vars"></div>

<h2 id="loops">Listen und Schleifen</h2>
<p>Eine <strong>Liste</strong> sammelt viele Werte: <code>["ok", "fail"]</code>. Mit <code>for x in liste:</code> gehst du sie Element für Element durch. Wichtig: Python erkennt Blöcke an der <strong>Einrückung</strong> (4 Leerzeichen), nicht an Klammern.</p>
<div data-widget="python" data-task="loop"></div>

<h2 id="func">Funktionen</h2>
<p>Eine <strong>Funktion</strong> fasst Code unter einem Namen zusammen, nimmt Werte entgegen und gibt ein Ergebnis zurück (<code>return</code>). Text hat praktische Methoden wie <code>.startswith()</code>, <code>.split()</code> und <code>.lower()</code>.</p>
<div data-widget="python" data-task="func"></div>
${analogy('Eine Funktion ist wie ein Küchengerät: Zutaten rein (Parameter), Knopf drücken, Ergebnis raus (return). Wie es innen funktioniert, musst du beim Benutzen nicht wissen.')}

${deep('Dictionaries: Werte nach Namen nachschlagen', `
<p>Neben Listen ist das <strong>Dictionary</strong> der wichtigste Datentyp: <code>ports = {"ssh": 22, "http": 80}</code>. Mit <code>ports["ssh"]</code> holst du 22. Perfekt zum Zählen: <code>zaehler[ip] = zaehler.get(ip, 0) + 1</code> – genau das brauchst du in der nächsten Lektion.</p>`)}
`,
    checks: [
      { after: 'vars', q: 'Was gibt print(f"Port {p}") aus, wenn p = 22?', a: ['Port 22', 'Port {p}', 'f"Port 22"'], c: 0, why: 'Im f-String wird {p} durch den Wert der Variable ersetzt.' },
      { after: 'loops', q: 'Woran erkennt Python, welche Zeilen zur Schleife gehören?', a: ['An der Einrückung', 'An geschweiften Klammern', 'An einem Semikolon'], c: 0, why: 'Eingerückte Zeilen nach dem Doppelpunkt bilden den Block.' },
      { after: 'func', q: 'Was macht return in einer Funktion?', a: ['Gibt ein Ergebnis an den Aufrufer zurück', 'Gibt Text auf dem Bildschirm aus', 'Startet die Funktion neu'], c: 0, why: 'print zeigt etwas an; return liefert einen Wert zum Weiterrechnen.' },
    ],
    quiz: [
      { q: 'Welcher Typ ist ["a", "b", "c"]?', a: ['Liste', 'Dictionary', 'String', 'Zahl'], c: 0, why: 'Eckige Klammern bilden eine Liste.' },
      { q: 'Was liefert "10.0.0.5".split(".")?', a: ['["10", "0", "0", "5"]', '10005', '"10 0 0 5"', 'Einen Fehler'], c: 0, why: 'split zerlegt Text am Trennzeichen in eine Liste.' },
      { q: 'Was ergibt len(["ok", "fail", "fail"])?', a: ['3', '2', '"fail"', '0'], c: 0, why: 'len zählt die Elemente.' },
      { q: 'Was passiert bei for x in range(3): print(x)?', a: ['Es gibt 0, 1, 2 aus', 'Es gibt 1, 2, 3 aus', 'Es gibt 3 aus', 'Endlosschleife'], c: 0, why: 'range(3) zählt von 0 bis 2.' },
    ],
  },
  /* ============================================================ */
  {
    id: 'python-net', level: 'automation', icon: '🔎', color: '#7ee787', minutes: 16,
    title: 'Python-Projekte: Logs, Ports, Berichte',
    summary: 'Drei kleine Security-Werkzeuge: einen Log-Auswerter, einen Port-Checker für dein Labor und einen Bericht.',
    body: `
<h2 id="logs">Projekt 1: Angreifer im Log finden</h2>
<p>In der Lektion „Logs durchsuchen mit grep“ hast du fehlgeschlagene SSH-Logins mit grep gezählt. Mit Python bekommst du eine Tabelle pro IP-Adresse – die Grundlage für Werkzeuge wie <em>fail2ban</em>, das Angreifer automatisch sperrt.</p>
<div data-widget="python" data-task="logparse"></div>
${os({
  win: `<p>Auf Windows stehen Anmeldeversuche nicht in einer Textdatei, sondern in der Ereignisanzeige (Security-Log, Ereignis-ID 4625). Übe deshalb in deiner Ubuntu-VM mit <code>/var/log/auth.log</code>.</p>`,
  mac: `<p>macOS schreibt Logs in ein eigenes Format (<code>log show</code>). Übe am besten in deiner Ubuntu-VM mit <code>/var/log/auth.log</code>.</p>`,
  linux: `<p>Echtes Log einlesen: <code>LOG = open("/var/log/auth.log").read()</code> – dafür brauchst du <code>sudo python3 skript.py</code>, weil nur root das Log lesen darf.</p>`,
})}

<h2 id="ports">Projekt 2: Port-Checker</h2>
<p>Ein Port-Scanner probiert, ob er eine TCP-Verbindung zu einem Port aufbauen kann (siehe „TCP &amp; UDP“). Im Browser darf Python keine echten Verbindungen öffnen, deshalb gibt es hier eine simulierte Labor-VM:</p>
<div data-widget="python" data-task="ports"></div>
<p>Auf deinem Computer sieht die echte <code>check_port</code>-Funktion so aus:</p>
<pre class="code">import socket

def check_port(host, port):
    s = socket.socket()
    s.settimeout(0.5)
    ok = s.connect_ex((host, port)) == 0   <span class="c"># 0 = Verbindung klappt</span>
    s.close()
    return ok</pre>
${warn('Scanne nur Geräte, die dir gehören – deine VM, deinen eigenen Router. Fremde Netze zu scannen kann strafbar sein und wird oft als Angriff gewertet. Siehe „Legal hacken: dein eigenes Labor“.')}

<h2 id="report">Projekt 3: Ein Bericht</h2>
<p>Werkzeuge sind nur so gut wie ihre Ausgabe. <code>collections.Counter</code> zählt für dich und kennt mit <code>most_common()</code> die häufigsten Einträge:</p>
<div data-widget="python" data-task="report"></div>
${note('Als Nächstes könntest du den Bericht in eine Datei schreiben (<code>open("bericht.txt", "w").write(...)</code>) und das Skript per <code>cron</code> jeden Morgen laufen lassen.')}

<h2 id="next">Auf deinem eigenen Rechner</h2>
${todo('python-local', ['Python lokal installiert und <code>python3 --version</code> ausgeführt', 'Den Log-Auswerter als <code>logscan.py</code> gespeichert und in der VM mit dem echten auth.log gestartet', 'Den Port-Checker gegen deine eigene VM laufen lassen', 'Eines der Projekte erweitert (z. B. Bericht als Datei, Ports als Argument)'])}

${deep('Weiter mit Bibliotheken', `
<p>Pythons Stärke sind Bibliotheken: <strong>requests</strong> für HTTP-Anfragen (z. B. eigene Tests gegen den Juice Shop), <strong>scapy</strong> zum Bauen und Lesen eigener Pakete, <strong>ipaddress</strong> (eingebaut) zum Rechnen mit Subnetzen. Installiert wird mit <code>pip install requests</code> – am besten in einer virtuellen Umgebung: <code>python3 -m venv .venv</code>.</p>`)}
`,
    checks: [
      { after: 'logs', q: 'Was macht fails[ip] = fails.get(ip, 0) + 1?', a: ['Zählt die IP um eins hoch, auch wenn sie neu ist', 'Löscht die IP', 'Setzt den Zähler auf 1 zurück'], c: 0, why: 'get liefert 0, wenn die IP noch nicht im Dictionary steht.' },
      { after: 'ports', q: 'Wen darfst du mit deinem Port-Checker scannen?', a: ['Nur eigene Geräte oder mit Erlaubnis', 'Jede öffentliche IP', 'Die Schul-Website'], c: 0, why: 'Fremde Systeme zu scannen kann strafbar sein.' },
      { after: 'report', q: 'Was liefert Counter(["a","b","a"]).most_common(1)?', a: ['[("a", 2)]', '["a"]', '2'], c: 0, why: 'most_common(n) gibt die n häufigsten Paare (Wert, Anzahl) zurück.' },
    ],
    quiz: [
      { q: 'Was bedeutet connect_ex(...) == 0 beim Port-Check?', a: ['Die TCP-Verbindung kam zustande – der Port ist offen', 'Der Port ist geschlossen', 'Der Host existiert nicht', 'Ein Timeout'], c: 0, why: 'connect_ex gibt 0 bei Erfolg zurück, sonst einen Fehlercode.' },
      { q: 'Warum braucht das Lesen von /var/log/auth.log sudo?', a: ['Nur root darf das Log lesen', 'Python braucht immer sudo', 'Die Datei ist verschlüsselt', 'Es braucht kein sudo'], c: 0, why: 'Logs mit Anmeldedaten sind aus gutem Grund geschützt.' },
      { q: 'Wozu dient python3 -m venv .venv?', a: ['Eine eigene Umgebung für Pakete eines Projekts anlegen', 'Ein VPN starten', 'Python deinstallieren', 'Den Code verschlüsseln'], c: 0, why: 'So kommen sich Pakete verschiedener Projekte nicht in die Quere.' },
      { q: 'Welches Tool sperrt Angreifer automatisch anhand von Logs?', a: ['fail2ban', 'Wireshark', 'Burp', 'grep'], c: 0, why: 'fail2ban liest Logs und blockiert IPs mit zu vielen Fehlversuchen per Firewall.' },
    ],
  },
];
