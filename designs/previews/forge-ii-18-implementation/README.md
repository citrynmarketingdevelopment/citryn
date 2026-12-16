# Forge II 18 / 18L website refinements

Implemented the approved Working with Citryn and unified ONYX sections in both themes. Solid section backgrounds replace the broad decorative fields. The project and ongoing-support cards have distinct copy and contact destinations. ONYX uses one Overview / SMS / Newsletters / Booking / POS selector, a selected-tab highlight, and a persistent development status and product inquiry.

The homepage places Working with Citryn before ONYX, then questions and the approved closing invitation. The hero now follows the approved compact split: copy and inquiry actions on the left, two stacked project/support cards on the right. Desktop height is 680px, with natural stacking on smaller screens. Rotating phrases, glowing text styling, and the hero field are retained. Introduction spacing is tightened.

Browser checks at 320, 390, 768, and 1440px in dark and light themes found no horizontal page overflow for any tab. Desktop panels maintain a 530px stage; phones use natural content height. Arrow-key wrapping, Home/End, sample SMS personalization, newsletter size controls, booking day/time selection, and reduced-motion tab use were checked. The hero advanced between phrases and retained its computed glow. No browser page errors were recorded.

See `verification.json` and `interactions.json` for captured browser results. PNGs show the service and ONYX sections in both themes, with a light mobile ONYX capture. The older `onyx-implementation` directory records the previous 15 / 15L implementation.

ONYX's official URL remains configurable through `NEXT_PUBLIC_ONYX_URL`; while unconfirmed, the product action uses the Citryn inquiry destination. Product previews use sample content.

Service cards also support mouse grab-and-drag scrolling alongside arrow controls, native touch/trackpad scrolling, and keyboard navigation. Dragging uses pointer capture, disables snapping until release, and restores the grab cursor afterward. Service-detail buttons remain independent of drag gestures. Browser checks confirmed a drag from 0 to 440px, a release snap to 424px, arrow advancement to 848px, and normal service-dialog opening with no accidental dialog during dragging. The hero was checked at 320, 390, 768, 1024, and 1440px in both themes, with two cards, no page or phrase overflow, and theme-specific glow. See `hero-and-drag.json` and the hero PNGs.

Latest website refinement: the hero is enlarged to 800px at 1440px width, with larger rotating text and stronger refractive glass cards. Mobile services and ONYX tabs now scroll horizontally. Theme switching uses one icon and a radial reveal from its button. See [final verification](../theme-transition/README.md). Earlier screenshots and measurements here document the compact iteration.
