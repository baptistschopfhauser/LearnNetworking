// Self-checks for pure logic: node scripts/selftest.mjs
import assert from 'node:assert/strict';
import { grade, isDue, INTERVAL_DAYS } from '../site/src/srs.js';

const DAY = 86400000, t = 1_700_000_000_000;
// Leitner: correct answers climb boxes, a miss drops to box 1 and is due immediately
let c = grade(undefined, true, t); assert.equal(c.box, 2); assert.ok(!isDue(c, t));
c = grade(undefined, false, t); assert.equal(c.box, 1); assert.ok(isDue(c, t));
c = grade(c, true, t); assert.equal(c.box, 2); assert.equal(c.due, t + INTERVAL_DAYS[2] * DAY);
c = grade(grade(grade(grade(c, true, t), true, t), true, t), true, t); assert.equal(c.box, 5);
assert.ok(!isDue(c, t + 15 * DAY)); assert.ok(isDue(c, t + 16 * DAY));
c = grade(c, false, t); assert.equal(c.box, 1); assert.ok(isDue(c, t));
console.log('selftest: srs ok');

import { expand6, compress6, eui64 } from '../site/src/net6.js';
assert.deepEqual(expand6('2001:db8::1'), ['2001', '0db8', '0000', '0000', '0000', '0000', '0000', '0001']);
assert.deepEqual(expand6('::'), Array(8).fill('0000'));
assert.equal(expand6('2001:db8::1::2'), null);           // two ::
assert.equal(expand6('2001:db8:0:0:0:0:0:0:1'), null);   // 9 groups
assert.equal(expand6('12345::1'), null);                 // 5 hex digits
assert.equal(expand6('1:2:3:4:5:6:7::8'), null);         // :: must replace at least one group
assert.equal(compress6(expand6('2001:0db8:0000:0000:0000:ff00:0042:8329')), '2001:db8::ff00:42:8329');
assert.equal(compress6(expand6('2001:db8:0:1:0:0:0:1')), '2001:db8:0:1::1');   // longest run wins
assert.equal(compress6(expand6('2001:0:0:1:0:0:1:1')), '2001::1:0:0:1:1');      // tie → first run
assert.equal(compress6(expand6('2001:db8:1:1:1:1:0:1')), '2001:db8:1:1:1:1:0:1'); // single 0 stays
assert.equal(compress6(expand6('::1')), '::1');
assert.equal(compress6(expand6('fe80::')), 'fe80::');
assert.deepEqual(eui64('00:1a:2b:3c:4d:5e'), ['021a', '2bff', 'fe3c', '4d5e']);
assert.equal(eui64('00:1a:2b'), null);
console.log('selftest: ipv6 ok');

