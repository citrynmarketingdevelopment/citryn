import type { CSSProperties } from "react";
import { CalendarBlankIcon, ChatCircleTextIcon, CheckIcon, EnvelopeSimpleIcon, ReceiptIcon } from "@phosphor-icons/react";
import type { NavArt as NavArtKind } from "@/content/navigation";
import styles from "./navigation.module.css";

/** Decorative menu illustrations. Abstract by design: never presented as product captures. */
const order = (i: number) => ({ "--i": i }) as CSSProperties;
const apps = [["Booking", CalendarBlankIcon, "blue"], ["POS", ReceiptIcon, "teal"], ["SMS", ChatCircleTextIcon, "gold"], ["Email", EnvelopeSimpleIcon, "rose"]] as const;

export function NavArt({ art }: { art: NavArtKind }) {
  return <span className={styles.art} data-art={art} aria-hidden="true">
    <span className={styles.artField}/>
    {art === "onyx" && <span className={styles.artWindow}>
      <span className={styles.artBar}><i/><i/><i/><b>ONYX</b></span>
      <span className={styles.artApps}>{apps.map(([name, Icon, tone], i) => <span className={styles.artApp} data-tone={tone} style={order(i)} key={name}><Icon size={15} weight="duotone"/>{name}</span>)}</span>
      <span className={styles.artBill}><span>Selected apps</span><b>One monthly bill</b></span>
    </span>}
    {art === "services" && <span className={styles.artStack}>
      {["Plan the work", "Create what it needs", "Manage and review"].map((step, i) => <span className={styles.artChip} style={order(i)} key={step}><b>0{i + 1}</b>{step}<CheckIcon size={14} weight="bold"/></span>)}
    </span>}
    {art === "fit" && <span className={styles.artWindow}>
      <small>Question 2 of 3</small><b className={styles.artQuestion}>Who will manage the work?</b>
      {["My team", "Citryn", "Not sure yet"].map((option, i) => <span className={styles.artOption} data-selected={i === 1} style={order(i)} key={option}>{option}{i === 1 && <CheckIcon size={13} weight="bold"/>}</span>)}
    </span>}
    {art === "learn" && <span className={styles.artPages}>
      {[["ONYX walkthrough", "See how the work connects."], ["Practical guide", "Choose the tools, or the team."]].map(([label, title], i) => <span className={styles.artPage} style={order(i)} key={label}><small>{label}</small><b>{title}</b><i/><i/><i/></span>)}
    </span>}
    {art === "pricing" && <span className={styles.artCompare}>
      {[["ONYX", "Your apps", "One monthly bill"], ["Citryn", "Your plan", "A scoped proposal"]].map(([label, title, detail], i) => <span data-gold={i === 1} style={order(i)} key={label}><small>{label}</small><b>{title}</b><em>{detail}</em></span>)}
    </span>}
  </span>;
}
