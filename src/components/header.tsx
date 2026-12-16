"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import type { Icon } from "@phosphor-icons/react";
import {
  ArrowRightIcon, ArrowUpRightIcon, ArrowsClockwiseIcon, BookOpenTextIcon, BrowserIcon, CalendarBlankIcon, CaretDownIcon,
  ChatCircleTextIcon, CheckIcon, CodeIcon, CompassIcon, EnvelopeSimpleIcon, HandshakeIcon, LightbulbIcon, ListIcon,
  MagnifyingGlassIcon, MapPinIcon, MegaphoneIcon, PenNibIcon, PlayCircleIcon, ReceiptIcon, RocketLaunchIcon, ScalesIcon,
  ShareNetworkIcon, SquaresFourIcon, StarIcon, StorefrontIcon, TagIcon, UsersIcon, BookOpenIcon, XIcon,
} from "@phosphor-icons/react";
import { navigation, type NavIcon, type NavLink, type NavMenu } from "@/content/navigation";
import { onyxAccess } from "@/content/site";
import { ThemeToggle } from "./theme-controls";
import { ActionLink, TextLink } from "./ui";
import { NavArt } from "./nav-art";
import forge from "./home.module.css";
import styles from "./navigation.module.css";

const glyphs: Record<NavIcon, Icon> = {
  booking: CalendarBlankIcon, pos: ReceiptIcon, sms: ChatCircleTextIcon, email: EnvelopeSimpleIcon, capabilities: SquaresFourIcon,
  pricing: TagIcon, updates: RocketLaunchIcon, managed: HandshakeIcon, website: BrowserIcon, brand: PenNibIcon, social: ShareNetworkIcon,
  seo: MagnifyingGlassIcon, paid: MegaphoneIcon, reputation: StarIcon, software: CodeIcon, found: CompassIcon, checkout: StorefrontIcon,
  return: ArrowsClockwiseIcon, teams: MapPinIcon, team: UsersIcon, citryn: HandshakeIcon, compare: ScalesIcon, guide: BookOpenTextIcon,
  walkthrough: PlayCircleIcon, about: LightbulbIcon, library: BookOpenIcon,
};

/* Hover intent is a fine-pointer desktop enhancement. Native <details> remains the disclosure for
   keyboard, touch, and no-JS; Escape, outside press, focus loss, and breakpoint changes close it. */
const hoverQuery = "(hover: hover) and (pointer: fine) and (min-width: 1081px)";
const canHover = () => matchMedia(hoverQuery).matches;
const desktop = () => !matchMedia("(max-width: 1080px)").matches;
const menusOf = (root: HTMLElement | null) => Array.from(root?.querySelectorAll<HTMLDetailsElement>("details[data-menu]") ?? []);
const closeAll = (root: HTMLElement | null) => menusOf(root).forEach(item => { item.open = false; });

/** Size the shared backdrop to the open panel. The first open appears in place; later switches morph. */
function measure(root: HTMLElement | null, backdrop: HTMLElement | null) {
  if (!root || !backdrop) return;
  const panel = root.querySelector<HTMLElement>("details[data-menu][open] [data-panel]");
  if (!panel || !desktop()) { backdrop.dataset.open = "false"; return; }
  backdrop.style.setProperty("--panel-height", `${panel.offsetHeight}px`);
  if (backdrop.dataset.open === "true") return;
  backdrop.dataset.instant = "";
  backdrop.getBoundingClientRect();
  backdrop.dataset.open = "true";
  requestAnimationFrame(() => { delete backdrop.dataset.instant; });
}

