# Citryn homepage concept study

**Graphic Design, second round: 20A–20D (November 12).** Four more native concepts in approved Forge 18, each testing a different page structure from 19: **Type Specimen**, **Deliverables Index**, **Studio Bento**, and **Guided Studio**. Every concept has desktop and 390px mobile pages in dark and light. Find **START HERE / 20 / Graphic Design / four more Forge 18 concepts** below the 19 collection. [Comparison board](exports/graphic-design-20/gUHei.png) · [Concepts, copy edits, tokens, and handoff](graphic-design-20.md). Recommended starting point: **20B / Deliverables Index**.

**New service-page concepts: 19A–19D / Graphic Design (November 12).** Four native editable concepts extend approved Forge 18, using the current graphic-design page copy. Find **START HERE / 19 / Graphic Design / four Forge 18 concepts** below the 18 collection. Each concept includes complete desktop and 390px mobile layouts in dark and light themes. [Comparison board](exports/graphic-design-19/X3GQQ9.png) · [Concepts, source, assets, and validation](graphic-design-19.md). Recommended starting point: **19A / Studio Showcase**.

**Latest revision: 18 / 18L, Citryn first (November 11).** Find **18 • CITRYN FIRST / Forge II dark** and **18L • CITRYN FIRST / Forge II light** in `home.pen`. Both pages use Hero B, the engagement-led split, and the approved Forge II closing invitation. The agency story leads; ONYX is the supporting self-service product showcase. The approved service and ONYX refinements are also implemented on the website in both themes, retaining its rotating, glowing hero title. [Website verification](previews/forge-ii-18-implementation/README.md).

The **Working with Citryn** and **Your marketing. In your hands.** sections now use solid page backgrounds in both themes. Broad section shaders have been removed. Project and ongoing-support cards explain distinct deliverables and working arrangements, with corrected quote and consultation destination metadata. ONYX now has a clear **ONYX / BY CITRYN** label, matching introductions across themes, and a stronger selected tab. The product remains labeled as in development with illustrative UI; no official ONYX URL or price has been assumed. Chrome edge treatments and the sample newsletter artwork remain part of the approved visual language.

All four revised sections were visually reviewed and have zero clipping flags. [Dark service section](exports/forge-ii-18-refined/BCi2V.png), [dark ONYX section](exports/forge-ii-18-refined/etmrd.png), [light service section](exports/forge-ii-18-refined/J6uR9O.png), and [light ONYX section](exports/forge-ii-18-refined/LLTnH.png). The next content improvement is to replace the labeled client-quote and selected-work slots with approved evidence.

**Previous revision: 16 / 16L, rebuilt from approved 15 / 15L (November 11).** Find **START HERE • 16 revised / approved Forge II 15 + live gradient**. The revised pages retain 15's navigation, chrome-glass path cards, six-service carousel, studio board, ONYX workspace, FAQ, and closing-card treatment. The agency story leads, with one supporting ONYX chapter. The hero is 780px instead of 980px; consultation, quote, and services cards sit closer to the headline. The earlier 16 grid and compact resin product block have been replaced.

The new hero shader, `shaders/forge-live-hero.glsl`, adapts the current `src/components/shader-source.ts` field and the `globals.css` shading into a pen fill. Dark mode carries graphite and gold; light mode carries cream, blush, and lilac. Headline gradients match the current theme color stops. The website source was not changed. Updated desktop, mobile-hero, and handoff exports are in `exports/forge-ii-16-revised/`. Originals 15 / 15L remain unchanged. Studio and product visuals are still explicitly labeled concepts.

**Earlier expansion: Forge II ONYX + Citryn (November 11).** Find **START HERE • FORGE II / ONYX + CITRYN • five chapters** below the approved 13/13L collection. Frames **15** and **15L** are full dark/light homepages; **15M** contains 390px mobile chapter layouts; **15S** specifies motion and accessibility states. Approved originals remain intact. [Detailed brief and copy](../references/docs/16-forge-ii-onyx-showcase.md).


Three new art directions informed by the current x.ai homepage and product pages, the supplied Citryn posters, and the UI UX Pro Max interaction guidance. These are design proposals; the existing Next.js homepage is not replaced by this study.

## Open the design

Open `../home.pen` in Pencil / pen.dev. Start with the **START HERE** comparison board at the top. The canvas contains six full desktop pages (three concepts, each in light and dark), three complete 375px mobile studies, reusable navigation, two control-state boards, a mobile-menu/landscape board, and the ONYX motion storyboard.

