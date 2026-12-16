# React shader specification

Status: build specification, not implemented source code. The normal supported experience must use an actual GPU shader rendered through React. Static styling is the fallback.

## Objective

Translate the two approved Citryn reference images into a responsive animated background with broad cropped circular forms, flowing gold bands, fine texture, and a calm area for the headline.

The result should resemble the geometry and light of the references. A generic animated gradient, stock aurora, video loop, or CSS-only blob does not satisfy the main requirement.

Reference assets: [dark](../assets/approved-dark-reference.png) and [light](../assets/approved-light-reference.png). These assets include typography and logos and must not be used as production background posters.

## Recommended rendering approach

Use a small client-only React scene with Three.js and React Three Fiber, an orthographic view, and a custom fragment shader on a full-frame plane or triangle.

A fragment-shader approach can describe elliptical signed-distance fields and illuminated bands without a heavy scene. Start with one drawing surface and one custom material. Consider actual torus geometry only if visual comparison shows that it materially improves the reference match.

This is an architectural recommendation. Use the installed framework-compatible versions and verify their current APIs before implementation. A lighter existing WebGL renderer is acceptable if it provides the same real shader, lifecycle control, accessibility, and visual result.

The shader is decorative. Keep the heading, body, navigation, controls, and CTAs in normal semantic HTML above it.

## Component contract

Suggested component responsibilities:

| Component/module | Responsibility |
| --- | --- |
| CitrynShaderHero | Own layout, readable content, and coordination |
| CitrynShaderCanvas | Client-only canvas, renderer lifecycle, resize and visibility |
| CitrynShaderMaterial | Vertex/fragment source and uniform management |
| HeroFallback | Immediate lightweight visual fallback |
| ThemeController | System/explicit theme selection, shared with the page |
| MotionController | Reduced-motion and explicit pause state |

Proposed public props:

    type CitrynShaderProps = {
      theme: "light" | "dark";
      paused?: boolean;
      intensity?: "subtle" | "standard";
      className?: string;
      onReady?: () => void;
      onFallback?: (reason: string) => void;
    };

Use internal quality selection. Do not ask ordinary visitors to choose GPU quality.

The component should fill its own measured container, not assume the entire browser viewport. Keep the hero height responsive to its actual text.

## Uniforms

| Uniform | Meaning | Initial guidance |
| --- | --- | --- |
| uTime | Active animation time in seconds | Accumulate only while running |
| uResolution | Actual drawing-buffer width/height | Keep pixel ratio and CSS dimensions distinct |
| uThemeMix | Palette transition between light and dark | 0–1, or switch immediately under reduced motion |
| uShapeScale | Responsive geometry scale | Tune per composition range |
| uShapeOffset | Composition offset | Preserve left-side reading zone |
| uMotionAmount | Amplitude of geometric/light movement | Very small |
| uGrainAmount | Fine dithering/texture strength | Subtle, separately tuned by theme |
| uQuality | Optional feature budget | Controls noise/octaves, never content |
| palette uniforms | Base, gold, highlight, blush, lilac | Align with the token system |

Pointer input is optional and should be disabled on touch devices and under reduced motion. The baseline composition must look complete without pointer movement.

## Form construction

Build the image as intentional layers:

1. **Base field:** near-black or near-white, with sufficient quiet space behind text.
2. **Upper form:** an oversized cropped elliptical mass entering from the upper right.
3. **Lower form:** a broad curved ribbon/ring sweeping into the lower-right or lower-center area.
4. **Interior shading:** a darker center and bright rim in dark mode; pale translucent transitions and clean white interior in light mode.
5. **Fine texture:** low-amplitude spatial grain/dither to reduce a sterile digital appearance.

An approximate ellipse field can begin from normalized, aspect-corrected coordinates:

    q = (position - center) / radii
    ellipse = length(q) - 1.0
    band = abs(ellipse) - width

That expression is a useful shaping field rather than a mathematically exact ellipse distance. Use smooth transitions, bounded warping, and a controlled highlight around the band to produce the broad form. Tune the silhouette against the images.

Use small low-frequency coordinate deformation. Avoid high-frequency animated noise that makes the form look like liquid fire.

The bright edge must arise from shader shading or a carefully controlled pass. Begin without full-scene bloom. Add postprocessing only if the basic shader cannot match the desired glow within the performance budget.

## Theme art direction

### Dark

Base near #080909. Use gold/yellow rims, warm creamy highlights, deep nearly black inner areas, and restrained spill light. Make the broad forms legible while preserving a quiet left section.

The image should feel sculptural and luminous. Do not tint every surface yellow or illuminate the entire viewport.

