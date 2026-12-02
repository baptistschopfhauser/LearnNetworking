// Optional user accounts via Supabase: each signed-in user gets their own progress, synced to the cloud.
import { store, toast, esc, PROGRESS_VERSION, weekStart, weekXP } from './core.js';
import { tr } from './i18n.js';
import { SUPABASE_URL, SUPABASE_ANON_KEY, GOOGLE_LOGIN } from './config.js';

export const enabled = !!(SUPABASE_URL && SUPABASE_ANON_KEY);
let sb = null, user = null, timer = null, applying = false, recovering = false;
export let syncState = 'idle'; // idle | saving | saved | error

const rerender = () => window.dispatchEvent(new HashChangeEvent('hashchange'));
export const currentUser = () => user;

const meta = () => user?.user_metadata || {};
export const displayName = () => store.get().name || meta().full_name || meta().name || user?.email?.split('@')[0] || tr('Guest', 'Gast');
export const memberSince = () => (user ? new Date(user.created_at) : null);
/** Round avatar: Google photo, else the first letter of the name. */
export function avatar(cls = '') {
  const url = meta().avatar_url || meta().picture;
  cls += store.get().frame ? ` f-${store.get().frame}` : '';
  if (url) return `<span class="ava ${cls}"><img src="${esc(url)}" alt="" referrerpolicy="no-referrer"></span>`;
  return `<span class="ava ${cls}">${user ? esc(displayName()[0].toUpperCase()) : '👤'}</span>`;
}
export const refreshAvatar = () => setUser(user);
export async function logout() { await push(); await sb.auth.signOut(); }
/** Deletes the auth user (progress row goes with it via on delete cascade). Returns an error message or null. */
export async function deleteAccount() {
  clearTimeout(timer);
  const { error } = await sb.rpc('delete_my_account');
  if (error) return error.message;
  await sb.auth.signOut({ scope: 'local' }); // the server-side user is gone, just drop the session here
  return null;
}

function setUser(u) {
  user = u;
  const loggedOut = enabled && !u;
  document.getElementById('acct-btn').hidden = !loggedOut;
  document.getElementById('xp-ava').innerHTML = u ? avatar() : '';
}

// Badge count etc. come from pages.js (which imports this file), so it hands them over here.
let extraStats = () => ({});
export const setStats = (fn) => { extraStats = fn; };

/** Leaderboard row. Without a chosen name others see "Player 1a2b", never a part of the e-mail address. */
function profileRow() {
  const st = store.get(), url = meta().avatar_url || meta().picture || '';
  return {
    user_id: user.id,
    display_name: (st.name || meta().full_name || meta().name || `${tr('Player', 'Spieler')} ${user.id.slice(0, 4)}`).slice(0, 60),
    avatar_url: url.startsWith('https://lh3.googleusercontent.com/') ? url : null,
    public: !!st.public,
    week_xp: Math.min(20000, weekXP(st.days)),
    week_start: weekStart(),
    total_xp: Math.min(10000000, st.xp),
    streak: store.streak(),
    lessons: Object.keys(st.done).length,
    frame: st.frame || '',
    ...extraStats(),
    updated_at: new Date().toISOString(),
  };
}

export async function push() {
  clearTimeout(timer);
  if (!user) return;
  syncState = 'saving';
  const [{ error }, prof] = await Promise.all([
    sb.from('progress').upsert({ user_id: user.id, data: store.get(), updated_at: new Date().toISOString() }),
    sb.from('profiles').upsert(profileRow()),
  ]);
  syncState = error ? 'error' : 'saved';
  if (error) console.error('progress sync failed', error);
  if (prof.error) console.warn('leaderboard sync failed (did you run the Phase 4 part of supabase/schema.sql?)', prof.error.message);
}

