# Citryn + ONYX marketing implementation

Current direction: November 12, 2026. This replaces earlier positioning that sent product marketing to an external ONYX website or promised AI at launch.

## Offer and route ownership

Citryn hosts all marketing: ONYX overview, four app pages, shared capabilities, app pricing, services, managed plans, four goal-based solutions, and four Learn articles. The separate ONYX domain handles account signup, login, onboarding, subscriptions, billing, and app use. Existing service URLs remain available. No app, billing, or production deployment was changed by this website implementation.

ONYX is software the customer’s team operates. Citryn handles the work agreed in a custom proposal. ONYX access is decided per plan; managed SMS plans commonly include access, but the website promises no universal bundle. The qualification threshold is **$1,200/month, excluding advertising spend**, not a standardized package price. One-time projects are independently scoped. Task management and AI campaign capabilities remain planned future work.

## Content and configuration

- `src/content/site.ts`: product catalog, shared commercial defaults, threshold, verified application destinations, and approved offers. `approvedOffers` is intentionally empty: no real retail prices or allowances were supplied.
- `src/content/navigation.ts`: menus (groups, icons, tones, featured card, footer links) and existing service destinations. Keep planned work out of menus except through Product updates, which carries a `Roadmap` badge.
- `src/content/pages.ts` and `src/components/marketing-route.tsx`: server-rendered route content; unknown paths return 404.
- `src/lib/qualification.ts`: shared deterministic rules used by the browser and server.
- `src/app/get-started/page.tsx`: request-time delivery availability and safe public query presets. Only app IDs and service interests belong in navigation URLs.

Set `NEXT_PUBLIC_ONYX_LOGIN_URL` to the verified HTTPS account login. Set `NEXT_PUBLIC_ONYX_SIGNUP_URL` and `NEXT_PUBLIC_ONYX_AVAILABLE=true` only after public signup is ready. Both are independent of the internal Explore ONYX route. Without access URLs, a useful availability page replaces any fabricated app destination. Review commercial terms and populate approved offers before publishing purchase prices. Do not reuse `NEXT_PUBLIC_ONYX_URL`; it previously mixed marketing and app access.

`NEXT_PUBLIC_SITE_INDEXABLE` defaults to false. The sitemap is empty and robots disallows crawling until launch. Set it to true after the content and destinations are approved. The qualifier remains noindex because it can have personalized public query presets. Product previews are labeled concepts with synthetic content. At the user’s request, the approved homepage layout is restored with the new positioning and goal-based solutions section retained. The selected-work layout is again present, explicitly marked as coming soon; approved imagery and real case-study details are still launch inputs. No fabricated project or result is presented.

## Consultation delivery contract

The recommendation works without contact collection. Direct consultation links bypass qualification, and every result allows the alternate path. In an unconfigured environment, the form presents the existing Citryn contact destination and never collects details into a dead submission.

Configure a real HTTPS receiver with `CONSULTATION_WEBHOOK_URL`, its server-only bearer credential `CONSULTATION_WEBHOOK_TOKEN`, and then set `CONSULTATION_DELIVERY_ENABLED=true` **after verifying the receiver contract**. Never expose these through NEXT_PUBLIC variables. This repo does not contain an account credential or a deployed receiver.

`POST /api/consultation` accepts `requestId` (UUID v4), `contact` (name, email, business; optional phone, website, brief), `qualification` (needs, engagement, ownership, willingness to self-manage, budget), `source` (public path only), and `entryIntent`. It validates input, limits request size, checks same-origin, and recomputes the recommendation. No submitted recommendation is trusted. A hidden honeypot rejects basic automated submissions. Add infrastructure-level rate limiting before exposing the endpoint at scale.

The outbound JSON includes `version: 1`, the validated values, and `recommendation` (kind, title, reason, selected app IDs). The receiver gets an Authorization bearer header and `Idempotency-Key` matching requestId. It must atomically deduplicate the key, durably record/route the lead, and respond with JSON `{ "accepted": true, "requestId": "<matching UUID>" }`. Repeated requests for a key must return the same acknowledgment without a second lead. Reject key reuse with different content. Do not return acceptance before durable recording. Redirects are rejected; timeout is ten seconds. Success without this acknowledgment is treated as uncertain.

The client disables duplicate clicks, keeps a stable idempotency key for an unchanged retry, retains inputs on errors, and shows received only after acknowledged delivery. Editing the request creates a new submission key. No consultation time is booked by this flow. After acceptance, the team arranges the meeting. Test receiver deduplication and delivery to the actual team before enabling production submission.

## Analytics interface

The client emits `citryn:analytics` CustomEvents with allowlisted fields: `event`, `path`, and optional `recommendation` kind. Events: `fit_started`, `fit_recommended`, `signup_exit`, and `consultation_accepted`. Connect a consent-aware analytics subscriber to this interface when a provider is chosen. No analytics account or network collector has been configured. Never add contact details, budget, request IDs, or URL query strings to these events. Acceptance is a request acknowledgment, not a booking or a sale.

## Verification

Run `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build`. The rule tests exercise the $1,199/$1,200/$1,201 boundaries, self-managed choices, custom and mixed needs, unknown budgets, one-time projects, and unsupported future features. Delivery tests cover validation, source filtering, idempotency headers, explicit acknowledgment, and failed/uncertain delivery without contacting a real receiver. Browser checks should cover mobile/desktop navigation, keyboard/Escape focus, both themes, reduced motion/transparency, app presets, changing answers, and alternate paths.

Use Node 22.18+ (verified here with Node 24) for native TypeScript unit tests. For browser checks, install the test browser with `npx playwright install chromium`, build the production bundle, then run `npm run test:browser`. Tests start isolated servers on ports 3218 and 3219; the latter uses synthetic configuration and intercepts submissions, never delivering real leads. Playwright writes screenshots/traces into the ignored `test-results` directory. The suite covers desktop and mobile in light/dark mode, including accurate request acknowledgment and preserved retry keys.
