import { Router } from 'express';
import mongoose from 'mongoose';
import rateLimit from 'express-rate-limit';
import Guide from '../models/Guide.js';
import Review from '../models/Review.js';
import Lead from '../models/Lead.js';
import { sampleGuides, sampleReviews } from '../seed/sampleData.js';
import { getDb } from '../config/db.js';

const router = Router();
const dbReady = () => mongoose.connection.readyState === 1;

const ensureDb = () => getDb().catch(() => {});

const PHOTO_CACHE_CONTROL = 'public, max-age=31536000, immutable';
const LIST_CACHE_CONTROL = 'public, max-age=30, s-maxage=120, stale-while-revalidate=600';

const isRemoteUrl = (value) => /^https?:\/\//i.test(value);
const isDataUrl = (value) => typeof value === 'string' && value.startsWith('data:');

const PHOTO_WIDTHS = [240, 320, 480, 640, 960, 1280];
const RESIZABLE_MIME = /^image\/(jpeg|png|webp|avif)$/;
const VARIANT_CACHE_MAX = 300;
const variantCache = new Map();

let sharpPromise;
function loadSharp() {
  if (!sharpPromise) {
    sharpPromise = import('sharp')
      .then((mod) => mod.default || mod)
      .catch(() => null);
  }
  return sharpPromise;
}

function versionStamp(guide) {
  return guide.updatedAt ? new Date(guide.updatedAt).getTime() : '0';
}

function mediaPath(req, guide, value, index) {
  if (!isDataUrl(value) || !guide.slug) return value;
  const suffix = index === undefined ? '' : `/${index}`;
  return `${req.protocol}://${req.get('host')}/api/guides/photo/${encodeURIComponent(guide.slug)}${suffix}?v=${versionStamp(guide)}`;
}

function mediaSrcSet(req, guide, value, index) {
  if (!isDataUrl(value) || !guide.slug) return null;
  const base = mediaPath(req, guide, value, index);
  return PHOTO_WIDTHS.map((width) => `${base}&w=${width} ${width}w`).join(', ');
}

function publicGuide(req, guide) {
  if (!guide || typeof guide !== 'object') return guide;
  return {
    ...guide,
    photoUrl: mediaPath(req, guide, guide.photoUrl),
    photoSrcSet: mediaSrcSet(req, guide, guide.photoUrl),
    photoIsUpload: isDataUrl(guide.photoUrl),
    gallery: Array.isArray(guide.gallery)
      ? guide.gallery.map((item, i) => mediaPath(req, guide, item, i))
      : guide.gallery,
    gallerySrcSet: Array.isArray(guide.gallery)
      ? guide.gallery.map((item, i) => mediaSrcSet(req, guide, item, i))
      : null,
  };
}

function parseDataUrl(value) {
  const match = /^data:([^;,]+)?(;base64)?,([\s\S]*)$/.exec(value);
  if (!match) return null;
  const mime = match[1] || 'application/octet-stream';
  const body = match[2] ? Buffer.from(match[3], 'base64') : Buffer.from(decodeURIComponent(match[3]), 'utf8');
  return { mime, body };
}

async function renderVariant(parsed, width, cacheKey) {
  if (variantCache.has(cacheKey)) return variantCache.get(cacheKey);
  if (!RESIZABLE_MIME.test(parsed.mime)) return null;

  const sharp = await loadSharp();
  if (!sharp) return null;

  const buffer = await sharp(parsed.body, { failOn: 'none' })
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 72, effort: 4 })
    .toBuffer();

  const variant = { mime: 'image/webp', body: buffer };
  if (variantCache.size >= VARIANT_CACHE_MAX) {
    variantCache.delete(variantCache.keys().next().value);
  }
  variantCache.set(cacheKey, variant);
  return variant;
}

const reviewLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { message: 'Too many reviews submitted. Please try again later.' },
});

const leadLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 60,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { message: 'Too many requests. Please try again later.' },
});