// course data: German lessons mirror English ones; every embedded widget exists
import { MODULES_EN } from '../site/src/data/modules.en.js';
import { MODULES_DE } from '../site/src/data/modules.de.js';
import { WIDGETS } from '../site/src/widgets/index.js';
import { WIDGET_COUNT } from '../site/src/widgets/mount.js';
assert.equal(Object.keys(WIDGETS).length, WIDGET_COUNT, 'update WIDGET_COUNT in widgets/mount.js');
const enById = Object.fromEntries(MODULES_EN.map((m) => [m.id, m]));
for (const m of [...MODULES_EN, ...MODULES_DE]) {
  for (const [, w] of m.body.matchAll(/data-widget="([\w-]+)"/g)) assert.ok(WIDGETS[w], `${m.id}: unknown widget ${w}`);
  m.quiz.forEach((q) => assert.ok(q.c >= 0 && q.c < q.a.length, `${m.id}: bad answer index`));
}
for (const de of MODULES_DE) {
  const en = enById[de.id];
  assert.ok(en, `German lesson ${de.id} has no English twin`);
  assert.equal(de.level, en.level, `${de.id}: level differs`);
  assert.equal(de.quiz.length, en.quiz.length, `${de.id}: quiz length differs`);
  de.quiz.forEach((q, i) => assert.equal(q.c, en.quiz[i].c, `${de.id}: answer ${i} differs`));
  assert.equal((de.body.match(/data-widget/g) || []).length, (en.body.match(/data-widget/g) || []).length, `${de.id}: widget count differs`);
  // step-mode checks: same questions in both languages, each placed after a real section heading
  assert.deepEqual((de.checks || []).map((c) => [c.after, c.c, c.a.length]), (en.checks || []).map((c) => [c.after, c.c, c.a.length]), `${de.id}: checks differ`);
  for (const m of [en, de]) for (const c of m.checks || []) {
    assert.ok(m.body.includes(`<h2 id="${c.after}"`), `${m.id}: check after unknown section ${c.after}`);
    assert.ok(c.c < c.a.length && new Set(c.a).size === c.a.length, `${m.id}: bad check "${c.q}"`);
  }
}
const { ORDER } = await import('../site/src/data/modules.js');
for (const de of MODULES_DE) assert.equal(de.quiz.length, enById[de.id].quiz.length, `${de.id}: duels need the same number of quiz questions in both languages`);
for (const list of [MODULES_EN, MODULES_DE]) assert.deepEqual(list.map((m) => m.id).sort(), [...ORDER].sort(), 'data/modules.js ORDER must list every lesson id exactly once');
console.log(`selftest: course ok (${MODULES_EN.length} lessons, ${MODULES_DE.length} in German)`);

