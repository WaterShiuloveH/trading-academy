# Trading Academy

A mobile-first landing page where beginners in Nigeria, South Africa and Kenya can explore three trading courses and sign up online. Built with Next.js, TypeScript and Tailwind CSS.

**Demo only.** The mock API validates each submission and discards it. Use fictional details. No database, CRM, analytics account or environment variables are required.

## Run locally

Use **Node.js 24** and npm. From the repository root, install dependencies and start the development server.

```sh
npm ci
npm run dev
```

Open [the landing page](http://localhost:3000) or use the URL printed in your terminal if port 3000 is busy. Save a file to see changes automatically. Press **Ctrl+C** to stop the server.

For a production preview, stop the development server and run the following commands. Rebuild after changing the source.

```sh
npm run build
npm start
```

## Try a signup

1. Open [a sample campaign](http://localhost:3000/?utm_source=facebook&ref_code=NG1#signup) and open **DevTools → Network**.
2. Click **Sign up now** with the form empty. All four fields should show errors. Each error clears as you correct the field.
3. Enter the sample details below and submit again.

| Field | Sample input |
| --- | --- |
| Full name | Alex Example |
| Email address | alex@example.org |
| Country | Nigeria |
| WhatsApp number | 08012345678 |

**Check the request.** Select `POST /api/signup` in Network. The form uses the same origin as the page. The payload should include `whatsapp: "+2348012345678"`, `utm_source: "facebook"` and `ref_code: "NG1"`.

**Check the result.** A successful request returns HTTP 200 with `{"success":true}` and displays “Thank you for signing up!” Run this in the browser console to check the event.

```js
window.dataLayer?.filter(entry => entry.event === "academy_signup")
```

Expect one event per successful submission, with no personal details. Invalid API requests return HTTP 400. If a request fails, the form keeps the entered values for a retry and sends no signup event.

## Test campaign attribution

Open each link, submit the sample form and compare **DevTools → Network → signup → Payload** with the expected values below. Use the same host and port throughout.

| Test URL | Expected `utm_source` | Expected `ref_code` |
| --- | --- | --- |
| [Both parameters](http://localhost:3000/?utm_source=facebook&ref_code=NG001) | `facebook` | `NG001` |
| [Source only](http://localhost:3000/?utm_source=google) | `google` | `null` |
| [Referral only](http://localhost:3000/?ref_code=ABC123) | `null` | `ABC123` |
| [Empty values](http://localhost:3000/?utm_source=&ref_code=) | `null` | `null` |
| [Parameters before the signup anchor](http://localhost:3000/?utm_source=instagram&ref_code=IG01#signup) | `instagram` | `IG01` |

**Check persistence.** Open the first link, then enter `http://localhost:3000/` in the same tab. Without either parameter, the page reuses the saved pair. Run this in the Console to confirm that `facebook` and `NG001` are still present.

```js
JSON.parse(sessionStorage.getItem("academy"))
```

Supplying either parameter replaces the entire pair. For example, visiting the source-only URL now clears the previous referral code.

**Test a fresh visit.** Run the following in the Console on the local site. After the page loads, submit again. Both fields in the request should be `null`.

```js
sessionStorage.removeItem("academy")
location.assign("/")
```

## Run checks

| Command | What it checks |
| --- | --- |
| `npm run lint` | ESLint rules |
| `npm run typecheck` | TypeScript types |
| `npm test` | Form validation, API responses, tracking, retries and structural accessibility |

### Browser tests

Playwright checks the signup and retry flow in Chromium, Firefox and WebKit. It also checks ten viewport widths. Below 360px, the page keeps its 360px layout and scrolls horizontally.

```sh
npx playwright install chromium firefox webkit
npm run build
npm run test:e2e
```

Playwright starts a production server on port **3431** or reuses one already running there. Stop any stale preview first. To debug one browser, run `npm run test:e2e -- --project=firefox --headed`.

### Mobile Lighthouse report

With Chrome installed and a current production build, run `npm start -- -H 127.0.0.1 -p 3431` in one terminal. Run `npm run audit:mobile` in another, then open `lighthouse.html` in the repository root.

## Where to make changes

| Area | Files |
| --- | --- |
| Courses and layout | [Homepage](app/page.tsx) · [Styles](app/style.css) |
| Registration | [Form](app/Signup.tsx) · [Shared validation](lib/schema.ts) |
| Campaigns and events | [Tracking](lib/tracking.ts) |
| Supported phone formats | [Metadata generator](scripts/phone-data.mjs) · [Country list](lib/schema.ts) |

When adding a country, update both the generator and the country list. Development and production builds regenerate the phone metadata. Validation checks number plausibility only. It cannot verify WhatsApp ownership.

## Connect a CRM

1. Replace the simulated delay in the [signup route](app/api/signup/route.ts) with a server-side CRM call. Keep credentials in server-only environment variables.
2. Validate and normalize the phone number on the server. Map `name` to `full_name`, `whatsapp` to `mobilephone` and `ref_code` to `referral_code`. Pass through `email`, `country` and `utm_source`.
3. Create or update the contact by normalized email. Use an idempotency key to avoid duplicate operations on retries.
4. Return success only after the CRM confirms the write. On timeout or failure, return a generic error and log a request ID without personal details.

Before collecting real leads, add rate limiting, a privacy notice and appropriate consent handling.
