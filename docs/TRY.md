# /try

flav.app/try lets someone paste a TikTok link (recipe pages are still accepted, but most recipe sites block Vercel, so the page only promises TikTok) and see the recipe Flav pulls from it, then sends them to the App Store. It is also the page for "tiktok recipe extractor" searches. Approved for launch 2026-11-08.

## How a run works

`POST /api/try` with `{ "url": "..." }`. Code is in `src/lib/try/`, the route in `src/app/api/try/route.ts`.

1. Validate the link: https, 500 characters max. TikTok (tiktok.com, vt., vm.) or any other public https site. Instagram links are answered here with "Instagram links aren't supported yet" and do not count as a run (see Instagram below). Localhost, IP literals and private ranges are refused, and every DNS answer and redirect hop for web pages is checked again, so a public name pointing at a private address is refused too.
2. Cache by normalized link for 7 days (`web_try_cache`). A cached result comes back with `cached: true` and does not count against any limit.
3. Limits, before any fetch: 3 runs per visitor per UTC day, keyed by `sha256(address + TRY_IP_SALT)` (see The per visitor limit below), and `TRY_DAILY_CAP` runs per UTC day site wide (default 200), which is the AI spend cap. A run reserves its slot by writing a `running` row to `web_try_events` and then counting, so parallel requests cannot slip past. If Supabase is unreachable the run is refused rather than spending.
4. Source text:
   - TikTok: the `scrape-tiktok` edge function, caption from `rawCaption`.
   - Instagram: off. See Instagram below.
   - Web: the page itself (10 s, 2 MB). If it has a schema.org Recipe in JSON-LD the recipe is built from that with no AI call. Otherwise up to 12,000 characters of visible text go to the model.
5. Model, only when needed: Anthropic Messages API over fetch, `FLAV_TRY_MODEL` (default `claude-haiku-5-5`), 1,500 max tokens, 25 s. It is told to use only what is written and to return `found: false` when there is no recipe. A caption that is only a title and hashtags skips the model and returns `no_recipe` straight away.
6. Every run is logged to `web_try_events` (platform, status, ms, cached, ip hash, created_at). The raw IP is never stored.

Results render in the browser only, so creators' recipes are not indexed. The page itself is indexable with canonical https://flav.app/try. `/try?url=...` runs the import on load, which is how the link pill on home and guides hands off.

## Env vars to add in Vercel

| Name | What it is |
| --- | --- |
| `FLAV_TRY_ANTHROPIC_API_KEY` | A separate Anthropic key just for /try. Set a monthly spend limit on it in the Anthropic console so the web tool can never run up the main bill. |
| `FLAV_TRY_MODEL` | Optional. Defaults to `claude-haiku-5-5`. |
| `TRY_IP_SALT` | Long random string. Without it visitor hashes are unsalted (a warning is logged). |
| `TRY_EDGE_SECRET` | Optional. Long random string, the same value the Cloudflare rule sends in `x-flav-edge`. It lets the per visitor limit see the real visitor behind Cloudflare (see The per visitor limit below). |
| `TRY_DAILY_CAP` | Optional. Site wide runs per UTC day. Defaults to 200. |
| `TRY_ENABLED` | Optional. Set to `false` to turn the page off (below). |
| `NEXT_PUBLIC_ASC_PROVIDER_TOKEN` | App Store Connect provider token, so the "web-try" campaign shows up in App Analytics. Without it the plain App Store link is used. |

