import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import Admin from '../models/Admin.js';
import { signToken } from '../config/auth.js';
import { getDb } from '../config/db.js';

const router = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { message: 'Too many login attempts. Please wait 15 minutes and try again.' },
});

router.post('/login', loginLimiter, async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    try {
      await getDb();
    } catch {
      return res
        .status(503)
        .json({ message: 'Database unavailable. Check that MONGODB_URI is configured and reachable.' });
    }

    const admin = await Admin.findOne({ email: String(email).toLowerCase() });
    if (!admin || !(await admin.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = signToken({ id: admin._id.toString(), role: admin.role });
    res.json({ token, admin });
  } catch (err) {
    next(err);
  }
});

export default router;
