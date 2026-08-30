import { Router } from 'express';
import mongoose from 'mongoose';
import rateLimit from 'express-rate-limit';
import Message from '../models/Message.js';
import { getDb } from '../config/db.js';

const router = Router();

const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { message: 'Too many messages sent. Please try again later.' },
});

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.post('/', contactLimiter, async (req, res, next) => {
  try {
    const { name, email, message } = req.body;

    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ message: 'Contact messages are unavailable right now.' });
    }
    await getDb();

    const cleanName = String(name || '').trim();
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanMessage = String(message || '').trim();

    if (!cleanName || cleanName.length > 80) {
      return res.status(400).json({ message: 'Please enter your name (max 80 characters).' });
    }
    if (!emailRe.test(cleanEmail) || cleanEmail.length > 120) {
      return res.status(400).json({ message: 'Please enter a valid email address.' });
    }
    if (!cleanMessage || cleanMessage.length > 2000) {
      return res.status(400).json({ message: 'Please enter a message (max 2000 characters).' });
    }

    await Message.create({
      name: cleanName,
      email: cleanEmail,
      message: cleanMessage,
      read: false,
    });

    res.status(201).json({ message: 'Thanks! Your message has been received.' });
  } catch (err) {
    next(err);
  }
});

export default router;
