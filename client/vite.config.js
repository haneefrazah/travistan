import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const MARKER = '__TRAVISTAN_INLINE_CSS__';

function inlineCriticalCss() {
  return {
    name: 'travistan:inline-critical-css',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const htmlKey = Object.keys(bundle).find((key) => key.endsWith('.html'));
      if (!htmlKey) return;

      const html = String(bundle[htmlKey].source);
      const styleTags = [...html.matchAll(/<link[^>]+rel="stylesheet"[^>]*>/g)];
      if (!styleTags.length) return;

      let css = '';
      const consumed = new Set();

      for (const tag of styleTags) {
        const href = tag[0].match(/href="([^"]+)"/);
        if (!href) continue;
        const fileName = href[1].replace(/^\//, '').split('?')[0];
        const asset = Object.values(bundle).find(
          (item) => item.type === 'asset' && item.fileName === fileName
        );
        if (!asset) continue;
        css += String(asset.source);
        consumed.add(asset.fileName);
      }

      if (!css.trim()) return;

      for (const fileName of consumed) delete bundle[fileName];

      const styleTag = `<style>${MARKER}</style>`.replace(MARKER, () => css);
      const stripped = styleTags.reduce((acc, tag) => acc.replace(tag[0], ''), html);
      bundle[htmlKey].source = stripped.replace('</head>', `${styleTag}</head>`);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), inlineCriticalCss()],
  server: {
    port: 5173,
  },
});
