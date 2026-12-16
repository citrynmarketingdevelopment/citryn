"use client";

import { Fragment, useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { motion, useScroll } from "motion/react";
import { usePreferences } from "../preferences";
import { TextLink } from "./actions";
import styles from "./scroll.module.css";

export type StoryStep = { eyebrow: string; title: string; body: string; href?: string; cta?: string };

const wideQuery = "(min-width: 1024px) and (min-height: 700px)";
function subscribeWide(fn: () => void) { const media = matchMedia(wideQuery); media.addEventListener("change", fn); return () => media.removeEventListener("change", fn); }
const wideSnapshot = () => matchMedia(wideQuery).matches;
const serverWide = () => false;

/**
 * Sticky scroll story: steps scroll on the left while their visual holds in place on the right.
 * SSR, small screens, reduced motion, and pause get a plain interleaved list (step, then its visual).
 * Steps and visuals share one grid, so nothing is duplicated for assistive technology.
 */
export function ScrollStory({ steps, visuals, label }: { steps: readonly StoryStep[]; visuals: readonly ReactNode[]; label: string }) {
  const [active, setActive] = useState(0);
  const wide = useSyncExternalStore(subscribeWide, wideSnapshot, serverWide);
  const { reduced, paused } = usePreferences();
  const enhanced = wide && !reduced && !paused;
  const root = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLElement | null)[]>([]);
  const { scrollYProgress } = useScroll({ target: root, offset: ["start 50%", "end 50%"] });

  useEffect(() => {
    if (!enhanced) return;
    let observer: IntersectionObserver | undefined;
    // A 2px band at the viewport's center: the step crossing it is the active one.
    const observe = () => {
      observer?.disconnect();
      const band = `-${Math.max(0, Math.round(innerHeight / 2) - 1)}px`;
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.step));
      }, { rootMargin: `${band} 0px ${band} 0px` });
      items.current.forEach(item => { if (item) observer?.observe(item); });
    };
    observe();
    addEventListener("resize", observe);
    return () => { observer?.disconnect(); removeEventListener("resize", observe); };
  }, [enhanced]);

  return <div ref={root} className={styles.story} data-enhanced={enhanced} role="group" aria-label={label} style={{ "--count": steps.length } as CSSProperties}>
    {enhanced && <span className={styles.rail} aria-hidden="true"><motion.span className={styles.railFill} style={{ scaleY: scrollYProgress }}/></span>}
    {steps.map((step, i) => {
      const current = !enhanced || active === i;
      return <Fragment key={step.title}>
        <article ref={el => { items.current[i] = el; }} className={styles.step} data-step={i} data-active={current} style={{ "--row": i + 1 } as CSSProperties} onFocusCapture={() => setActive(i)}>
          <p className={styles.stepEyebrow}><span>{String(i + 1).padStart(2, "0")}</span>{step.eyebrow}</p>
          <h3>{step.title}</h3>
          <p>{step.body}</p>
          {step.href && <TextLink href={step.href}>{step.cta ?? "Learn more"} <span aria-hidden="true">→</span></TextLink>}
        </article>
        <div className={styles.visual} data-active={current} inert={!current} style={{ "--row": i + 1 } as CSSProperties}>{visuals[i]}</div>
      </Fragment>;
    })}
  </div>;
}
