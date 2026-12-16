# Design system and art direction

**Current homepage extension:** use approved Forge II chrome/glass/graphite and gold materials with the [five-chapter ONYX/Citryn composition](16-forge-ii-onyx-showcase.md). Frames 15/15L preserve the approved base; 15M adapts the new chapters to 390px, and 15S specifies motion. Browser behavior is not implemented by the canvas.


Status: proposed production interpretation of the user-approved gradient references. Exact fonts, token values, and layout details remain recommendations.

## Visual thesis

Create a precise, spacious, expressive technology website anchored by Citryn's yellow/gold identity. Let large typography establish the message. Use the shader as a distinctive atmospheric layer, and use real work and product interfaces to explain capability.

The two attached images are the color and form authority. The reference websites inform hierarchy, pacing, and product storytelling. They do not replace the approved Citryn direction.

## Read the references correctly

| Attribute | Dark reference | Light reference |
| --- | --- | --- |
| Base | Near-black with large quiet areas | Clean near-white with substantial open space |
| Main forms | Cropped circular/elliptical masses and broad luminous curved bands | Pale cropped circles and a large ribbon-like curved form |
| Color | Gold/yellow highlights, warm glow, dark interior shadows | Pale gold, cream, soft blush and lilac, with restrained cool tint |
| Texture | Fine visible grain | Softer grain and diffuse transitions |
| Type | Oversized heavy grotesque, white dominant, selected gold emphasis | Oversized heavy grotesque, black dominant, selected gold emphasis |
| Composition | Strong left message area; forms enter from the right and bottom | Strong left message area; soft forms frame the right and bottom |

Files: [light reference](../assets/approved-light-reference.png) and [dark reference](../assets/approved-dark-reference.png).

The posters contain embedded text and logos. Use them as references, not as website background images. The website needs live HTML text, official logo assets, and a newly implemented shader.

## Design principles

1. One dominant idea per section.
2. Strong typography before decoration.
3. Authentic product or work evidence before abstract promises.
4. Color with a role: gold identifies action or emphasis; neutrals carry the interface.
5. Motion supports atmosphere and understanding without delaying reading.
6. Every component belongs to the same system, regardless of its source.
7. Light and dark modes are art-directed separately.

## Proposed color tokens

These are implementation starting values visually interpreted from the reference images. They are not asserted as sampled official brand specifications.

| Token | Light | Dark | Intended role |
| --- | --- | --- | --- |
| background | #FCFCFD | #080909 | Main page canvas |
| surface | #FFFFFF | #131412 | Cards and panels |
| surface-raised | #F4F4F2 | #1B1C18 | Selected or elevated content |
| text-primary | #111110 | #FCFCF8 | Headings and body |
| text-secondary | #5B5B57 | #BEBEB5 | Supporting copy |
| border-subtle | #E2E2DC | #303128 | Dividers; not sufficient alone for critical controls |
| brand-yellow | #FFDF00 | #FFDF00 | Brand accent and filled actions |
| brand-gold | #F2CD4D | #F2CD4D | Shader and decorative accents |
| accent-text | #806600 | #FFDF00 | Readable text accent on the base surface |
| button-text-on-yellow | #111110 | #111110 | Primary action text |

Use semantic status colors only where needed for forms and product interface. Do not reuse warning yellow as the only indication of an error.

### Contrast notes

Calculated contrast for the proposed solid pairs using WCAG relative luminance:

| Pair | Approximate ratio | Use |
| --- | --- | --- |
| #111110 on #FCFCFD | 18.43:1 | Primary light text |
| #5B5B57 on #FCFCFD | 6.65:1 | Secondary light text |
| #FCFCF8 on #080909 | 19.38:1 | Primary dark text |
| #BEBEB5 on #080909 | 10.65:1 | Secondary dark text |
| #111110 on #FFDF00 | 14.22:1 | Gold/yellow button |
| #806600 on #FCFCFD | 5.36:1 | Small light-mode accent text |
| #FFDF00 on #080909 | 15.01:1 | Dark-mode accent |
| #FFDF00 on #FCFCFD | 1.30:1 | Fails even the large-text threshold |

Bright yellow on white cannot serve as ordinary readable text. Use dark/gold text, a different surface, or reserve that bright combination for decoration. Gradient text must pass at its weakest point, and text over a shader must pass across its animated frames.

WCAG's text thresholds are 4.5:1 for normal text and 3:1 for qualifying large text. The table is a palette calculation, not a certification of the future website. [W3C guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).

## Typography

The source images suggest a heavy modern grotesque. The exact typeface is not confirmed.

