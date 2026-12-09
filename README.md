# PacketCraft — learn networking by playing [**App öffnen**](https://baptistschopfhauser.github.io/LearnNetworking/)

An interactive website that teaches computer networking from the very basics ("what is a network?") up to deep dives on BGP, TCP congestion control, QUIC and TLS 1.3. It has playable 3D games, hands-on labs in every lesson, a flashcard system and XP to track your progress. **The whole site is available in German and English** (switch with the DE/EN button; the default follows your browser).

## What's inside

**22 lessons in 4 tracks.** Each has plain-language explanations, analogies, live labs, optional *deep dive* panels and a quiz.

| Track | Lessons |
|---|---|
| Foundations | What is a network? · Layers (OSI & TCP/IP) · Bits on the wire · Wi‑Fi & wireless |
| Core mechanics | IP addresses & binary · Subnetting · IPv6 in depth · Ethernet, switches & ARP · VLANs & Spanning Tree · Routing · TCP & UDP |
| The Internet you use | DNS · HTTP & TLS · E-mail (SMTP, SPF, DKIM, DMARC) · NAT, firewalls & security · VPNs & WireGuard |
| Pro track | Troubleshooting like a pro · Load balancing, CDNs & scale · Linux network commands · BGP · Docker & Kubernetes networking · Cloud networking (VPCs) |

**23 interactive labs**, among them a simulated Linux terminal with 10 missions, a Wi‑Fi floor-plan planner, a load balancer simulator, an IPv6 compression drill and EUI-64 builder, a switch loop with a broadcast storm and Spanning Tree, a VPN "who sees what" view, an e-mail delivery trace with SPF/DKIM/DMARC checks, a subnet calculator, a TCP tracer with packet loss, a DNS resolver walkthrough and a firewall rule puzzle. Every lab is also available on its own in the toolkit.

**9 3D experiences** (Three.js), all with sound, touch controls (drag to orbit, pinch to zoom) and layouts that adapt to phones:
- **Journey of a Click**: a guided 3D cinematic of a page load: ARP, DNS recursion, TCP, TLS 1.3, HTTP.
- **Network Builder**: place switches and routers, run cables, solve five missions (first LAN → Internet via NAT → two subnets → no single point of failure → DMZ on a budget).
- **Subnet Blocks**: a /24 as a 3D board; pick the right prefix for each team and fit aligned blocks together.
- **DNS Detective**: seven real-world DNS outages; inspect caches and zone files, accuse the guilty server, pick the fix.
- **Packet Sniffer**: Wireshark-style captures with display filters; find the port scanner, ARP spoofer, DNS tunnel or SSH brute forcer.
- **Congestion Racer**: you are TCP Reno's congestion window; slow start, additive increase, halve on 3 duplicate ACKs, on fibre, Wi‑Fi and mobile tracks.
- **Packet Runner**: be an IP packet; longest-prefix match at every router, three difficulty levels, links that fail mid-route.
- **Encapsulation Elevator**: build and unwrap packets layer by layer; 8 scenarios incl. VPN tunnels and HTTP/3.
- **Firewall Defender**: an arcade firewall with growing policies and a DDoS wave.

**Learning system:** a 5-box Leitner flashcard deck (`#/review`) with a daily goal and streak. Every wrong answer in quizzes, the challenge and the games becomes a flashcard automatically. Finishing all lessons unlocks a printable certificate.

**Also:** ⌘K / Ctrl+K search over everything, a profile page with badges and high scores, a glossary of 122 terms, a timed challenge, and progress saved in `localStorage`.

## Run it

```bash
npm install
npm run dev                 # http://localhost:5173 (serves site/)
npm run build               # builds into the repo root
node scripts/selftest.mjs   # checks game rules, IPv6 helpers, flashcards and EN/DE content consistency
```

It's a static site (accounts optionally via Supabase): Vite, vanilla JS and Three.js. Only the active language, and labs, 3D games and the Supabase client only when needed, are downloaded. It is an installable app (PWA): `site/sw.js` precaches every built file (the build fills in the list), so after the first visit it works offline.

## Accounts (optional, Supabase)

With a Supabase project configured, users can sign in with **Google** or e-mail + password, and each user's progress (XP, lessons, flashcards, high scores) is stored in their account and synced across devices. Without it, the site works as before and saves progress in the browser. On a user's first login their guest progress is uploaded; logging out clears the progress on that device.

1. Create a free project at supabase.com.
2. **SQL Editor** → paste `supabase/schema.sql` → **Run**. It creates the `progress` table, the `delete_my_account` function, the `profiles` table for the weekly leaderboard (opt-in, only public rows are readable), a pg_cron job that moves players between leagues every Sunday night, and the `follows` and `duels` tables (duels are only created and scored through the `create_duel` / `submit_duel_score` functions). Running it again is safe.
3. **Project Settings → API**: copy the *Project URL* and the *anon public* key into `site/src/config.js`.
4. **Authentication → URL Configuration**: set *Site URL* to your GitHub Pages URL (e.g. `https://<user>.github.io/LearnNetworking/`) and add `http://localhost:5173/` under *Redirect URLs*.
5. Google login: in Google Cloud Console create an *OAuth client ID* (type *Web application*) with the redirect URI `https://<project-ref>.supabase.co/auth/v1/callback`, then paste its client ID and secret into Supabase **Authentication → Providers → Google** and enable it.
6. `npm run build` and commit.

To reset everyone's progress, bump `PROGRESS_VERSION` in `site/src/core.js` and rebuild: older saves (local and cloud) are then ignored. Signed-in users get a profile page with their Google photo, display name and settings.

## Deploy (GitHub Pages)

The source lives in `site/`. `npm run build` writes the ready-to-serve site (`index.html` + `assets/`) to the **repository root**, and the built files are committed. GitHub Pages works with the default setting:

**Settings → Pages → Source: Deploy from a branch → `<your branch>` / `(root)`**

After changing anything in `site/`, run `npm run build` and commit the updated `index.html` and `assets/`.

## Project layout

```
index.html, assets/      built site (generated, served by GitHub Pages)
site/src/
  main.js                hash router + language toggle
  i18n.js                tr('English', 'Deutsch') helper
  core.js                helpers, progress/XP store, networking math
  srs.js                 Leitner flashcards
  gamelogic.js, net6.js  pure game rules and IPv6 helpers (self-tested)
  pages.js               home, learn, lesson, games, toolkit, glossary, challenge, flashcards, profile, certificate
  data/modules.en.js     lessons in English (defines order and ids)
  data/modules.de.js     lessons in German (same ids)
  data/glossary.*.js     glossary in both languages
  widgets/               2D interactive labs
  three/                 3D globe and games
scripts/selftest.mjs     assertions for the logic and course data
```
