<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Citryn design standard

Use the homepage Forge style and `src/components/ui` primitives for all new marketing pages. Read `docs/17-shared-forge-components.md` before adding interactions. Reuse global theme/motion tokens, native link/button semantics, reduced-motion/transparency fallbacks, and the shared pointer lifecycle. Keep content server-rendered and page-specific geometry in CSS Modules.
