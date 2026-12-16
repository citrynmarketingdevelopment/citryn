"use client";
import { motion } from "motion/react";
import { usePreferences } from "../preferences";
import { motionTokens } from "../motion-tokens";
import styles from "./interactions.module.css";

/** Scope repeated instances with LayoutGroup. Parent supplies position:relative. */
export function SelectionIndicator({ id = "selection", className = "", appearance = "surface" }: { id?: string; className?: string; appearance?: "surface" | "custom" }) {
  const { paused, reduced } = usePreferences();
  const props = { className: `${appearance === "surface" ? styles.selection : ""} ${className}`, "aria-hidden": true as const };
  return paused || reduced ? <span {...props}/> : <motion.span {...props} layoutId={id} initial={false}
    transition={{ duration: motionTokens.change, ease: motionTokens.ease }}/>;
}
