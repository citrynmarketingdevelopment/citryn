# Homepage concept provenance

Reviewed 2026-11-10. Brand/content sources are the maintained documents in `references/docs` and the two approved poster references. The hero is original React/WebGL code; the posters are not embedded as webpage backgrounds. Geist is self-hosted using @fontsource-variable/geist (SIL Open Font License), and icons use @phosphor-icons/react (MIT).

## 21st.dev retrieval

No 21st MCP tools were exposed and API_KEY_21ST was absent from the process. The saved MCP configuration remains in `.codex/config.toml`. The user's existing authenticated 21st.dev browser session was used to unlock and inspect both requested components, consuming the two available free source views. This was browser retrieval, not an MCP call.

- **Animated Hero, Tommy Jepsen:** https://21st.dev/@tommyjepsen/components/animated-hero . Listing identifies MIT License and https://twblocks.com/blocks/heroes/hero5 as its source. Adapted the timed word transition in `src/components/hero.tsx`, changed Motion import to `motion/react`, replaced Tailwind/shadcn styling with CSS Modules, used Phosphor icons, shortened copy, and added stable accessible heading text, viewport/hidden-tab checks and pause/reduced-motion support. License notice in THIRD_PARTY_NOTICES.md.
- **Services Card, Ravi Katiyar:** https://21st.dev/@ravikatiyar162/components/services-card . Full source reviewed, including its Embla carousel, Motion card reveal, gradient fields, and icon/content hierarchy. No explicit component license appeared in the listing or source. The shipped `services.tsx` is an independent implementation of the visual idea with native scroll snapping, mobile stacking, original CSS, and accessible service detail dialogs. No Embla, shadcn, or source code from that listing was copied. Exact licensed source adaptation remains pending license clarification.
- **x.ai:** https://x.ai/ . Inspected product hierarchy, typography, spacing, and product navigation. ONYX uses original copy and explanatory workflow graphics; no x.ai media, source, product UI, or claims were copied.

## Forge II homepage (2026-11-10)

- **Layout and art direction:** the Forge II concept in `home.pen` ("13 • FORGE II" and "13L • FORGE II • light"). The services carousel layout comes from the Suite concept in the same file. Both are Citryn design work.
- **pen.dev shader library:** the concepts use pen.dev library shaders (Aurora, Liquid Chrome, Liquid Glass, Aurō Flow), copied to `designs/shaders/` for the design file only. They are under pen.dev's commercial license and are **not** shipped with the website.
- **Shipped materials:** the website uses only original equivalents:
  - `shader-source.ts`: domain-warped noise field
  - chrome rims: masked conic gradients in `home.module.css`, with original CSS shimmer animations. The color stops were sampled from the Forge II render. No shader code was ported.
  - glass: `backdrop-filter`
  - gold resin card: layered gradients
- **Rotating headline:** still adapted from Tommy Jepsen's Animated Hero (MIT), as above.
- **Service carousel:** an independent implementation, as above. It uses native scroll snapping plus counter, progress, and button controls, with the existing detail dialogs.

No further component sources were retrieved after the free source allowance was exhausted. Buttons, navigation, ONYX explanations, and custom shaders are local implementations. A future authenticated MCP session can source additional components within the account's allowance.

## Remaining production inputs

- Official Citryn and ONYX logo files. Current branding is typeset development text.
- Approved ONYX screenshots and precise AI launch capability descriptions. Current product surfaces are explicitly labeled original interface concepts with sample content.
- New consultation/quote delivery destination. CTAs currently hand off to Citryn's existing public contact page with intent parameters; that page's lead processing was not tested.
- Final launch approval: the concept currently sends noindex/nofollow metadata.

## Forge II ONYX/Citryn expansion (2026-11-11)

Frames 15/15L/15M/15S contain original editable interface and studio concepts with sample content. They reuse existing Aurora, Liquid Chrome, Aurō Flow, and approved Liquid Glass treatments; no new Goodies files were acquired or shipped.

Public 21st.dev listings reviewed: [Container Scroll Animation, Manu Arora](https://21st.dev/@manuarora700/components/container-scroll-animation), [Features With Panel, scrollxui](https://21st.dev/@scrollxui/components/features-with-panel), and [Scroll Gallery, soralabs](https://21st.dev/@soralabs/components/scroll-gallery). Listings identify MIT; motion patterns informed the storyboard. No 21st MCP tools were exposed, no full component sources were retrieved, and no code, dependencies, or preview media were copied.

The [x.ai homepage](https://x.ai/) informed product hierarchy and the independent/support choice. This pass read public page structure; it did not measure animation timings or copy source/media. Proposed choreography is original. [Full handoff](../references/docs/16-forge-ii-onyx-showcase.md).

## Approved showcase implementation (2026-11-11)

The owner approved the 15 / 15L pair. `onyx.tsx`, `onyx-interactions.tsx`, and `onyx.module.css` independently implement the five chapters with the existing Motion and Phosphor dependencies. Motion's official [useScroll](https://motion.dev/docs/react-use-scroll) and [useTransform](https://motion.dev/docs/react-use-transform) documentation informed the transform implementation. The workflow uses native IntersectionObserver and sticky positioning; tabs use standard keyboard semantics. Product content is synthetic and labeled. Material art is original CSS; no pen.dev shader source is shipped.

No authenticated 21st MCP tool was available in this implementation session. No additional component source, media, or dependency was copied or installed. Existing 21st source/license notes above remain unchanged.
