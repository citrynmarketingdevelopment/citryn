# Service pages / set 21

Implemented from services.pen: Reputation Management (21R/21RL), Social Media (21S/21SL), Website Design (21W/21WL), and SEO (21E/21EL). Routes retain the existing public names: /reputation-management/, /social-media/, /website-design/, /seo/.

All pages use shared Forge actions, TiltCard, Reveal, HighlightSurface, PreviewIndex, theme preferences, closing, footer, and navigation. PreviewIndex now accepts server-rendered native compositions and optional row descriptions. Marketing navigation, footer destinations, and corresponding homepage service cards connect the pages. Reputation is also available in the menu and footer.

Copy is transcribed from the design into src/content/service-designs.json, consumed on the server. Unconfirmed social proof claims and internal notes are omitted. Review cards and search listings retain sample labels. Social media illustrations retain study captions. The Instagram section provides an external profile link and labeled illustrative studies; a live Instagram feed is not configured. Four website study media crops were exported through Pencil; other sample interfaces are native HTML.

Verification: lint, typecheck, and production build passed. All four routes are statically rendered. Browser layout checks passed at 320, 390, 768, and 1440px in both themes. The first Website Design 320px overflow was corrected by constraining glass-grid columns. Desktop focus follows index selection; mobile index expands/collapses. The expanded Marketing menu includes all five marketing pages; active-page state, cross-page SEO navigation, Escape focus restoration, and native SEO disclosure were verified. A controlled reduced-motion mobile SEO scenario completed selection without recorded page errors.

Physical touch hardware and OS reduced-transparency were not exercised. No live Instagram integration or publication is claimed. Use the local production preview at http://localhost:3104/website-design/.
