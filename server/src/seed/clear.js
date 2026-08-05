import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Road from '../models/Road.js';
import Guide from '../models/Guide.js';
import Review from '../models/Review.js';
import Admin from '../models/Admin.js';
import { connectDB, configureDns } from '../config/db.js';

dotenv.config();
configureDns();

async function clear() {
  const uri = process.env.MONGODB_URI;
  if (!uri || uri.includes('<user>')) {
    console.log('MongoDB not configured. Set MONGODB_URI in server/.env first.');
    process.exit(0);
  }

  await connectDB(uri);
  const result = await Promise.all([
    Road.deleteMany({}),
    Guide.deleteMany({}),
    Review.deleteMany({}),
  ]);
  const total =
    result[0].deletedCount + result[1].deletedCount + result[2].deletedCount;

  const admins = await Admin.countDocuments({});
  console.log(`Deleted ${total} road/guide/review documents.`);
  console.log(`Admin accounts kept: ${admins} (admin login still works).`);
  console.log('Run `npm run seed` to restore the sample data.');

  await mongoose.disconnect();
}

clear().catch((err) => {
  console.error('Clear failed:', err);
  process.exit(1);
});
