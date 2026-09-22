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

router.get('/', async (req, res, next) => {
  try {
    const { type } = req.query;

    await ensureDb();

    if (!dbReady()) {
      let data = sampleGuides.filter((g) => g.active);
      if (type) data = data.filter((g) => g.type === type);
      return res.json(data);
    }

    const filter = { active: true };
    if (type === 'guide' || type === 'agency' || type === 'rental') filter.type = type;

    const guides = await Guide.find(filter).sort({ order: 1, featured: -1, rating: -1 });
    res.json(guides);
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
      return res.json({ guide, reviews: sampleReviews[slug] || [] });
    }

    const guide = await Guide.findOne({ slug, active: true });
    if (!guide) return res.status(404).json({ message: 'Guide not found' });

    const reviews = await Review.find({ guideId: slug, approved: true })
      .sort({ createdAt: -1 })
      .lean();
    res.json({
      guide,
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
