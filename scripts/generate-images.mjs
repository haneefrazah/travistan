import { mkdirSync, writeFileSync, existsSync, readFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const sharp = (
  await import(pathToFileURL(join(root, 'server', 'node_modules', 'sharp', 'dist', 'index.mjs')).href)
).default;

const outDir = join(root, 'client', 'public', 'img');
mkdirSync(outDir, { recursive: true });

// 2400x1600 master for the hero photo.
const HERO_SRC =
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2400&q=90';

// Cap at 1600px: beyond that the browser scales it into a viewport that is at
// most 1600 CSS px wide, so a larger file only costs bytes.
const WIDTHS = [640, 960, 1280, 1600];

// The hero photo is decorative: it sits behind a 55-85% navy gradient and never
// carries text, so it compresses hard with no visible loss.
const AVIF_QUALITY = Number(process.env.AVIF_QUALITY || 40);
const WEBP_QUALITY = Number(process.env.WEBP_QUALITY || 45);

const kb = (p) => (statSync(p).size / 1024).toFixed(1) + ' KiB';

const cachePath = join(dirname(fileURLToPath(import.meta.url)), '.hero-source.jpg');

async function loadSource() {
  if (existsSync(cachePath)) {
    console.log('using cached master:', cachePath);
    return readFileSync(cachePath);
  }
  console.log('downloading hero master...');
  const res = await fetch(HERO_SRC);
  if (!res.ok) throw new Error('download failed: ' + res.status);
  const buf = Buffer.from(await res.arrayBuffer());
  writeFileSync(cachePath, buf);
  return buf;
}

const source = await loadSource();
const meta = await sharp(source, { failOn: 'none' }).rotate().metadata();
console.log('master:', source.length, 'bytes,', meta.width + 'x' + meta.height);

const files = {};
for (const width of WIDTHS) {
  const pipeline = () =>
    sharp(source, { failOn: 'none' }).rotate().resize({ width, withoutEnlargement: true });

  const avifPath = join(outDir, `hero-${width}.avif`);
  writeFileSync(avifPath, await pipeline().avif({ quality: AVIF_QUALITY, effort: 6 }).toBuffer());

  const webpPath = join(outDir, `hero-${width}.webp`);
  writeFileSync(webpPath, await pipeline().webp({ quality: WEBP_QUALITY, effort: 5 }).toBuffer());

  files[width] = { avif: `/img/hero-${width}.avif`, webp: `/img/hero-${width}.webp` };
  console.log('  %dpx  avif %s  webp %s', width, kb(avifPath), kb(webpPath));
}

const logoSrc = join(root, 'client', 'src-assets', 'travistanpklogo.png');
if (existsSync(logoSrc)) {
  const logoMeta = await sharp(logoSrc).metadata();
  console.log('logo master:', logoMeta.width + 'x' + logoMeta.height, kb(logoSrc));
  for (const size of [64, 128]) {
    const p = join(outDir, `logo-${size}.png`);
    await sharp(logoSrc)
      .resize({ width: size, height: size, fit: 'inside', withoutEnlargement: true })
      .png({ compressionLevel: 9, palette: true })
      .toFile(p);
    console.log('  logo-%d.png  %s', size, kb(p));
  }
}

writeFileSync(join(outDir, 'manifest.json'), JSON.stringify(files, null, 2));
console.log('wrote', join(outDir, 'manifest.json'));
