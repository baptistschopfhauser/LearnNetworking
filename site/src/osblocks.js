import { $$, store } from './core.js';
import { tr } from './i18n.js';
// Lesson blocks that depend on the learner's computer (Windows / Mac / Linux) and "do it on your PC" checklists.

export const OSES = [
  { id: 'win', name: '🪟 Windows' },
  { id: 'mac', name: '🍎 Mac' },
  { id: 'linux', name: '🐧 Linux' },
];
/** Best guess from the browser; phones get Windows, the most common PC. */
export function detectOS(ua = navigator.userAgent) {
  if (/Mac|iPhone|iPad/.test(ua)) return 'mac';
  if (/Linux/.test(ua) && !/Android/.test(ua)) return 'linux';
  return 'win';
}
export const myOS = () => store.get().os || detectOS();

/** all = "show all" view: every variant with its heading; otherwise a switch shows only the chosen one. */
export function mountOS(root, all = false) {
  $$('[data-os-block]', root).forEach((block) => {
    if (all) return block.classList.add('os-all');
    const bar = document.createElement('div');
    bar.className = 'seg os-switch';
    bar.setAttribute('role', 'tablist');
    const panes = $$('.os-pane', block);
    const show = () => {
      const pick = panes.some((p) => p.dataset.os === myOS()) ? myOS() : panes[0].dataset.os;
      panes.forEach((p) => (p.hidden = p.dataset.os !== pick));
      $$('button', bar).forEach((b) => { b.classList.toggle('on', b.dataset.os === pick); b.setAttribute('aria-selected', b.dataset.os === pick); });
      hint.textContent = store.get().os ? '' : `✓ ${tr('detected automatically, tap to change', 'automatisch erkannt, antippen zum Ändern')}`;
    };
    bar.innerHTML = OSES.filter((o) => panes.some((p) => p.dataset.os === o.id)).map((o) => `<button role="tab" data-os="${o.id}">${o.name}</button>`).join('');
    const hint = document.createElement('div');
    hint.className = 'os-hint';
    bar.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      store.get().os = b.dataset.os; store.save();
      $$('[data-os-block]', root).forEach((x) => x.dispatchEvent(new Event('os-change')));
    });
    block.addEventListener('os-change', show);
    block.prepend(bar, hint);
    show();
  });
  // checklists: ticks are saved per item
  $$('[data-todo] input', root).forEach((cb) => {
    const ticks = (store.get().ticks ||= {});
    cb.checked = !!ticks[cb.dataset.k];
    cb.addEventListener('change', () => { if (cb.checked) ticks[cb.dataset.k] = 1; else delete ticks[cb.dataset.k]; store.save(); });
  });
}
