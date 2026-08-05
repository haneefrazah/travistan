import jwt from 'jsonwebtoken';

function jwtSecret() {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is not set. Add it to server/.env before starting.');
  }
  return process.env.JWT_SECRET;
}

export function signToken(payload) {
  return jwt.sign(payload, jwtSecret(), { algorithm: 'HS256', expiresIn: '7d' });
}

export function verifyToken(token) {
  return jwt.verify(token, jwtSecret(), { algorithms: ['HS256'] });
}
