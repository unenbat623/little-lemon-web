import { env } from 'cloudflare:workers';
import { createHash, timingSafeEqual } from 'node:crypto';

const digest = (value: string | Buffer) => createHash('sha256').update(value).digest();

/** HTTP Basic auth: user "admin" with the ADMIN_PASSWORD secret. Without the secret nobody gets in. */
export function isAdmin(authorization: string | null) {
  const password = env.ADMIN_PASSWORD;
  const encoded = authorization?.match(/^Basic\s+(\S+)$/i)?.[1];
  if (!password || !encoded) return false;
  // Hashing first gives both sides the same length, which timingSafeEqual needs.
  return timingSafeEqual(digest(Buffer.from(encoded, 'base64')), digest(`admin:${password}`));
}
