import { env } from 'cloudflare:workers';

/** True when this address has used up its requests for the current minute. */
export async function isLimited(action: string, headers: Headers) {
  const { success } = await env.WRITE_LIMIT.limit({ key: `${action}:${headers.get('cf-connecting-ip') ?? 'unknown'}` });
  return !success;
}
