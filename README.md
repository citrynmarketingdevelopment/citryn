# Citryn

**Homepage restoration:** the approved split hero, rotating gold headline, glass path cards, service carousel, selected-work layout, team and ONYX sections, and closing invitation are restored with the current software/managed-services direction. The new “Start with your goal” section remains after ONYX. The progressive bottom blur is shared by every route; new marketing pages now use the same Forge reveals, highlights, link emphasis, and decorative preview tilt.

**Service pages / 21:** Reputation Management, Social Media, Website Design, and SEO now use the shared Forge style in both themes. [Implementation notes](designs/previews/service-pages-21/README.md).

**Shared Forge interactions:** new pages use `src/components/ui` for actions, tilt cards, surface highlights, selection indicators, preview indexes, icon tiles, and reveals. [Component guide](docs/17-shared-forge-components.md) · [Verification](designs/previews/shared-forge/README.md).

**Graphic Design / 20B + 20BL:** `/graphic-design/` now implements the approved Deliverables Index concept in both themes. The shared Marketing menu, Branding & Design service card, and footer link to it. See [implementation and verification](designs/previews/graphic-design-20b/README.md).

**Updated November 12:** the homepage now has shared tactile button feedback, duotone glass icon tiles, gentle hero-card tilt and cursor lighting, animated link underlines, one-time section entrances, and a sliding ONYX tab indicator. Service drift temporarily pauses on hover without clearing manual pause. Dark/light layouts, keyboard interactions, reduced motion, and the production build were verified. See [interaction verification and previews](designs/previews/premium-interactions/README.md).

**Updated November 11:** the approved **18 / 18L** service and ONYX refinements now run on the homepage in dark and light mode. Working with Citryn offers a focused project or ongoing marketing support, followed by one five-tab ONYX showcase. Both sections use solid page backgrounds. The split hero has two stacked engagement cards on the right, with the rotating headline, gold glow, and hero field retained. See [browser verification](designs/previews/forge-ii-18-implementation/README.md).


A Citryn Marketing homepage concept built with Next.js App Router, React, TypeScript, CSS Modules, global CSS, ESLint, and npm.

The homepage implements the approved Forge II service and ONYX refinements from **18 / 18L** in `home.pen`, retaining the current rotating hero and services. It has:

- an original animated WebGL field with graphite/gold in dark mode and richer gold, blush, and lilac pearl in light mode, with more visible movement
- the enlarged rotating headline adapted from 21st.dev, with a theme-tuned gold glow and larger supporting copy
- a spacious, viewport-aware desktop hero with two glass cards stacked on the right and a small peek of the following heading: “Work with Citryn” links to custom managed plans and “Run it with ONYX” links to the internal ONYX overview
- hero-card surfaces with 12px backdrop blur, refraction confined to the rounded edges, and a static chrome gradient; the surface tilts by at most 1.5 degrees inside a stable clickable area
- the "Good ideas deserve great execution" copy and service cards combined into one section, with a slow infinite desktop loop, grab-to-stop scrolling, keyboard controls, a compact counter, and links to the service pages
- the selected-work section after Services, with imagery and case-study placeholders awaiting approved client content; the hero's See Our Work action links here
- two distinct Citryn engagement cards for a project or ongoing support
- one chrome-rimmed ONYX preview with Overview / SMS / Newsletters / Booking / POS tabs
- keyboard navigation with arrow keys, Home, and End; previews change only on user selection
- sample SMS personalization, newsletter sizing, and date/time selection
- matching dark/light copy, questions, and the approved closing invitation

It follows the supplied content and visual direction in `references/`.

The concept's chrome, glass, and resin looks are recreated with original CSS and an original shader:

- **Chrome rims:** masked conic gradients with a shimmer animation, sized and colored to match the pen render.
- **Glass:** `backdrop-filter`.
- **Resin:** layered gradients.

None of the pen.dev library shader files are shipped. Most chrome rims are drawn at 4x and scaled down, so the 1–1.5px rims stay sharp at any display scale. The hero cards use a static rim at native size to avoid hover flicker; their SVG refraction affects only a narrow edge, preventing a horizontal seam across the card face. Each chrome element sets `--radius` to its own corner radius, and `--rim` to its rim width when that differs from the default.

The header has one sun/moon switch on desktop and mobile, with one visible icon at a time. It follows the device theme until the visitor chooses light or dark, then saves that choice locally. The pause button and three-option theme selector have been removed. Switching themes uses an organic radial reveal expanding from the theme button, revealing browser snapshots through an original SVG mask. Reduced motion, unavailable View Transition support, or a failed mask load use an instant switch. Resizing or hiding the page cancels the reveal cleanly. See [theme transition verification](designs/previews/theme-transition/README.md).