import * as G from '../site/src/gamelogic.js';
// subnet blocks
assert.equal(G.prefixFor(100), 25); assert.equal(G.prefixFor(126), 25); assert.equal(G.prefixFor(127), 24);
assert.equal(G.prefixFor(50), 26); assert.equal(G.prefixFor(2), 30); assert.equal(G.prefixFor(14), 28); assert.equal(G.prefixFor(15), 27);
assert.equal(G.alignedStart(77, 32), 64);
assert.ok(G.fits([], 64, 64)); assert.ok(!G.fits([], 32, 64));          // misaligned
assert.ok(!G.fits([[0, 128]], 64, 64)); assert.ok(G.fits([[0, 128]], 128, 64));
assert.ok(!G.fits([], 224, 64));                                          // past the end
assert.equal(G.firstFit([[0, 128], [128, 64]], 64), 192); assert.equal(G.firstFit([[0, 128], [128, 128]], 4), -1);
// network builder
const dev = [{ id: 1, type: 'pc' }, { id: 2, type: 'pc' }, { id: 3, type: 'switch' }, { id: 4, type: 'router' }, { id: 5, type: 'internet' }, { id: 6, type: 'server' }];
assert.equal(G.cableError(dev, [], 1, 2), 'need-switch');
assert.equal(G.cableError(dev, [], 3, 5), 'internet-needs-router');
assert.equal(G.cableError(dev, [[1, 3]], 1, 4), 'ports');                // a PC has one port
assert.equal(G.cableError(dev, [[1, 3]], 3, 1), 'duplicate');
assert.equal(G.cableError(dev, [], 1, 3), null);
const cab = [[1, 3], [2, 3], [3, 4], [4, 5], [6, 4]];
assert.ok(G.reachable(dev, cab, 1).has(5));
const segs = G.segments(dev, cab);
assert.equal(segs.length, 2);                                              // LAN behind the switch, server alone
assert.notEqual(G.segmentOf(segs, 1), G.segmentOf(segs, 6));
assert.ok(G.segmentHasRouter(dev, cab, segs[G.segmentOf(segs, 1)]));
assert.ok(!G.survivesAnyCableCut(dev, cab, [1, 2], 5));                    // single uplink
const dev2 = [...dev, { id: 7, type: 'router' }];
assert.ok(G.survivesAnyCableCut(dev2, [...cab, [3, 7], [7, 5]], [1, 2], 5)); // second router + uplink
// packet sniffer
{
  let a = 7; const rnd = () => { a = (a * 16807) % 2147483647; return a / 2147483647; };
  for (const type of G.ATTACKS) for (let r = 0; r < 20; r++) {
    const c = G.sniffCase(type, rnd);
    assert.ok(c.suspects.includes(c.attacker), `${type}: attacker is a suspect`);
    assert.equal(new Set(c.suspects).size, c.suspects.length);
    assert.ok(c.packets.every((p, i) => p.no === i + 1 && (i === 0 || p.t >= c.packets[i - 1].t)), `${type}: numbered and in time order`);
    const by = (f) => c.packets.filter(G.parseFilter(f));
    if (type === 'portscan') assert.ok(new Set(by(`ip.src==${c.attacker} && tcp.flags.syn==1`).map((p) => p.dport)).size >= 15);
    if (type === 'bruteforce') assert.ok(by(`ip.src==${c.attacker} && tcp.port==22 && tcp.flags.syn==1`).length >= 10);
    if (type === 'dnstunnel') assert.ok(by(`dns && ip.src==${c.attacker}`).every((p) => p.info.includes('exfil-cdn.net')));
    if (type === 'arpspoof') {
      const lies = by('arp').filter((p) => p.info.startsWith('192.168.1.1 is at') && p.eth !== by('arp').find((q) => q.info.startsWith('192.168.1.1 is at')).eth);
      assert.ok(lies.length >= 9 && lies.every((p) => p.src === c.attacker));
    }
    // no one else looks like the attack
    if (type !== 'arpspoof') assert.ok(c.packets.filter((p) => p.src !== c.attacker && p.dst !== c.attacker && /exfil|libssh/.test(p.info)).length === 0);
  }
  const p = { proto: 'TCP', l4: 'tcp', src: '10.0.0.1', dst: '10.0.0.2', sport: 50000, dport: 22, flags: 'SYN', eth: 'x' };
  const arp = { proto: 'ARP', l4: null, src: '10.0.0.1', dst: 'Broadcast', flags: '', eth: 'x' };
  assert.ok(G.parseFilter('')(p)); assert.ok(G.parseFilter('tcp.port == 22 && ip.addr==10.0.0.2')(p));
  assert.ok(!G.parseFilter('udp || arp')(p)); assert.ok(G.parseFilter('udp || arp')(arp)); assert.ok(!G.parseFilter('ip.src==10.0.0.1')(arp));
  assert.ok(G.parseFilter('!arp')(p)); assert.ok(G.parseFilter('tcp.flags.syn==1')(p)); assert.ok(!G.parseFilter('tcp.flags.syn==1')({ ...p, flags: 'SYN, ACK'.replace('SYN', 'X') }));
  assert.equal(G.parseFilter('ip.src = 1'), null); assert.equal(G.parseFilter('http'), null); assert.equal(G.parseFilter('tcp &&'), null);
}
// congestion racer (Reno)
{
  let s = G.ccInit();
  const seq = []; for (let i = 0; i < 8; i++) { s = G.ccTick(s, true, 1000, 0); seq.push(s.cwnd); }
  assert.deepEqual(seq, [2, 4, 8, 16, 32, 64, 65, 66]);                    // slow start doubles, then +1 per RTT
  assert.equal(s.phase, 'avoid');
  assert.equal(G.ccTick({ ...s, cwnd: 10 }, false, 100, 0).cwnd, 10);      // no gas: window holds
  const l = G.ccTick({ ...G.ccInit(), cwnd: 50, phase: 'avoid' }, true, 40, 8);
  assert.equal(l.phase, 'loss'); assert.equal(l.lost, 2); assert.equal(l.sent, 40);
  assert.equal(G.ccTick(l, true, 40, 8), l);                               // stuck until the sender reacts
  assert.deepEqual([G.ccFastRecovery(l).cwnd, G.ccFastRecovery(l).ssthresh, G.ccFastRecovery(l).phase], [25, 25, 'avoid']);
  assert.deepEqual([G.ccTimeout(l).cwnd, G.ccTimeout(l).ssthresh, G.ccTimeout(l).phase], [1, 25, 'slow']);
  assert.deepEqual(G.ccTick({ ...G.ccInit(), cwnd: 16, ssthresh: 20 }, true, 99, 0).cwnd, 20); // slow start stops at ssthresh
  assert.equal(G.ccTick(G.ccInit(), true, 99, 0, true).phase, 'loss');   // random loss
  for (const k of Object.keys(G.TRACKS)) for (let i = 0; i < 200; i++) assert.ok(G.TRACKS[k].cap(i) >= 8);
}
console.log('selftest: game logic ok');

