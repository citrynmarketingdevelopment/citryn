import type { ReactNode } from "react";
import { Header } from "./header";
import { Footer, Closing } from "./sections";
import { GraphicDesignField } from "./graphic-design-field";
import { ActionLink, TextLink, HighlightSurface, Reveal } from "./ui";
import { apps, solutions, onyxStatus } from "@/content/site";
import forge from "./home.module.css";
import s from "./launch.module.css";

export function MarketingShell({ path, eyebrow, title, description, children, actions, product = false, closing = true }: { path: string; eyebrow: string; title: string; description: string; children: ReactNode; actions?: ReactNode; product?: boolean; closing?: boolean }) {
  return <><a className="skip-link" href="#main">Skip to content</a><Header currentPath={path}/><main id="main">
    <section className={s.hero} aria-labelledby="page-title"><div className={forge.fieldFallback} aria-hidden="true"/><GraphicDesignField/><div className={forge.fieldShade} aria-hidden="true"/><div className={forge.shell}><div className={s.heroContent}><p className={forge.eyebrow}>{eyebrow}</p><h1 id="page-title">{title}</h1><p className={s.lead}>{description}</p>{actions && <div className={s.actions}>{actions}</div>}</div></div></section>
    {product && <div className={s.subnavBar}><nav className={s.subnav} aria-label="ONYX navigation"><span className={s.subnavMark} aria-hidden="true">ONYX</span>{[{ href: "/onyx/", name: "Overview" }, ...apps.map(app => ({ href: `/onyx/${app.slug}/`, name: app.name })), { href: "/onyx/capabilities/", name: "Shared capabilities" }, { href: "/onyx/pricing/", name: "Pricing" }].map(link => <a href={link.href} key={link.href} aria-current={link.href === path ? "page" : undefined}>{link.name}</a>)}</nav></div>}
    {children}{closing && <Reveal><Closing/></Reveal>}
  </main><Reveal><Footer homePrefix="/"/></Reveal></>;
}
export function ProductStatus() { return <p className={s.note}>{onyxStatus} <TextLink href="/learn/product-updates/">See product updates</TextLink>.</p>; }
export function TwoPaths() { return <div className={`${s.grid2} ${s.paths}`}>
  <HighlightSurface className={`${s.card} ${forge.chrome}`}><p className={forge.eyebrow}>01 / ONYX by Citryn</p><h2>Run it with your team.</h2><p>Choose your apps. Put your team in control. Modular software for booking, payments, and customer marketing.</p><div className={s.actions}><ActionLink href="/onyx/" variant="secondary">Explore ONYX</ActionLink></div></HighlightSurface>
  <HighlightSurface className={`${s.card} ${forge.chrome}`}><p className={forge.eyebrow}>02 / Citryn managed services</p><h2>Have Citryn manage it.</h2><p>Bring us your goals. We’ll plan and manage the agreed marketing work, with a custom scope built around your business.</p><div className={s.actions}><ActionLink href="/services/managed-plans/" variant="secondary">Explore Citryn plans</ActionLink></div></HighlightSurface>
  </div>; }
export function SolutionsIndex() { return <Reveal><section className={`${forge.shell} ${s.section}`} aria-labelledby="solutions-title"><p className={forge.eyebrow}>Start with your goal</p><h2 id="solutions-title">What would you like<br/>to move forward?</h2><div className={s.index}>{solutions.map((item, i) => <TextLink href={`/solutions/${item.slug}/`} key={item.slug}><span className={s.number}>0{i + 1}</span><h3>{item.title}</h3><p>{item.description}</p><span aria-hidden="true">↗</span></TextLink>)}</div></section></Reveal>; }
export function OfferComparison() { return <Reveal><section className={`${forge.shell} ${s.section}`} aria-labelledby="comparison-title"><p className={forge.eyebrow}>Two ways to work</p><h2 id="comparison-title">The difference is who<br/>does the work.</h2><div className={s.tableWrap} role="region" aria-label="Software and managed services comparison" tabIndex={0}><table className={s.table}><thead><tr><th scope="col">Your choice</th><th scope="col">ONYX by Citryn</th><th scope="col">Citryn managed services</th></tr></thead><tbody>{[
    ["What you buy", "The software apps you select", "A custom plan delivered by Citryn"], ["Who manages it", "You and your team", "Citryn handles the agreed work"], ["How you pay", "Selected apps on one monthly bill", "An individually scoped proposal"], ["ONYX access", "Your selected apps", "Included only as specified in your proposal"],
  ].map(row => <tr key={row[0]}><th scope="row">{row[0]}</th><td>{row[1]}</td><td>{row[2]}</td></tr>)}</tbody></table></div><div className={s.actions}><TextLink href="/onyx/pricing/">Explore ONYX apps and pricing</TextLink><TextLink href="/get-started/?intent=consultation">Request a consultation</TextLink></div></section></Reveal>; }
