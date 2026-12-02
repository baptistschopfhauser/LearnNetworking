# PacketCraft – Roadmap (Phase für Phase)

## Kontext
PacketCraft (`site/`, Vite + Vanilla JS + Three.js, Supabase für Konten) hat Lernpfad-Karte, Tagesziel/Serie, Schnelltraining, Karteikarten, 7 3D-Spiele und CI.
Der Nutzer will **alle** gebrainstormten Bereiche (Lernen, Motivation, Technik) – umgesetzt **Phase für Phase**: pro Phase ein Pull Request, der Nutzer testet und gibt die nächste Phase frei.
Reihenfolge: erst Lernwert ohne neue Infrastruktur, dann Technik-Basis, dann Sozial-Features (brauchen Supabase-Tabellen), zuletzt Dinge mit externen Abhängigkeiten (KI-API, Domain).

Bestehende Bausteine, die wiederverwendet werden:
- `practice()`, `todayHTML()`, `generatedQuestions()` in `site/src/pages.js` – Trainings-Flow, Herzen, Wiederholung von Fehlern
- `store.addXP / award / days`, `dayStreak()` in `site/src/core.js`
- `srs.flag()` in `site/src/srs.js` – Fehler → Karteikarten
- `subnetInfo / intToIp` (core.js), `net6.js`, `gamelogic.js` – reine Logik für generierte Aufgaben
- `account.js` (Supabase-Client, Login), `supabase/schema.sql` (RLS-Muster)
- `scripts/selftest.mjs` + `.github/workflows/ci.yml` – jede neue reine Logik bekommt Asserts

---

## Phase 1 – Neue Aufgabentypen im Training ✅
- Fragetypen-Feld `kind` in den Trainings-Fragen: `choice` (bisher), `type` (eintippen), `match` (Paare zuordnen), `order` (Reihenfolge).
- Generatoren (reine Funktionen in neuer Datei `site/src/exercises.js`, getestet in selftest):
  - eintippen: Netzadresse/Broadcast/Hosts zu zufälligem Präfix (nutzt `subnetInfo`), IPv6 kürzen (nutzt `net6.js`)
  - zuordnen: Port ↔ Dienst, Schicht ↔ Protokoll
  - Reihenfolge: TCP-Handshake, DNS-Auflösung, DORA (DHCP), TLS-Handshake
- `practice()` rendert je nach `kind`; Mischung ~60 % Auswahl, 40 % neue Typen.
- Prüfen: selftest-Asserts für Generatoren; Playwright-Durchlauf einer Trainingsrunde (Desktop + Handy).

## Phase 2 – Prüfungsmodus + Konto-Komfort ✅
- `#/exam`: 40 Fragen gemischt (alle Typen), 45-min-Timer, kein Sofort-Feedback, am Ende Auswertung pro Abschnitt (Balken) + „Das solltest du wiederholen“ mit Links; Ergebnis in `st.exams` (Verlauf im Profil).
- Konto: „Passwort vergessen“ (`sb.auth.resetPasswordForEmail` + Event `PASSWORD_RECOVERY` → neues Passwort setzen), Fortschritt als JSON exportieren, Konto löschen (Supabase RPC/Edge Function, die `auth.users`-Zeile entfernt – progress fällt per `on delete cascade`).
- Prüfen: Recovery-Flow mit gemocktem Supabase (wie bisherige Playwright-Tests), Export-Datei lesen.

## Phase 3 – Schneller laden + Handy-App (PWA) ✅
- Nur aktive Sprache laden: `data/modules.js` / `glossary.js` per dynamischem Import, `build.target: 'es2022'` in `site/vite.config.js` (Top-Level-Await). Ziel: Startdatei < 250 kB.
- Seiten mit schweren Widgets lazy laden (Lektion/Werkzeuge).
- PWA: `manifest.webmanifest`, Icons, Service Worker (Cache der gebauten Assets, offline-fähig), „App installieren“-Hinweis im Profil.
- Optional später: Serien-Erinnerung per Push (braucht Server-Komponente → Phase 7).
- Prüfen: Build-Größen vergleichen, Lighthouse-PWA-Check mit vorinstalliertem Chromium, Offline-Reload in Playwright.

