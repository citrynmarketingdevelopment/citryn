"use client";

import { useEffect, useRef } from "react";
import { animate, useMotionValue } from "motion/react";
import { usePreferences } from "./preferences";
import { motionTokens as timing } from "./motion-tokens";

/** The anchor never transforms, so the measured hit area cannot chase the pointer. */
export function useCardTilt<T extends HTMLElement = HTMLAnchorElement>() {
  const target = useRef<T>(null);
  const rotateX = useMotionValue(0), rotateY = useMotionValue(0);
  const lightX = useMotionValue(0), lightY = useMotionValue(0);
  const lightOpacity = useMotionValue(0);
  const { reduced, paused } = usePreferences();

  useEffect(() => {
    const element = target.current;
    if (!element) return;
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const opaque = matchMedia("(prefers-reduced-transparency: reduce)");
    const root = document.documentElement;
    let animations: { stop: () => void }[] = [];
    let tracking = false;
    const stopAnimations = () => { animations.forEach(animation => animation.stop()); animations = []; };
    const disabled = () => reduced || paused || reduce.matches || document.hidden ||
      root.dataset.paused === "true" || root.hasAttribute("data-theme-transition");
    const reset = (immediate = false) => {
      tracking = false;
      delete element.dataset.pointerActive;
      stopAnimations();
      if (immediate || disabled()) {
        rotateX.set(0); rotateY.set(0); lightOpacity.set(0);
      } else {
        const transition = { duration: timing.rest, ease: timing.ease };
        animations = [animate(rotateX, 0, transition), animate(rotateY, 0, transition),
          animate(lightOpacity, 0, { duration: timing.hover, ease: timing.ease })];
      }
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !fine.matches || disabled()) return;
      const bounds = element.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const x = Math.max(0, Math.min(bounds.width, event.clientX - bounds.left));
      const y = Math.max(0, Math.min(bounds.height, event.clientY - bounds.top));
      if (!tracking) {
        stopAnimations();
        tracking = true;
        element.dataset.pointerActive = "true";
        animations = [animate(lightOpacity, opaque.matches ? 0 : 1, { duration: timing.hover, ease: timing.ease })];
      }
      rotateX.set((0.5 - y / bounds.height) * 3);
      rotateY.set((x / bounds.width - 0.5) * 3);
      lightX.set(x - 130); lightY.set(y - 130);
    };
    const leave = () => reset();
    const immediateReset = () => reset(true);
    const focus = () => {
      reset(true);
      if (element.matches(":focus-visible") && !opaque.matches && !disabled()) {
        lightX.set(element.clientWidth / 2 - 130);
        lightY.set(-65);
        lightOpacity.set(1);
      }
    };
    element.addEventListener("pointermove", move);
    element.addEventListener("pointerleave", leave);
    element.addEventListener("pointercancel", immediateReset);
    element.addEventListener("focus", focus);
    element.addEventListener("blur", leave);
    window.addEventListener("resize", immediateReset);
    // Dispatched before View Transition snapshots are captured.
    window.addEventListener("citryn-theme-transition", immediateReset);
    document.addEventListener("visibilitychange", immediateReset);
    [fine, reduce, opaque].forEach(query => query.addEventListener("change", immediateReset));
    const observer = new MutationObserver(immediateReset);
    observer.observe(root, { attributes: true, attributeFilter: ["data-paused", "data-theme-transition"] });
    reset(true);
    return () => {
      reset(true);
      observer.disconnect();
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerleave", leave);
      element.removeEventListener("pointercancel", immediateReset);
      element.removeEventListener("focus", focus);
      element.removeEventListener("blur", leave);
      window.removeEventListener("resize", immediateReset);
      window.removeEventListener("citryn-theme-transition", immediateReset);
      document.removeEventListener("visibilitychange", immediateReset);
      [fine, reduce, opaque].forEach(query => query.removeEventListener("change", immediateReset));
    };
  }, [reduced, paused, rotateX, rotateY, lightX, lightY, lightOpacity]);

  return { target, surface: { rotateX, rotateY, transformPerspective: 1000 },
    light: { x: lightX, y: lightY, opacity: lightOpacity } };
}
