"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePreferences } from "./preferences";
import { motionTokens as timing } from "./motion-tokens";
import styles from "./home.module.css";

/** Visible in SSR. Only animate when a previously offscreen group first enters. */
export function Reveal({ children, delay = 0, className = "" }: {
  children: ReactNode; delay?: number; className?: string;
}) {
  const target = useRef<HTMLDivElement>(null);
  const seen = useRef(false);
  const animation = useRef<Animation | null>(null);
  const { reduced, paused } = usePreferences();
  useEffect(() => {
    const element = target.current;
    if (!element || seen.current) return;
    const bounds = element.getBoundingClientRect();
    if (reduced || paused || matchMedia("(prefers-reduced-motion: reduce)").matches || bounds.top < innerHeight) {
      seen.current = true;
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      if (seen.current) { observer.disconnect(); return; }
      seen.current = true;
      observer.disconnect();
      if (document.hidden || document.documentElement.dataset.paused === "true") return;
      animation.current = element.animate([
        { opacity: 0.6, transform: "translateY(12px)" },
        { opacity: 1, transform: "translateY(0)" },
      ], { duration: timing.entrance * 1000, delay: delay * 1000, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" });
    }, { rootMargin: "0px 0px -24px 0px" });
    observer.observe(element);
    return () => { observer.disconnect(); animation.current?.cancel(); };
  }, [reduced, paused, delay]);
  return <div ref={target} className={`${styles.reveal} ${className}`} onFocusCapture={() => {
    seen.current = true;
    animation.current?.cancel();
  }}>{children}</div>;
}
