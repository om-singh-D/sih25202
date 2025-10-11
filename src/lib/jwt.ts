// JWT utility functions with proper TypeScript types
import jwt from 'jsonwebtoken';

interface TokenPayload {
  userId: string;
  email: string;
  role: string;
}

export function createToken(payload: TokenPayload, expiresIn = '7d'): string {
  const secret = process.env.JWT_SECRET || 'fallback-secret';
  // @ts-ignore - jsonwebtoken types issue
  return jwt.sign(payload, secret, { expiresIn });
}

export function verifyToken(token: string): TokenPayload {
  const secret = process.env.JWT_SECRET || 'fallback-secret';
  return jwt.verify(token, secret) as TokenPayload;
}