/** This week's public players, best first; `league` null = everyone. */
export async function board(league) {
  await connect();
  let q = sb.from('profiles').select('user_id,display_name,avatar_url,week_xp,league').eq('public', true).eq('week_start', weekStart()).order('week_xp', { ascending: false }).limit(50);
  if (league != null) q = q.eq('league', league);
  q = q.gt('week_xp', 0); // same rule as rotate_leagues(): only players who learned this week
  const { data, error } = await q;
  return { rows: data || [], error };
}
const PUBLIC_COLS = 'user_id,display_name,avatar_url,week_xp,week_start,league,total_xp,streak,badges,lessons,frame';
/** A public profile (or your own), or null. */
export async function profileOf(id) {
  await connect();
  const { data } = await sb.from('profiles').select(PUBLIC_COLS).eq('user_id', id).maybeSingle();
  return data;
}
/** Ids of the people you follow. */
export async function following() {
  if (!user) return [];
  const { data } = await sb.from('follows').select('followee').eq('follower', user.id);
  return (data || []).map((r) => r.followee);
}
export async function follow(id, on) {
  const { error } = on ? await sb.from('follows').insert({ follower: user.id, followee: id }) : await sb.from('follows').delete().eq('follower', user.id).eq('followee', id);
  return error?.message || null;
}
/** You and the public people you follow; week_xp from an older week counts as 0. */
export async function friendsBoard() {
  const ids = [user.id, ...(await following())];
  const { data, error } = await sb.from('profiles').select(PUBLIC_COLS).in('user_id', ids);
  const ws = weekStart();
  return { rows: (data || []).map((r) => ({ ...r, week_xp: r.week_start === ws ? r.week_xp : 0 })).sort((a, b) => b.week_xp - a.week_xp), error };
}
/** Public names/avatars for a list of ids (private players are missing). */
export async function names(ids) {
  if (!ids.length) return {};
  const { data } = await sb.from('profiles').select('user_id,display_name,avatar_url,frame').in('user_id', ids);
  return Object.fromEntries((data || []).map((r) => [r.user_id, r]));
}
export async function myDuels() {
  if (!user) return [];
  const { data } = await sb.from('duels').select('*').order('created_at', { ascending: false }).limit(10);
  return data || [];
}
export async function getDuel(id) {
  await connect();
  if (!user) return null;
  const { data } = await sb.from('duels').select('*').eq('id', id).maybeSingle();
  return data;
}
/** Returns the new duel or an error message string. */
export async function createDuel(opponent) {
  const { data, error } = await sb.rpc('create_duel', { p_opponent: opponent });
  return error ? error.message : data;
}
export async function submitDuel(id, score) {
  const { error } = await sb.rpc('submit_duel_score', { p_duel: id, p_score: score });
  return error?.message || null;
}

/** The signed-in user's league and last week's result, or null. */
export async function myLeague() {
  if (!user) return null;
  const { data } = await sb.from('profiles').select('league,last_result').eq('user_id', user.id).maybeSingle();
  return data;
}

async function pull() {
  const { data, error } = await sb.from('progress').select('data').eq('user_id', user.id).maybeSingle();
  if (error) { syncState = 'error'; toast(tr('Could not load your progress', 'Fortschritt konnte nicht geladen werden')); return; }
  if (data?.data?.v === PROGRESS_VERSION) {
    applying = true; store.replace(data.data); applying = false;
    store.useFreezes();
    toast(tr('Progress loaded', 'Fortschritt geladen'), 'xp');
  } else {
    await push(); // first login (or a row from before the last reset): keep what was done as guest
  }
  setUser(user); // name/avatar may have changed with the loaded progress
  rerender();
}

// Guests without a saved session don't need the ~230 kB client until they open the login page.
const maybeSignedIn = () => { try { return location.search.includes('code=') || Object.keys(localStorage).some((k) => k.startsWith('sb-')); } catch { return true; } };
export async function init() {
  setUser(null);
  if (enabled && maybeSignedIn()) await connect();
}

let connecting = null;
const connect = () => (connecting ??= start());
async function start() {
  const { createClient } = await import('@supabase/supabase-js');
  // pkce puts the e-mail confirmation code in ?code=, which doesn't clash with the #/ hash router
  sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { flowType: 'pkce' } });
  store.onSave(() => { if (user && !applying) { clearTimeout(timer); timer = setTimeout(push, 1500); } });
  addEventListener('visibilitychange', () => { if (document.hidden && timer) push(); });
  sb.auth.onAuthStateChange((event, session) => {
    if (event === 'PASSWORD_RECOVERY') { recovering = true; location.hash = '#/account'; }
    const u = session?.user || null;
    if (u?.id === user?.id) return; // token refresh etc.
    const wasIn = !!user;
    setUser(u);
    // supabase-js must not be awaited inside this callback, hence the timeout
    if (u) setTimeout(pull, 0);
    else if (wasIn) { store.reset(); rerender(); } // next person on this device starts fresh
  });
  await sb.auth.getSession(); // waits until a ?code= from Google or the e-mail link has been exchanged
  if (location.search.includes('code=')) history.replaceState(null, '', location.pathname + location.hash);
}