import { GLOSSARY_EN } from '../site/src/data/glossary.en.js';
import { GLOSSARY_DE } from '../site/src/data/glossary.de.js';
for (const [t] of GLOSSARY_EN) assert.ok(GLOSSARY_DE[t], `glossary term without German: ${t}`);
for (const k of Object.keys(GLOSSARY_DE)) assert.ok(GLOSSARY_EN.some(([t]) => t === k), `German glossary key without English term: ${k}`);
console.log(`selftest: glossary ok (${GLOSSARY_EN.length} terms)`);

import { dayStreak, dayKey, weekStart, weekXP, freezeGap, seededPicks, isBoost } from '../site/src/core.js';
{
  const now = new Date(2026, 2, 30, 12).getTime(); // the day after the EU switch to summer time
  const ago = (k) => dayKey(new Date(2026, 2, 30 - k, 12));
  assert.equal(dayStreak({}, 30, now), 0);
  assert.equal(dayStreak({ [ago(0)]: 30, [ago(1)]: 40, [ago(2)]: 30, [ago(4)]: 99 }, 30, now), 3); // gap on day 3 ends it
  assert.equal(dayStreak({ [ago(1)]: 30, [ago(2)]: 30 }, 30, now), 2); // today not done yet: streak still alive
  assert.equal(dayStreak({ [ago(0)]: 10, [ago(1)]: 30 }, 30, now), 1); // today below the threshold doesn't count yet
  assert.equal(dayStreak({ [ago(0)]: 2, [ago(1)]: 45 }, undefined, now), 2); // default: any XP keeps the streak
  // weeks run Monday..Sunday: 2026-03-30 is a Monday, 2026-03-29 a Sunday
  assert.equal(weekStart(now), '2026-03-30');
  assert.equal(weekStart(new Date(2026, 2, 29, 23).getTime()), '2026-03-23');
  assert.equal(weekStart(new Date(2026, 3, 5, 12).getTime()), '2026-03-30');
  const days = { '2026-03-29': 100, '2026-03-30': 5, '2026-04-01': 7, '2026-04-05': 3, '2026-04-06': 50 };
  assert.equal(weekXP(days, new Date(2026, 3, 5, 12).getTime()), 15); // Mon+Wed+Sun, not the Sunday before or the Monday after
  assert.equal(weekXP(days, now), 5);
  // streak freeze: covers the missed days before today if there are enough freezes
  const s = { [ago(3)]: 5, [ago(4)]: 5 };
  assert.deepEqual(freezeGap(s, {}, 2, now), [ago(1), ago(2)]);
  assert.deepEqual(freezeGap(s, {}, 1, now), []); // 2 missed days, 1 freeze: streak lost, freeze kept
  assert.deepEqual(freezeGap({ [ago(1)]: 5 }, {}, 2, now), []); // nothing missed
  assert.deepEqual(freezeGap({}, {}, 2, now), []); // no streak to save
  assert.equal(dayStreak(s, 1, now, { [ago(1)]: true, [ago(2)]: true }), 2); // frozen days bridge but don't count
  assert.equal(dayStreak({ ...s, [ago(0)]: 1 }, 1, now, { [ago(1)]: true, [ago(2)]: true }), 3);
  assert.ok(isBoost(new Date(2026, 2, 29).getTime()) && !isBoost(now)); // Sunday yes, Monday no
  // duel questions: same seed → same picks, distinct, in range
  const pk = seededPicks(12345, 54, 7);
  assert.deepEqual(pk, seededPicks(12345, 54, 7));
  assert.equal(new Set(pk).size, 7); assert.ok(pk.every((i) => i >= 0 && i < 54));
  assert.notDeepEqual(pk, seededPicks(54321, 54, 7));
  assert.equal(dayStreak({ [ago(2)]: 30 }, 30, now), 0); // missed yesterday: streak lost
  console.log('selftest: daily streak ok');
}

