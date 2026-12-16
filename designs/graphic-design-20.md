# Graphic design service concepts / set 20 / Forge 18

Created November 12, 2026 in [home.pen](../home.pen) as a second round after [set 19](graphic-design-19.md). Set 19 is unchanged.

Start at **START HERE / 20 / Graphic Design / four more Forge 18 concepts** (`gUHei`), directly below the 19 collection. [Comparison export](exports/graphic-design-20/gUHei.png). The handoff board (`pmjVK`) sits to its right. Dark desktop pages follow at y 114,400, light desktop pages at y 122,400, then 390px mobile pairs (each concept dark, then light) at y 130,400.

## Why a second set

Every 19 concept opens with the same image-split hero and a printed FORM poster. Set 20 keeps the Forge 18 art direction and changes the page structure, so each concept leads with a different idea.

## Concepts

| Concept | Leads with | Desktop dark / light | Mobile dark / light |
| --- | --- | --- | --- |
| 20A / Type Specimen | Typography. No hero photo; monumental headline, glass deliverable chips, giant figures, seven-tile specimen sheet, principle diagrams, horizontal timeline. | `nS72a` / `UMZp1` | `FqfBo` / `L2Lnu7` |
| 20B / Deliverables Index | What Citryn designs. Centered statement over a fan of chrome-rimmed prints, numbered index with preview, magazine split, glass brand kit panel over photography, principles set with the source page's `\` separators, pinned-heading process. **Recommended starting point.** | `i0YOrd` / `c2gqx` | `e4rhY` / `SrWqG` |
| 20C / Studio Bento | Material. Chrome/glass bento hero with figure cards, branding bento with quote card, brand kit board mapping the seven visual components, approved services carousel reused for principles, chrome step cards. | `hZSF5` / `YI28V` | `a2VZ9` / `obx6Q` |
| 20D / Guided Studio | Interaction. "What do you need designed?" picker that preselects the consultation interest, ONYX tab showcase reused as a visual component explorer, text with a proof rail, process stepper with an up-next panel. | `ZVOHh` / `d76xoy` | `UvLqe` / `GebAF` |

Why B is recommended: it answers the visitor's first question (what do you design?) in the first scroll, uses the source copy almost entirely, and needs no tab state to implement. 20D's picker can be added to any of the other concepts if the consultation form supports a preselected interest.

## Content