The rounded liquid-glass header uses a separate blurred surface, an SVG-refracted edge, and a fine highlight border. Keeping its surface separate allows the mobile dropdown to blur the page independently. Reduced transparency makes both surfaces opaque and disables refraction. See [glass and services verification](designs/previews/glass-and-services/README.md).

The light and dark themes are art-directed separately. Reduced-motion and reduced-transparency settings are respected. The hero field pauses when offscreen or in a hidden tab and falls back to a CSS gradient if WebGL is unavailable. Service cards drift at 24px/second in a seamless loop on desktop with a mouse or trackpad. Grabbing, focusing, opening a service, or manually scrolling stops the loop; the compact Pause/Resume motion control provides explicit control. Animation pauses offscreen and in hidden tabs. Only the six original services enter the keyboard/accessibility order; repeated cards remain clickable. Reduced motion uses the manual carousel. On phones the compact swipe carousel and next-card peek stay unchanged. ONYX tabs also form a swipeable horizontal row, keeping the selected tab in view. Decorative arrows have been removed from buttons, links, and cards throughout the page. The progress bar beneath services has been removed, and the section uses tighter footer spacing. See [desktop loop verification](designs/previews/desktop-service-loop/README.md).

A progressive glass blur is visible at the bottom of the viewport from the initial render, inspired by [Aakash Mehra’s site](https://aakashmehra.com/). Eight masked blur layers and gentle SVG refraction soften the “Good ideas” preview without intercepting clicks. The effect clears at the bottom of the page, hides during keyboard focus, and is disabled for reduced transparency, forced colors, printing, or browsers without backdrop-filter support.

TypeScript 7.0.2 powers `npm run typecheck`. TypeScript 6.0.3 is installed alongside it because the current Next.js ESLint integration depends on `typescript-eslint`, which has not added TypeScript 7 support yet.

## Local development

Requires Node.js 20.9 or later.

```bash
npm ci
npm run dev
```

Open the local URL printed by Next.js (normally http://localhost:3000; another port is chosen if occupied). Page and metadata live in `src/app`, interactive sections in `src/components`, general copy in `src/content/home.ts`, and ONYX content/routing in `src/content/onyx.ts`.

### Citryn + ONYX marketing

All product marketing lives on Citryn at `/onyx/`, including app pages, capabilities, and pricing. Services, managed plans, solutions, and Learn share the Forge design system. `/get-started/` recommends software or managed services using needs, ownership, and a $1,200/month managed-plan threshold excluding ad spend. One-time custom projects are independently scoped.

Application signup/login are separately configured. Public prices, allowances, app access, and real lead-delivery credentials have not been supplied. The site retains accurate prelaunch wording; consultation submission remains unavailable until a verified receiver is enabled, with the existing contact page as a fallback. AI and task management are planned future updates.

Read [launch configuration and delivery contract](docs/18-citryn-onyx-launch.md) before activating purchase or submission paths. Copy `.env.example` to local configuration and supply only verified values. Product interfaces remain clearly labeled concepts with sample content.

```bash
npm test
npm run lint
npm run typecheck
npm run build
```

## 21st.dev MCP

The repository's `.codex/config.toml` registers the remote 21st.dev MCP server for Codex. Create an API key at https://21st.dev/settings/api-keys, then export it in the shell that launches Codex:

```powershell
$env:API_KEY_21ST = "your-key-here"
```

Keep the key out of Git. Trust the project and start a new Codex session to load the server. The key is for Codex's MCP connection and does not need to be added to Vercel.

21st.dev components may include their own styles or dependencies. Adapt them to this project's vanilla CSS and CSS Modules convention before adding them.

The current session did not expose authenticated 21st MCP tools. The two requested sources were reviewed through the signed-in 21st.dev browser UI. See [component provenance](docs/component-provenance.md) and [license notices](THIRD_PARTY_NOTICES.md) for exactly what was adapted.

## Deploy on Vercel

Import this repository into Vercel as a Next.js project. The default build command (`npm run build`) and npm install command work without extra configuration. Vercel will detect the App Router automatically.

Indexing is disabled by default. Set `NEXT_PUBLIC_SITE_INDEXABLE=true` only after the launch review; sitemap and robots follow the same setting. Confirm app access, commercial terms, and the real consultation receiver before enabling those features. No scheduler, payment processing, or production deployment is performed by the marketing site.
