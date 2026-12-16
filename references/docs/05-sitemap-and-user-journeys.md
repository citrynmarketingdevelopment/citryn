# Sitemap and user journeys

Status: proposed site architecture. Slugs below are the recommended canonical routes for a new build, subject to the existing-URL migration review.

## Primary navigation

**Services · ONYX · Work · About**

Right-side actions: **Get a Quote** as a quiet text link and **Schedule a Consultation** as the primary button. Use **Request a Consultation** instead when only an inquiry workflow is configured.

Use a compact services menu with six primary categories and a related-capabilities link for reputation/engagement. Keep general Contact in the footer and accessible from inquiry pages. Add Work to the live navigation only when approved examples are ready.

Mobile navigation must expose the same destinations and a visible primary action. Theme and motion controls must remain accessible without interfering with the menu.

## Route map

| Route | Page role | Primary next step | Publication condition |
| --- | --- | --- | --- |
| / | Company overview and entry points | Consultation | Core content and working lead path |
| /services | Capabilities and service fit | Consultation or relevant service | Verified service descriptions |
| /services/websites | Website design/development | Get a Quote | Approved examples or clear process |
| /services/app-software-development | Custom applications and software | Get a Quote | Real scope and development examples where available |
| /services/branding-design | Brand identity and creative design | Get a Quote | Approved creative assets |
| /services/social-content | Social strategy and content | Consultation | Confirmed current service scope |
| /services/seo | Search visibility and optimization | Consultation | No ranking guarantees |
| /services/paid-media | Paid promotion and campaign work | Consultation | Supported channels accurately described |
| /services/reputation-engagement | Review and customer engagement work | Consultation | Legacy software attribution clarified |
| /onyx | Optional product explanation or legacy destination | Official ONYX website | Keep or redirect after migration review and URL confirmation |
| Official ONYX website (external) | Product details, access, commercial information | Product site controls its next step | Exact owner-provided URL pending; do not guess |
| /work | Selected projects | Start a Similar Project | Authentic approved work |
| /work/[slug] | A specific project | Relevant consultation or quote | Scope, assets, permissions, and results evidence |
| /about | Company, principles, collaboration | Consultation | Verified company/team information |
| /consultation | Scheduling or request intake | Book a time or send a request | Configured scheduler or lead endpoint |
| /quote | Project qualification | Request My Quote | Working lead endpoint |
| /contact | General inquiry and contact options | Send Inquiry | Approved phone, inbox, and destination |
| /thank-you | Confirmed request acknowledgement | Appropriate next step | Server-confirmed request; noindex |
| Existing policy routes | Privacy and communication policies | Relevant navigation | Content matches actual collection/use |

Do not publish blank routes merely because they appear in this plan. Keep unready content out of navigation and indexing until it is useful.

## Journey A: a business needs marketing support

Entry: home, referral, social profile, or a service page.

Sequence: understand the offer → identify relevant capability → inspect work/process → request or schedule a consultation.

The services page should let someone select a goal without knowing the delivery jargon:

- Improve our website.
- Build our brand.
- Create consistent content.
- Get found in search.
- Promote a service or offer.
- Build an app or custom tool.
- I'm not sure where to start.

Use these as form choices or a light navigation aid. They are not rigid packages.

## Journey B: a buyer has a defined project

Entry: service detail or a work example.

Sequence: understand scope → see related work → open the quote form with service preselected → submit the brief → receive a clear acknowledgement.

Preserve the selected service and relevant project source in the form. Do not require account creation. Do not force an appointment before accepting a project inquiry.

## Journey C: a visitor is interested in ONYX

Entry: home product section, primary nav, or a product-specific campaign.

Sequence: understand the self-service offer → inspect product and workflow → understand tools and availability → visit the official ONYX website.

