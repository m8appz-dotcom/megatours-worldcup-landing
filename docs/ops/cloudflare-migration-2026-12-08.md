# mundial.m8apps.com: Vercel → Cloudflare Workers (2026-12-08)

Reason: Vercel paused team `team_DF3ct0WUh0kaVHlV8EWAkow5` on 2026-12-08; every host answered 402.

Worker: `mundial-m8apps` in the Cloudflare "Nutricion" account (`e0aceeabb02b9140383554a72c7d79b0`), static assets only.
Source: this repo, `main` at 32ef280 (the commit Vercel had in production) plus this change.

## Deploy

```powershell
$env:XDG_CONFIG_HOME = "C:\Users\kenny\AppData\Local\wrangler-nutricion"
npm ci
npx next build          # writes the static export to out/
npx wrangler deploy     # uses wrangler.jsonc (custom domain mundial.m8apps.com)
```

## Configuration

No environment variables (Vercel had none for this project).

## Behaviour differences from Vercel

- The site is a static export (`output: "export"`, `trailingSlash: true`). URLs now end in `/` (`/admin` → `/admin/`).
- `/api/pricing` is emitted at build time from `src/config/pricing.json`. Saving from `/admin` (POST) is gone; on Vercel
  the write went to a read-only filesystem and never persisted either. Change prices by editing `src/config/pricing.json`
  and redeploying.

## Verified on 2026-12-08

workers.dev and then the live domain: `/` and `/admin/` 200 with the page title, `/api/pricing` 200 JSON, `/logos/5.png`
200, unknown paths 404, `cf-ray` present. Screenshots at 1440 px and 375 px checked.

## DNS (zone m8apps.com 908ac5702596e25666bad4052d1e06a8)

| Record | Before | After |
|---|---|---|
| mundial.m8apps.com | CNAME cname.vercel-dns.com, proxied, id 1c37e8f01966cdb114840fdf6d5d820b | Worker custom domain |

## Rollback to Vercel

Once the Vercel team is unpaused: remove the custom domain from the Worker (dashboard or
`DELETE /accounts/{account}/workers/domains/{id}`), recreate the CNAME `mundial` → `cname.vercel-dns.com` (proxied), and
revert this commit if the Vercel build should run `next start` again.
