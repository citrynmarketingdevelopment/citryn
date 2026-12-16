# Approved homepage restoration

November 12, 2026. Restored the approved Forge composition from the earlier premium-interaction previews while retaining the current Citryn + ONYX direction.

- Split hero with rotating gold headline, glass Citryn/ONYX path cards, animated field, and See Our Work anchor.
- Services introduction and carousel, selected-work placeholder, Citryn team, ONYX showcase, retained “Start with your goal” section, FAQs, original closing heading, and footer.
- New navigation, internal ONYX marketing routes, honest availability copy, consultation paths, and the $1,200 managed-plan qualification rules remain intact.
- One root-level progressive blur covers all routes and clears at the footer or during keyboard focus. Reduced transparency disables it.
- Shared Forge reveals, highlights, text-link underlines, menu transitions, and decorative preview tilt extend to new marketing pages. Existing theme, pointer, and motion preference lifecycles are reused.

Validation: production build, TypeScript, ESLint, and all 15 logic tests pass. All 27 applicable browser checks pass (three desktop pointer tests intentionally skip on touch). The reduced-motion transform assertion accepts both CSS `none` and an identity matrix; both represent no spatial transform. Header keyboard/mobile tests were rerun after the final menu animation adjustment. Reopening menus replays the shared transition; reduced motion suppresses it. No browser runtime errors occurred during the final screenshot pass.

The JPGs show desktop and mobile heroes in both themes, plus the retained goals section. Captures use reduced motion for stable comparison. Live motion is covered by the browser tests in `tests/browser/forge-restoration.spec.ts`.

Client imagery and real case-study details are still pending; the restored selected-work area is explicitly marked as coming soon.

Follow-up: both sides of the services carousel now use masked glass blur, with a narrower 32px treatment on mobile. The layers pass through pointer input and clear during keyboard focus; reduced transparency, forced colors, printing, and unsupported browsers disable them. The `service-edges` JPGs show both desktop themes and the mobile treatment. Production build, lint, existing homepage/carousel checks, native drag/swipe, focus clearance, and reduced-transparency behavior passed. CTA alternatives were proposed separately; the existing label remains unchanged.

Blur correction: the original rectangular filter boundary produced a visible top/bottom seam. Edge filters now overscan vertically and horizontally, use intersecting horizontal/vertical feather masks, and keep the scrolling track and stationary edge layers on stable compositor surfaces. Blur strength is 10px; the clear center and mobile width are retained. The earlier `service-edges` JPGs predate this correction. The rebuilt preview was checked in the in-app browser with the desktop loop running, vertical scrolling, and pause/resume. Build, lint, and the existing homepage/carousel browser checks passed.
