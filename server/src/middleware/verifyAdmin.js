import mongoose from 'mongoose';
import Admin from '../models/Admin.js';
import { verifyToken } from '../config/auth.js';

export async function requireAdmin(req, res, next) {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Missing authorization token' });
  }

  let payload;
  try {
    payload = verifyToken(header.split('Bearer ')[1]);
  } catch {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }

  if (payload.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access required' });
  }

  if (mongoose.connection.readyState === 1) {
    try {
      const admin = await Admin.findById(payload.id).select('_id role').lean();
      if (!admin) {
        return res.status(401).json({ message: 'Admin account no longer exists' });
      }
      req.admin = { id: admin._id.toString(), role: admin.role };
      return next();
    } catch {
      return res.status(401).json({ message: 'Invalid or expired token' });
    }
  }

  req.admin = payload;
  next();
}
