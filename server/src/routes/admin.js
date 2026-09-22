import { Router } from 'express';
import bcrypt from 'bcryptjs';
import Road from '../models/Road.js';
import Guide from '../models/Guide.js';
import Review from '../models/Review.js';
import Message from '../models/Message.js';
import Lead from '../models/Lead.js';
import Admin from '../models/Admin.js';
import { requireAdmin } from '../middleware/verifyAdmin.js';
import { getDb } from '../config/db.js';
import { slugify } from '../utils/slug.js';

const router = Router();
router.use(requireDb);
router.use(requireAdmin);

async function requireDb(req, res, next) {
  try {
    await getDb();
    next();
  } catch {
    res
      .status(503)
      .json({ message: 'Database unavailable. Check that MONGODB_URI is configured and reachable.' });
  }
}

const ROAD_FIELDS = [
  'name', 'slug', 'status', 'reason',
  'estimatedReopening', 'alternativeRoute', 'region', 'order',
];

const GUIDE_FIELDS = [
  'name', 'slug', 'type', 'photoUrl', 'location', 'languages',
  'experienceYears', 'specialization', 'pricePerConsultation', 'bio',
  'services', 'availability', 'gallery', 'phone', 'whatsapp', 'buttons',
  'featured', 'active', 'order', 'verificationStatus', 'verificationItems',
];

function pick(obj, keys) {
  const out = {};
  for (const key of keys) {
    if (obj[key] !== undefined) out[key] = obj[key];
  }
  return out;
}

router.post('/change-password', async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: 'Current and new password are required' });
    }
    if (String(newPassword).length < 8) {
      return res.status(400).json({ message: 'New password must be at least 8 characters' });
    }
    const admin = await Admin.findById(req.admin.id);
    if (!admin || !(await admin.comparePassword(currentPassword))) {
      return res.status(401).json({ message: 'Current password is incorrect' });
    }
    admin.passwordHash = await bcrypt.hash(newPassword, 10);
    await admin.save();
    res.json({ message: 'Password changed successfully' });
  } catch (err) {
    next(err);
  }
});

async function recomputeGuideRating(guideSlug) {
  const reviews = await Review.find({ guideId: guideSlug, approved: true });
  const reviewCount = reviews.length;
  const rating = reviewCount
    ? Math.round((reviews.reduce((sum, r) => sum + r.rating, 0) / reviewCount) * 10) / 10
    : 0;
  await Guide.updateOne({ slug: guideSlug }, { rating, reviewCount });
}

router.get('/reviews', async (_req, res, next) => {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 }).lean();
    const guides = await Guide.find().select('name slug').lean();
    const nameBySlug = new Map(guides.map((g) => [g.slug, g.name]));
    res.json(
      reviews.map((r) => ({
        ...r,
        id: r._id.toString(),
        guideName: nameBySlug.get(r.guideId) || r.guideId,
      }))
    );
  } catch (err) {
    next(err);
  }
});

router.post('/reviews/:id/approve', async (req, res, next) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { approved: true },
      { new: true }
    );
    if (!review) return res.status(404).json({ message: 'Review not found' });
    await recomputeGuideRating(review.guideId);
    res.json(review);
  } catch (err) {
    next(err);
  }
});

router.delete('/reviews/:id', async (req, res, next) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);
    if (!review) return res.status(404).json({ message: 'Review not found' });
    await recomputeGuideRating(review.guideId);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

router.get('/messages', async (_req, res, next) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 }).lean();
    res.json(
      messages.map((m) => ({
        ...m,
        id: m._id.toString(),
        _id: undefined,
        __v: undefined,
      }))
    );
  } catch (err) {
    next(err);
  }
});

router.put('/messages/:id/read', async (req, res, next) => {
  try {
    const message = await Message.findByIdAndUpdate(
      req.params.id,
      req.body.read === false ? { read: false } : { read: true },
      { new: true }
    );
    if (!message) return res.status(404).json({ message: 'Message not found' });
    res.json(message);
  } catch (err) {
    next(err);
  }
});

router.put('/messages/read-all', async (_req, res, next) => {
  try {
    await Message.updateMany({ read: false }, { $set: { read: true } });
    res.json({ message: 'All messages marked as read' });
  } catch (err) {
    next(err);
  }
});

