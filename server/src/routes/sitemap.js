import { Router } from 'express';
import mongoose from 'mongoose';
import Guide from '../models/Guide.js';
import { sampleGuides } from '../seed/sampleData.js';
import { getDb } from '../config/db.js';

const router = Router();
const dbReady = () => mongoose.connection.readyState === 1;

const SITE_URL = (process.env.SITE_URL || 'https://travistanpk.com').replace(/\/$/, '');

const CORE_PATHS = ['/', '/road-status', '/guides', '/about', '/contact'];

const CORE_LASTMOD = '2026-08-06';

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function urlEntry(loc, lastmod) {
  const lastmodTag = lastmod ? `<lastmod>${escapeXml(lastmod)}</lastmod>` : '';
  return `  <url><loc>${escapeXml(`${SITE_URL}${loc}`)}</loc>${lastmodTag}</url>`;
}

function buildSitemap(guides) {
  const entries = [];

  for (const path of CORE_PATHS) {
    entries.push(urlEntry(path, CORE_LASTMOD));
  }

  for (const guide of guides) {
    if (!guide || !guide.slug) continue;
    const lastmod = guide.updatedAt ? new Date(guide.updatedAt).toISOString().slice(0, 10) : undefined;
    entries.push(urlEntry(`/guides/${encodeURIComponent(guide.slug)}`, lastmod));
  }

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`;
}

export const sitemapHandler = async (_req, res, next) => {
  try {
    let guides = [];

    await getDb().catch(() => {});

    if (!dbReady()) {
      guides = sampleGuides.filter((g) => g.active);
    } else {
      guides = await Guide.find({ active: true }).select('slug updatedAt').lean();
    }

    res
      .status(200)
      .set('Content-Type', 'application/xml')
      .set('Cache-Control', 'public, s-maxage=86400, max-age=3600')
      .send(buildSitemap(guides));
  } catch (err) {
    next(err);
  }
};

router.get('/', sitemapHandler);

export default router;
