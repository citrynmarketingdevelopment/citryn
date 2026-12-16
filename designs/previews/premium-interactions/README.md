# Premium homepage interactions

Implemented November 12, 2026, across the existing homepage in both themes. Copy, routes, layouts, and dependencies remain intact. The narrowest hero typography now fits all four rotating phrases even when a desktop scrollbar consumes part of a 320px viewport.

## Behavior

- Hero anchors stay fixed while their glass surface tilts up to 1.5 degrees on each axis. Cursor lighting uses a translated gradient layer. Chrome colors and blur strength remain static. Pointer effects reset on leave, cancellation, resize, visibility, preference changes, and theme transitions.
- Large Phosphor icons use duotone weight. A pen-nib drawing gesture and plane nudge complement the shared icon lift. Gestures play once on hover or keyboard focus.
- Chrome, glass, and gold buttons lift 1px on hover and compress to 0.98 on press. Navigation and text links draw an underline. Engagement cards and service tiles gain inset highlights behind their content.
- Desktop service drift suspends temporarily on hover. Leaving resumes only when no manual stop is active. Dragging, keyboard focus, detail dialogs, and the explicit Pause/Resume control retain manual control. Clone cards remain excluded from keyboard and accessibility order; their buttons still open the correct detail dialog.
- ONYX uses a shared-layout selection indicator with scroll-container measurement. Panels remain mounted, so sample SMS, newsletter, and booking choices survive tab changes. Exactly one panel is accessible at a time.
- Native FAQ disclosures, the mobile menu, and service-dialog content have short entrances. Below-fold groups reveal once; paired engagement cards stagger by 60ms. Server HTML stays visible without hydration.
- Shared durations are 120/200/260/320/420ms for press, hover, state changes, return, and entrance. Reduced motion and persisted pause produce immediate states. Reduced transparency disables glass lighting and uses the existing solid-surface fallback.

## Verification

`npm run lint`, `npm run typecheck`, and `npm run build` pass. Browser checks used the production build in Chromium.

- Final layout matrix: 320, 390, 768, and 1440px in both themes, with no page overflow or clipped rotating phrases.
- Forty ONYX tab/width/theme combinations: one visible panel, no page overflow, 530px desktop/tablet stage, and natural mobile height.
- Arrow wrapping, Home/End, selected-tab scrolling, and mobile indicator alignment passed. The sampled indicator alignment differed by less than half a CSS pixel.
- SMS personalization, newsletter preview size, and booking day/time persisted through tab switches.
- Hero hover preserved identical anchor bounds while changing only the surface transform and light. Rim animation remained `none`; resize returned the surface and lighting to rest.
- A timed button press sampled a 0.980044 scale. Hover suspension preserved carousel position and the Pause label; pointer departure resumed drift. Manual pause remained stable, a 300px drag moved the track by 300px, and release opened no dialog.
- Canonical detail buttons regained focus after closing. Clone detail buttons returned focus to the accessible carousel region. Escape, carousel arrow keys, native FAQ behavior, and mobile menu navigation passed; Tab after a mobile section link reached the service track rather than the hidden menu.
- Isolated reduced-motion and persisted-pause sessions completed tab selection and keyboard navigation without page errors. Server-response checks confirmed visible hero, ONYX, FAQ, and reveal markup before hydration.
- No browser warning/error logs were recorded in the final interactive checks.

`browser-verification.json` records chronological checks, including the initial narrow-width issue and final passing matrix. `preference-verification.json` records the isolated preference checks. Physical touch hardware and OS-level reduced-transparency emulation were not exercised; their capability gates and solid-surface rules were reviewed in code.

## Performance

Final desktop Lighthouse: **88 performance**, **100 accessibility**, **0.3s LCP**, **0 CLS**, and **290ms total blocking time**, with no audit warnings. These are local lab measurements, not field INP measurements. See `lighthouse-desktop.json`.

The full uncompressed production static-artifact footprint changed from 893,515 to 927,635 bytes: **34,120 bytes / 3.82%** added. No dependencies were added. A comparable baseline Lighthouse timing run was not retained, so timing regression or improvement is not asserted.

## Previews

- `dark-hero-1440.jpg` and `light-hero-1440.jpg`: resting desktop surfaces.
- `dark-hero-390.jpg` and `light-hero-390.jpg`: mobile layouts.
- `dark-hero-hover.jpg` and `light-hero-hover.jpg`: tilt, highlight, and focus outline.
- `dark-button-pressed.jpg`: captured during a held press.
- `dark-services-hover.jpg` and `dark-service-dialog.jpg`: service surface and modal states.
- `dark-onyx-desktop.jpg`, `light-onyx-desktop.jpg`, and `light-onyx-mobile.jpg`: selected ONYX states.
