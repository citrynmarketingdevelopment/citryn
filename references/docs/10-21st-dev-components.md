# 21st.dev component workflow

**November 11 design pass:** three actual catalog listings were reviewed as interaction references for the Forge II expansion; no full source was retrieved or installed. See [document 16](16-forge-ii-onyx-showcase.md#materials-and-component-research) and [provenance](../../docs/component-provenance.md). The implementation sourcing workflow below still applies before adapting code.


Status: implementation guidance. Verified against official documentation on November 10, 2026. No components were retrieved or installed for this documentation task.

## Purpose

Use 21st.dev to find useful React building blocks, then adapt them to Citryn's content and design system. The deliverable is one coherent Citryn website. Its identity comes from the approved light/dark references, copy, product evidence, typography, and custom shader work.

Select a component because it solves a particular presentation or interaction need. A visually impressive demo is useful only if it supports the visitor's next decision: understand a service, evaluate ONYX, inspect work, schedule a consultation, or request a quote.

## Current integration facts

Official documentation now calls Magic MCP **21st MCP** and lists Codex as a supported client. The documented remote endpoint is `https://21st.dev/api/mcp`. Its component example uses `search` followed by `get_component`; hosted generation uses `generate` and depends on account access. Discover the actual tools exposed in the build environment before calling them. [Source: official MCP documentation](https://docs.21st.dev/mcp).

The official Magic repository describes the old package as a compatibility proxy and documents `npx @21st-dev/cli@latest init --client codex` as a current setup route. Follow the vendor's current setup if connection is needed. Authentication belongs in the configured tool environment. Never put a key into project documentation, source control, a browser bundle, or a public environment variable. [Source: official compatibility README](https://github.com/21st-dev/magic-mcp/blob/main/README.md).

The official [21st Codex plugin repository](https://github.com/21st-dev/codex-plugin) is another setup reference. Its existence does not establish that the user has installed or authenticated it.

**Research-session limit:** No callable 21st component tool was exposed in this session. These are instructions for the build agent. Do not report that 21st components have already been sourced, licensed, installed, or tested.

## Discovery to integration

### 1. Establish the section's job

Read the company context, ONYX capability matrix, page plan, visual direction, and shader specification. Write a one-sentence purpose for the section and identify the content it must display. Choose its interaction only after this is clear.

Example: “This section lets a prospective client see which Citryn service fits their business problem and continue to the relevant detail page.” That requires readable service summaries and links; it does not inherently require animated cards.

### 2. Discover and compare

Check the available MCP tool list. Use the exposed official search capability to find a few candidate patterns. Compare them for content fit, layout flexibility, mobile behavior, keyboard use, theme compatibility, and dependency cost.

The table below is a shortlist of **patterns and search phrases**, not an assertion that named components have been selected or that exact catalog entries exist.

| Section | Suggested search | Prefer |
| --- | --- | --- |
| Navigation | `responsive navigation menu` | Simple desktop links, clear mobile state, keyboard operation |
| Main hero | `minimal SaaS hero` | Strong type hierarchy, primary and secondary links, separable decorative background |
| Services | `feature grid service cards` | Readable titles and descriptions, flexible text length, full-card or explicit link behavior |
| ONYX introduction | `product showcase tabs` | A substantial product view with concise context; meaningful labels |
| ONYX workflow | `feature tabs workflow` | One verified capability per view, keyboard navigation, mobile stacking |
| Selected work | `project showcase gallery` | Large project visuals with room for scope and outcomes |
| Process | `steps timeline` | Simple document flow, readable numbered stages, no mandatory scroll animation |
| FAQ | `accordion` | Accessible buttons, expanded state, sensible panel spacing |
| Consultation/quote | `contact form` | Visible labels, validation, useful errors, retained field values |
| Closing action | `call to action section` | One obvious next step and enough breathing room |
| Shader foundation | `WebGL shader background` | Inspectable, adaptable rendering code; never a substitute for the approved visual specification |

Skip pricing, logo-cloud, testimonial, and statistic components until their actual content is approved. Use a multi-step form only if it improves a real qualification requirement.

### 3. Retrieve source and record provenance

Retrieve a selected component through the available official code tool. Record its exact returned URL, author/source, license, dependencies, and intended local path. Preserve original copyright and license notices where required.

21st's terms distinguish component code from its previews, marketplace presentation, and media assets. A component's license does not automatically give rights to its preview screenshots, photographs, logos, or demo videos. Use the selected source's actual license and current marketplace terms; do not assume all components share one license. [Source: 21st Terms of Service](https://21st.dev/terms).

If provenance or required rights remain unclear, choose a different component or implement that interaction directly. Do not scrape or import an entire reference site. Do not bypass component access limits.

### 4. Inspect and adapt

Review code before integration. Check external requests, scripts, dependencies, event listeners, browser-only assumptions, DOM semantics, animation loops, and cleanup. Remove unrelated demo content and functionality.

Replace hardcoded styling with Citryn tokens: semantic colors, type scale, spacing, borders, radii, shadows, focus styles, and motion timing. Keep the website's approved yellow/gold identity consistent across sourced components.

Use the website's chosen styling system. If a selected component needs Tailwind, either integrate it within the established stack or carefully translate its styles; do not silently introduce a second competing styling architecture. Reuse one compatible icon family and one motion approach where practical.

Never transfer sample statistics, fabricated customer logos, integrations, testimonials, or analytics into production content. ONYX screens must match the product evidence; illustrative sample data must be labeled.

### 5. Preserve the custom shader requirement

Citryn requires actual React-integrated animated shaders matching the two supplied references. A CSS gradient, looping video, static image, generic aurora, or random particle background does not satisfy that requirement for capable browsers.

A sourced shader may supply useful rendering infrastructure. Its composition still needs to be built and tuned to the approved curved forms, gold light, dark negative space, soft light-mode iridescence, and restrained grain. Keep the shader decorative and separate from semantic text and controls. Honor the project's reduced-motion, performance, and static-fallback specification.

### 6. Verify the complete section

Inspect each adapted component with real Citryn content at desktop and mobile widths, in both themes, and with reduced motion. Verify visible focus, keyboard behavior, accessible names, readable contrast, overflow, loading, and error states where relevant.

Check meaningful functionality: menus open and close correctly, tabs expose their associated panels, FAQ buttons report state, links go to intended destinations, and forms preserve entries after validation failure. Run the project's typecheck and production build. Do not add tests that merely restate static markup.

For lead forms, success must follow a confirmed backend response. A client-side success toast with no delivery mechanism is not a completed conversion flow.

## Example prompts for the build agent

These are task prompts, not claims that the tool is connected:

> Search the available 21st MCP for a restrained, accessible navigation pattern suitable for Citryn. Compare a few candidates, retrieve one through the official component tool, record its provenance, and adapt it to our theme tokens, mobile menu requirements, and consultation CTA.

> Find a 21st product-tab pattern for the ONYX section. Use the verified capability matrix to choose labels and content. Build keyboard-accessible views with authentic approved screenshots or clearly labeled illustrative states. Keep essential explanations in readable HTML.

> Find a simple project showcase pattern for Citryn's selected work. Prioritize readable project context and large visuals. Use approved projects only; leave out results or logos that lack permission and evidence.

> Inspect a suitable shader foundation from 21st if available, then implement the custom Citryn composition from our shader specification. Match both approved references, keep text in HTML, and add reduced-motion and unsupported-device fallbacks.

## Component inventory

Maintain a project record as selections are made. Do not prepopulate it with invented entries.

| Local path | Component/source URL | Author | License and notices | Dependencies | Adaptations | Verification |
| --- | --- | --- | --- | --- | --- | --- |
| To be recorded during implementation | Exact retrieved URL | Confirmed source | Exact license reference | Actual packages | Citryn-specific changes | Mobile, theme, keyboard, build |

Record the retrieval date and any version or commit supplied by the source. Reuse the adapted local components for later sections. If the integration is unavailable, continue with the page structure and native components, identify that limitation, and preserve the requirement to perform an authentic 21st sourcing pass before describing it as complete.

## Sources

- [21st MCP documentation](https://docs.21st.dev/mcp), reviewed November 10, 2026.
- [Official Magic compatibility README](https://github.com/21st-dev/magic-mcp/blob/main/README.md), reviewed November 10, 2026.
- [Official Codex plugin](https://github.com/21st-dev/codex-plugin), reviewed November 10, 2026.
- [21st Terms of Service](https://21st.dev/terms), reviewed November 10, 2026.

See the package's evidence and source register for research scope and limitations.
