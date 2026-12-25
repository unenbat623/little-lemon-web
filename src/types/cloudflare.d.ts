declare module "cloudflare:workers" {
  import type { D1Database, RateLimit } from "@cloudflare/workers-types";
  export const env: { DB: D1Database; WRITE_LIMIT: RateLimit; ADMIN_PASSWORD?: string };
}
