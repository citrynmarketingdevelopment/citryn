# Initial glass blur and desktop service loop

Updated November 11, 2026.

- The bottom glass overlay renders immediately, with progressive blur and gentle refraction over the next section. Its keyboard-focus, page-end, and reduced-transparency behavior remains available.
- Decorative arrows are removed across buttons, links, and cards. Hero type is slightly larger: about 80px at 1440px wide, with 22px supporting copy. Phone text also grows slightly.
- Desktop services drift at 24px per second and wrap seamlessly. A mouse/trackpad and a viewport wider than 900px enable the loop. Grabbing, keyboard focus, manual horizontal scrolling, or selecting a service stops it until Resume motion is selected. A Pause motion control is also available.
- Repeated cards have no duplicate keyboard or screen-reader entries, but remain selectable by pointer. More repetitions cover very wide screens. Borders stay static while the cards move.
- Mobile retains six compact, manually swipeable cards and the existing scroll snapping. Reduced-motion browsing also remains manual. Offscreen and hidden-tab animation is suspended.

## Verification

Chromium checks on `http://localhost:3001`:

- Both themes at 320, 390, 768, 1024, 1280, and 1440px: no horizontal page overflow; every rotating headline phrase fits its line.
- Initial overlay opacity is 1 in both themes without scrolling. Reduced transparency removes the overlay.
- Desktop motion advanced 38px over 1.5 seconds. Both forward and backward wrapping were verified, including a 3840px viewport.
- Grabbing stops motion and does not open a dialog, including when dragging starts on a button. Resume restarts the loop. Regular and repeated cards open the matching service dialog.
- Only six service buttons appear in the accessible navigation order; keyboard arrows continue moving the carousel.
- Mobile remained stationary before input, then native touch swiping advanced it by 336px. Detail selection still works. No motion controls or repeated cards appear on phones.
- Reduced-motion desktop browsing stayed stationary with six cards and no animation control.
- No browser page errors. Lint, TypeScript checks, and the production build passed. Measurements are in `verification.json`; screenshots show both desktop themes and the mobile services layout.
