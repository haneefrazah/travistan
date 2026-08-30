import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { getDb, configureDns } from './config/db.js';
import roadsRouter from './routes/roads.js';
import guidesRouter from './routes/guides.js';
import contactRouter from './routes/contact.js';
import authRouter from './routes/auth.js';
import adminRouter from './routes/admin.js';
import sitemapRouter, { sitemapHandler } from './routes/sitemap.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';

dotenv.config();
configureDns();

const NODE_ENV = process.env.NODE_ENV || 'development';
const DEFAULT_JWT_SECRET = 'change_me_to_a_long_random_string';
const DEFAULT_ADMIN_PASSWORD = 'ChangeMe123!';

function validateEnv() {
  const errors = [];
  if (!process.env.JWT_SECRET) errors.push('JWT_SECRET is missing — set a strong random value in server/.env');
  else if (NODE_ENV === 'production' && process.env.JWT_SECRET === DEFAULT_JWT_SECRET) {
    errors.push('JWT_SECRET is still the default placeholder — set a strong random value before going live');
  }
  if (NODE_ENV === 'production' && !process.env.CLIENT_ORIGIN) {
    errors.push('CLIENT_ORIGIN is missing — set the allowed front-end origin(s)');
  }
  if (errors.length) {
    console.error('FATAL: Server cannot start in this environment:');
    errors.forEach((err) => console.error(`  - ${err}`));
    process.exit(1);
  }
  if (process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD === DEFAULT_ADMIN_PASSWORD) {
    console.warn('[security] ADMIN_PASSWORD is still the default "ChangeMe123!". Change it after first login.');
  }
}

validateEnv();

const app = express();
const PORT = process.env.PORT || 3001;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

if (NODE_ENV === 'production') {
  app.set('trust proxy', 1);
}

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        ...helmet.contentSecurityPolicy.getDefaultDirectives(),
        'img-src': ["'self'", 'data:', 'https:'],
        'connect-src': ["'self'", 'https:'],
        'font-src': ["'self'", 'https:', 'data:'],
      },
    },
  })
);
app.use(cors({ origin: CLIENT_ORIGIN.split(',').map((o) => o.trim()) }));
app.use(express.json({ limit: '8mb' }));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/roads', roadsRouter);
app.use('/api/guides', guidesRouter);
app.use('/api/contact', contactRouter);
app.use('/api/sitemap', sitemapRouter);
app.get('/sitemap.xml', sitemapHandler);
app.use('/api/admin', authRouter);
app.use('/api/admin', adminRouter);

const distDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../client/dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get(/^\/(?!api).*/, (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
  console.log(`Serving client build from ${distDir}`);
} else {
  console.log('client/dist not found — API-only mode. Run `npm run build` for the full site.');
}

app.use(notFound);
app.use(errorHandler);

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

const uri = process.env.MONGODB_URI;
if (isDirectRun) {
  if (uri && !uri.includes('<user>')) {
    const RETRY_MS = 15000;
    async function connectWithRetry() {
      try {
        await getDb();
      } catch (err) {
        const reason = err && err.reason;
        let hostErrors = '';
        if (reason && reason.errors) {
          const entries =
            reason.errors instanceof Map ? [...reason.errors.entries()] : Object.entries(reason.errors);
          hostErrors = JSON.stringify(entries.map(([k, v]) => [k, v && v.message]));
        }
        console.warn(`MongoDB connection failed (${err.message}). ${hostErrors} Retrying in ${RETRY_MS / 1000}s...`);
        setTimeout(connectWithRetry, RETRY_MS);
      }
    }
    connectWithRetry();
    console.log('Connecting to MongoDB (public routes serve sample data until connected)...');
  } else {
    console.log('MongoDB not configured — public routes will serve sample data.');
    console.log('Set MONGODB_URI in server/.env and run `npm run seed` for live data.');
  }
} else {
  console.log('Running as a serverless function — MongoDB connects on demand per request.');
}

if (isDirectRun) {
  app.listen(PORT, () => {
    console.log(`Travistan API running on http://localhost:${PORT}`);
  });
}

export default app;
