# Build, SEO, conversion, and analytics requirements

Status: implementation recommendations and acceptance criteria. No website has been built or deployed as part of this documentation task.

## Recommended foundation

Start from the existing website repository and its actual constraints. If this is a new project, the recommended default is Next.js with TypeScript and React, CSS variables plus vanilla CSS/CSS Modules, and a deployment target such as the user's established Vercel workflow.

That stack is a recommendation consistent with prior working context. It is not a requirement to migrate an existing project or a reason to copy ONYX's application architecture.

Use server-rendered or statically generated marketing content where practical. Isolate client code to navigation, theme/motion state, interactive product presentation, forms, and the shader. Keep the large decorative rendering dependency outside the critical path for reading and acting.

Do not import ONYX authentication, tenant data, billing, private API endpoints, or staging configuration into the marketing site. The ONYX repository is a product-evidence source for this task. It is not the destination for the website build unless Brandon explicitly chooses it.

## Content and configuration

Keep business facts and destinations in one typed content/configuration layer. Recommended fields:

| Group | Fields |
| --- | --- |
| Company | Display name, approved legal name, phone, public inbox, address, social links |
| Consultation | Mode: scheduler or request; verified destination; completion signal |
| Leads | Server-side delivery destination, approved routing, retry behavior |
| ONYX | Self-service/affordability positioning, evidenced tools, planned features, availability, `onyxOfficialUrl`, showcase anchor, secondary inquiry |
| Services | Name, slug, short copy, scopes, proof references, related services |
| Work | Title, permission status, scope, assets, source of any result, publication status |
| SEO | Canonical base URL, page titles/descriptions, social image, indexability |
| Design | Semantic colors, typography, motion, shader quality/fallback choices |

Optional entries should be omitted from the public page when unavailable. Do not render brackets, dummy URLs, TODO labels, blank badges, or fictional counts.

Record AI as owner-confirmed planned launch scope. Keep implementation evidence, planned scope, and public availability separate in the content model so a roadmap item cannot silently become a live-feature claim. Specific AI function entries can be added when their details are supplied.

Keep a small source/provenance record for claims and sourced components. The full research documents are internal and should not be exposed through a public content route.

## Suggested organization

    app/
      page.tsx
      services/
      onyx/
      work/
      about/
      consultation/
      quote/
      contact/
    components/
      layout/
      sections/
      ui/
      shader/
      forms/
    content/
      site.ts
      services.ts
      work.ts
      onyx.ts
    lib/
      leads/
      analytics/
    styles/
      tokens.css
      globals.css
    docs/
      website-context/

This is a proposed organization. Adapt it to the real repository instead of creating duplicate component systems.

## Lead handling

A completed conversion requires a working destination and a meaningful success signal.

1. Validate data on the server as well as in the interface.
2. Reject malformed or oversized input and apply reasonable spam/rate controls.
3. Record or route the lead durably through the chosen business system.
4. Return a stable request identifier and accurate state.
5. Prevent accidental duplicates on retries.
6. Preserve the visitor's input when the request fails.
7. Show an alternative approved contact path if delivery is unavailable.

Do not place email-service or CRM secrets in the client bundle. Do not log free-text messages or contact details unnecessarily.