Recommended initial implementation: one licensed variable sans family with a strong heavy weight, readable small text, and predictable metrics. Reuse an approved existing font if supplied. Otherwise evaluate an open-source family such as [Inter](https://rsms.me/inter/) against the references and record its source and license before shipping.

| Role | Proposed desktop range | Proposed mobile range | Treatment |
| --- | --- | --- | --- |
| Hero | 88–136 px | 44–62 px | Heavy, tight but readable spacing, short lines |
| Section title | 44–72 px | 32–42 px | Bold, clear line breaks |
| Card title | 22–28 px | 21–25 px | Semibold/bold |
| Intro/body | 18–22 px | 17–19 px | Comfortable line height |
| Supporting text | 15–17 px | 15–17 px | Full readable contrast |
| Eyebrow/label | 12–14 px | 12–14 px | Restrained letter spacing |

Use fluid sizing with bounded values. Do not force desktop line breaks on narrow screens. Keep body measures around 55–70 characters as a design target and reduce unusually long lines.

Do not identify a font by visual guess as the official Citryn typeface. The logo lettering remains part of the supplied logo.

## Layout and spacing

Proposed content maximum: approximately 1280 px, with optional wider full-bleed shader and work sections.

Use a coherent spacing scale such as 4, 8, 12, 16, 24, 32, 48, 64, 96, and 128 px. Suggested horizontal gutters: 20–24 px on mobile, 32–40 px on tablet, and at least 48 px on wide desktop.

Allow 80–128 px between major desktop sections and 56–80 px on mobile, adjusted for actual content. Avoid a repeated stack of identical cards. Vary composition through product framing, editorial text, work imagery, and a restrained process section.

Corners should feel controlled: roughly 10–16 px on standard controls/cards and up to 24 px on major product frames. Do not turn every element into an oversized pill.

## Theme behavior

- Default to the operating system preference unless the user has explicitly chosen a theme.
- Persist explicit choice and provide a clear system/light/dark mechanism.
- Apply the initial theme early enough to avoid a visible wrong-theme flash.
- Update both CSS tokens and shader palette coherently.
- Keep the component hierarchy and reading order identical across themes.
- Use intentional logo variants; do not apply an arbitrary inversion filter to the official artwork.
- Evaluate actual work and product images on both surfaces. Use a neutral frame where a screenshot needs a stable background.

## Component character

### Header

A quiet wordmark, clear navigation, restrained theme control, and one primary action. A subtle border or surface change can distinguish the header during scroll. Avoid a header that consumes the whole first mobile viewport.

### Buttons

Use a yellow fill with dark text for the primary action where the surrounding surface provides separation. Secondary actions can be text with an arrow or an outlined button with clear boundaries.

Provide hover, focus-visible, pressed, loading, disabled, success, and error-adjacent states. A proposed 44 px minimum control height makes common touch actions comfortable.

### Service cards

Use clear service names, a short useful statement, and an explicit link. One simple icon or small work detail is enough. Do not use six unrelated animated backgrounds.

### Product frame

Show an approved ONYX interface at a legible scale. On mobile, use a meaningful crop, focused sequence, or separate image instead of shrinking a desktop dashboard until it cannot be read. Label illustrative data where relevant.

### Work

Use project-specific visual treatment within a consistent grid and caption system. Prefer full, crisp work imagery with enough context to understand it. Do not generate fake client facilities, people, interfaces, or outcomes.

### Forms

Use visible labels, helpful descriptions, clear required/optional treatment, and strong focus states. Keep entered data after recoverable errors.

## Motion language

Use short interface transitions, usually about 140–240 ms, and restrained section reveals if they improve reading. These are proposed timing values, not performance facts.

The hero shader should move slowly. Preserve a stable reading zone. Never require a cinematic intro, a scroll lock, a cursor chase, or an animation to finish before the visitor can use the page.

Provide reduced-motion behavior and an accessible pause control for ongoing ambient motion. A focusable control such as “Pause animation” may sit near the theme control. Its state must persist across route changes where appropriate. See [shader specification](09-react-shader-spec.md).

## What to avoid

- A generic blue/purple SaaS theme replacing Citryn's colors.
- A wall of floating cards with no content hierarchy.
- A stock starfield, neon grid, or random blob background.
- Grain across body text or excessive glow around headings.
- Reproducing the posters as flattened website sections.
- Oversized hero text that pushes every useful action below the fold.
- Copying another company's signature graphics or exact layouts.
- Restyling ONYX screenshots so they misrepresent the actual application.

## Visual acceptance

Review the completed home hero and one service page at 390 px, 768 px, and approximately 1440 px widths in both themes. Also inspect a narrow 320 px layout, text zoom, keyboard focus, long content, and reduced motion.

Compare forms, crops, color relationships, negative space, and type hierarchy to the references. “Looks modern” is insufficient. Document which intentional changes were made for responsive layout and readability.
