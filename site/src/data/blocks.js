import { tr } from '../i18n.js';
// HTML building blocks shared by the English and German lesson files.
export const analogy = (t) => `<div class="callout analogy"><span class="ci">💡</span><div><p>${t}</p></div></div>`;
export const note = (t) => `<div class="callout"><span class="ci">✦</span><div><p>${t}</p></div></div>`;
export const warn = (t) => `<div class="callout warn"><span class="ci">⚠</span><div><p>${t}</p></div></div>`;
export const deep = (title, body) => `<details class="deep-dive"><summary><span class="tag violet">${tr('Deep dive', 'Vertiefung')}</span> <span class="dd-title">${title}</span><span class="chev">▶</span></summary><div class="dd-body">${body}</div></details>`;
const OS_NAMES = { win: '🪟 Windows', mac: '🍎 Mac', linux: '🐧 Linux' };
/** Same step for each computer: os({ win: html, mac: html, linux: html }). The page adds the switch (osblocks.js). */
export const os = (v) => `<div class="os-block" data-os-block>${Object.entries(v).map(([k, html]) => `<div class="os-pane" data-os="${k}"><div class="os-h">${OS_NAMES[k]}</div>${html}</div>`).join('')}</div>`;
/** A "do it on your computer" checklist; id must be unique across lessons (ticks are saved). */
export const todo = (id, items) => `<ul class="todo" data-todo="${id}">${items.map((t, i) => `<li><label><input type="checkbox" data-k="${id}:${i}"><span>${t}</span></label></li>`).join('')}</ul>`;
