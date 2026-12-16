"use client";

import type { ReactNode, Ref } from "react";
import { motion } from "motion/react";
import { useCardTilt } from "../use-card-tilt";
import styles from "./interactions.module.css";

/** Keep positioning/rotation on the stable wrapper; only the inner material tilts. */
export function TiltCard({ children, href, className = "", surfaceClassName = "", label, pressFeedback = false }: {
  children: ReactNode; href?: string; className?: string; surfaceClassName?: string; label?: string; pressFeedback?: boolean;
}) {
  const { target, surface, light } = useCardTilt<HTMLDivElement | HTMLAnchorElement>();
  const content = <motion.div className={`${styles.tiltSurface} ${surfaceClassName}`} style={surface}>
    {children}
    <span className={styles.lightClip} aria-hidden="true"><motion.span className={styles.light} style={light}/></span>
  </motion.div>;
  const props = { className: `${styles.tiltTarget} ${className}`, "data-press": href || pressFeedback ? "true" : undefined };
  return href ? <a {...props} ref={target as Ref<HTMLAnchorElement>} href={href} aria-label={label}>{content}</a>
    : <div {...props} ref={target as Ref<HTMLDivElement>}>{content}</div>;
}