Copy source: [Citryn graphic design page](https://citryn.com/graphic-design/), retrieved November 12, 2026. Section headings, the experience statement, the logo design paragraphs, the brand kit paragraph, the seven visual components, the six design principles, and the four process steps are reused close to verbatim.

Light edits, applied consistently:

- "man-hours" became "hours".
- In the long logo design paragraph, the contradictory clause "even though some design work has a commercial aim" and the garbled sentence "Visual optimizer effectiveness or failure can be assessed…" were dropped.
- The principles intro was tightened ("stiffness and balance" became "structure and balance").
- "Contact Us Today" maps to the approved "Request a Consultation"; the approved closing keeps Request a Consultation and Get a Quote.

New microcopy is limited to eyebrows (WHAT WE DESIGN, HOW WE WORK, DESIGN PRINCIPLES), the 20D picker prompt and hint, the process note "Four steps from the first meeting to ongoing growth.", and the sample palette names (Signal yellow, Charcoal, Stone, Paper) that describe the illustrative studies.

**Claims to confirm:** 10,000+ hours and 1,500+ projects come from the current page and are not independently verified. The project brief (`references/AGENTS.md`) says not to inherit questionable statistics from the current website, so each figure carries a visible "Confirm before launch" note. Confirm them with the owner or remove them before publishing.

## Art direction and materials

Built on approved 18 / 18L: Geist, graphite and pearl themes, gold accent, the copied 18 glass navigation, chrome-rim capsules, the live `forge-live-hero.glsl` field, the approved closing invitation, and the approved footer.

- Chrome rims and Liquid Glass appear only on cards, buttons, navigation, and chips. Glass sits over the live hero field, the aurora band, or photography. Body sections use solid backgrounds.
- 20C's principles band reuses the 18 services treatment: `aurora.glsl` with the 18 color stops and the same top/bottom fade.
- Radius: 32px major panels, 24px image windows, 16px inset cells, capsules for controls. Desktop gutters 64px, mobile 24px.
- Principle diagrams are simple geometric demonstrations built from shapes, not illustrations.

### Theme tokens

Set 20 adds `f20-*` variables with dark and light values (`f20-bg`, `f20-surface`, `f20-surface-2`, `f20-ink`, `f20-muted`, `f20-subtle`, `f20-gold`, `f20-line`, `f20-glass`, `f20-glass-nav`, `f20-glass-card`, `f20-hair`, `f20-tile`, `f20-tile-line`, `f20-tab-on`, `f20-aur1`–`4`, `f20-fade30`, and the number `f20-dark` that drives the hero shader). Each light page is a copy of its dark page with `theme: light`; only the closing card and footer are swapped for their approved light versions. Existing variables, including 19's `gd-*`, were not modified.

Fixed-color exceptions, by design: chrome-rim capsules stay dark with light text in both themes (as in 18L); glass cards and pins over photography stay dark for legibility; sample swatches use their literal colors.

## Imagery

Set 20 reuses the three original studies from 19 (`designs/assets/graphic-design-19/`): identity kit, campaign display, and print detail. Every placement is captioned "Illustrative design study, not client work." Pencil image generation for three new studies (billboard, video backdrop, logo construction) failed silently twice, so none were added. Replace these with approved client work when it exists.

## Interaction handoff

- **20B index:** hover, focus, or tap a row to swap the preview; the selected row uses the surface highlight. On phones the row expands in place (accordion), with no swiping.
- **20C principles:** the approved services carousel pattern (native scroll, previous/next, counter, gold progress). Phones stack a two-column grid so no content depends on swiping.
- **20D picker:** a single-select radio group; the action label follows the selection ("Continue with Logos") and passes the interest to the consultation request. Tabs follow the ONYX five-tab pattern (arrow keys, roving focus, fixed stage height). The "Design principles" segment reuses the same stage. Phones wrap tabs onto two rows and show every process step.
- **20D stepper:** desktop shows one step in detail with the rest listed under "Up next"; all four step titles stay visible. Phones show all four steps open.
- Everywhere: 44px minimum touch targets, visible focus rings, frozen shader and solid-glass fallbacks for reduced motion and reduced transparency, and no essential content behind scroll animation. Do not change the existing `/graphic-design/` route.

## Validation

All 16 pages, the board, and the handoff frame passed the native bounds audit. The only clipping flags are intentional: 20B's print fan cropped by the hero edge (desktop and mobile) and 20C's carousel track bleeding off the right edge. No text is below 12px and no new top-level frames overlap. Every page was visually reviewed from full-page exports in both themes. Fixes made during review: hero action contrast against the shader glow (20A), selected-row alignment (20B), swatch visibility on light and dark tiles (20A, 20C), step-card title alignment (20C), stepper numeral contrast in light mode (20D), and color-pin placement (20D).

These are static layout studies. No browser functionality, Lighthouse, or Core Web Vitals result is claimed. Shader-dependent surfaces still need live contrast and interaction testing during implementation.

Pre-existing note: the approved 18L light footer lists "Talk About ONYX" twice in its ONYX column (where dark shows "Product overview"). Set 20 copies the approved footers as-is.

## Exports

Full-page PNGs (1x) are in [exports/graphic-design-20](exports/graphic-design-20/), grouped into `desktop-dark`, `desktop-light`, `mobile-dark`, and `mobile-light`, each named by its node ID from the table above. Hero stills used on the board are in `heroes`.