The homepage carries five connected chapters: product reveal, campaign walkthrough, connected tools, Citryn team, and software/services choice. See [Forge II showcase](16-forge-ii-onyx-showcase.md). Software visitors should not have to submit an agency inquiry to learn about the product. Service visitors choose Talk with Citryn at `/consultation?interest=custom-marketing`.

Header ONYX and hero Discover ONYX may use `#onyx-showcase`. Explore ONYX / Visit ONYX within the showcase use the centralized official URL after it is supplied and verified. `/consultation?interest=onyx` remains a secondary question route or explicit prelaunch fallback.

AI inclusion at launch is confirmed, but exact functions remain unspecified. Keep development/availability context; an external handoff does not prove public signup, pricing, or live AI features. Do not use the legacy Emitrr demo or private staging as the official destination. [Legacy source](https://citryn.com/demo/).

## Journey D: a returning or referred visitor

Entry: a known service, Contact, About, or a work URL.

Make contact information, project inquiry, and general help straightforward. A current client should not have to complete a new-business sales funnel to locate the main phone or approved support path.

An existing-client login should appear only when its destination and purpose are verified. Never fabricate a portal link.

## Consultation flow

Recommended minimum intake:

| Field | Required? | Notes |
| --- | --- | --- |
| Name | Yes | Person to contact |
| Email | Yes | Accept ordinary valid email addresses |
| Company | Yes | Allow “Starting a new business” as a legitimate entry |
| Main interest | Yes | Services, ONYX, or not sure |
| What would you like to discuss? | Optional | Short goal, no unnecessary detail |
| Phone | Optional | Do not require if email is sufficient |

When a scheduler is configured, show times in the visitor's timezone and provide the provider's confirmed booking state. Define how cancellations and rescheduling work using the provider's real behavior.

When no scheduler is configured, the action and success message must describe a consultation request. A submitted inquiry does not reserve a time.

## Quote flow

Keep the first screen focused on the project:

- Service or services of interest.
- Company and existing website, if any.
- A short description of the goal.
- Timing, with an undecided option.
- Budget range, optional and configurable, with “I'm not sure yet.”
- Name and email; phone optional.

Do not invent budget brackets, minimum project size, or package prices. Those are commercial decisions. An initial build can use an optional free-text budget field or omit it until ranges are approved.

File uploads are optional future scope. If added, define accepted types, size limits, handling, and access before exposing the control.

## Conversion-state contract

| State | What the visitor sees | What must be true |
| --- | --- | --- |
| Ready | Clear form and action | Destination is configured |
| Sending | Progress text and duplicate prevention | Request is in progress |
| Accepted | Accurate thank-you message | Server accepted and durably recorded/routed the lead |
| Booked | Confirmed date/time and provider details | Booking provider confirmed the reservation |
| Failed | Specific retry guidance, retained inputs | No false success; outcome is known or checked |
| Uncertain | Check status or retry safely | Request may have succeeded; avoid duplicate submissions |

Use an idempotency key or equivalent safe retry behavior for lead submissions. Handle provider failure without losing the visitor's completed form.

## Proof placement

Place a small authentic work preview near the top if it strengthens credibility. Use one strong case study rather than a logo wall filled from historical memory.

On a service page, proof should match the service. A poster does not establish application development experience, and a software screenshot does not prove campaign ROI.

## Footer

Include Services, ONYX, Work when ready, About, Contact, consultation, quote, approved contact details, relevant policies, and theme/motion access where appropriate.

The current phone/address are published; the preferred email and legal entity need reconciliation. Keep one source of truth in site configuration rather than hardcoding different contact details across components. [Contact source](https://citryn.com/contact-us/).

## Migration principle

Validate the existing URL inventory before changing slugs. A relevant, direct redirect is needed when a public route moves. The candidate mapping is in [build, SEO, and analytics](11-build-seo-and-analytics.md).

Keep legacy communications and studio destinations meaningful until their future is decided. Do not send every old page to the new homepage or assume the old demo is an ONYX demo.