Keep `home.pen` alongside this `designs` folder: the live shader and preview images use relative paths. The native page text, frames, icons, and controls are editable. The comparison board uses exported stills only for its hero thumbnails; the full pages use real shader fills.

Review exports:

- [Three-concept overview](previews/concepts-overview.png)
- [Helios full homepage](previews/helios-homepage.png)
- [Prism full homepage](previews/prism-homepage.png)
- [Event Horizon full homepage](previews/event-horizon-homepage.png)

## Design validation

The final native layout audit reported zero clipping flags, zero unfinished frames, and zero text nodes below 12px. Primary desktop pages are 1440px wide; mobile pages are 375px wide. Hero compositions, opposite-theme variants, service cards, About content, menu states, and mobile layouts were visually reviewed through Pencil screenshots and exports.

These are design studies, not implemented browser flows. Shader fills animate in Pencil. Scroll pinning, chapter transitions, menu dismissal, focus management, and reduced-motion behavior are specified on the boards for implementation; they are not presented as working interactions in a static `.pen` page. No website performance or functional test claims are made for these concepts.

## Directions

1. **Helios**: the closest x.ai interpretation. A centered statement, compact monochrome pill controls, broad gold orbital forms, and an expansive ONYX product chapter. Services use two large featured panels followed by four substantial panels. Recommended starting point.
2. **Prism**: the light-first interpretation. Oversized typography against translucent cream, gold, blush, and lilac ribbons. A spacious ONYX narrative and an editorial service catalog. The dark counterpart keeps the same structure with luminous gold material.
3. **Event Horizon**: the cinematic interpretation. A monumental eclipse hero, strong central alignment, a persistent product chapter rail, and full-width service stories. More visual drama and longer product pacing.

All three include a real About Citryn section, full descriptions of the six service families, working method, useful FAQs, distinct consultation/quote paths, and a complete footer. No invented client proof or product UI is used.

## Library directions 04–06

Three more desktop homepages built from the pen.dev shader library. They sit below the original six pages, under their own **START HERE • library directions 04–06** board, which includes a live material kit with the settings used. They follow the homepage copy deck and the same ONYX claim boundaries. These three are desktop-only (1440px), with no light/dark pairs or mobile studies yet.

4. **Ember** (dark, warm): Aurora *Sunset* orbs with a gold inner rim, after the dark poster. The six services are Aurō Flow resin cards. Navigation, the ONYX tool tiles, and the closing panel use Liquid Glass.
5. **Graphite** (dark, monochrome, ONYX-forward): a Liquid Chrome orbit frames a centered statement over Aurora *Graphite*. Services sit on smoked Liquid Glass cards over chrome rings. ONYX gets a monumental liquid-chrome wordmark.
6. **Glasshouse** (light): after the light poster. Services are frosted Liquid Glass over a daylight aurora (cream, gold, blush, lilac). ONYX's four tools sit in one Liquid Glass dock, with AI shown as planned.

Glass Lens was tried in 05 and 06 and then removed after review.

Shader files are in `shaders/`, copied from the pen.dev library (Aurora, Aurō Flow, Liquid Chrome + core glow, Liquid Glass 1 and 2). They are distributed under pen.dev's commercial license. Before using them on the live site, confirm the license covers that use, or port the look into Citryn's own shader.

Review exports:

- [Library directions overview](previews/library-concepts-overview.png)
- [Ember full homepage](previews/ember-homepage.png)
- [Graphite full homepage](previews/graphite-homepage.png)
- [Glasshouse full homepage](previews/glasshouse-homepage.png)

