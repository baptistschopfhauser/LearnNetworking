import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

// Writes sw.js with the list of built files to precache (see site/sw.js).
const serviceWorker = {
  name: 'service-worker',
  apply: 'build',
  generateBundle(_, bundle) {
    const files = Object.keys(bundle).filter((f) => f.startsWith('assets/')).sort();
    const version = createHash('sha1').update(files.join()).digest('hex').slice(0, 10);
    const src = readFileSync(new URL('./sw.js', import.meta.url), 'utf8').replace('__FILES__', JSON.stringify(files)).replace('__VERSION__', version);
    this.emitFile({ type: 'asset', fileName: 'sw.js', source: src });
  },
};

// Source lives in site/. The production build is written to the repository root
// (index.html + assets/) so GitHub Pages "Deploy from branch" serves a working site.
export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  base: './',
  plugins: [serviceWorker],
  build: {
    outDir: fileURLToPath(new URL('../', import.meta.url)),
    emptyOutDir: false,
    assetsDir: 'assets',
    chunkSizeWarningLimit: 700,
    target: 'es2022', // top-level await in data/modules.js
  },
});
