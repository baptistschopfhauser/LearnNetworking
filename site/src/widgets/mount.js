// The labs are downloaded on first use; the registry lives in ./index.js.
export const WIDGET_COUNT = 26; // shown on the welcome page; selftest checks it against the registry

/** Replace every [data-widget] placeholder inside root with its live widget. */
export async function mountWidgets(root) {
  if (!root.querySelector('[data-widget]')) return;
  const { WIDGETS } = await import('./index.js');
  if (!root.isConnected) return; // the user navigated away while it loaded
  root.querySelectorAll('[data-widget]').forEach((el) => {
    const fn = WIDGETS[el.dataset.widget];
    if (!fn) return;
    const holder = document.createElement('div');
    holder.className = 'widget-holder';
    holder.style.margin = '28px 0';
    el.replaceWith(holder);
    try { fn(holder, { ...el.dataset }); } catch (e) { console.error('widget failed', el.dataset.widget, e); holder.innerHTML = '<p class="callout warn">This interactive failed to load.</p>'; }
  });
}
