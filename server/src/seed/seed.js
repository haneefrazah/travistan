import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import Road from '../models/Road.js';
import Guide from '../models/Guide.js';
import Review from '../models/Review.js';
import Admin from '../models/Admin.js';
import { connectDB, configureDns } from '../config/db.js';
import { sampleRoads, sampleGuides, sampleReviews } from './sampleData.js';

dotenv.config();
configureDns();

async function seed() {
  const uri = process.env.MONGODB_URI;
  if (!uri || uri.includes('<user>')) {
    console.log('\nMongoDB not configured yet.');
    console.log('1. Create a free cluster at https://www.mongodb.com/atlas');
    console.log('2. Copy server/.env.example to server/.env and set MONGODB_URI');
    console.log('3. Run `npm run seed` again.\n');
    process.exit(0);
  }

  await connectDB(uri);

  await Promise.all([
    Road.deleteMany({}),
    Guide.deleteMany({}),
    Review.deleteMany({}),
    Admin.deleteMany({}),
  ]);

  const roads = await Road.insertMany(sampleRoads);
  const guides = await Guide.insertMany(sampleGuides);

  const reviewDocs = [];
  for (const [guideSlug, reviews] of Object.entries(sampleReviews)) {
    for (const r of reviews) {
      reviewDocs.push({ ...r, guideId: guideSlug, approved: true });
    }
  }
  await Review.insertMany(reviewDocs);

  for (const guide of guides) {
    const guideReviews = reviewDocs.filter((r) => r.guideId === guide.slug);
    const reviewCount = guideReviews.length;
    const rating = reviewCount
      ? Math.round((guideReviews.reduce((sum, r) => sum + r.rating, 0) / reviewCount) * 10) / 10
      : 0;
    await Guide.updateOne({ slug: guide.slug }, { rating, reviewCount });
  }

  const email = (process.env.ADMIN_EMAIL || 'admin@travistan.com').toLowerCase();
  const password = process.env.ADMIN_PASSWORD || 'ChangeMe123!';
  if (process.env.NODE_ENV === 'production' && (!process.env.ADMIN_PASSWORD || password === 'ChangeMe123!')) {
    console.error('Refusing to seed: ADMIN_PASSWORD must be set to a strong, non-default value in production.');
    process.exit(1);
  }
  const passwordHash = await bcrypt.hash(password, 10);
  await Admin.create({ email, passwordHash, role: 'admin' });

  console.log(`Seeded ${roads.length} roads, ${guides.length} guides & agencies, ${reviewDocs.length} reviews.`);
  console.log(`Admin login: ${email} / ${password}`);
  console.log('Change the password after first login.');

  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