Validation for 04–06: the only clipping flags are intentionally cropped decorative orbs and rings, and no text is below 12px. In Glasshouse, the gold "Creative" uses a dark-gold gradient (#7A6000 → #A88300) so it meets the 3:1 large-text contrast threshold on the light background. Bright brand yellow would fail it. Each hero and section was checked in exported previews.

## UI-material directions 07–09

The same goodies, but Liquid Chrome and Liquid Glass appear only on interface elements: cards, buttons, navigation, and chips. There are no decorative background ovals or rings, and no Glass Lens. Aurora appears as full-bleed section fields or inside cards. These pages sit below 04–06 under **START HERE • UI-material directions 07–09**. They are desktop-only (1440px).

7. **Forge** (dark, monochrome): Aurora *Graphite* runs full-bleed behind the hero. Every card and button has a liquid-chrome rim, and service icons and step numerals are chrome. The hero offers three ways to start (consultation, quote, ONYX) as chrome-rimmed glass cards. ONYX is a gold Aurō Flow card with Liquid Glass tool chips.
8. **Suite** (dark, warm): Aurora *Sunset* fills the hero, the services band, and the closing. The headline sits in a Liquid Glass card above glass quick-link pills. Services scroll as glass cards with chrome-rim links and controls. The four ONYX tools are Aurō Flow resin cards.
9. **Atelier** (light bento): every block is a material card on a warm-gray ground. The hero combines a white headline card, a gold Aurō Flow ONYX card, and Sunset and Graphite aurora cards. Service icons are small resin tiles. Primary buttons are dark capsules with chrome rims, and ONYX tools are Liquid Glass tiles on an Aurora Graphite card.

How the materials are built, for implementation:

- **Chrome rim:** `liquid-chrome.glsl` set directly as the card or button `stroke` (2.5–3px) over a dark capsule gradient. Text never sits on solid chrome, because legibility was poor in testing.
- **Chrome icon or numeral:** a phosphor fill icon, or text, filled #171717 inside a small frame that carries the `liquid-chrome.glsl` effect.
- **Glass:** `liquid-glass.glsl` with a dark tint (#0B0807 or #09090A at 50–70%) for white text, or `liquid-glass-2.glsl` with frost 0.15–0.35 over resin or aurora. Glass is only used where a shader field sits behind it.

Review exports:

- [UI-material directions overview](previews/ui-material-concepts-overview.png)
- [Forge full homepage](previews/forge-homepage.png)
- [Suite full homepage](previews/suite-homepage.png)
- [Atelier full homepage](previews/atelier-homepage.png)

Validation for 07–09: the only clipping flag is Suite's carousel track, which bleeds off the right edge on purpose. No text is below 12px, and no Glass Lens references remain anywhere in the file.

## Control system

- Header: 72px desktop / 64px mobile. Wordmark left; Services, ONYX, Company menus; quiet theme/motion controls and one primary consultation action.
- Buttons: 48px minimum height, 20–24px horizontal padding, fully rounded shape following the x.ai reference. Primary is off-white on dark and near-black on light. Gold remains primarily in the shader and selected/focus states.
- Menus: click/keyboard opened panels with distinct groups, 48px rows, 8px spacing, clear selected state, Escape dismissal, focus return, and outside-click dismissal. No hover-only destinations.
- States: 180ms hover, 120ms press, visible 2px gold/dark-gold focus ring, clear disabled styling. Loading preserves width.
- Type: Geist, 96–112px desktop hero, 56–72px section display, 18px body, 14px controls. Mobile body remains 16px or larger.
- Layout: 8px spacing scale, 64px desktop outer gutters, 128px section rhythm, 24px mobile gutters, 72px mobile section rhythm.
- Themes use dedicated material palettes and lighting. Light mode is not an inversion of dark mode.

## Motion specification

The `.glsl` asset is a real animated WebGL fragment shader intended for native Pencil shader fills and eventual React integration. Its three composition modes correspond to the concepts. Shader motion remains behind normal editable text.

Hero: slow 18–28 second form drift, 8–12 second highlight travel, subtle grain; text remains immediately readable. Pause and reduced-motion freeze to a strong still composition. Rendering should stop when hidden/offscreen.

ONYX desktop: one sticky visual stage within a normal 260–320vh document section. Scroll progress changes composition and reveals four tool chapters with transform/opacity. The user can always scroll past, and chapter links provide direct access. Contact context connects the four applications visually; this is an explanatory graphic, not a fabricated screenshot.

ONYX mobile/reduced motion: unpinned vertical sections, all copy visible, no horizontal swiping required. Reduced motion eliminates parallax and scrubbing. Buttons/menu state feedback remains brief and readable.

## Content boundaries

ONYX remains in development. Booking, POS, SMS, and Newsletters describe evidenced scope; AI is planned for launch without invented functions. Use “Talk About ONYX.” Services do not imply bundled ONYX access. Consultation is a request until a real scheduler is connected. Official brand marks and approved product captures remain production inputs.

## Source references

- https://x.ai/ : menu grouping, central hero, pill controls, large type, spacious modules, substantial footer.
- https://x.ai/grok : longer product chapters and alternating copy/visual pacing.
- https://x.ai/api/imagine : immersive product direction supplied by the user's open reference context.
- `references/assets/approved-dark-reference.png` and `approved-light-reference.png`: Citryn form, grain, palette, and light authority.

UI UX Pro Max searches were run for the design system, buttons/dropdowns/navigation, and animation/accessibility. Its generic pink/cyan and serif suggestions were overridden by the explicit Citryn/x.ai brief. No proprietary x.ai copy, logos, or product imagery is reused.

## New material variations 10–12

Three additional full homepages now appear in `home.pen`: **Alloy** (Forge / Graphite and chrome), **Solstice** (Suite / Sunset and Liquid Glass), and **Lumen** (Glasshouse / daylight glass). They include Aurō Flow ONYX cards, fuller services, and dedicated About Citryn sections. The original concepts remain intact.

Find **START HERE • New variations 10–12 • Alloy / Solstice / Lumen** above the new pages. Alternate-theme hero studies and a controls/ONYX scroll storyboard sit to the right. See [material-variations-10-12.md](material-variations-10-12.md) for node IDs, material sources, verification, and exports.

## Services carousel variations 13–14

Copies of 07 Forge and 06 Glasshouse with one change: the services section uses Suite's horizontal carousel layout (400 × 480 cards, a counter, previous/next controls, a progress line, and View All Services), restyled in each concept's own materials. Every other section is unchanged from its source page. Find **START HERE • variations 13–14** below the 10–12 set.

13. **Forge II:** chrome-rimmed dark Liquid Glass cards with chrome icons, over a full-bleed Aurora Graphite band. Links, arrows, and View All Services are chrome-rim capsules, and the progress line is gold.
14. **Glasshouse II:** frosted Liquid Glass cards (`liquid-glass-2`, frost 0.55) over a softened daylight aurora band. Heavy black type, dark-gold numbers, frosted glass arrow buttons, and a black progress line. No chrome, to match Glasshouse.

Review exports:

- [Variations 13–14 overview](previews/variations-13-14-overview.png)
- [Forge II services](previews/forge-ii-services.png) · [Forge II full homepage](previews/forge-ii-homepage.png)
- [Glasshouse II services](previews/glasshouse-ii-services.png) · [Glasshouse II full homepage](previews/glasshouse-ii-homepage.png)

Validation for 13–14: the only clipping flag is the carousel track, which bleeds off the right edge on purpose. No text is below 12px, and no top-level frames overlap.

### Forge II: selected for implementation

Forge II is now the implemented homepage (see the project README). Two design updates came with it:

- **Clearer icons:** the chrome-shader icons on Forge II's service and path cards were hard to read. They are now plain 28px line icons on a quiet 56px tile. The process numerals stay chrome in dark mode.
- **Light version:** **13L • FORGE II • light** sits to the right of Glasshouse II. It is art-directed, not inverted: a pearl-graphite field, white cards and light glass with chrome rims, dark chrome-rim capsules for primary actions, and dark-gold (#806500) accent text and numerals. Chrome numerals wash out on white, so light mode uses solid dark gold.

The website recreates these materials with original CSS and WebGL. It does not ship the pen.dev shader files.

Notes for matching the chrome, measured from 4x exports of Forge II:

- **Rim width:** a shader stroke renders only its inner half. A 3px stroke (cards) shows a 1.5px rim, 2.5px (buttons, step cards) shows 1.25px, and 2px (card links) shows 1px.
- **Colors:** the chrome palette is fixed by angle around each shape's center: orange at 9 o'clock, a dark gap and blue toward 11, white across the top, rose, bronze and lavender on the right, copper and navy toward the bottom, and pastel cyan and yellow at the lower left. It shimmers in place (brightness waves travel around the rim and the colors sway slightly). It does not rotate.
- **Fills:** a gradient with rotation 0 runs from the first color at the bottom to the last at the top. Dark capsules go #18181A → #1E1F21 upward.
- **Glass:** Liquid Glass barely blurs the backdrop, tints it, and adds soft light along the top and bottom inner edges.

## Expanded showcase validation

[Review exports: full pages, mobile, storyboard, and five chapters](previews/onyx-showcase/README.md).

The five chapters show self-service ONYX, campaign and booking concepts, Citryn custom services, and the software/team choice. The official product URL is pending. Native product UI uses labeled sample content; the studio preview is not client work. Existing Goodies materials are reused in the canvas. The approved 15 / 15L pair is now implemented in the Next.js homepage, with original CSS material equivalents.

New chapters were visually reviewed in dark/light and mobile compositions and audited for native bounds. The inherited desktop service-carousel overflow is intentional. [Browser captures and interaction checks](previews/onyx-implementation/README.md) cover the subsequent website implementation. No production deployment has been performed.
