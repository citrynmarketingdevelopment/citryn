"use client";

import { useRef, useSyncExternalStore, type ReactNode } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { usePreferences } from "../preferences";
import styles from "./scroll.module.css";

const subscribeNothing = () => () => {};

/**
 * A large statement whose words light up as it scrolls through the viewport. Fully legible in SSR,
 * before hydration, and with reduced motion or pause; the dimming is only applied once motion can run.
 */
export function ScrollStatement({ children, className = "" }: { children: string; className?: string }) {
  const target = useRef<HTMLParagraphElement>(null);
  const mounted = useSyncExternalStore(subscribeNothing, () => true, () => false);
  const { reduced, paused } = usePreferences();
  const enhanced = mounted && !reduced && !paused;
  const { scrollYProgress } = useScroll({ target, offset: ["start 85%", "end 50%"] });
  const words = children.split(" ");
  return <p ref={target} className={`${styles.statement} ${className}`}>
    {words.map((word, i) => <Word key={`${word}-${i}`} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} enhanced={enhanced}>{word}</Word>)}
  </p>;
}

function Word({ children, progress, range, enhanced }: { children: ReactNode; progress: MotionValue<number>; range: [number, number]; enhanced: boolean }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return <><motion.span style={enhanced ? { opacity } : undefined}>{children}</motion.span>{" "}</>;
}
