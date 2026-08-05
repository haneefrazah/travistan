import { Router } from 'express';
import mongoose from 'mongoose';
import Road from '../models/Road.js';
import { sampleRoads } from '../seed/sampleData.js';

const router = Router();
const dbReady = () => mongoose.connection.readyState === 1;

router.get('/', async (_req, res, next) => {
  try {
    if (!dbReady()) return res.json(sampleRoads);
    const roads = await Road.find().sort({ order: 1 });
    res.json(roads);
  } catch (err) {
    next(err);
  }
});

export default router;
