# Stronger animated light field

The light hero now uses richer gold, blush, and lilac colors, more contrast between folds, and a less opaque white readability overlay. Its flow rate increases from 0.035 to 0.065; the dark field retains its existing palette and rate. The CSS fallback uses the same stronger colors.

Desktop and 390px mobile renders were reviewed. Sampling the actual WebGL field six seconds apart confirmed animation; reduced motion produced identical field samples. Theme switching back to dark kept the canvas running, with no browser errors or mobile page overflow. See `verification.json` and the desktop/mobile PNGs.
