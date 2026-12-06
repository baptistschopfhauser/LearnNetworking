import { analogy, note, warn, deep, os, todo } from './blocks.js';

// Course "Automating with Bash & Python" (same ids as code.de.js)
export const CODE_EN = [
  /* ============================================================ */
  {
    id: 'bash-scripts', level: 'automation', icon: '📜', color: '#7ee787', minutes: 14,
    title: 'Bash scripts: automating commands',
    summary: 'Turn single commands into scripts: variables, arguments, conditions, loops – and a log analyser.',
    body: `
<h2 id="why">Why scripts?</h2>
<p>Anything you type into the shell twice you can write into a file and repeat with one command. A <strong>Bash script</strong> is exactly that: a text file full of commands that run one after another. Admins and security people use them every day for backups, log analysis and checks.</p>
${analogy('A script is a recipe: instead of thinking about what comes next every time, you follow the written steps – and someone else can cook it exactly the same way.')}

<h2 id="first">Your first script</h2>
<pre class="code"><span class="c">#!/bin/bash</span>
<span class="c"># report.sh – counts errors in the log</span>
echo "Errors today:"
grep -c ERROR /var/log/app.log</pre>
<ul>
<li>The first line <code>#!/bin/bash</code> (the <em>shebang</em>) tells the system which program runs the script.</li>
<li><code>chmod +x report.sh</code> makes it executable (see the lesson "Permissions, sudo &amp; packages").</li>
<li><code>./report.sh</code> starts it. The <code>./</code> means "here in the current folder".</li>
</ul>

<h2 id="vars">Variables and arguments</h2>
<pre class="code">NAME="Ada"                 <span class="c"># no spaces around the =</span>
echo "Hello $NAME"
LOG=/var/log/nginx/access.log
echo "Lines: $(wc -l &lt; $LOG)"   <span class="c"># $( ) inserts a command's output</span>

echo "First argument: $1"   <span class="c"># ./script.sh Ada  →  $1 = Ada</span></pre>
<p><code>$1</code>, <code>$2</code> … are the arguments you pass when starting it. That makes a script reusable: <code>./check.sh 192.168.1.1</code>.</p>

<h2 id="logic">Conditions and loops</h2>
<pre class="code">if [ -z "$1" ]; then         <span class="c"># -z: is it empty?</span>
  echo "Usage: $0 &lt;logfile&gt;"
  exit 1
fi

for ip in 192.168.1.1 192.168.1.20 8.8.8.8; do
  if ping -c 1 -W 1 "$ip" &gt; /dev/null; then
    echo "$ip is reachable"
  else
    echo "$ip does not answer"
  fi
done</pre>
${note('Every command has an <strong>exit code</strong>: 0 means success, anything else an error. <code>if</code> checks exactly that code – which is why <code>if ping …</code> works directly.')}

<h2 id="lab">Practice in the terminal</h2>
<p>Analyse a web server log and write your first own script – in the simulated Ubuntu:</p>
<div data-widget="shell" data-set="bash"></div>
${warn('Read scripts from the internet before you run them. <code>curl … | bash</code> in particular runs someone else\'s code with your permissions.')}

${deep('Good habits for robust scripts', `
<p>Put <code>set -euo pipefail</code> under the shebang line: the script then stops on errors (<code>-e</code>), on unknown variables (<code>-u</code>) and when part of a pipe fails. Always quote variables (<code>"$1"</code>), otherwise file names with spaces break. And check your scripts with <strong>shellcheck</strong> – it finds typical mistakes automatically.</p>`)}
`,
    checks: [
      { after: 'first', q: 'What is the line #!/bin/bash at the top for?', a: ['It sets which program runs the script', 'It is an ordinary comment with no effect', 'It makes the script executable'], c: 0, why: 'The shebang picks the interpreter. Only chmod +x makes it executable.' },
      { after: 'vars', q: 'You start ./scan.sh 10.0.0.1. What is in $1?', a: ['10.0.0.1', './scan.sh', 'Nothing'], c: 0, why: '$1 is the first argument; $0 would be the script\'s name.' },
      { after: 'logic', q: 'Which exit code means success?', a: ['0', '1', '255'], c: 0, why: 'In the shell 0 is success, any other number an error.' },
    ],
    quiz: [
      { q: 'Why does NAME = "Ada" fail?', a: ['Bash allows no spaces around the =', 'Names must be lower case', 'Quotes are forbidden', 'It does not fail'], c: 0, why: 'With spaces Bash thinks NAME is a command.' },
      { q: 'What does $(wc -l < file) do?', a: ['Inserts the command\'s output at that spot', 'Deletes the file', 'Starts a loop', 'Comments out the line'], c: 0, why: 'Command substitution: the output becomes part of the text.' },
      { q: 'What does set -e do in a script?', a: ['The script stops at the first error', 'It enables colours', 'It makes the script faster', 'It sets a variable e'], c: 0, why: 'Otherwise a script just carries on after an error – often with nasty results.' },
      { q: 'Why is curl https://… | bash risky?', a: ['It runs someone else\'s code unchecked with your permissions', 'curl is outdated', 'It only works on Windows', 'It is not risky'], c: 0, why: 'Download and read first, then run.' },
    ],
  },
  /* ============================================================ */
  {
    id: 'python-basics', level: 'automation', icon: '🐍', color: '#7ee787', minutes: 15,
    title: 'Python basics',
    summary: 'Variables, lists, loops and functions – with real Python right here in the browser.',
    body: `
<h2 id="why">Why Python?</h2>
<p>Bash is great for short chains of commands. As soon as you want to process data, calculate or nest conditions, it gets painful. <strong>Python</strong> reads almost like English, runs everywhere and is the standard language for automation, security tools and data analysis.</p>
${os({
  win: `<p>Install Python from <a href="https://www.python.org/downloads/" target="_blank" rel="noopener">python.org</a> and tick <b>"Add python.exe to PATH"</b> in the installer. Then in PowerShell: <code>python --version</code>.</p>`,
  mac: `<p>Type <code>python3 --version</code> in the terminal – macOS then offers to install the developer tools including Python. Alternatively <code>brew install python</code>.</p>`,
  linux: `<p>Ubuntu already ships Python 3: <code>python3 --version</code>. For extra packages: <code>sudo apt install python3-pip python3-venv</code>.</p>`,
})}
${note('You do not need to install anything for this lesson: the code boxes below run real Python in your browser.')}

<h2 id="vars">Variables and output</h2>
<p>A variable is a name for a value. With an <em>f-string</em> (<code>f"…{name}…"</code>) you put values into text:</p>
<div data-widget="python" data-task="vars"></div>

<h2 id="loops">Lists and loops</h2>
<p>A <strong>list</strong> collects many values: <code>["ok", "fail"]</code>. With <code>for x in list:</code> you go through it item by item. Important: Python recognises blocks by their <strong>indentation</strong> (4 spaces), not by brackets.</p>
<div data-widget="python" data-task="loop"></div>

<h2 id="func">Functions</h2>
<p>A <strong>function</strong> bundles code under a name, takes values and returns a result (<code>return</code>). Text has handy methods such as <code>.startswith()</code>, <code>.split()</code> and <code>.lower()</code>.</p>
<div data-widget="python" data-task="func"></div>
${analogy('A function is like a kitchen appliance: ingredients in (parameters), press the button, result out (return). You do not need to know how it works inside to use it.')}

${deep('Dictionaries: look values up by name', `
<p>Next to lists the <strong>dictionary</strong> is the most important data type: <code>ports = {"ssh": 22, "http": 80}</code>. <code>ports["ssh"]</code> gets you 22. Perfect for counting: <code>counter[ip] = counter.get(ip, 0) + 1</code> – exactly what you need in the next lesson.</p>`)}
`,
    checks: [
      { after: 'vars', q: 'What does print(f"Port {p}") print if p = 22?', a: ['Port 22', 'Port {p}', 'f"Port 22"'], c: 0, why: 'In an f-string {p} is replaced by the variable\'s value.' },
      { after: 'loops', q: 'How does Python know which lines belong to the loop?', a: ['By their indentation', 'By curly braces', 'By a semicolon'], c: 0, why: 'Indented lines after the colon form the block.' },
      { after: 'func', q: 'What does return do in a function?', a: ['Hands a result back to the caller', 'Prints text on the screen', 'Restarts the function'], c: 0, why: 'print shows something; return delivers a value to keep working with.' },
    ],
    quiz: [
      { q: 'What type is ["a", "b", "c"]?', a: ['List', 'Dictionary', 'String', 'Number'], c: 0, why: 'Square brackets make a list.' },
      { q: 'What does "10.0.0.5".split(".") return?', a: ['["10", "0", "0", "5"]', '10005', '"10 0 0 5"', 'An error'], c: 0, why: 'split cuts text at the separator into a list.' },
      { q: 'What is len(["ok", "fail", "fail"])?', a: ['3', '2', '"fail"', '0'], c: 0, why: 'len counts the items.' },
      { q: 'What happens with for x in range(3): print(x)?', a: ['It prints 0, 1, 2', 'It prints 1, 2, 3', 'It prints 3', 'Endless loop'], c: 0, why: 'range(3) counts from 0 to 2.' },
    ],
  },
  /* ============================================================ */
  {
    id: 'python-net', level: 'automation', icon: '🔎', color: '#7ee787', minutes: 16,
    title: 'Python projects: logs, ports, reports',
    summary: 'Three small security tools: a log analyser, a port checker for your lab and a report.',
    body: `
<h2 id="logs">Project 1: find attackers in the log</h2>
<p>In the lesson "Searching logs with grep" you counted failed SSH logins with grep. With Python you get a table per IP address – the basis of tools like <em>fail2ban</em>, which blocks attackers automatically.</p>
<div data-widget="python" data-task="logparse"></div>
${os({
  win: `<p>On Windows login attempts are not in a text file but in the Event Viewer (Security log, event ID 4625). So practise in your Ubuntu VM with <code>/var/log/auth.log</code>.</p>`,
  mac: `<p>macOS writes logs in its own format (<code>log show</code>). Practise in your Ubuntu VM with <code>/var/log/auth.log</code>.</p>`,
  linux: `<p>Read the real log: <code>LOG = open("/var/log/auth.log").read()</code> – that needs <code>sudo python3 script.py</code>, because only root may read the log.</p>`,
})}

<h2 id="ports">Project 2: port checker</h2>
<p>A port scanner tries whether it can open a TCP connection to a port (see "TCP &amp; UDP"). In the browser Python may not open real connections, so there is a simulated lab VM here:</p>
<div data-widget="python" data-task="ports"></div>
<p>On your computer the real <code>check_port</code> function looks like this:</p>
<pre class="code">import socket

def check_port(host, port):
    s = socket.socket()
    s.settimeout(0.5)
    ok = s.connect_ex((host, port)) == 0   <span class="c"># 0 = connection works</span>
    s.close()
    return ok</pre>
${warn('Only scan devices you own – your VM, your own router. Scanning other people\'s networks can be illegal and is often treated as an attack. See "Hacking legally: your own lab".')}

<h2 id="report">Project 3: a report</h2>
<p>Tools are only as good as their output. <code>collections.Counter</code> counts for you and knows the most frequent entries via <code>most_common()</code>:</p>
<div data-widget="python" data-task="report"></div>
${note('Next you could write the report to a file (<code>open("report.txt", "w").write(...)</code>) and run the script every morning with <code>cron</code>.')}

<h2 id="next">On your own computer</h2>
${todo('python-local', ['Installed Python locally and ran <code>python3 --version</code>', 'Saved the log analyser as <code>logscan.py</code> and ran it in the VM on the real auth.log', 'Ran the port checker against your own VM', 'Extended one of the projects (e.g. report to a file, ports as argument)'])}

${deep('Going further with libraries', `
<p>Python's strength is its libraries: <strong>requests</strong> for HTTP requests (e.g. your own tests against the Juice Shop), <strong>scapy</strong> for building and reading your own packets, <strong>ipaddress</strong> (built in) for subnet maths. Install with <code>pip install requests</code> – ideally in a virtual environment: <code>python3 -m venv .venv</code>.</p>`)}
`,
    checks: [
      { after: 'logs', q: 'What does fails[ip] = fails.get(ip, 0) + 1 do?', a: ['Counts the IP up by one, even if it is new', 'Deletes the IP', 'Resets the counter to 1'], c: 0, why: 'get returns 0 if the IP is not in the dictionary yet.' },
      { after: 'ports', q: 'Whom may you scan with your port checker?', a: ['Only your own devices or with permission', 'Any public IP', 'The school website'], c: 0, why: 'Scanning other people\'s systems can be illegal.' },
      { after: 'report', q: 'What does Counter(["a","b","a"]).most_common(1) return?', a: ['[("a", 2)]', '["a"]', '2'], c: 0, why: 'most_common(n) returns the n most frequent (value, count) pairs.' },
    ],
    quiz: [
      { q: 'What does connect_ex(...) == 0 mean in the port check?', a: ['The TCP connection worked – the port is open', 'The port is closed', 'The host does not exist', 'A timeout'], c: 0, why: 'connect_ex returns 0 on success, otherwise an error code.' },
      { q: 'Why does reading /var/log/auth.log need sudo?', a: ['Only root may read the log', 'Python always needs sudo', 'The file is encrypted', 'It does not need sudo'], c: 0, why: 'Logs with login data are protected for good reason.' },
      { q: 'What is python3 -m venv .venv for?', a: ['Creating a separate environment for a project\'s packages', 'Starting a VPN', 'Uninstalling Python', 'Encrypting the code'], c: 0, why: 'That way packages of different projects do not get in each other\'s way.' },
      { q: 'Which tool blocks attackers automatically based on logs?', a: ['fail2ban', 'Wireshark', 'Burp', 'grep'], c: 0, why: 'fail2ban reads logs and blocks IPs with too many failures via the firewall.' },
    ],
  },
];
