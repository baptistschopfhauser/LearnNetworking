// Pure logic for the web-security labs (no DOM, tested in scripts/selftest.mjs).

export const USERS = [
  { id: 1, email: 'admin@juice-sh.op', password: 'admin123', role: 'admin' },
  { id: 2, email: 'ada@example.com', password: 'S3cure!pass', role: 'customer' },
  { id: 3, email: 'bob@example.com', password: 'hunter2', role: 'customer' },
];

/** The query a naive login builds by gluing strings together. */
export const loginQuery = (email, pass) => `SELECT * FROM users WHERE email = '${email}' AND password = '${pass}'`;

/**
 * Evaluate the WHERE clause of a query like the one above against USERS.
 * Supports: col = 'str' | number = number | 'a' = 'a', AND, OR, NOT-less; "--" starts a comment.
 * Returns { rows } or { error }.
 */
export function runQuery(sql) {
  const m = sql.match(/^SELECT \* FROM users WHERE ([\s\S]*)$/);
  if (!m) return { error: 'syntax error' };
  const toks = []; let s = m[1], i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    if (s.startsWith('--', i) || c === '#') break; // comment: the rest of the query is ignored
    if (c === "'") { const j = s.indexOf("'", i + 1); if (j < 0) return { error: `unrecognized token: "${s.slice(i, i + 12)}"` }; toks.push({ v: s.slice(i + 1, j) }); i = j + 1; continue; }
    if (c === '=' || c === '(' || c === ')') { toks.push({ op: c }); i++; continue; }
    const w = s.slice(i).match(/^[\w@.]+/);
    if (!w) return { error: `near "${c}": syntax error` };
    const word = w[0], up = word.toUpperCase();
    if (up === 'AND' || up === 'OR') toks.push({ op: up });
    else if (/^\d+$/.test(word)) toks.push({ v: word });
    else if (['email', 'password', 'role', 'id'].includes(word)) toks.push({ col: word });
    else return { error: `no such column: ${word}` };
    i += word.length;
  }
  // grammar: or := and (OR and)* ; and := cmp (AND cmp)* ; cmp := atom = atom | ( or )
  let k = 0;
  const peek = () => toks[k];
  const atom = (row) => { const t = toks[k++]; if (!t || t.op) throw new Error('incomplete input'); return t.col ? String(row[t.col]) : t.v; };
  const cmp = (row) => {
    if (peek()?.op === '(') { k++; const r = or(row); if (toks[k++]?.op !== ')') throw new Error('missing )'); return r; }
    const a = atom(row); if (toks[k++]?.op !== '=') throw new Error('incomplete input'); return a === atom(row);
  };
  const and = (row) => { let r = cmp(row); while (peek()?.op === 'AND') { k++; r = cmp(row) && r; } return r; };
  const or = (row) => { let r = and(row); while (peek()?.op === 'OR') { k++; r = and(row) || r; } return r; };
  try {
    const rows = USERS.filter((row) => { k = 0; const r = or(row); if (k !== toks.length) throw new Error(`near "${toks[k].v ?? toks[k].op ?? toks[k].col}": syntax error`); return r; });
    return { rows };
  } catch (e) { return { error: e.message }; }
}

/** Login as the app does it: naive string building, or a prepared statement (input is only ever data). */
export function login(email, pass, prepared) {
  if (prepared) return { query: "SELECT * FROM users WHERE email = ? AND password = ?", rows: USERS.filter((u) => u.email === email && u.password === pass) };
  const query = loginQuery(email, pass);
  return { query, ...runQuery(query) };
}