export function Header({ graphicDesign = false, currentPath = graphicDesign ? "/graphic-design/" : "/" }: { graphicDesign?: boolean; currentPath?: string }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const nav = useRef<HTMLElement>(null);
  const backdrop = useRef<HTMLSpanElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const timers = useRef({ open: 0, close: 0 });
  const hoverOpened = useRef<number | null>(null);
  const hoverSummary = useRef<HTMLElement | null>(null);
  const close = () => { setOpen(false); closeAll(header.current); };

  useEffect(() => {
    const root = header.current;
    const dismiss = (event: PointerEvent) => { if (!root?.contains(event.target as Node)) { setOpen(false); closeAll(root); } };
    const media = matchMedia("(max-width: 1080px)");
    const reset = () => { setOpen(false); closeAll(root); };
    let frame = 0;
    const compact = () => {
      frame = 0;
      const value = String(scrollY > 24);
      if (root && root.dataset.scrolled !== value) root.dataset.scrolled = value;
      if (document.documentElement.dataset.headerCompact !== value) document.documentElement.dataset.headerCompact = value;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(compact); };
    const resize = new ResizeObserver(() => measure(root, backdrop.current));
    root?.querySelectorAll("[data-panel]").forEach(panel => resize.observe(panel));
    const pending = timers.current;
    // Panels carry their own surface until the shared backdrop can measure them.
    if (root) root.dataset.enhanced = "true";
    compact();
    document.addEventListener("pointerdown", dismiss);
    media.addEventListener("change", reset);
    addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame); resize.disconnect();
      clearTimeout(pending.open); clearTimeout(pending.close);
      document.removeEventListener("pointerdown", dismiss);
      media.removeEventListener("change", reset);
      removeEventListener("scroll", schedule);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const previous = html.style.overflow;
    html.style.overflow = "hidden";
    return () => { html.style.overflow = previous; };
  }, [open]);

  function movePill(target: HTMLElement | null) {
    const shape = pill.current, root = header.current;
    if (!shape || !root) return;
    if (!target || !desktop()) { shape.dataset.visible = "false"; return; }
    const from = root.getBoundingClientRect(), to = target.getBoundingClientRect();
    const first = shape.dataset.visible !== "true";
    if (first) shape.dataset.instant = "";
    shape.style.setProperty("--pill-x", `${to.left - from.left}px`);
    shape.style.setProperty("--pill-w", `${to.width}px`);
    if (first) { shape.getBoundingClientRect(); delete shape.dataset.instant; }
    shape.dataset.visible = "true";
  }
  function direction(index: number) {
    const current = menusOf(header.current).findIndex(item => item.open);
    if (nav.current) nav.current.dataset.direction = current < 0 ? "none" : index > current ? "next" : "prev";
  }
  function sync() {
    const list = menusOf(header.current);
    const index = list.findIndex(item => item.open);
    setActive(index < 0 ? null : index);
    measure(header.current, backdrop.current);
    movePill(index < 0 ? hoverSummary.current : list[index].querySelector("summary"));
  }
  function enter(index: number) {
    if (!canHover()) return;
    clearTimeout(timers.current.close);
    clearTimeout(timers.current.open);
    const list = menusOf(header.current);
    if (list[index]?.open) return;
    const anyOpen = list.some(item => item.open);
    timers.current.open = window.setTimeout(() => {
      const item = menusOf(header.current)[index];
      if (!item || item.open) return;
      direction(index);
      hoverOpened.current = index;
      item.open = true;
    }, anyOpen ? 40 : 110);
  }
  function leave() {
    if (!canHover()) return;
    clearTimeout(timers.current.open);
    hoverSummary.current = null;
    const list = menusOf(header.current);
    if (!list.some(item => item.open)) { movePill(null); return; }
    timers.current.close = window.setTimeout(() => {
      // A keyboard user inside the panel keeps it; the pointer drifting away should not steal it.
      if (!list.some(item => item.open && item.querySelector(":focus-visible"))) closeAll(header.current);
    }, 260);
  }
  function clickSummary(event: MouseEvent<HTMLElement>, index: number) {
    const item = event.currentTarget.parentElement as HTMLDetailsElement;
    clearTimeout(timers.current.open);
    // The first click after hover-open confirms the menu instead of closing it.
    if (item.open && event.detail > 0 && hoverOpened.current === index && canHover()) { event.preventDefault(); hoverOpened.current = null; return; }
    hoverOpened.current = null;
    if (!item.open) direction(index);
  }

  const login = onyxAccess.login || "/onyx/access/";
  return <><svg className={forge.glassDefinitions} aria-hidden="true" focusable="false">
    <defs><filter id="menu-glass-distortion" x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency=".012 .02" numOctaves="2" seed="8" result="noise"/>
      <feGaussianBlur in="noise" stdDeviation="2" result="softNoise"/>
      <feDisplacementMap in="SourceGraphic" in2="softNoise" scale="8" xChannelSelector="R" yChannelSelector="G"/>
    </filter></defs>
  </svg><header ref={header} className={`${forge.header} ${styles.header}`} data-scrolled="false" data-menu-open={active !== null} data-sheet-open={open} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) close(); }} onKeyDown={event => {
    if (event.key !== "Escape") return;
    const detail = header.current?.querySelector<HTMLDetailsElement>("details[data-menu][open]");
    if (detail) { detail.open = false; detail.querySelector("summary")?.focus(); }
    else if (open) { close(); menuButton.current?.focus(); }
  }}>
    <span className={styles.scrim} aria-hidden="true"/>
    <span className={forge.headerSurface} aria-hidden="true"/>
    <Link className={forge.wordmark} href="/" aria-label="Citryn home">citryn</Link>
    <span ref={backdrop} className={styles.backdrop} data-menu-backdrop="" data-open="false" aria-hidden="true"/>
    <span ref={pill} className={styles.pill} data-visible="false" aria-hidden="true"/>
    <nav ref={nav} id="main-navigation" aria-label="Main navigation" className={`${styles.nav} ${open ? styles.open : ""}`} data-direction="none" onPointerLeave={leave}>
      {navigation.map((menu, i) => <details data-menu name="citryn-navigation" className={styles.menu} key={menu.title} onToggle={sync} onPointerEnter={() => enter(i)}>
        <summary onClick={event => clickSummary(event, i)} onPointerEnter={event => { if (!canHover()) return; hoverSummary.current = event.currentTarget; movePill(event.currentTarget); }}>
          <span>{menu.title}</span><CaretDownIcon size={11} weight="bold" aria-hidden="true"/>
        </summary>
        <MenuPanel menu={menu} index={i} currentPath={currentPath} onNavigate={close}/>
      </details>)}
      <div className={styles.mobileActions}>
        <ActionLink href="/get-started/" onClick={close}>Find your fit</ActionLink>
        <TextLink href={login} onClick={close}>Log in to ONYX</TextLink>
      </div>
    </nav>
    <div className={forge.tools}>
      <TextLink className={styles.login} href={login}>Log in to ONYX</TextLink>
      <ThemeToggle/>
      <ActionLink className={styles.cta} href="/get-started/">Find your fit</ActionLink>
      <button ref={menuButton} className={`${forge.iconButton} ${styles.toggle}`} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="main-navigation" onClick={() => { if (open) close(); else setOpen(true); }}>{open ? <XIcon size={22}/> : <ListIcon size={22}/>}</button>
    </div>
  </header></>;
}

