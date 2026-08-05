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