Already set and reused: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`. Without the service role key (local dev) limits and cache live in memory and reset on restart.

Vercel only picks up env changes on the next deploy, so redeploy after changing any of these.

## The per visitor limit

The visitor key is `sha256(address + TRY_IP_SALT)`. Before hashing, the address is trimmed and lowercased, and an IPv6 address is cut to its /64 (the first four groups), because one phone or home network rotates through many addresses inside the same /64. IPv4 is used whole. Only the hash is stored. The address itself is never stored or logged.

Until Option A or Option B below is done, the per visitor limit on flav.app stays as weak as it is today: one person can run well past 3 a day. The site wide `TRY_DAILY_CAP` is what protects the bill.

Which address the code uses:

1. `cf-connecting-ip`, but only when `TRY_EDGE_SECRET` is set and the request carries the same value in an `x-flav-edge` header.
2. In every other case the first entry of `x-forwarded-for`, then `x-real-ip`, then the word `unknown`.

Why: flav.app is proxied by Cloudflare in front of Vercel, and Vercel overwrites `x-forwarded-for` with the address that connected to it. On flav.app that is a Cloudflare server, and it changes between requests, so one visitor shows up under many keys. Cloudflare does send the visitor's address in `cf-connecting-ip`, but the site also answers at flav-website.vercel.app with no Cloudflare in front, and there a caller can put anything in that header. So `cf-connecting-ip` is believed only when the request also carries a secret that only the flav.app Cloudflare zone adds. Once that rule is in place, a request without the secret did not come through Cloudflare, and for those `x-forwarded-for` is the caller's real address, set by Vercel.

### Option A: keep the Cloudflare proxy and add a header rule

1. Make a long random value, for example with `openssl rand -hex 32`. Do not reuse `TRY_IP_SALT`.
2. In the Cloudflare dashboard open the flav.app zone, then Rules, Overview, Create rule, Request Header Transform Rule.
   - Rule name: anything, for example `flav edge secret`.
   - When incoming requests match: Custom filter expression, Hostname equals `flav.app`. As an expression: `(http.host eq "flav.app")`.
   - Modify request header: Set static. Header name `x-flav-edge`. Value: the random value.
   - Deploy.
3. In Vercel add `TRY_EDGE_SECRET` with the same value for Production, then redeploy.
4. Check it. Run two different TikTok links at flav.app/try from one device on one connection (wifi and cellular are different addresses), then:

   ```sql
   select ip_hash, count(*) from web_try_events
   where created_at > now() - interval '10 minutes'
   group by ip_hash;
   ```

   One `ip_hash` holding both runs means the limit now follows the visitor. Two means the header is not matching: compare the two values and make sure the redeploy finished.

Steps 2 and 3 can go in either order. With only one of them done the code falls back to `x-forwarded-for`, which is what it does today.

Pick Set static, because it replaces any `x-flav-edge` a visitor sends. Leave the Cloudflare managed transform "Remove visitor IP headers" off, because it strips `cf-connecting-ip`. Treat the value like a password: anyone who knows it can call flav-website.vercel.app and choose their own visitor key. To change it, update the rule and the env var, then redeploy.

### Option B: switch flav.app to DNS only

In Cloudflare DNS, edit the flav.app record and change Proxy status from Proxied to DNS only. Visitors then connect to Vercel directly, `x-forwarded-for` is the visitor's own address, and the limit works with no rule and no `TRY_EDGE_SECRET`.

The trade-off: Cloudflare then only answers DNS for flav.app. Everything its proxy does stops applying to the site: its cache, WAF and custom rules, bot and DDoS protection, redirect and transform rules, its traffic analytics, and access over IPv6 (Vercel's own addresses were IPv4 only when checked on 2026-11-28). Vercel takes the traffic directly. Before switching, check in Vercel under Settings, Domains that flav.app shows a valid certificate, since browsers will then get Vercel's certificate and not Cloudflare's.

## Migration

Run `supabase/migrations/20261109_web_try.sql` in the Supabase SQL editor (or `supabase db push`). It creates `web_try_events` and `web_try_cache` with RLS on and no policies, so only the service role can touch them. The rollback is commented at the bottom of the file.

Housekeeping: rows in `web_try_events` older than 30 days can be deleted, and cache rows older than 7 days are ignored and can be deleted too.

## Turning it off

Set `TRY_ENABLED=false` in Vercel and redeploy. The API then answers every request with status `error` and "The web version is off for now. Try it in the app instead.", and the page shows that message with the App Store button in place of the form. Remove the variable (or set it to anything else) and redeploy to turn it back on.

## Checking on it

```sql
-- Today's runs by status
select status, count(*) from web_try_events
where created_at >= date_trunc('day', now() at time zone 'utc')
group by status;
```

## Instagram

Off since 2026-11-13. Instagram stopped serving post and embed pages to server requests (tested from Supabase: the embed URL returns Instagram's generic error page with no caption), so `scrape-instagram` cannot read a Reel. Flav 2.0 launches TikTok only.

- `INSTAGRAM_SUPPORTED` in `src/lib/try/validate.ts` is `false`. Any instagram.com link gets the `INSTAGRAM_OFF_MESSAGE` answer before the cache, the limits or any fetch, so it costs nothing and does not use a try.
- The Instagram code path (`platformFor`, `cacheKeyFor`, `fetchInstagram`) is still in place. To turn Instagram back on: get `scrape-instagram` returning `rawCaption` again, set `INSTAGRAM_SUPPORTED` to `true`, restore the wording on /try, home and `llms.txt`, and take the Reels guide out of `HIDDEN` in `src/lib/guides.ts`.