### Light

Base near #FCFCFD. Use pale gold and cream, with subtle blush/lilac transitions and a small cool highlight where useful. Keep the whites clean and the forms soft.

The reference has a broad curved white cutout/negative shape. Preserve that sense of negative space. Simply inverting the dark colors will not produce the intended light treatment.

The website's readable accent text may use a darker gold than the decorative shader. Accessibility takes priority over reproducing the poster's low-contrast yellow text.

## Animation

Proposed starting motion:

- Broad form drift around 1–3% of the hero dimension.
- Slow rotation/phase movement, not continuous spinning.
- A perceived cycle around 18–30 seconds.
- Small light movement rather than rapid changes in brightness.
- Grain stable in space or very slowly evolving; no frame-to-frame sparkle.

These are tuning targets. Visual review determines the final values.

Do not animate the headline, focus targets, or buttons with the shader. No dramatic zoom, flashing, or parallax tied to scrolling is required.

Update shader uniforms in the render loop using refs. Do not drive a React state update for every animation frame.

## Responsive composition

| Range | Composition |
| --- | --- |
| Wide desktop | Headline on the left; upper/right and lower/right forms frame the content |
| Tablet | Reduce form size or move centers outward; maintain text/CTA breathing room |
| Mobile | Keep content first; move major forms behind or below the supporting visual area, with quieter color behind text |
| Short landscape | Let content determine height; avoid cropped CTAs or forced viewport-height sections |

Use the container aspect ratio to prevent circles from stretching accidentally. Intentional elliptical forms should retain their designed proportions.

Mobile is its own composition. Do not merely center-crop the desktop hero or render a wide canvas offscreen at full resolution.

## Lifecycle and quality

Render the fallback immediately. Load the shader independently from the primary content and replace the fallback only after a valid first frame.

Use visibility and document state to stop unnecessary animation when the hero is offscreen or the tab is hidden. Keep time accumulation stable so resuming does not produce a sudden jump.

Cap drawing-buffer density. Proposed initial caps: DPR 1 on constrained mobile and up to 1.5 on ordinary desktop; adjust only after measured visual/performance review. Start with one active canvas in the visible page.

If quality drops, reduce resolution and noise complexity before sacrificing interaction responsiveness. A still version is preferable to continuous visibly stuttering motion.

Dispose geometries, materials, renderer resources, observers, and listeners on unmount. Handle context loss and unsupported WebGL by returning to the fallback without hiding page content.

React Three Fiber documents on-demand rendering and manual invalidation for scenes that can rest. A continuously animated scene needs deliberate scheduling; setting demand mode alone does not animate changing uniforms. Use demand/paused behavior appropriately and verify it. [R3F performance guidance](https://r3f.docs.pmnd.rs/advanced/scaling-performance).

## Accessibility and fallback

- Treat the canvas as decorative and remove it from the accessibility tree.
- Do not place text, buttons, or important information only inside WebGL.
- Honor prefers-reduced-motion at first render and when it changes.
- With reduced motion, display a stable still composition and remove pointer/parallax movement.
- Provide a visible, keyboard-operable pause/resume control for ongoing ambient animation.
- A paused shader must actually stop rendering unnecessarily.
- Retain legible contrast during every permitted animation state.
- Keep a CSS or exported shader-frame fallback with no embedded text.
- Do not use a reference poster with existing headline/logo text as that fallback.

MDN explains the system reduced-motion signal. W3C guidance addresses controls for automatically moving content presented alongside other content. The project adopts a pause control as a clear design requirement for its ambient animation. [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion), [W3C](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html).

## Acceptance checks

| Check | Pass condition |
| --- | --- |
| Real shader | A custom GPU shader renders the normal supported experience |
| Reference match | Cropped elliptical forms, gold lighting, negative space, and theme character are recognizable |
| Content | All text is HTML; headings and CTAs remain readable and usable |
| Both themes | Light is independently tuned, not a color inversion |
| Responsive | 320/390/768/1440 px layouts retain composition and visible actions |
| Reduced motion | Starts still without a motion flash |
| Pause | User control stops motion and unnecessary work |
| Visibility | Offscreen/background behavior stops unnecessary animation |
| Failure | WebGL failure/context loss leaves an intentional background and working page |
| Resource use | No accumulating canvases, listeners, observers, or GPU resources after navigation |
| Performance | Hero does not cause the site's interaction or loading targets to fail |

Record screenshots of both themes for implementation review and a short motion capture if useful. The uploaded reference images are design inputs, not evidence that the future shader has been tested.
