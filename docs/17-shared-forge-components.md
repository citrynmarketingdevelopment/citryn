# Shared Forge components

The homepage's visual and motion language is the default for every new Citryn marketing page. Import from `@/components/ui`; keep page composition in page CSS modules. Use the existing global theme and timing tokens rather than introducing a new palette or motion scale.

## Components

- `ActionLink` / `ActionButton`: primary chrome, secondary chrome, glass, or gold. Hover highlight and 1px lift, 0.98 press. Use a native link for navigation and a button for actions.
- `TextLink`: left-to-right underline, matching keyboard emphasis.
- `TiltCard`: stable wrapper, 1.5-degree tilt per axis, cursor lighting, 320ms return. Put sizing/position/static fan rotations in `className`, material styles in `surfaceClassName`. Supply `href` for an actual linked card. Omit it for decorative media; these cards add no tab stops or click affordances. `pressFeedback` allows tactile media feedback without inventing an action. Content must not contain nested interactive controls.
- `HighlightSurface`: inset surface highlight for editorial cards, without turning the entire card into a link.
- `SelectionIndicator`: 260ms shared-layout transition; place inside a positioned element and scope instances with Motion `LayoutGroup`. `appearance="custom"` preserves consumer materials, as used by ONYX. Reduced motion and pause use a plain stationary element.
- `PreviewTransition`: 260ms fade with 4px rise. Key by the selected item. Do not delay hero content with entrance animations.
- `PreviewIndex`: reusable numbered deliverable/media index. Takes `items` (title, src, alt, optional object position), a visible `note`, unique `id`, and `initialIndex`. Desktop hover/focus changes the preview; mobile expands a single row. Captions and labels remain server-rendered. Use stable item lists; remount with a new key when replacing the dataset.
- `Reveal`, `IconTile`, `motionTokens`: existing shared entrance, duotone icon, and timing primitives. Icons inherit one-shot gestures from their link/button parent; noninteractive grouping can opt in with `data-icon-trigger`.
- `ScrollStory`: sticky scroll narrative. Takes `steps` (eyebrow, title, body, optional `href`/`cta`), one server-rendered `visuals` entry per step, and a group `label`. On wide screens (≥1024×700) steps scroll past a sticky visual; the step crossing the viewport center is active, inactive visuals are `inert`, and a gold rail tracks progress through Motion values. SSR, small screens, reduced motion, and pause get an interleaved list (step, then its visual). Steps and visuals share one grid, so nothing is duplicated. Visuals may contain sample controls; label them as concepts.
- `ScrollStatement`: one large sentence whose words brighten while it crosses the viewport. Plain text only. It is fully legible in SSR, before hydration, and under reduced motion or pause. Use at most one per page, between sections.

## Navigation

`Header` renders the menus from `content/navigation.ts`: groups of links (icon key, chrome-palette tone, optional badge such as `Roadmap`), one featured card with an abstract `NavArt` illustration, and a footer strip. Native `<details>`/`<summary>` stays the disclosure for keyboard, touch, and no-JS. On fine-pointer desktops, hover intent opens menus (110ms, 40ms when switching), the first click after a hover-open confirms instead of closing, and leaving the navigation closes it unless keyboard focus is inside. One glass backdrop resizes between panels; panels slide in the direction of travel, and a pill glides under the active item. The page dims behind an open menu, and the header compacts after 24px of scroll (`data-header-compact` on the root lets sticky bars follow it). Panels keep their own surface until hydration. Menu art is decorative and must never imitate a product capture. Every menu destination is covered by a browser test.

## Example

```tsx
import { ActionLink, TextLink, Reveal, TiltCard } from "@/components/ui";

<ActionLink href="/graphic-design/">Explore Graphic Design</ActionLink>
<TextLink href="#details">See the details</TextLink>
<Reveal><section id="details">Server-rendered content</section></Reveal>
<TiltCard className={styles.media} surfaceClassName={styles.material}>
  <Image src={image} alt="A descriptive image label" fill />
</TiltCard>
```

## Preferences and accessibility

Keep `PreferencesProvider` and the single `ScrollBlur` in the root layout. Do not mount another viewport blur in individual pages; it automatically clears at the page bottom and during keyboard focus, and respects reduced transparency. Fine-pointer hover enables cursor effects. Pointer coordinates use Motion values, never React state. Pointer leave/cancel, resize, hidden pages, preference changes, and theme reveal reset effects. Keyboard gets stationary lighting on real links. Touch retains press feedback. Reduced motion/pause removes spatial motion; reduced transparency removes lighting. Neither essential content nor navigation depends on animation.

Shared actions intentionally use the established Forge material rules from `home.module.css`; this preserves one material implementation across migrated and existing components. Do not copy these rules into new page styles. Shared interaction rules and the generic index layout live in `components/ui`. Homepage hero cards/actions, ONYX selection, closing CTAs, and Graphic Design consume the shared primitives.
