"use client";

import { useRef, useState, type ReactNode } from "react";
import { AppWindowIcon, BrowserIcon, CameraIcon, MagnifyingGlassIcon, MegaphoneIcon, PenNibIcon, XIcon } from "@phosphor-icons/react";
import { contactUrl, services } from "@/content/home";
import { serviceRoutes } from "@/content/navigation";
import { useDragScroll } from "./use-drag-scroll";
import { usePreferences } from "./preferences";
import { useServiceLoop } from "./use-service-loop";
import { IconTile } from "./icon-tile";
import styles from "./home.module.css";

const icons = [BrowserIcon, AppWindowIcon, PenNibIcon, CameraIcon, MagnifyingGlassIcon, MegaphoneIcon];
const pad = (n: number) => String(n).padStart(2, "0");

// Desktop loops slowly until the visitor takes control. Mobile keeps native scroll snapping.
export function Services({ introduction }: { introduction: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const dragHandlers = useDragScroll({ includeButtons: true });
  const [selected, setSelected] = useState(0);
  const { reduced, paused } = usePreferences();
  const { track, loop, copies, stopped, hovered, setHovered, index, measure, stop, toggle } = useServiceLoop(services.length, reduced || paused);

  function scroll(direction: number) {
    const el = track.current; const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: loop || reduced || paused ? "instant" : "smooth" });
  }

  return <section id="services" className={styles.services} aria-labelledby="about-title">
    {introduction}
    <div className={styles.serviceViewport}>
    <div id="service-track" ref={track} className={styles.track} data-looping={loop} tabIndex={0} role="region" aria-label="Citryn services" onScroll={measure}
      {...dragHandlers}
      onPointerEnter={e => { if (e.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={e => { setHovered(false); dragHandlers.onPointerLeave(e); }}
      onPointerDown={e => { if (e.button === 0) stop(); dragHandlers.onPointerDown(e); }}
      onPointerUp={e => { dragHandlers.onPointerUp(e); measure(); }}
      onPointerCancel={e => { setHovered(false); dragHandlers.onPointerCancel(e); measure(); }}
      onLostPointerCapture={e => { dragHandlers.onLostPointerCapture(e); measure(); }}
      onFocusCapture={stop}
      onWheel={e => { if (e.deltaX || e.shiftKey) stop(); }}
      onKeyDown={e => { stop(); if (e.target === e.currentTarget && (e.key === "ArrowRight" || e.key === "ArrowLeft")) { e.preventDefault(); scroll(e.key === "ArrowRight" ? 1 : -1); } }}>
      {(loop ? Array.from({ length: copies }, (_, i) => i) : [1]).flatMap(copy => services.map((service, i) => { const Icon = icons[i]; return <article key={`${copy}-${service.title}`} aria-hidden={copy !== 1 || undefined} className={`${styles.serviceCard} ${styles.chrome} ${styles.glass}`}>
        <div className={styles.cardTop}><IconTile icon={Icon} gesture={i === 2 ? "draw" : "lift"}/><span className={styles.cardNumber} aria-hidden="true">{pad(i + 1)}</span></div>
        <div className={styles.cardBody}>
          <div><h3>{service.title}</h3><p>{service.description}</p></div>
          {serviceRoutes[service.title] ? <a className={`${styles.button} ${styles.secondary} ${styles.chrome} ${styles.cardLink}`} href={serviceRoutes[service.title]} tabIndex={copy === 1 ? undefined : -1} onMouseDown={e => { if (copy !== 1) e.preventDefault(); }}>{service.cta}</a> : <button className={`${styles.button} ${styles.secondary} ${styles.chrome} ${styles.cardLink}`} tabIndex={copy === 1 ? undefined : -1} aria-haspopup="dialog"
            onMouseDown={e => { if (copy !== 1) e.preventDefault(); }}
            onClick={e => { stop(); opener.current = copy === 1 ? e.currentTarget : track.current; setSelected(i); dialog.current?.showModal(); }}>{service.cta}</button>}
        </div>
      </article>; }))}
    </div>
    </div>
    <div className={`${styles.shell} ${styles.carouselFoot}`}>
      <span className={styles.counter} aria-live={loop && !stopped && !hovered ? "off" : "polite"} aria-label={`Service ${index} of ${services.length}`}>{pad(index)} / {pad(services.length)}</span>
      {loop && <button type="button" className={styles.carouselMotion} aria-controls="service-track" onClick={toggle}>{stopped ? "Resume motion" : "Pause motion"}</button>}
    </div>
    <dialog ref={dialog} className={styles.serviceDialog} aria-labelledby="service-detail-title" onClose={() => opener.current?.focus({ preventScroll: true })} onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
      <div className={styles.dialogContent}>
        <button className={`${styles.iconButton} ${styles.dialogClose}`} aria-label="Close service details" onClick={() => dialog.current?.close()}><XIcon size={22}/></button>
        <p className={styles.eyebrow}>Service</p>
        <h2 id="service-detail-title">{services[selected].title}</h2>
        <p>{services[selected].scope}</p>
        <ul>{services[selected].tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
        <a className={`${styles.button} ${styles.primary} ${styles.chrome}`} href={`${contactUrl}?interest=${encodeURIComponent(services[selected].title)}&intent=quote`}>Get a Quote</a>
      </div>
    </dialog>
  </section>;
}
