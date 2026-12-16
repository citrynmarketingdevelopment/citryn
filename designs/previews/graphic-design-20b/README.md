# Graphic Design / 20B and 20BL implementation

Implemented November 12, 2026 at `/graphic-design/`, using the Deliverables Index concepts in `home.pen` (`i0YOrd`, `c2gqx`, `e4rhY`, `SrWqG`).

The page includes the live Forge field, chrome print fan, seven-item preview index, editorial branding split, glass brand-kit panel, design principles, sticky process heading, and existing closing/footer. Dark and light themes reuse the site's preferences. Desktop index selection follows hover and keyboard focus; mobile uses expandable rows. Three existing illustrative studies are encoded as WebP and served through Next Image. No dependencies added.

The shared navigation now includes a Marketing disclosure with Graphic Design and All services. Escape, focus departure, and outside clicks dismiss the disclosure. The homepage Branding & Design card and footer also link to the new page. Section links and the wordmark route correctly from the service page.

The design's unconfirmed 10,000-hour and 1,500-project claims were omitted, along with their internal verification notes. Illustrative study captions remain visible. Existing contact destinations are retained; this work does not publish the site or configure lead handling.

## Verification

- `npm run lint`, `npm run typecheck`, and `npm run build`: passed. The new route is statically rendered.
- Dark and light layouts: no horizontal page overflow at 320, 390, 768, and 1440px. See `browser-checks.json`.
- Mobile index open/close and single expanded panel verified; desktop keyboard focus updates selection.
- Desktop and mobile Marketing disclosure, Escape focus restoration, homepage navigation, and return to Graphic Design verified in the production preview.
- Controlled 390px reduced-motion browser scenario: logo selection completed, root pause preference applied, no page errors recorded.
- Server response contains hero, deliverable labels, and process content before hydration. Unconfirmed statistics absent. This is HTML verification, not a JavaScript-disabled browser run.
- Physical touch hardware and OS reduced-transparency were not exercised. The existing preference fallbacks and a solid brand-kit fallback are retained.

## Previews

- `dark-desktop.png` / `light-desktop.png`
- `dark-mobile.png` / `light-mobile.png`
- `dark-full.png` / `light-full.png`
- `light-index-mobile.png`

The local production preview runs at http://localhost:3102/graphic-design/.
