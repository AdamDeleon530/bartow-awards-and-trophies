@AGENTS.md

## Notes for Claude

- `AGENTS.md` is the source of truth for architecture, content flow, env vars, and troubleshooting. Update it when you change any of those, so the next person doesn't have to rediscover them.
- When something on the site looks wrong or stale, check the WordPress REST response first (see `AGENTS.md`) before editing code — most content lives in WordPress.
- Don't read or print `.env.local` values; list variable names only (`sed 's/=.*//' .env.local`).
- Verify changes with `npx tsc --noEmit` and `npm run lint`; there are no tests.
