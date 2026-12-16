"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { usePreferences } from "./preferences";
import styles from "./home.module.css";

// Rotating headline adapted from Tommy Jepsen's Animated Hero (MIT).
// See THIRD_PARTY_NOTICES.md. All headline text is present in server HTML.
export function HeroHeadline({ lead, phrases }: { lead: string; phrases: readonly string[] }) {
  const [phrase, setPhrase] = useState(0);
  const { paused, reduced } = usePreferences();
  const root = useRef<HTMLHeadingElement>(null);
  const visible = useInView(root);
  useEffect(() => {
    if (paused || reduced || !visible || phrases.length < 2) return;
    const timer = setInterval(() => { if (!document.hidden) setPhrase(index => (index + 1) % phrases.length); }, 4600);
    return () => clearInterval(timer);
  }, [paused, reduced, visible, phrases.length]);
  return <h1 ref={root} id="hero-heading" className={styles.heroTitle}>
    <span className="sr-only">{lead} {phrases.join(" ")}</span>
    <span aria-hidden="true">{lead}<span className={styles.rotating}>{phrases.map((text, index) => <motion.span key={text} initial={false} animate={{ y: index === phrase ? "0%" : index < phrase ? "-110%" : "110%", opacity: index === phrase ? 1 : 0 }} transition={paused || reduced ? { duration: 0 } : { type: "spring", stiffness: 60, damping: 18 }}>{text}</motion.span>)}</span></span>
  </h1>;
}
