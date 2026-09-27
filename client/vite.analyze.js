import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function analyze() {
  const sizes = new Map();
  return {
    name: 'analyze',
    apply: 'build',
    generateBundle(_o, bundle) {
      for (const item of Object.values(bundle)) {
        if (item.type !== 'chunk') continue;
        for (const [mod, info] of Object.entries(item.modules || {})) {
          const pkg = mod.includes('node_modules')
            ? 'pkg:' + mod.split('node_modules').pop().split(/[\\/]/).slice(0, 2).join('/')
            : 'app:' + mod.replace(/^.*[\\/]client[\\/]/, '');
          const prev = sizes.get(pkg) || { rendered: 0, count: 0 };
          prev.rendered += info.renderedLength;
          prev.count += 1;
          sizes.set(pkg, prev);
        }
      }
      const rows = [...sizes.entries()].sort((a, b) => b[1].rendered - a[1].rendered).slice(0, 32);
      console.log('\n=== module bytes by package (top 32) ===');
      for (const [pkg, v] of rows) console.log(String(v.rendered).padStart(8), String(v.count).padStart(4), pkg);
    },
  };
}

export default defineConfig({ plugins: [react(), tailwindcss(), analyze()] });
