# little-lemon-web

Restaurant site on Cloudflare Workers (vinext) with a D1 database.

- Local: `npm install`, put `ADMIN_PASSWORD=...` in `.dev.vars`, `npm run db:migrate:local`, `npm run dev`
- Production: `npx wrangler d1 create little-lemon`, copy its id into `wrangler.jsonc`, `npm run db:migrate`,
  `npm run deploy`, then `npx wrangler secret put ADMIN_PASSWORD`

`/admin` and `GET /api/reservations` ask for user `admin` and that password. Until the secret is set, nobody can open them.
