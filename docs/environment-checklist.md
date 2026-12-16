# NeedIT environment and integration checklist

Updated 2026-12-08. Existing `.env` and `.env.local` credentials were not changed or printed. Populated values indicate configuration presence only, not successful authentication. Production host settings were not inspected.

## Required for the application

| Variable | Requirement | Local review |
| --- | --- | --- |
| `AUTH_SECRET` | Required for login/session signing; use a strong private value | Populated; validity not tested |
| `MONGO_URI` | Server-side Atlas database-user connection string. Vercel requires it. Local file storage is used only when this setting is empty and the app is running outside Vercel. | Verify Atlas connectivity before using real data |
| `APP_URL` | Required for correct public email links and payment redirects; localhost is suitable for development | Currently localhost; production HTTPS address still needed |

No mapping API key is required. `GEOAPIFY_API_KEY` is not read by this codebase. `NEXT_PUBLIC_MAPBOX_TOKEN` is present locally but unused by the current mapping implementation; it was left untouched.

## Optional and feature-dependent

| Variables | Purpose / requirement |
| --- | --- |
| `NEXT_PUBLIC_GEOAPIFY_KEY` | Entirely optional existing integration. Leave empty or unset for key-free OSM operation. Currently empty. |
| `NEXT_PUBLIC_APP_NAME` | Display configuration; not a provider credential. |
| `NEXT_PUBLIC_WHATSAPP_SUPPORT` | Direct WhatsApp chat number; no webhook/API key. Local value is still the example number. |
| `MAIL_JET_API_KEY`, `MAIL_JET_API_SECRET`, `MAIL_FROM` | Required if using Mailjet email delivery; all populated locally, untested against the provider. Aliases `MAILJET_API_KEY`, `MAILJET_API_SECRET`, `MAILJET_SECRET_KEY` are supported. Validate the sender in Mailjet. |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM` | Alternative email transport; not needed alongside Mailjet. SMTP auth depends on the chosen server. |
| `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT` | Web push. A local pair exists in `data/vapid.json`; environment overrides are optional locally. Keep the pair stable across deployments/instances. Subject defaults to a support email URI. |
| `PILOT_ADMIN_EMAIL`, `PILOT_ADMIN_PASSWORD`, `PILOT_PASSWORD`, `PILOT_MERCHANT_EMAIL`, `PILOT_COURIER_BAYAN_EMAIL`, `PILOT_COURIER_FAHAD_EMAIL` | Development/pilot account seeding overrides. Do not use example/default passwords in production. |
| `FUEL_91_HALALAS_PER_LITER`, `FUEL_95_HALALAS_PER_LITER`, `DIESEL_HALALAS_PER_LITER` | Optional estimated fuel prices; application defaults exist. |
| `MONTHLY_INFRA_COST_HALALAS`, `MONTHLY_MAPS_COST_HALALAS`, `MONTHLY_MESSAGING_COST_HALALAS`, `MONTHLY_OPERATIONS_COST_HALALAS` | Admin estimates, not provider bills. A maps cost estimate does not activate a paid mapping service. |

## Payments: COD only

No payment gateway API keys or webhooks are required. New orders are `COD` / `PENDING`; only their assigned courier can confirm cash collection through `POST /api/courier/orders/:id` with `{ "action": "collect", "confirmed": true, "amountHalalas": <exact order total> }`. Confirmation is available during out-for-delivery or after delivery. Delivery alone does not mark an order paid. Duplicate confirmations return the existing collection without adding a second collection event.

`BANK_TRANSFER` is reserved in the payment type, but is rejected by checkout. It must remain disabled until the business account, customer instructions and authorized verification/reconciliation process are implemented.

Retired online charge, callback and webhook endpoints return 410 and cannot change payment state. Historic gateway payment records remain readable by their owner/admin; the gateway implementation and initialization have been removed. Existing secret files and remote hosting secrets are left untouched and are no longer read by the payment code. Remove obsolete hosted secrets later through your normal secret-management process if desired; no remote deployment configuration is stored in this checkout.

## Production-only deployment checklist

- Set `DISABLE_PILOT_SEED=true` after setting up real accounts; it is not set locally.
- Set `APP_URL` to the public HTTPS origin and verify persistent MongoDB storage.
- Add `MONGO_URI` as a sensitive Production variable in the Vercel project and redeploy. Local `.env` and `.env.local` files do not configure Vercel deployments. The runtime uses the existing `needit` database and requires permission to create the application's indexes. Atlas must allow connections from the deployment's network.
- Check `/api/health` after deployment. A ready deployment returns HTTP 200 with `ok: true`, `mode: "mongo"`, and `checks.database` and `checks.auth` set to `true`. A failed MongoDB ping or session readiness check returns HTTP 503. The session check exercises signing and verification and requires secure cookie configuration on Vercel Production. Hosted startup and local connections to Atlas do not import local records or seed sample accounts or catalog items. An empty Atlas catalog needs to be populated separately before taking orders.
- For Android distribution, set `CAPACITOR_SERVER_URL` to the HTTPS app origin, or use the existing public `APP_URL` fallback. It is not required for the web app or local development.
- For replicated/ephemeral hosting with web push, configure a stable `VAPID_PUBLIC_KEY`/`VAPID_PRIVATE_KEY` pair, or ensure the existing key file is securely persistent and shared. Do not regenerate it on each deploy.
- `NEXT_PUBLIC_*` values are public and embedded at build time by Next.js; rebuild after changing them. Private credentials must never use that prefix.

## Mapping services and free alternatives

| Feature | Key-free implementation | Limits / free alternative |
| --- | --- | --- |
| Map display, pins, pan/zoom | MapLibre + OpenFreeMap vector tiles using OSM data; OSM raster fallback | [OpenFreeMap](https://openfreemap.org/) requires no API key. Existing OSM attribution is preserved. Raster requests remain subject to the [OSM tile policy](https://operations.osmfoundation.org/policies/tiles/). |
| Device location | Browser geolocation | Requires permission and a secure context (HTTPS or localhost), not a mapping API key. |
| Address/landmark search and reverse lookup | Photon with OSM data | These genuinely require a geocoder beyond map tiles. The [public Photon instance](https://github.com/komoot/photon#demo-server) is best effort and may throttle heavy use. Self-host Photon for control; software is free, hosting consumes resources. Arabic address completeness depends on the data. |
| Road geometry, distance and travel-time estimate | OSRM using OSM roads | Requires a routing service beyond map tiles. Self-host [OSRM](https://project-osrm.org/) as a free-software alternative to the public demo. Estimates are not live traffic predictions. |
| Provider outage | Coordinate labels and straight-line route fallback | Selection/tracking coordinates remain available; a straight line is not a calculated road route. Address search can return no results. |

No paid mapping service or dependency was added. Photon reverse lookup replaces the public Nominatim request. Nominatim's [usage policy](https://operations.osmfoundation.org/policies/nominatim/) caps aggregate app traffic at 1 request/second, requires identification/caching and prohibits autocomplete; the former direct-browser path did not enforce an aggregate limit. Search remains on Photon. All external geocoding/routing calls have bounded timeouts so provider failure can reach the fallback.

## Verification

The GitHub **Production smoke check** runs on Vercel deployment success for the `need-it` project in Production. It waits for the public origin to serve the deployment reported by Vercel, checks MongoDB and session readiness, then verifies that sign-in rejects an unknown account. Keep Vercel's system environment variables enabled so the app can identify its deployment. Use **Run workflow** on `main` to check the current production deployment at any time, or run `node scripts/check-production.mjs`.

To verify successful sign-in, create a dedicated customer account and save its credentials as GitHub Actions repository secrets named `NEEDIT_SMOKE_EMAIL` and `NEEDIT_SMOKE_PASSWORD`. When both are set, the workflow signs in as that account, checks the session cookie attributes, and uses the cookie with `/api/auth/me` to confirm the same customer is signed in. Use a customer account dedicated to this check. The workflow sends requests to the public NeedIT origin and does not print credentials or cookies. It reports failures after deployment, without blocking promotion or rolling back the release.

See [COD workflow and tests](cod-workflow.md). Mapping remains optional-key and uses the existing OSM stack. No payment gateway service is called by COD tests.

`NEEDIT_DATA_DIR` optionally overrides the file-fallback data directory (default `data/`). Tests use a fresh temporary directory and synthetic accounts, with MongoDB and email disabled in the child process. It does not change existing credentials. Production should use persistent MongoDB; file fallback is suitable only on a persistent single instance, not an ephemeral or replicated hosting filesystem.
