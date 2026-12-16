# Radial theme transition and mobile refinements

The header has one 44px sun/moon switch on desktop and mobile. Only one SVG icon is rendered at a time. The three-option selector, duplicate mobile appearance controls, and pause button have been removed. The switch exposes its state to assistive technology and works with Space and Enter.

The final theme transition is a 950ms organic radial reveal expanding from the center of the theme button in both directions. The initial page-wipe experiment is superseded. The mask grows far enough to cover the furthest viewport corner, while page content stays registered and scroll position is preserved. The original effect is inspired by the owner's screenshots, with the requested radial origin.

Implementation uses the browser's [View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/Document/startViewTransition) and SVG [displacement](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/feDisplacementMap). The mask loads before the snapshot starts. Reduced motion, unsupported APIs, and mask failures switch immediately. Resize, visibility, or motion-preference changes skip the animation and clear temporary state. Repeated clicks during an active reveal are ignored until it finishes.

The hero is now 800px at 1440px desktop width, with a 76px rotating headline, two larger cards on the right, 12px glass blur, and static SVG backdrop distortion. The first hero card reads "Start a project". Reduced transparency uses solid card fills. Narrow screens retain natural content height.

Mobile services use compact horizontal cards with a visible next-card edge, arrow controls, native swipe scrolling, and mouse dragging. ONYX tabs form one horizontally scrollable row. Selection scrolls the active tab into view; dragging the row does not accidentally select a tab. Both share a mouse-drag hook while touch scrolling remains native.

Validation: `final-verification.json` covers both themes at 320, 390, 768, 1024, and 1440px, with no page or rotating-phrase overflow, radial origins, and reduced motion. `mobile-carousels.json` records actual touch gestures (service row 0 to 336px; ONYX row 0 to 213px), mouse dragging, tab clicks, and keyboard selection. Earlier `verification.json` covers keyboard activation, persistence, fallback behavior, cancellation, focus, and scroll preservation. No browser page errors were recorded.

Current previews: `dark-radial.png`, `light-radial.png`, `dark-larger-hero.png`, `light-larger-hero.png`, `mobile-services.png`, and `mobile-onyx-tabs.png`. The older wipe PNGs record the superseded directional experiment.