import { exercisesFor, checkTyped, checkAnswer, EXERCISE_COUNT } from '../site/src/exercises.js';
import { MODULES_EN as MODS } from '../site/src/data/modules.en.js';
{
  const ids = MODS.map((m) => m.id);
  for (let round = 0; round < 200; round++) {
    for (const ex of exercisesFor(ids, EXERCISE_COUNT)) {
      assert.ok(ids.includes(ex.mod), `exercise for unknown lesson ${ex.mod}`);
      assert.ok(ex.q && ex.why, 'exercise needs a question and an explanation');
      if (ex.kind === 'type') {
        assert.ok(checkTyped(ex, ex.right), `own answer must pass: ${ex.q}`);
        assert.ok(checkTyped(ex, `  ${ex.right.toUpperCase()} `), 'case and spaces are ignored');
        assert.ok(!checkTyped(ex, ex.right + '1'), 'wrong answer must fail');
        if (ex.mod === 'ipv6') { assert.equal(compress6(expand6(ex.right)), ex.right); assert.ok(!checkTyped(ex, ex.q.match(/\S*:\S*/)[0])); } // long form is not accepted
      } else if (ex.kind === 'match') {
        assert.equal(ex.pairs.length, 4);
        assert.equal(new Set(ex.pairs.map(([, r]) => r)).size, 4, 'right side must be unambiguous');
      } else {
        assert.equal(ex.kind, 'order');
        assert.equal(new Set(ex.steps).size, ex.steps.length, 'steps must be distinct');
      }
    }
  }
  assert.deepEqual(exercisesFor(['wifi'], 5), []); // lessons without exercises get none
  // network address: any host in the subnet is wrong, leading zeros are fine
  assert.ok(checkTyped({ kind: 'type', mod: 'subnetting', right: '10.1.2.0' }, '010.1.2.0'));
  assert.ok(!checkTyped({ kind: 'type', mod: 'subnetting', right: '10.1.2.0' }, '10.1.2.1'));
  assert.ok(!checkTyped({ kind: 'type', mod: 'subnetting', right: '62' }, '62 hosts'));
  // exam grading
  const m = { kind: 'match', pairs: [['a', '1'], ['b', '2']] }, o = { kind: 'order', steps: ['x', 'y', 'z'] };
  assert.ok(checkAnswer(m, [0, 1]) && !checkAnswer(m, [1, 0]) && !checkAnswer(m, [0]) && !checkAnswer(m, null));
  assert.ok(checkAnswer(o, [0, 1, 2]) && !checkAnswer(o, [0, 2, 1]) && !checkAnswer(o, [0, 1]));
  assert.ok(checkAnswer({ kind: 'choice', right: 80 }, '80') && !checkAnswer({ kind: 'choice', right: 80 }, '443'));
  assert.ok(checkAnswer({ kind: 'type', mod: 'subnetting', right: '62' }, ' 62 ') && !checkAnswer({ kind: 'type', mod: 'subnetting', right: '62' }, undefined));
  console.log(`selftest: exercises ok (${EXERCISE_COUNT} generators)`);
}

