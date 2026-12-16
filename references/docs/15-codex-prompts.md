# Codex build prompts

These prompts are ready to paste after placing the package in the new website repository. They are implementation requests for that future session, not a claim that the website has already been created.

If the repository already has instructions, preserve and reconcile them. Do not replace its root AGENTS.md blindly.

## One prompt to start the build

> Build the new Citryn Marketing website using the attached website-context package. Start with README.md and the package's AGENTS.md, then read the brief, company/services, ONYX product matrix, sitemap, page blueprints, copy deck, design system, shader specification, and 21st.dev workflow.
>
> The site should showcase our services and ONYX and convert relevant visitors into consultations or project quotes. Use the proposed copy as the starting point, with a modern technology/SaaS presentation and our supplied gold/yellow light and dark references.
>
> Inspect the existing repository first. For a new project, use the package's recommended Next.js, React, TypeScript, and CSS approach unless a real project constraint calls for another choice. Build one coherent system.
>
> Discover the available 21st.dev MCP tools, retrieve appropriate components through the official integration, record their actual sources and licenses, and adapt them to Citryn. Do not claim this sourcing happened if the connection is unavailable. Continue the parts that can be built, and identify the remaining integration need.
>
> Build the hero with a real custom React-integrated GPU shader that matches the supplied curved forms and both theme treatments. Keep text and controls in HTML. Include reduced motion, a pause control, responsive composition, resource cleanup, and a stable fallback.
>
> Follow the ONYX evidence boundaries. The owner confirmed that the linked repository is the product to promote and that launch features will include AI. Include that direction in the positioning, using “AI features planned for launch” in prelaunch copy. The inspected revision supports Booking, POS, SMS, and Newsletters with shared customer tools. Specific AI functions have not been supplied here; do not invent them or treat earlier remembered features as confirmed. Keep implemented capabilities, planned launch features, and public availability distinct. Do not add unsupported social publishing, website analytics, prices, trial, or signup claims. Keep the development/availability wording until the release evidence and commercial decision support updating it.
>
> Implement the planned pages with working navigation and meaningful conversion states. Use Request a Consultation until a real scheduler is configured; use Get a Quote for project intake, Explore ONYX / Visit ONYX for the official product-site exit, and Talk with Citryn for custom services. Read docs/16-forge-ii-onyx-showcase.md; the exact official URL is pending and must not be guessed. Do not fake successful form delivery.
>
> Use real approved work and product assets. Keep unresolved evidence and internal placeholders out of the public render. Preserve valuable existing URLs through the migration plan.
>
> Work through the build in sensible stages, verify the consequential flows and both themes, and report the completed work, actual validation, and any remaining configuration or owner decisions.

## Focused prompt: visual foundation and shader

> Implement Citryn's theme tokens, typography, header, responsive hero, and custom shader first. Read docs/08-design-system.md, docs/09-react-shader-spec.md, assets/approved-light-reference.png, and assets/approved-dark-reference.png. Match the broad cropped elliptical forms, gold highlights, dark negative space, and pale light-mode iridescence. Preserve a quiet text area. Build the reduced-motion, pause, offscreen, hidden-tab, resize, context-loss, and unmount behavior. Verify mobile and desktop in both themes. Use real GPU rendering for the normal experience and a lightweight still fallback.

## Focused prompt: pages and content

> Build the services overview, six service pages, related reputation page, About, and the homepage sections using docs/01-company-and-services.md, docs/04-voice-and-messaging.md, docs/05-sitemap-and-user-journeys.md, docs/06-page-blueprints.md, and docs/07-website-copy-deck.md. Use a shared content model and reusable sections, with enough variation for the work and product presentation. Keep each service's scope accurate and the copy concrete. Do not invent packages, timelines, testimonials, or metrics to fill components. Keep unpublished work out of the live navigation.

## Focused prompt: ONYX

> Implement the five-chapter Forge II showcase from home.pen frames 15/15L, mobile 15M, and storyboard 15S, following docs/16-forge-ii-onyx-showcase.md and the product evidence matrix. Retain the approved hero and service carousel. Show affordable self-service ONYX and separately scoped custom work with Citryn. Use official ONYX exits once the owner supplies the verified URL; product inquiries are secondary or an explicit prelaunch fallback. Do not guess a domain. Use approved captures when supplied; otherwise label the designed interfaces as concepts with sample data. Implement the depth reveal, accessible campaign steps, tool tabs, restrained service parallax, and two-path close with mobile/reduced-motion alternatives. Do not invent released AI workflows, a general automation builder, prices, signup terms, or client results.

## Focused prompt: inquiry and scheduling

> Implement the consultation, quote, and contact flows from docs/05-sitemap-and-user-journeys.md and docs/11-build-seo-and-analytics.md. Inspect the approved destination configuration before choosing labels and success states. Add server validation, safe retry/duplicate handling, retained inputs on failure, useful status messages, and provider-confirmed booking behavior if a scheduler exists. Keep optional marketing consent separate. Verify actual acceptance in the configured test environment. Track completed leads separately from CTA clicks and avoid personal data in analytics.

## Focused prompt: migration and release review

> Review the completed Citryn website against docs/11-build-seo-and-analytics.md and docs/14-decisions-assets-and-launch.md. Check current content and product claims, assets, forms, scheduling, analytics, both themes, motion preferences, mobile layout, keyboard behavior, metadata, indexability, and the actual legacy URL mapping. Run the project typecheck and production build, then perform focused browser/flow verification. Fix concrete issues within scope. Report only genuine remaining blockers and identify which configuration or owner decision resolves each.

## Context loading guidance

For a small change, read the relevant document plus the evidence/claims rules. Do not load the entire package unnecessarily.

For broad implementation, start with the split files and use the combined master as a convenience. If the master and split files diverge after editing, treat the maintained split files as authoritative and regenerate the master.

Do not modify the ONYX application repository as part of the marketing-site build unless that becomes an explicit separate task.
