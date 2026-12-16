"use client";

import { useEffect, useRef } from "react";
import styles from "./scroll-blur.module.css";

const layers = Array.from({ length: 8 }, (_, index) => {
  const start = index * 12.5;
  const stops = index === 7
    ? `transparent ${start}%, #000 94%, #000 100%`
    : `transparent ${start}%, #000 ${start + 12.5}%, #000 ${start + 25}%, transparent ${start + 37.5}%`;

  return {
    WebkitBackdropFilter: `blur(${2 ** (index - 1)}px)`,
    backdropFilter: `${index === 3 ? 'url("#viewport-glass-refraction") ' : ""}blur(${2 ** (index - 1)}px)`,
    maskImage: `linear-gradient(to bottom, ${stops})`,
    WebkitMaskImage: `linear-gradient(to bottom, ${stops})`,
    zIndex: index + 1,
  };
});

export function ScrollBlur() {
  const overlay = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const remaining = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
      if (overlay.current) {
        overlay.current.dataset.visible = String(remaining > 40);
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure); };
    // FAQ expansion, font loading, and responsive layouts can change the page height.
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    measure();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return <div ref={overlay} className={styles.scrollBlur} data-viewport-blur="" data-visible="true" aria-hidden="true">
    <svg className={styles.definitions} focusable="false">
      <defs><filter id="viewport-glass-refraction" x="-10%" y="-50%" width="120%" height="200%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency=".005 .025" numOctaves="1" seed="3" result="ripple"/>
        <feDisplacementMap in="SourceGraphic" in2="ripple" scale="8" xChannelSelector="R" yChannelSelector="G"/>
      </filter></defs>
    </svg>
    {layers.map((style, index) => <div className={styles.layer} style={style} key={index}/>)}
  </div>;
}
