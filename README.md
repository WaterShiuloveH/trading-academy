# Trading Academy

Mobile-first Next.js landing page for three introductory courses. Course copy and the SVG illustration are examples. No account, database, analytics container or external credentials are required.

## Run locally

Use Node.js 24 with npm. Run `npm ci`, then `npm run dev`. Open [the campaign example](http://localhost:3000/?utm_source=facebook&ref_code=NG1).

## Check the build

Run `npm run lint`, `npm run build`, `npm run typecheck`, `npm test`, then `npx playwright install chromium --only-shell` and `npm run test:e2e`. Playwright starts the production server on port 3418. Use `npm start` for a manual production preview.

## Verify a registration

Use synthetic details only. Inspect POST /api/signup in DevTools. The form sends name, email, country, international WhatsApp number, utm_source and ref_code. A new campaign replaces both tags in session storage. Missing tags default to null. The shared schema checks number plausibility, not WhatsApp ownership.

The mock validates and discards submissions. Invalid input returns 400. A successful response shows confirmation and pushes one academy_signup event to window.dataLayer without personal details. Check it in the console. Block the request to test retry behavior.

## CRM integration

Replace the delay in app/api/signup/route.ts with a server-only CRM client. Normalize the validated phone again on the server. Map name to full_name, whatsapp to mobilephone and ref_code to referral_code. Pass email, country and utm_source through to corresponding CRM fields. Keep credentials in server environment variables. Upsert by normalized email with an idempotency key for retries. Return success only after CRM acknowledgement. On timeout or upstream error return a generic failure and log only a request ID. Before collecting real leads, add rate limiting, a privacy notice and appropriate consent handling.