/* ---------------- #/account page ---------------- */
export function page(app, footer) {
  const wrap = (inner) => `<div class="wrap page-enter" style="padding-top:56px;padding-bottom:80px;max-width:520px">
    <div class="eyebrow">${tr('Account', 'Konto')}</div>${inner}</div>${footer}`;

  if (!enabled) {
    app.innerHTML = wrap(`<h1>${tr('Accounts are off', 'Konten sind aus')}</h1><p style="color:var(--muted)">${tr('This copy of PacketCraft has no Supabase project configured, so progress is saved in this browser only.', 'Für diese PacketCraft-Version ist kein Supabase-Projekt eingerichtet, daher wird der Fortschritt nur in diesem Browser gespeichert.')}</p>`);
    return;
  }
  if (recovering && user) {
    app.innerHTML = wrap(`<h1>${tr('Set a new password', 'Neues Passwort festlegen')}</h1>
      <form id="acct-new" style="display:flex;flex-direction:column;gap:14px;margin-top:20px">
        <div class="field"><label for="acct-npw">${tr('New password', 'Neues Passwort')}</label><input class="input" id="acct-npw" type="password" autocomplete="new-password" minlength="6" required></div>
        <button class="btn">${tr('Save password', 'Passwort speichern')}</button>
        <p id="acct-msg" role="status" style="min-height:1.5em;color:var(--muted)"></p>
      </form>`);
    const form = app.querySelector('#acct-new');
    form.onsubmit = async (ev) => {
      ev.preventDefault();
      const { error } = await sb.auth.updateUser({ password: form.querySelector('#acct-npw').value });
      if (error) { form.querySelector('#acct-msg').textContent = '⚠ ' + error.message; return; }
      recovering = false;
      toast(tr('Password changed', 'Passwort geändert'), 'xp');
      location.hash = '#/profile';
    };
    return;
  }
  if (user) { location.replace('#/profile'); return; }
  if (!sb) { app.innerHTML = wrap('<p style="color:var(--muted)">…</p>'); connect().then(() => { if (location.hash === '#/account') rerender(); }); return; }
  app.innerHTML = wrap(`<h1>${tr('Log in', 'Anmelden')}</h1>
    <p style="color:var(--muted)">${tr('Create a free account to keep your XP, lessons and flashcards on every device. What you did as a guest is kept on your first login.', 'Erstelle ein kostenloses Konto, damit XP, Lektionen und Karteikarten auf jedem Gerät verfügbar sind. Was du als Gast geschafft hast, wird bei der ersten Anmeldung übernommen.')}</p>
    <button class="btn ghost" id="acct-google" style="width:100%;justify-content:center;margin-top:20px" ${GOOGLE_LOGIN ? '' : 'disabled'}><svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>&nbsp; ${tr('Continue with Google', 'Mit Google anmelden')}${GOOGLE_LOGIN ? '' : ` <span class="tag orange" style="margin-left:8px">${tr('in development', 'in Entwicklung')}</span>`}</button>
    <p style="text-align:center;color:var(--muted);margin:16px 0 0" class="mono">${tr('or with e-mail', 'oder mit E-Mail')}</p>
    <form id="acct-form" style="display:flex;flex-direction:column;gap:14px;margin-top:12px">
      <div class="field"><label for="acct-email">${tr('E-mail', 'E-Mail')}</label><input class="input" id="acct-email" type="email" autocomplete="email" required></div>
      <div class="field"><label for="acct-pw">${tr('Password', 'Passwort')}</label><input class="input" id="acct-pw" type="password" autocomplete="current-password" minlength="6" required></div>
      <div class="btn-row"><button class="btn" value="in">${tr('Log in', 'Anmelden')}</button><button class="btn ghost" value="up">${tr('Create account', 'Konto erstellen')}</button></div>
      <p id="acct-msg" role="status" style="min-height:1.5em;color:var(--muted)"></p>
      <button type="button" class="linkish" id="acct-forgot">${tr('Forgot your password?', 'Passwort vergessen?')}</button>
    </form>`);
  const form = app.querySelector('#acct-form'), msg = app.querySelector('#acct-msg');
  app.querySelector('#acct-google').onclick = async () => {
    const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname } });
    if (error) msg.textContent = '⚠ ' + error.message;
  };
  app.querySelector('#acct-forgot').onclick = async () => {
    const field = form.querySelector('#acct-email'), email = field.value.trim();
    if (!email || !field.checkValidity()) { msg.textContent = tr('Enter your e-mail above first.', 'Gib zuerst oben deine E-Mail ein.'); return; }
    msg.textContent = '…';
    const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
    msg.textContent = error ? '⚠ ' + error.message : tr('If an account exists for this address, a reset link is on its way. Open it in this browser.', 'Falls es ein Konto zu dieser Adresse gibt, ist ein Link unterwegs. Öffne ihn in diesem Browser.');
  };
  form.onsubmit = async (e) => {
    e.preventDefault();
    const email = form.querySelector('#acct-email').value.trim(), password = form.querySelector('#acct-pw').value;
    const btns = form.querySelectorAll('button'); btns.forEach((b) => (b.disabled = true));
    msg.textContent = '…';
    const { data, error } = e.submitter?.value === 'up'
      ? await sb.auth.signUp({ email, password, options: { emailRedirectTo: location.origin + location.pathname } })
      : await sb.auth.signInWithPassword({ email, password });
    btns.forEach((b) => (b.disabled = false));
    if (error) msg.textContent = '⚠ ' + error.message;
    else if (!data.session) msg.textContent = tr('Almost done: check your inbox and click the confirmation link.', 'Fast geschafft: Öffne dein Postfach und klicke auf den Bestätigungslink.');
    // with a session, onAuthStateChange takes over
  };
}
