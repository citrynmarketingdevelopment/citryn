# Glass and combined services review

Updated November 11, 2026. Website refinements following the approved Forge II dark/light design.

## Changes

- The hero keeps its two engagement cards and rotating, glowing headline. Added vertical space makes the next heading peek into desktop view; shorter desktop screens use slightly smaller cards. Mobile uses natural content height.
- Card faces use ordinary backdrop blur. SVG refraction is restricted to a 3px rounded perimeter, removing the horizontal seam caused by distorting the entire backdrop. The chrome outline stays at native scale with no animation or hover translation.
- The menu has a translucent blurred surface, refracted rounded edge, and fine highlight border. The mobile dropdown blurs the page independently of the header. Reduced transparency disables refraction and uses opaque surfaces.
- “Good ideas deserve great execution” and both original paragraphs introduce the service carousel directly. Removed the separate service heading and arrow buttons. Mouse dragging, touch swiping, keyboard arrows, the counter, progress indicator, and service dialogs remain available.

## Browser verification

Chromium on the local preview at `http://localhost:3001`:

- Dark and light at 1440×1000, 1440×900, 1440×800, 1280×720, 1024×768, 768×1024, 390×844, and 320×740: no horizontal page overflow.
- Desktop next-heading positions: 928px in a 1000px viewport, 872px in 900px, 748px in 800px, and 676px in 720px.
- Repeated card hovers: unchanged bounds, no card transform, no border transform or animation. Visually inspected the smooth card faces and rounded rims.
- Service keyboard and mouse drag advance the track; dragging does not open a dialog. Detail buttons still open and close the appropriate dialog.
- Native mobile touch gestures scroll both services and ONYX tabs; POS can still be selected.
- Mobile navigation closes after a link is selected and on Escape. The dropdown blurs the content behind it in both themes.
- Theme reveal origin equals the toggle center; transition state cleans up after completion.
- Reduced-transparency emulation disables the menu blur and decorative refraction layers.
- No browser page errors. Lint, TypeScript checks, and the production build passed.

Measurements are in `verification.json`. Screenshots include both themes for the hero, merged services, hovered card, and mobile menu, plus the dark mobile services view.