## Phase 4 – Bestenliste & Ligen ✅
- Supabase: Tabelle `profiles` (user_id, display_name, avatar_url, public bool, week_xp, week_start, league) mit RLS: lesen nur `public = true`, schreiben nur eigene Zeile. SQL in `supabase/schema.sql` ergänzen (Nutzer führt aus).
- Client: beim Sync `week_xp` aus `st.days` (aktuelle Woche) mitschreiben.
- `#/leaderboard`: Top 30 der Woche, eigene Position, Opt-in-Schalter im Profil („In der Bestenliste zeigen“).
- Ligen (Bronze → Diamant): Wochenwechsel per Supabase Scheduled Function (pg_cron) – Top 20 % steigen auf, untere 20 % ab.
- Prüfen: RLS mit zwei Test-Nutzern (fremde private Profile unsichtbar), UI mit gemocktem Supabase.

## Phase 5 – Freunde, Duelle & Belohnungen ✅
- Freunde: Tabelle `follows`, Profil-Seite `#/u/<name>` (öffentliche Stats, Serie, Abzeichen), „Folgen“.
- Duell: asynchron – gleiche 7 Fragen für beide (Seed in Tabelle `duels`), Ergebnisvergleich, XP für Sieger.
- Belohnungen: Serien-Schutz (mit XP kaufbar, schützt 1 verpassten Tag – `dayStreak` berücksichtigt `st.freezes`), XP-Boost-Wochenende, freischaltbare Avatar-Rahmen für Ligen/Abzeichen.
- Prüfen: selftest für Streak-Freeze-Logik; RLS-Tests für follows/duels.

## Phase 6 – Neue Lektionen + neues 3D-Spiel
- Lektionen (EN + DE, Format wie `data/modules.en.js`): Linux-Netzwerkbefehle, BGP-Vertiefung, Docker/Kubernetes-Netzwerke, WLAN-Sicherheit, Cloud-Netzwerke (VPC) – genaue Auswahl vor Start mit Nutzer klären.
- 3D-Spiel (Idee wählen vor Start): „Congestion Racer“ (TCP-Staukontrolle als Rennen) oder „Packet Sniffer“ (Wireshark-artige Analyse, Angreifer finden). Logik rein in `gamelogic.js` + selftest, Muster wie `three/builder.js`.
- Prüfen: selftest EN/DE-Konsistenz (existiert), Spiel per Playwright durchklicken.

## Phase 7 – KI-Tutor + eigene Domain & SEO
- KI-Tutor: „Frag den Tutor“-Knopf in Lektionen und nach falschen Antworten; Supabase Edge Function ruft die Claude API (Schlüssel als Supabase-Secret, nie im Client), Ratenlimit pro Nutzer, Kontext = Lektionstext + Frage. Braucht vom Nutzer einen API-Schlüssel (Kosten!).
- Domain: Nutzer kauft Domain → `CNAME`-Datei + DNS-Anleitung; Supabase Site URL anpassen.
- SEO: Meta/OG-Bilder pro Lektion, `sitemap.xml`, sprechende Titel; ggf. Pre-Render der Lektionen (Hash-Routing ist für Google schlecht → Wechsel auf History-Routing mit `404.html`-Fallback prüfen).
- Prüfen: Edge Function lokal mit gemocktem API-Aufruf, Lighthouse SEO-Score.

---

## Ablauf je Phase
1. Phase starten nach Freigabe durch den Nutzer.
2. Umsetzen auf `claude/compassionate-planck-u76joj`, `npm run build`, `node scripts/selftest.mjs`, Playwright-Checks (Desktop + iPhone), alles inkl. `assets/` committen (CI prüft das).
3. Nutzer erstellt PR → merged nach `main` → GitHub Pages live.
4. Supabase-SQL (Phasen 2, 4, 5) gibt der Nutzer im SQL Editor selbst ein; ich liefere es fertig.

## Offene Punkte zum Klären bei Phasenstart
- Phase 6: welche Lektionen / welches Spiel
- Phase 7: API-Schlüssel und Budget für den KI-Tutor, Wunsch-Domain
