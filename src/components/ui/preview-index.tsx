"use client";

import Image from "next/image";
import { useId, useState, type ReactNode } from "react";
import { LayoutGroup } from "motion/react";
import { SelectionIndicator } from "./selection-indicator";
import { TiltCard } from "./tilt-card";
import { PreviewTransition } from "./surfaces";
import interaction from "./interactions.module.css";
import { PlusIcon, MinusIcon } from "@phosphor-icons/react";

import styles from "./preview-index.module.css";

export type PreviewIndexItem = { title: string; src?: string; alt: string; position?: string; description?: string; content?: ReactNode };
export function PreviewIndex({ items, note, initialIndex = 0, id }: {
  items: readonly PreviewIndexItem[]; note: string; initialIndex?: number; id: string;
}) {
  const group = useId();
  const start = Math.max(0, Math.min(initialIndex, items.length - 1));
  const [selected, setSelected] = useState<number | null>(start);
  const [preview, setPreview] = useState(start);
  const item = items[preview];
  const select = (i: number) => { setPreview(i); setSelected(i); };
  if (!item) return null;
  return <LayoutGroup id={group}><div className={styles.indexGrid}>
    <div className={styles.indexRows}>
      {items.map((entry, i) => <div key={entry.title} className={`${styles.indexRow} ${interaction.highlight}`} data-selected={selected === i}>
        {selected === i && <SelectionIndicator/>}
        <button className={interaction.press} id={`${id}-trigger-${i}`} aria-expanded={selected === i} aria-controls={`${id}-preview-${i}`}
          onPointerEnter={e => { if (e.pointerType === "mouse" && window.matchMedia("(min-width: 769px) and (hover: hover) and (pointer: fine)").matches) select(i); }}
          onFocus={() => { if (window.matchMedia("(min-width: 769px)").matches) select(i); }}
          onClick={() => { setPreview(i); setSelected(window.matchMedia("(min-width: 769px)").matches ? i : selected === i ? null : i); }}>
          <span className={styles.indexNumber}>{String(i + 1).padStart(2, "0")}</span><span>{entry.title}{entry.description && <small className={styles.description}>{entry.description}</small>}</span>
          {selected === i ? <MinusIcon size={20} aria-hidden="true"/> : <PlusIcon size={20} aria-hidden="true"/>}
        </button>
        <div id={`${id}-preview-${i}`} role="region" aria-labelledby={`${id}-trigger-${i}`} hidden={selected !== i} className={styles.inlinePreview}>
          <PreviewTransition key={selected === i ? "open" : "closed"}>{entry.content ?? <Image src={entry.src!} alt={entry.alt} width={640} height={480} sizes="(max-width: 768px) 90vw, 1px" style={{ objectPosition: entry.position }}/>}
          <p>{note}</p></PreviewTransition>
        </div>
      </div>)}
    </div>
    <figure className={styles.indexPreview} aria-hidden="true">
      <TiltCard surfaceClassName={styles.previewSurface}><PreviewTransition key={preview}>{item.content ?? <Image src={item.src!} alt="" width={640} height={760} sizes="(max-width: 768px) 1px, 42vw" style={{ objectPosition: item.position }}/>}</PreviewTransition></TiltCard>
      <figcaption><span>{String(preview + 1).padStart(2, "0")} / {item.title}</span><span>{note}</span></figcaption>
    </figure>
  </div></LayoutGroup>;
}