function MenuPanel({ menu, index, currentPath, onNavigate }: { menu: NavMenu; index: number; currentPath: string; onNavigate: () => void }) {
  let order = 0;
  return <div className={styles.panel} data-panel="">
    <div className={styles.panelInner}>
      <div className={styles.groups}>
        {menu.groups.map((group, g) => <div className={styles.group} data-span={group.span} data-layout={group.layout ?? "list"} key={group.label}>
          <p className={styles.groupLabel} id={`nav-${index}-${g}`}>{group.label}</p>
          <ul className={styles.items} aria-labelledby={`nav-${index}-${g}`}>
            {group.links.map(link => <li key={link.title}><MenuItem link={link} order={order++} current={currentPath === link.href} onNavigate={onNavigate}/></li>)}
          </ul>
        </div>)}
      </div>
      <a className={`${styles.feature} ${forge.chrome}`} href={menu.featured.href} onClick={onNavigate} aria-current={currentPath === menu.featured.href ? "page" : undefined}>
        <NavArt art={menu.featured.art}/>
        <span className={styles.featureBody}>
          <small>{menu.featured.eyebrow}</small>
          <strong>{menu.featured.title}</strong>
          <span>{menu.featured.detail}</span>
          <span className={styles.featureCta}>{menu.featured.cta}<ArrowRightIcon size={14} weight="bold" aria-hidden="true"/></span>
        </span>
      </a>
      <div className={styles.panelFooter}>
        <p>{menu.tagline}</p>
        <ul>{menu.footer.map(link => <li key={link.href}><a href={link.href} onClick={onNavigate}>{link.title}<ArrowUpRightIcon size={13} weight="bold" aria-hidden="true"/></a></li>)}</ul>
      </div>
    </div>
  </div>;
}

function MenuItem({ link, order, current, onNavigate }: { link: NavLink; order: number; current: boolean; onNavigate: () => void }) {
  const Glyph = glyphs[link.icon];
  return <a className={styles.item} href={link.href} data-tone={link.tone} aria-current={current ? "page" : undefined} onClick={onNavigate} style={{ "--i": order } as CSSProperties}>
    <span className={styles.glyph} aria-hidden="true"><Glyph size={20} weight="duotone"/></span>
    <span className={styles.itemText}>
      <strong>{link.title}{link.badge && <em className={styles.badge}>{link.badge}</em>}</strong>
      <span>{link.detail}</span>
      {link.points && <span className={styles.points}>{link.points.map(point => <span key={point}><CheckIcon size={13} weight="bold" aria-hidden="true"/>{point}</span>)}</span>}
    </span>
    <ArrowRightIcon className={styles.itemArrow} size={14} weight="bold" aria-hidden="true"/>
  </a>;
}
