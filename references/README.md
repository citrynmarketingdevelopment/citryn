# Citryn website context

**A research-grounded Markdown handoff for the new Citryn website.**  
Prepared November 10, 2026. Revision 1.2, updated November 11, adds the Forge II showcase, self-service ONYX positioning, and custom Citryn services path.

The goal is to showcase Citryn's services and ONYX through a modern technology/SaaS experience and help visitors start a consultation or request a quote.

## Start here

1. Put this package in the new website repository, preserving the docs and assets folders.
2. Read [AGENTS.md](AGENTS.md). If the repository already has an AGENTS.md, reconcile these project instructions with it instead of overwriting it.
3. Give Codex the [main build prompt](docs/15-codex-prompts.md).
4. Use the split documents for focused work. The [combined master](CITRYN-CODEX-CONTEXT.md) is a convenient single-file reference.

If these files live in a nested website-context folder, tell Codex that path in the first message. Keep reference links relative to the package.

## Recommended direction

**Creative that moves business forward.**

Citryn brings strategy, creative work, websites, marketing, and custom development into one clear story. ONYX gets a substantial five-chapter showcase, labeled concepts or approved captures, and a handoff to its official website. Visitors can use software themselves or hire Citryn for separately scoped custom work.

The visual foundation is the supplied gold/yellow light and dark direction: oversized typography, broad cropped curved forms, generous space, and real React-integrated shader motion.

## Confirmed ONYX product and launch direction

The supplied ONYX repository currently supports **Booking, POS, SMS, and Newsletters**, with shared customer and business tools. It describes ongoing staging qualification and unfinished production readiness.

Brandon confirmed that the linked repository is the ONYX product to promote and that launch features will include AI. Product identity is resolved. The repository audit remains the implementation snapshot, while AI is now an owner-confirmed part of the planned launch scope. Specific AI functions have not yet been supplied in this documentation. See [ONYX product and claims](docs/03-onyx-product-and-claims.md).

Recommended prelaunch description: **Citryn's marketing and business software platform, with AI features planned for launch.** Future launch positioning can foreground AI once the released capabilities and their benefits are documented.

The current Citryn demo page names Emitrr. Its claims should not be transferred to ONYX.

## File guide

| File | What it gives Codex |
| --- | --- |
| [AGENTS.md](AGENTS.md) | Project instructions, evidence boundaries, reading order, and execution defaults |
| [00-project-brief.md](docs/00-project-brief.md) | Goals, requirements, scope, and success criteria |
| [01-company-and-services.md](docs/01-company-and-services.md) | Citryn context, verified service scope, and recommended service architecture |
| [02-audience-and-positioning.md](docs/02-audience-and-positioning.md) | Buyers, needs, differentiation, and offer relationship |
| [03-onyx-product-and-claims.md](docs/03-onyx-product-and-claims.md) | Repository audit, feature matrix, status, and product copy boundaries |
| [04-voice-and-messaging.md](docs/04-voice-and-messaging.md) | Tone, naming, copy rules, and microcopy |
| [05-sitemap-and-user-journeys.md](docs/05-sitemap-and-user-journeys.md) | Routes, navigation, visitor paths, and form behavior |
| [06-page-blueprints.md](docs/06-page-blueprints.md) | Section order, content needs, component direction, and responsive considerations |
| [07-website-copy-deck.md](docs/07-website-copy-deck.md) | Full proposed homepage, service, ONYX, About, and inquiry copy |
| [08-design-system.md](docs/08-design-system.md) | Art direction, proposed tokens, type, spacing, theme behavior, and components |
| [09-react-shader-spec.md](docs/09-react-shader-spec.md) | Real shader architecture, geometry, uniforms, motion, performance, and fallbacks |
| [10-21st-dev-components.md](docs/10-21st-dev-components.md) | Authentic component sourcing, adaptation, provenance, and section-specific prompts |
| [11-build-seo-and-analytics.md](docs/11-build-seo-and-analytics.md) | Architecture, lead handling, event plan, metadata, migration, and validation |
| [12-reference-and-competitor-research.md](docs/12-reference-and-competitor-research.md) | All five design references plus WebFX, SmartSites, and Saba |
| [13-evidence-and-source-register.md](docs/13-evidence-and-source-register.md) | Source links, evidence levels, factual limitations, and claim rules |
| [14-decisions-assets-and-launch.md](docs/14-decisions-assets-and-launch.md) | Remaining inputs, defaults, assets, and practical release checklist |
| [15-codex-prompts.md](docs/15-codex-prompts.md) | Ready-to-paste overall and focused build prompts |
| [16-forge-ii-onyx-showcase.md](docs/16-forge-ii-onyx-showcase.md) | Current offer, five chapters, canvas frames, copy, motion, and official-site routing |
| [Asset notes](assets/README.md) | Exact reference-file mapping and intended use |

## Fast reading paths

**Building the full site:** brief → company → ONYX → sitemap → blueprints → copy → design → shader → 21st workflow → implementation.

**Writing a page:** company → relevant product/service evidence → voice → copy deck.

**Designing the hero:** brief → supplied images → design system → shader specification.

**Connecting leads:** sitemap/journeys → implementation/analytics → decisions.

## What is ready and what remains

The business context, proposed positioning, page structure, copy, technical direction, and component workflow are ready for implementation.

The remaining business inputs are concentrated: supply the specific AI launch capabilities, confirm public availability, and provide the actual consultation/lead destination, final branding assets, and approved work/proof. The ONYX repository and inclusion of AI at launch are confirmed. Font choices and component details can proceed with documented defaults.

The package does not include a built website, finished shader code, retrieved 21st components, or verified production lead delivery. Those belong to the implementation stage.

## Evidence and maintenance

Sources include Citryn-owned pages, the private ONYX repository at commit 3311bb2bc27b70ff1c91af7d9c226767f7d78998, direct visual inspection of the five references, a focused agency comparison, the supplied images, and historical context.

New copy, architecture, tokens, and strategic positioning are proposed. Treat current user decisions as authoritative and update every affected document when a claim or product scope changes.

Maintain the split files as the primary source. Regenerate the combined master after substantive edits.

## Current design status

The approved Forge II base is implemented in the website. The November 11 expansion is designed in `../home.pen` and is not yet implemented in Next.js. [Start with document 16](docs/16-forge-ii-onyx-showcase.md). The exact official ONYX URL remains an input; do not assume a domain from the name.