router.delete('/messages/:id', async (req, res, next) => {
  try {
    const message = await Message.findByIdAndDelete(req.params.id);
    if (!message) return res.status(404).json({ message: 'Message not found' });
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

router.get('/guides', async (_req, res, next) => {
  try {
    const guides = await Guide.find().sort({ order: 1, featured: -1, createdAt: -1 });
    res.json(guides);
  } catch (err) {
    next(err);
  }
});

router.get('/analytics', async (_req, res, next) => {
  try {

    const [roads, guides, reviews, messages, totalLeads, leadsThisWeek] = await Promise.all([
      Road.find().lean(),
      Guide.find().lean(),
      Review.find().lean(),
      Message.find().lean(),
      Lead.countDocuments(),
      Lead.countDocuments({ createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) } }),
    ]);

    const avgRating = guides.length
      ? Math.round((guides.reduce((s, g) => s + (g.rating || 0), 0) / guides.length) * 10) / 10
      : 0;

    res.json({
      totalRoads: roads.length,
      openRoads: roads.filter((r) => r.status === 'open').length,
      cautionRoads: roads.filter((r) => r.status === 'caution').length,
      closedRoads: roads.filter((r) => r.status === 'closed').length,
      totalGuides: guides.length,
      guideCount: guides.filter((g) => g.type === 'guide').length,
      agencyCount: guides.filter((g) => g.type === 'agency').length,
      featuredGuides: guides.filter((g) => g.featured).length,
      avgRating,
      totalReviews: reviews.length,
      unreadMessages: messages.filter((m) => !m.read).length,
      totalMessages: messages.length,
      totalLeads,
      leadsThisWeek,
    });
  } catch (err) {
    next(err);
  }
});

router.post('/roads', async (req, res, next) => {
  try {
    const data = pick(req.body, ROAD_FIELDS);
    data.slug = slugify(data.slug || data.name);
    const road = await Road.create({ ...data, lastUpdated: new Date() });
    res.status(201).json(road);
  } catch (err) {
    next(err);
  }
});

router.put('/roads/:id', async (req, res, next) => {
  try {
    const data = pick(req.body, ROAD_FIELDS);
    if (data.slug) data.slug = slugify(data.slug);
    const road = await Road.findByIdAndUpdate(
      req.params.id,
      { ...data, lastUpdated: new Date() },
      { new: true, runValidators: true }
    );
    if (!road) return res.status(404).json({ message: 'Road not found' });
    res.json(road);
  } catch (err) {
    next(err);
  }
});

router.delete('/roads/:id', async (req, res, next) => {
  try {
    const road = await Road.findByIdAndDelete(req.params.id);
    if (!road) return res.status(404).json({ message: 'Road not found' });
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

router.post('/guides', async (req, res, next) => {
  try {
    const data = pick(req.body, GUIDE_FIELDS);
    data.slug = slugify(data.slug || data.name);
    const guide = await Guide.create(data);
    res.status(201).json(guide);
  } catch (err) {
    next(err);
  }
});

router.put('/guides/reorder', async (req, res, next) => {
  try {
    const { orderedIds } = req.body;
    if (!Array.isArray(orderedIds)) {
      return res.status(400).json({ message: 'orderedIds must be an array' });
    }
    const ops = orderedIds.map((id, index) => ({
      updateOne: { filter: { _id: id }, update: { $set: { order: index } } },
    }));
    await Guide.bulkWrite(ops);
    res.json({ message: 'Order updated' });
  } catch (err) {
    next(err);
  }
});

router.put('/guides/:id', async (req, res, next) => {
  try {
    const data = pick(req.body, GUIDE_FIELDS);
    if (data.slug) data.slug = slugify(data.slug);
    const guide = await Guide.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
    if (!guide) return res.status(404).json({ message: 'Guide not found' });
    res.json(guide);
  } catch (err) {
    next(err);
  }
});

router.delete('/guides/:id', async (req, res, next) => {
  try {
    const guide = await Guide.findByIdAndDelete(req.params.id);
    if (!guide) return res.status(404).json({ message: 'Guide not found' });
    await Review.deleteMany({ guideId: guide.slug });
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

router.get('/leads', async (_req, res, next) => {
  try {
    const [rows, recent, total] = await Promise.all([
      Lead.aggregate([
        {
          $group: {
            _id: '$guideSlug',
            guideName: { $first: '$guideName' },
            count: { $sum: 1 },
            lastAt: { $max: '$createdAt' },
          },
        },
        { $sort: { count: -1 } },
      ]),
      Lead.find().sort({ createdAt: -1 }).limit(10).lean(),
      Lead.countDocuments(),
    ]);

    res.json({
      total,
      rows,
      recent: recent.map((r) => ({
        guideSlug: r.guideSlug,
        guideName: r.guideName,
        createdAt: r.createdAt,
      })),
    });
  } catch (err) {
    next(err);
  }
});

export default router;
