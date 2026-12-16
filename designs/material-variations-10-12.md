# Citryn homepage variations 10–12

Created in `home.pen` on November 10, 2026. These are editable design concepts using the existing pen.dev library materials and the Forge, Suite, and Glasshouse concepts as sources. Concepts 01–09 remain intact.

## Find the new designs

Start with **START HERE • New variations 10–12 • Alloy / Solstice / Lumen** (`y2tmmb`). The three full homepages sit directly below it. Alternate theme heroes and interaction specifications are to the right.

| Direction | Native page | Design emphasis |
| --- | --- | --- |
| 10 / Alloy | `XwZqe` | Forge-inspired Aurora Graphite, monumental centered type, Liquid Chrome control rims, six visible glass service cards, and a large four-card Aurō Flow ONYX stage. |
| 11 / Solstice | `M4wQG` | Suite-inspired Aurora Sunset, floating Liquid Glass headline panel, two-column service collection beside an introduction, and a large gold Aurō Flow ONYX card. |
| 12 / Lumen | `L52bso` | Glasshouse-inspired daylight Aurora, editorial typography, layered glass and resin, frosted service masonry with Suite-inspired capsule controls, and an enlarged ONYX glass dock. |

All three desktop pages are 1440px wide and approximately 7,300–7,500px tall. Each includes an introduction, all six service families, ONYX, a dedicated About Citryn section, working process, FAQs, final invitation, and footer.

## Companion boards

- **Alternate themes and interaction direction** (`geFHl`): Alloy light, Solstice light, and Lumen dark hero studies. Theme palettes are separately composed, rather than simple color inversions. Full alternate-theme pages and mobile pages are not part of this iteration.
- **Controls and ONYX scroll states** (`pU74I`): light/dark services dropdowns, default/focus buttons, and three ONYX scroll moments.
- Navigation targets are 44px high; buttons are 48–52px; dropdown items are 56px. Text remains separate from the material rendering.

## Material provenance

These designs reuse the shader assets and native material settings already present in `home.pen`:

- `designs/shaders/aurora.glsl`: Graphite and Sunset presets, plus the existing Glasshouse daylight palette.
- `designs/shaders/auro-flow.glsl`: ONYX gold resin cards and scroll-story material tiles.
- `designs/shaders/liquid-chrome.glsl`: thin control and card rims.
- `designs/shaders/liquid-glass.glsl`: tinted glass over animated fields.
- `designs/shaders/liquid-glass-2.glsl`: frosted daylight glass and glass tool controls.

The materials remain native shader fills/strokes in the editable file. The preview PNGs are static captures. No new 21st.dev component retrieval occurred in this design iteration.

## Motion handoff

The controls board illustrates three ONYX states: the cards gather beneath the title, spread as shared customer context is introduced, then settle into a readable row with the availability statement and CTA. Suggested desktop pin duration is approximately 180vh. Use transform and opacity for card movement. Mobile and reduced-motion layouts should show the settled content in normal document flow; pause should freeze shader time. Menu triggers must work by click and keyboard, close on Escape, and restore focus.

This is a design specification. Scroll choreography, live menu behavior, theme persistence, reduced-motion handling, and React integration still belong to website implementation.

## Content and verification

- All six exact service-family names and all four supported ONYX tools are present on each page.
- ONYX remains described as in development, with AI features planned for launch. No specific AI workflow, fabricated product screenshot, price, testimonial, or performance result was added.
- About Citryn uses the supplied company positioning and Bakersfield location.
- Major sections, both-mode heroes, menus, and motion states were visually inspected through Pencil screenshots.
- Native bounds audit found no unexpected clipping or text below 12px. Two decorative Aurora shapes in Lumen intentionally extend beyond their clipped background section.
- Saved through Pencil's native save tool.

## Exports

`designs/previews/material-variations-10-12/` contains:

| File | Content |
| --- | --- |
| `y2tmmb.png` | Three-concept comparison |
| `geFHl.png` | Alternate light/dark heroes |
| `T9x2vg.png` | Alloy hero |
| `e6gaPz.png` | Solstice hero |
| `y9tOw.png` | Lumen hero |
| `XwZqe.png` | Alloy full homepage |
| `M4wQG.png` | Solstice full homepage |
| `L52bso.png` | Lumen full homepage |
| `pU74I.png` | Dropdowns, buttons, ONYX scroll storyboard |