Keep optional marketing subscription consent separate from the request to discuss a project. The current Citryn form already makes marketing-text enrollment optional; preserve the distinction if that program continues. This package does not draft or approve new legal terms. [Existing form](https://citryn.com/contact-us/).

If no destination is configured during development, mark the integration as incomplete in the implementation report. Never simulate a successful live inquiry with a toast alone.

## Scheduling

Use the verified consultation scheduler and its actual completion mechanism. Prefer a clear handoff or a performant embed that does not block the rest of the page.

For cross-origin booking, capture confirmation only through the provider's documented verified event, callback, webhook, or confirmation page. A calendar open or a click on a time is not necessarily a completed booking.

If the site only accepts a request, use request language consistently. Show the time and timezone only when a real booking is confirmed. Do not copy the legacy software demo's duration into agency consultation copy.

## Analytics event plan

Recommended provider-neutral names:

| Event | Trigger | Useful non-personal properties |
| --- | --- | --- |
| cta_click | A primary/secondary CTA is activated | location, destination, intent, service |
| service_view | A service detail is meaningfully viewed | service, route |
| onyx_view | Product overview viewed | route, entry_source |
| onyx_feature_select | User selects a product feature view | feature_id |
| onyx_official_site_click | Visitor leaves for the verified product site | chapter_id, cta_label, destination_host |
| service_path_select | Visitor chooses Citryn custom support | chapter_id, interest |
| work_view | Approved case study viewed | project_slug, service |
| consultation_start | Intake/scheduler intentionally opened | mode, interest |
| consultation_request_success | Server accepts consultation request | request_type, interest |
| consultation_booked | Provider confirms booking | booking_source, interest |
| quote_start | Quote interaction begins | preselected_service |
| quote_submit_success | Server accepts project brief | service, timing_bucket if approved |
| contact_submit_success | Server accepts general inquiry | inquiry_type |
| form_error | A meaningful validation or submission error | form_id, safe error_code |

Avoid sending email, phone, names, form messages, private booking IDs, or arbitrary URL query strings to analytics. Use allowlisted campaign parameters and event properties.

Do not collect the same completed lead multiple times from client callbacks, server events, and thank-you page reloads. Document the canonical event and deduplication method.

Honor the actual site consent/data policy and configured regional requirements. Do not claim the site is cookie-free or privacy-compliant without checking the implemented providers.

The marketing site's analytics implementation is separate from whether ONYX offers website analytics. Do not turn site measurement into an ONYX product feature.

## Practical dashboard

Track consultation requests, confirmed bookings, quote submissions, ONYX inquiries, and qualified opportunities separately.

Review:

- Lead quality by service and acquisition source.
- Form starts versus accepted submissions.
- Booking requests versus confirmed bookings.
- Mobile versus desktop completion.
- Services or projects most often viewed before inquiry.
- Delivery failures and duplicate submissions.

Use sales follow-up to distinguish good-fit opportunities from spam or irrelevant traffic. Choose numeric targets after a baseline exists.

## SEO content requirements

Use one descriptive page title, useful introductory content, clear heading hierarchy, and contextual internal links on each page. Keep important copy and navigation available without waiting for the shader.

Recommended initial metadata drafts:

| Route | Title | Description |
| --- | --- | --- |
| / | Citryn Marketing \| Creative, Websites & Technology | Bring your brand, website, and marketing into focus with Citryn. Explore our services and ONYX, or start a conversation about your next project. |
| /services | Marketing, Design & Development Services \| Citryn | Explore Citryn's website, software, branding, social, SEO, and campaign services. Find the right starting point for your business. |
| /onyx | ONYX by Citryn \| Marketing & Business Software | Explore ONYX's marketing and business tools, with AI features planned for launch. See the product and continue to the official ONYX website, or discuss custom support with Citryn. |
| /services/websites | Website Design & Development \| Citryn Marketing | Create a clearer, stronger website with Citryn. Explore custom design, useful user experiences, and a path to your next project. |
| /services/app-software-development | App & Software Development \| Citryn | Turn a business idea or workflow into useful software. Discuss app design, development, and scoped integrations with Citryn. |
| /contact | Contact Citryn Marketing | Get in touch with Citryn about marketing, creative, websites, software, or ONYX. Share your goals and find your next step. |

These are drafts, not promises about ranking or search-result display. Add Bakersfield where it supports the actual page intent rather than stuffing every title.

For Next.js, use its metadata facilities and appropriate social-image/file conventions. Confirm current framework APIs and inspect the rendered output. [Official documentation](https://nextjs.org/docs/app/getting-started/metadata-and-og-images).

## Technical SEO

- Canonical URLs should use the chosen production hostname consistently.
- Include only publishable canonical pages in the sitemap.
- Keep preview/development environments out of indexing through the actual hosting and page controls.
- Remove accidental noindex behavior at launch on the public pages intended to rank.
- Keep thank-you and internal preview routes out of indexing.
- Use useful alt text for meaningful imagery and empty alt text for purely decorative images.
- Use valid structured data only for verified company details and content actually present on the page.
- Do not add review scores, awards, software offers, prices, or certifications to structured data without evidence.
- Do not assume FAQ markup produces a special search appearance.

## Existing-URL migration

The following is a candidate mapping, not a complete crawl or a deployable redirect file.

| Existing route | Proposed destination/treatment |
| --- | --- |
| /website-design/ | /services/websites |
| /web-design-dev/ | Consolidate into /services/websites after checking index/traffic history |
| /app-software-development/ | /services/app-software-development or retain current canonical if preferred |
| /graphic-design/ | /services/branding-design |
| /graphic-design-dev/ | Consolidate into /services/branding-design |
| /social-media/ | /services/social-content |
| /seo/ | /services/seo or retain current canonical |
| /reputation-management/ | /services/reputation-engagement |
| /about-us/ | /about |
| /contact-us/ | /contact |
| /home/ | Consolidate legacy placeholder page into / |
| /patient-interaction/ | Preserve or replace with an accurate page for the actual continuing offer |
| /demo/ | Resolve the Emitrr-specific purpose; do not automatically map to ONYX |
| /london-studio-bakersfield/ | Preserve if the studio continues; verify booking destination |
| /marketing-companies-in-fresno-ca/ | Review relevance, actual service coverage, traffic, and claim accuracy |
| /privacy-practices/ and /sms-terms/ | Preserve valid policy destinations and align their content with the new implementation |

Before cutover, inventory actual public URLs, indexed pages, backlinks, top landing pages, forms, media, and tracking. Use direct permanent redirects where a page moves to a relevant replacement. Avoid redirect chains and broad irrelevant redirects.

Google's site-move guidance calls for a URL mapping, prepared redirects, and monitoring. Apply that process to the actual site inventory rather than assuming this sampled list is exhaustive. [Google Search Central](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes).

## Performance targets

Use the current Core Web Vitals “good” thresholds as field targets: LCP at or below 2.5 seconds, INP at or below 200 ms, and CLS at or below 0.1, assessed at the 75th percentile with mobile/desktop segmentation. These are targets for the future build, not measured results. [web.dev](https://web.dev/articles/vitals).

Project tactics:

- Render the headline and CTAs without waiting for WebGL.
- Load the shader and secondary animation code independently.
- Reserve dimensions for images and product frames.
- Compress imagery and serve appropriately sized formats.
- Keep fonts deliberate and minimize unnecessary weights.
- Avoid several simultaneous canvases or autoplay videos.
- Load scheduling tools when needed if that improves initial rendering.
- Measure real mobile behavior, not only a desktop Lighthouse score.

## Meaningful verification

| Area | Verification |
| --- | --- |
| Content | All service/product claims trace to approved evidence; no internal placeholders render |
| Navigation | Every primary path works on desktop, touch, and keyboard |
| Themes | Both themes have coherent assets, contrast, and stable initial render |
| Motion | Reduced motion, pause, context failure, hidden tab, and route cleanup work |
| Forms | Accepted, rejected, failed, duplicate, and retry paths behave correctly |
| Scheduling | Booking completion is distinct from opening the scheduler |
| Analytics | Event names/properties are correct; completion fires once; no contact data leaks |
| SEO | Titles, canonicals, indexability, sitemap, and redirects match the plan |
| Quality | Typecheck and production build pass; no relevant browser errors |
| Responsive | 320/390/768/1440 px and text zoom retain usable content |

Run focused tests for consequential behavior such as lead handling, confirmation events, and duplicate prevention. Use visual/browser checks for reversible presentation changes. Do not create a large test suite that only mirrors static copy.

Report what was actually verified and what remains dependent on missing configuration. A locally rendered page does not establish production lead delivery.

## Forge II showcase implementation

Use [document 16](16-forge-ii-onyx-showcase.md) for the current section, motion, and routing contract. The approved 15 / 15L showcase is implemented in the Next.js homepage. External product clicks are not software signups or completed leads. Track them separately; do not claim signup attribution without verified cross-domain instrumentation. Showcase interactions are local demonstrations; product APIs and a new lead-delivery flow are not connected.
