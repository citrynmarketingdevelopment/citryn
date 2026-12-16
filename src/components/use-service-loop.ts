"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";

const desktopQuery = "(min-width: 901px) and (hover: hover) and (pointer: fine)";
const subscribeDesktop = (notify: () => void) => {
  const query = matchMedia(desktopQuery);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
};
const desktopSnapshot = () => matchMedia(desktopQuery).matches;
const serverSnapshot = () => false;
const modulo = (value: number, length: number) => ((value % length) + length) % length;

/** Three identical desktop runs allow wrapping to the middle without a visible jump. */
export function useServiceLoop(count: number, motionDisabled: boolean) {
  const track = useRef<HTMLDivElement>(null);
  const desktop = useSyncExternalStore(subscribeDesktop, desktopSnapshot, serverSnapshot);
  const [stopped, setStopped] = useState(false);
  // Hover is temporary. It must never clear a deliberate stop or steal drag capture.
  const [hovered, setHovered] = useState(false);
  const [index, setIndex] = useState(1);
  const [copies, setCopies] = useState(3);
  const logical = useRef(0);
  const interacting = useRef(false);
  const loop = desktop && !motionDisabled;

  const measure = useCallback(() => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const step = card.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap || "0");
    const cycle = step * count;
    if (!cycle) return;
    let offset = el.scrollLeft;
    if (loop) {
      setCopies(Math.max(3, Math.ceil(el.clientWidth / cycle) + 2));
      offset = modulo(offset - cycle, cycle);
      // Preserve the drag's origin until pointer release; then recenter invisibly.
      if (el.dataset.dragging !== "true" && (el.scrollLeft < cycle || el.scrollLeft >= cycle * 2)) {
        el.scrollLeft = cycle + offset;
      }
      setIndex(Math.floor(offset / step) + 1);
    } else {
      const max = el.scrollWidth - el.clientWidth;
      setIndex(offset >= max - 2 ? count : Math.min(count, Math.round(offset / step) + 1));
    }
    logical.current = offset;
  }, [count, loop]);

  useLayoutEffect(() => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const step = card.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap || "0");
    el.scrollLeft = (loop ? step * count : 0) + logical.current;
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [count, loop, measure]);

  useEffect(() => {
    const el = track.current;
    if (!el || !loop || stopped || hovered) return;
    let frame = 0, previous = 0, position = el.scrollLeft, visible = false, cycle = 0;
    const resize = () => {
      const card = el.firstElementChild as HTMLElement | null;
      if (card) cycle = (card.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap || "0")) * count;
      position = el.scrollLeft;
    };
    const tick = (time: number) => {
      const elapsed = previous ? Math.min(time - previous, 250) : 0;
      previous = time;
      if (cycle && !interacting.current) {
        // Keep fractional pixels in JS: reading scrollLeft every frame can round away slow motion.
        position = cycle + modulo(position - cycle + elapsed * .024, cycle);
        el.scrollLeft = position;
      }
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      previous = 0;
      position = el.scrollLeft;
      if (visible && !document.hidden) frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(el);
    const sizes = new ResizeObserver(resize);
    sizes.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      sizes.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [count, loop, stopped, hovered]);

  function stop() {
    if (!loop) return;
    interacting.current = true;
    setStopped(true);
  }
  function toggle() {
    interacting.current = !stopped;
    setStopped(!stopped);
  }

  return { track, loop, copies, stopped, hovered, setHovered, index, measure, stop, toggle };
}
