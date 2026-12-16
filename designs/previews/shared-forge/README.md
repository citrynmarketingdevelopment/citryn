# Shared Forge interaction verification

The Graphic Design print fan and preview now use the same `TiltCard` as the homepage hero. Shared actions, links, highlights, preview transitions, selection indicators, icons, and reveals are available from `src/components/ui`. ONYX and the deliverables index share `SelectionIndicator`. See `docs/17-shared-forge-components.md` for usage; AGENTS.md makes these the defaults for future marketing pages.

Verified November 12, 2026:

- Lint, typecheck, and production build passed. Both routes remain statically rendered.
- Print hover: pointer lighting reached opacity 1 and the inner surface tilted. The middle print wrapper stayed exactly x=488.4, y=586, width=448, height=360. Resizing cleared all active pointer effects.
- Rapid index switching retained a single selection indicator. After settling, alignment differed by approximately 0.2px from the selected row's inner bounds.
- Tab focus selected Business Cards; mobile logo open/close updated aria-expanded and the visible panel correctly.
- No page overflow at 320, 390, 768, or 1440px in either theme.
- Homepage hero cards retained their 248px heights and original destinations. ONYX End selected POS with exactly one visible panel.
- Separate reduced-motion and persisted-pause scenarios completed mobile selection successfully, with data-paused=true and no recorded page errors.

Physical touch hardware and OS reduced-transparency were not tested; shared fine-pointer gating and solid-surface CSS fallbacks were reviewed. An additional final screenshot attempt timed out in the browser controller after the interaction tests; the saved desktop previews below predate that timeout. The viewport override was reset successfully.

Saved previews: `print-hover.png`, `index-desktop.png`, and `index-light.png`. The live production preview is http://localhost:3103/graphic-design/.