async function sendPhoto(req, res, next) {
  try {
    const { slug } = req.params;
    const index = Number.parseInt(req.params.index, 10);

    await ensureDb();

    let source;
    if (!dbReady()) {
      source = sampleGuides.find((g) => g.slug === slug);
    } else {
      source = await Guide.findOne({ slug }).select('photoUrl gallery').lean();
    }

    if (!source) return res.status(404).end();

    const value = Number.isInteger(index)
      ? Array.isArray(source.gallery) && source.gallery[index]
      : source.photoUrl;

    if (!value) return res.status(404).end();

    if (isRemoteUrl(value)) {
      res.set('Cache-Control', PHOTO_CACHE_CONTROL);
      return res.redirect(302, value);
    }

    const parsed = parseDataUrl(value);
    if (!parsed) return res.status(404).end();

    const requestedWidth = Number.parseInt(req.query.w, 10);
    const width = PHOTO_WIDTHS.includes(requestedWidth) ? requestedWidth : null;

    if (width) {
      const variant = await renderVariant(
        parsed,
        width,
        `${slug}|${Number.isInteger(index) ? index : 'photo'}|${versionStamp(source)}|${width}`
      );
      if (variant) {
        res.set({
          'Content-Type': variant.mime,
          'Content-Length': String(variant.body.length),
          'Cache-Control': PHOTO_CACHE_CONTROL,
          Vary: 'Accept',
        });
        if (req.method === 'HEAD') return res.end();
        return res.end(variant.body);
      }
    }

    res.set({
      'Content-Type': parsed.mime,
      'Content-Length': String(parsed.body.length),
      'Cache-Control': PHOTO_CACHE_CONTROL,
    });
    if (req.method === 'HEAD') return res.end();
    return res.end(parsed.body);
  } catch (err) {
    next(err);
  }
}

router.get('/photo/:slug/:index', sendPhoto);
router.get('/photo/:slug', sendPhoto);

router.get('/', async (req, res, next) => {
  try {
    const { type } = req.query;

    await ensureDb();

    if (!dbReady()) {
      let data = sampleGuides.filter((g) => g.active);
      if (type) data = data.filter((g) => g.type === type);
      res.set('Cache-Control', LIST_CACHE_CONTROL);
      return res.json(data.map((g) => publicGuide(req, g)));
    }

    const filter = { active: true };
    if (type === 'guide' || type === 'agency' || type === 'rental') filter.type = type;

    const guides = await Guide.find(filter).sort({ order: 1, featured: -1, rating: -1 }).lean();
    res.set('Cache-Control', LIST_CACHE_CONTROL);
    res.json(guides.map((g) => publicGuide(req, g)));
  } catch (err) {
    next(err);
  }
});

router.get('/:slug', async (req, res, next) => {
  try {
    const { slug } = req.params;

    await ensureDb();

    if (!dbReady()) {
      const guide = sampleGuides.find((g) => g.slug === slug && g.active);
      if (!guide) return res.status(404).json({ message: 'Guide not found' });
      res.set('Cache-Control', LIST_CACHE_CONTROL);
      return res.json({ guide: publicGuide(req, guide), reviews: sampleReviews[slug] || [] });
    }

    const guide = await Guide.findOne({ slug, active: true }).lean();
    if (!guide) return res.status(404).json({ message: 'Guide not found' });

    const reviews = await Review.find({ guideId: slug, approved: true })
      .sort({ createdAt: -1 })
      .lean();
    res.set('Cache-Control', LIST_CACHE_CONTROL);
    res.json({
      guide: publicGuide(req, guide),
      reviews: reviews.map((r) => ({ ...r, id: r._id.toString(), _id: undefined, __v: undefined })),
    });
  } catch (err) {
    next(err);
  }
});

router.post('/:slug/reviews', reviewLimiter, async (req, res, next) => {
  try {
    const { slug } = req.params;
    const { author, rating, text } = req.body;

    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ message: 'Reviews are unavailable right now.' });
    }

    const guide = await Guide.findOne({ slug, active: true });
    if (!guide) return res.status(404).json({ message: 'Guide not found' });

    const name = String(author || '').trim();
    const reviewRating = Math.round(Number(rating));
    const reviewText = String(text || '').trim();

    if (!name || name.length > 60) {
      return res.status(400).json({ message: 'Please enter your name (max 60 characters).' });
    }
    if (!Number.isInteger(reviewRating) || reviewRating < 1 || reviewRating > 5) {
      return res.status(400).json({ message: 'Rating must be a number between 1 and 5.' });
    }
    if (reviewText.length > 600) {
      return res.status(400).json({ message: 'Review text is too long (max 600 characters).' });
    }

    await Review.create({ guideId: slug, author: name, rating: reviewRating, text: reviewText, approved: false });

    res.status(201).json({
      message: 'Thank you! Your testimonial was submitted and will appear after admin approval.',
    });
  } catch (err) {
    next(err);
  }
});

router.post('/:slug/leads', leadLimiter, async (req, res, next) => {
  try {
    const { slug } = req.params;
    const { type } = req.body;

    if (type !== 'whatsapp' && type !== 'call' && type !== 'custom') {
      return res.status(400).json({ message: 'Invalid lead type' });
    }

    if (mongoose.connection.readyState !== 1) {
      return res.status(204).end();
    }

    const guide = await Guide.findOne({ slug, active: true }).select('name').lean();
    if (!guide) return res.status(204).end();

    await Lead.create({ guideSlug: slug, guideName: guide.name, type });
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

export default router;
