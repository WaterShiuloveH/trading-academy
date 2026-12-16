# Trading Academy

Mobile-first Next.js landing page for three introductory courses. Course copy and the SVG illustration are examples. No account, database, analytics container or external credentials are required.

## Run locally

Use Node.js 24 with npm. Run `npm ci`, then `npm run dev`. Open [the campaign example](http://localhost:3000/?utm_source=facebook&ref_code=NG1).

## Check the build

```sh
npm run lint
npm run build
npm run typecheck
npm test
npx playwright install chromium firefox webkit
npm run test:e2e
```

Playwright starts the production build on 127.0.0.1:3431. Stop any older preview on that port before testing. The browser suite checks ten widths (including a 360px minimum layout width), validation, a failed submission and a successful retry. Vitest covers the API, phone parsing, campaign attribution, timeouts, duplicate submissions and structural accessibility. The DOM audit excludes visual contrast.

For a mobile Lighthouse report, start `npm start -- -H 127.0.0.1 -p 3431` and run `npm run audit:mobile` in another terminal with Chrome installed. Open lighthouse.html locally. Browser checks require permission to launch browser processes.

Development and production builds regenerate phone metadata for Nigeria, South Africa and Kenya. When adding markets, update both lib/schema.ts and scripts/phone-data.mjs and rerun the build and tests.

## Verify a registration

Use synthetic details only. Inspect POST /api/signup in DevTools. The form sends name, email, country, international WhatsApp number, utm_source and ref_code. A new campaign replaces both tags in session storage. Missing tags default to null. The shared schema checks number plausibility, not WhatsApp ownership.

The mock validates and discards submissions. Invalid input returns 400. A successful response shows confirmation and pushes one academy_signup event to window.dataLayer without personal details. Check it in the console. Block the request to test retry behavior.

## CRM integration

Replace the delay in app/api/signup/route.ts with a server-only CRM client. Normalize the validated phone again on the server. Map name to full_name, whatsapp to mobilephone and ref_code to referral_code. Pass email, country and utm_source through to corresponding CRM fields. Keep credentials in server environment variables. Upsert by normalized email with an idempotency key for retries. Return success only after CRM acknowledgement. On timeout or upstream error return a generic failure and log only a request ID. Before collecting real leads, add rate limiting, a privacy notice and appropriate consent handling.
