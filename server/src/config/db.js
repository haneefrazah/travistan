import dns from 'node:dns';
import mongoose from 'mongoose';

export function configureDns() {
  const servers = (process.env.DNS_SERVERS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  if (servers.length) {
    dns.setServers(servers);
    console.log(`DNS servers configured: ${servers.join(', ')}`);
  }
}

export async function connectDB(uri) {
  mongoose.set('strictQuery', true);
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 20000 });
  console.log('MongoDB connected');
}

let connectionPromise = null;

export function getDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri || uri.includes('<user>')) {
    return Promise.reject(new Error('MONGODB_URI is not configured'));
  }
  if (mongoose.connection.readyState === 1) {
    connectionPromise = null;
    return Promise.resolve();
  }
  if (!connectionPromise) {
    connectionPromise = connectDB(uri).catch((err) => {
      connectionPromise = null;
      throw err;
    });
  }
  return connectionPromise;
}