// ---- courses & learning paths ----
{
  const { COURSES, PATHS, CATEGORIES } = await import('../site/src/data/modules.js');
  const ids = new Set(COURSES.map((c) => c.id));
  for (const m of [...MODULES_EN, ...MODULES_DE]) assert.ok(ids.has(m.level), `${m.id}: level "${m.level}" is not a course`);
  for (const c of COURSES) { assert.ok(CATEGORIES.some((k) => k.id === c.cat), `${c.id}: unknown category`); assert.ok(MODULES_EN.some((m) => m.level === c.id), `${c.id}: course has no lessons`); }
  for (const p of PATHS) for (const c of p.courses) assert.ok(ids.has(c), `path ${p.id}: unknown course ${c}`);
  for (const c of COURSES) assert.equal(PATHS.filter((p) => p.courses.includes(c.id)).length, 1, `${c.id}: must be in exactly one path`);
  for (const p of PATHS) { assert.ok(CATEGORIES.some((k) => k.id === p.cat), `${p.id}: unknown category`); for (const n of p.needs || []) assert.ok(PATHS.findIndex((q) => q.id === n) < PATHS.indexOf(p), `${p.id}: needs ${n}, which must come earlier`); }
  const { ORDER } = await import('../site/src/data/modules.js');
  const byLevel = (id) => MODULES_EN.find((m) => m.id === id).level;
  assert.deepEqual(ORDER.map(byLevel), PATHS.flatMap((p) => p.courses.flatMap((c) => ORDER.map(byLevel).filter((l) => l === c))), 'ORDER must follow the path order');
  console.log(`selftest: catalog ok (${COURSES.length} courses, ${PATHS.length} paths)`);
}

// ---- simulated shell ----
{
  const { createShell, applyMode, tokenize } = await import('../site/src/shell.js');
  assert.equal(applyMode('rw-r--r--', 'u+x'), 'rwxr--r--');
  assert.equal(applyMode('rwxrwxrwx', '640'), 'rw-r-----');
  assert.equal(applyMode('rw-rw-rw-', 'go-w'), 'rw-r--r--');
  assert.deepEqual(tokenize('grep "a b" x | wc -l').map((t) => t.s ?? t.op), ['grep', 'a b', 'x', '|', 'wc', '-l']);
  const sh = createShell({ '/home/ada/a.txt': 'x\ny\nx\n', '/home/ada/run.sh': '#!/bin/bash\necho "hi $1"\n', '/root/': { mode: 'rwx------' }, '/usr/bin/': {} });
  assert.equal(sh.run('pwd').out, '/home/ada\n');
  assert.equal(sh.run('cat a.txt | sort | uniq -c').out, '      2 x\n      1 y\n');
  assert.match(sh.run('ls /root').err, /Permission denied/);
  assert.equal(sh.run('sudo ls /root').err, '');
  assert.match(sh.run('./run.sh').err, /Permission denied/);
  sh.run('chmod u+x run.sh');
  assert.equal(sh.run('./run.sh Bo').out, 'hi Bo\n');
  sh.run('grep x a.txt > b.txt'); assert.equal(sh.run('wc -l b.txt').out, '2 b.txt\n');
  sh.run('cd /nope'); assert.equal(sh.cwd, '/home/ada');
  console.log('selftest: shell ok');
}

// ---- web security lab (SQL injection simulator) ----
{
  const { login } = await import('../site/src/websim.js');
  assert.equal(login('ada@example.com', 'S3cure!pass').rows.length, 1);
  assert.equal(login('ada@example.com', 'wrong').rows.length, 0);
  assert.equal(login("' OR 1=1--", 'x').rows[0].role, 'admin', 'classic injection logs in as the first user');
  assert.equal(login("admin@juice-sh.op'--", 'x').rows.length, 1, 'comment cuts off the password check');
  assert.ok(login("'", 'x').error, 'a lone quote breaks the query');
  assert.equal(login("' OR 1=1--", 'x', true).rows.length, 0, 'prepared statements treat input as data');
  console.log('selftest: sqli lab ok');
}
