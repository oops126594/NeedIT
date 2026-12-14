# NeedIT Testing Accounts

These are the configured seed accounts. Live sign-ins have not been verified.

## Start the app

Run `npm run dev` from the NeedIT project folder. These localhost links work on the computer running the app while the server is running.

Sign out between accounts, or use separate browser profiles to test multiple roles.

## Admin and couriers

| Role | Email | Password | Login and redirect | Dashboard |
|---|---|---|---|---|
| Admin | `admin@needit.test` | `Admin-needit-1` | [Sign in](http://localhost:3000/en/account?next=/admin) | [Admin dashboard](http://localhost:3000/en/admin) |
| Courier - Bayan | `courier.bayan@needit.test` | `Store-merchant-1` | [Sign in](http://localhost:3000/en/account?next=/courier) | [Courier dashboard](http://localhost:3000/en/courier) |
| Courier - Fahad | `courier.fahad@needit.test` | `Store-merchant-1` | [Sign in](http://localhost:3000/en/account?next=/courier) | [Courier dashboard](http://localhost:3000/en/courier) |

## Merchant accounts

Each account opens the merchant dashboard for its assigned store.

| Store ID | Email | Password | Login and redirect | Dashboard |
|---|---|---|---|---|
| farah | `merchant.farah@needit.test` | `Store-merchant-1` | [Sign in](http://localhost:3000/en/account?next=/merchant) | [Merchant dashboard](http://localhost:3000/en/merchant) |
| bun | `merchant.bun@needit.test` | `Store-merchant-1` | [Sign in](http://localhost:3000/en/account?next=/merchant) | [Merchant dashboard](http://localhost:3000/en/merchant) |
| tamr | `merchant.tamr@needit.test` | `Store-merchant-1` | [Sign in](http://localhost:3000/en/account?next=/merchant) | [Merchant dashboard](http://localhost:3000/en/merchant) |
| nakheel | `merchant.nakheel@needit.test` | `Store-merchant-1` | [Sign in](http://localhost:3000/en/account?next=/merchant) | [Merchant dashboard](http://localhost:3000/en/merchant) |
| salla | `merchant.salla@needit.test` | `Store-merchant-1` | [Sign in](http://localhost:3000/en/account?next=/merchant) | [Merchant dashboard](http://localhost:3000/en/merchant) |
| watar | `merchant.watar@needit.test` | `Store-merchant-1` | [Sign in](http://localhost:3000/en/account?next=/merchant) | [Merchant dashboard](http://localhost:3000/en/merchant) |
| noor | `merchant.noor@needit.test` | `Store-merchant-1` | [Sign in](http://localhost:3000/en/account?next=/merchant) | [Merchant dashboard](http://localhost:3000/en/merchant) |
| pixel | `merchant.pixel@needit.test` | `Store-merchant-1` | [Sign in](http://localhost:3000/en/account?next=/merchant) | [Merchant dashboard](http://localhost:3000/en/merchant) |
| shifa | `merchant.shifa@needit.test` | `Store-merchant-1` | [Sign in](http://localhost:3000/en/account?next=/merchant) | [Merchant dashboard](http://localhost:3000/en/merchant) |
| lamsa | `merchant.lamsa@needit.test` | `Store-merchant-1` | [Sign in](http://localhost:3000/en/account?next=/merchant) | [Merchant dashboard](http://localhost:3000/en/merchant) |
| bayt | `merchant.bayt@needit.test` | `Store-merchant-1` | [Sign in](http://localhost:3000/en/account?next=/merchant) | [Merchant dashboard](http://localhost:3000/en/merchant) |
| diyafa | `merchant.diyafa@needit.test` | `Store-merchant-1` | [Sign in](http://localhost:3000/en/account?next=/merchant) | [Merchant dashboard](http://localhost:3000/en/merchant) |
| taib | `merchant.taib@needit.test` | `Store-merchant-1` | [Sign in](http://localhost:3000/en/account?next=/merchant) | [Merchant dashboard](http://localhost:3000/en/merchant) |
| qalam | `merchant.qalam@needit.test` | `Store-merchant-1` | [Sign in](http://localhost:3000/en/account?next=/merchant) | [Merchant dashboard](http://localhost:3000/en/merchant) |
| rafiq | `merchant.rafiq@needit.test` | `Store-merchant-1` | [Sign in](http://localhost:3000/en/account?next=/merchant) | [Merchant dashboard](http://localhost:3000/en/merchant) |
| nashat | `merchant.nashat@needit.test` | `Store-merchant-1` | [Sign in](http://localhost:3000/en/account?next=/merchant) | [Merchant dashboard](http://localhost:3000/en/merchant) |

## Customer testing

No customer account is preconfigured. Create an account at [the account page](http://localhost:3000/en/account) and keep the email and password you choose.

- [Customer sign-in, redirecting to orders](http://localhost:3000/en/account?next=/orders)
- [Orders](http://localhost:3000/en/orders)
- [Storefront](http://localhost:3000/en)

## Arabic and hosted links

For Arabic, replace `/en/` with `/ar/` in any link.

For a deployed version, replace `http://localhost:3000` with your deployed website address. No permanent public deployment URL is configured in the project environment.
