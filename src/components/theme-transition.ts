import { flushSync } from "react-dom";

// Reveal the new browser snapshot through an organic mask, keeping text aligned.
const masks = new Map<string, Promise<void>>();
function prepareMask(url: string) {
  let ready = masks.get(url);
  if (!ready) {
    const image = new Image();
    image.src = url;
    ready = image.decode();
    masks.set(url, ready);
    void ready.catch(() => masks.delete(url));
  }
  return ready;
}

export async function transitionTheme(theme: "light" | "dark", apply: () => void, animate: boolean, origin: { x: number; y: number }) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  if (!animate || reduced.matches || !document.startViewTransition || !CSS.supports("mask-image", "linear-gradient(white,transparent)")) {
    apply();
    return;
  }
  const root = document.documentElement;
  const mask = "/theme-ink-radial.svg";
  let committed = false;
  const commit = () => { if (!committed) { committed = true; apply(); } };
  try {
    await prepareMask(mask);
    if (reduced.matches || document.hidden) { commit(); return; }
    root.style.setProperty("--theme-ink-mask", `url("${mask}")`);
    const reach = Math.hypot(Math.max(origin.x, innerWidth - origin.x), Math.max(origin.y, innerHeight - origin.y));
    // The turbulent disc has a guaranteed opaque core of 34% of its size.
    const size = Math.ceil(reach * 3.2);
    root.style.setProperty("--theme-origin", `${origin.x}px ${origin.y}px`);
    root.style.setProperty("--theme-mask-size", `${size}px ${size}px`);
    root.style.setProperty("--theme-mask-end", `${origin.x - size / 2}px ${origin.y - size / 2}px`);
    root.dataset.themeTransition = theme;
    window.dispatchEvent(new Event("citryn-theme-transition"));
    const transition = document.startViewTransition(() => flushSync(commit));
    const skip = () => transition.skipTransition();
    window.addEventListener("resize", skip);
    document.addEventListener("visibilitychange", skip);
    reduced.addEventListener("change", skip);
    try {
      void transition.ready.catch(() => {});
      await transition.finished;
    } finally {
      window.removeEventListener("resize", skip);
      document.removeEventListener("visibilitychange", skip);
      reduced.removeEventListener("change", skip);
    }
  } catch {
    commit();
  } finally {
    delete root.dataset.themeTransition;
    root.style.removeProperty("--theme-ink-mask");
    root.style.removeProperty("--theme-origin");
    root.style.removeProperty("--theme-mask-size");
    root.style.removeProperty("--theme-mask-end");
  }
}
