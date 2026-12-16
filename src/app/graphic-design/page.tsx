import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/header";
import { Closing, Footer } from "@/components/sections";
import { ActionLink, TextLink, TiltCard, HighlightSurface, Reveal } from "@/components/ui";
import { GraphicDesignField } from "@/components/graphic-design-field";
import { GraphicDesignIndex } from "@/components/graphic-design-index";
import { contactUrl } from "@/content/home";
import { designProcess, studyImage, studyNote } from "@/content/graphic-design";
import shared from "@/components/home.module.css";
import styles from "@/components/graphic-design.module.css";

export const metadata: Metadata = {
  title: "Graphic Design in Bakersfield, CA | Citryn Marketing",
  description: "Logos, business cards, brochures, apparel, and campaign creative. Explore graphic design and content development with Citryn in Bakersfield, CA.",
};

export default function GraphicDesignPage() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a><Header graphicDesign/>
    <main id="main" className={styles.page}>
      <section id="top" className={styles.hero} aria-labelledby="design-heading">
        <div className={shared.fieldFallback} aria-hidden="true"/><GraphicDesignField/><div className={shared.fieldShade} aria-hidden="true"/>
        <div className={`${shared.shell} ${styles.heroCopy}`}>
          <p className={shared.eyebrow}>Graphic Design &amp; Content Development</p>
          <h1 id="design-heading">Graphic Designer<br/>in Bakersfield, CA</h1>
          <p className={styles.lead}>Logos, business cards, brochures, apparel, billboards, video backdrops, and more.</p>
          <div className={styles.actions}><ActionLink href={`${contactUrl}?intent=consultation&interest=graphic-design`}>Request a Consultation</ActionLink><TextLink href="#what-we-design">Browse What We Design</TextLink></div>
        </div>
        <div className={styles.printFan} aria-hidden="true">{["identity-kit", "print-detail", "campaign-display"].map((name, i) => <TiltCard key={name} className={styles.print} surfaceClassName={`${styles.printSurface} ${shared.chrome}`} pressFeedback><Image src={studyImage(name)} alt="" fill sizes="(max-width: 768px) 60vw, 32vw" preload={i === 1}/></TiltCard>)}</div>
      </section>
      <Reveal><section id="what-we-design" className={`${shared.shell} ${styles.section}`} aria-labelledby="deliverables-heading">
        <p className={shared.eyebrow}>What we design</p><h2 id="deliverables-heading" className={styles.indexTitle}>Graphic Design &amp;<br/>Content Development</h2><GraphicDesignIndex/>
      </section></Reveal>
      <Reveal><section className={`${shared.shell} ${styles.branding}`} aria-labelledby="branding-heading">
        <figure><Image src={studyImage("identity-kit")} alt="FORM identity study: coordinated stationery, a poster, and an open booklet" width={720} height={840} sizes="(max-width: 768px) 90vw, 45vw"/><figcaption>{studyNote}</figcaption></figure>
        <div><p className={shared.eyebrow}>Logo design in Bakersfield, CA</p><h2 id="branding-heading">Branding to the<br/>Next Level!</h2><p className={styles.goldLead}>Graphic designers blend art and business.</p>
          <p>Graphic design is one way for firms to interact with their clients. It is possible to utilize design to market and sell goods, spread a message, or create a distinctive brand identity. The creative process is influenced by business objectives.</p>
          <p className={styles.muted}>Graphic design employs visuals to communicate particular ideas or concepts. These pictures could be as simple as a business logo or as complex as website designs. To address a visual communication problem, the designer must first establish the problem, collect and examine information about it, and then come up with alternative solutions.</p>
        </div>
      </section></Reveal>
      <Reveal><section className={`${shared.shell} ${styles.kitSection}`} aria-labelledby="kit-heading"><figure>
        <div className={styles.kitPhoto}><Image src={studyImage("print-detail")} alt="Textured typography and black FORM cards in a yellow, charcoal, and paper palette" fill sizes="90vw"/>
          <HighlightSurface className={`${styles.kitCard} ${shared.chrome}`}><p className={shared.eyebrow}>Graphic design company in Bakersfield, CA</p><h2 id="kit-heading">Full Design Studio.</h2><p>When hiring Citryn’s design team to create your next logo, brochure, flyer, banner, or any other collateral, you will receive a thorough brand kit that is designed specifically for your business.</p><p>These visual components consist of:</p><ul>{["Color", "Space", "Texture", "Line", "Shape", "Size", "Form"].map(x => <li key={x}>{x}</li>)}</ul></HighlightSurface>
        </div><figcaption>{studyNote}</figcaption>
      </figure></section></Reveal>
      <Reveal><section className={`${shared.shell} ${styles.principles}`} aria-labelledby="principles-heading"><div className={styles.principlesIntro}><h2 id="principles-heading">Concepts Citryn uses<br/>for Graphic Design.</h2><p>The concepts of design are essentially a collection of rules that help a design achieve good composition. They shape the structure and balance of the final product.</p></div><ul>{["Emphasis", "Proportion", "Rhythm", "Contrast", "Movement", "Balance"].map((x, i) => <li key={x}>{x}{i < 5 && <span aria-hidden="true"> \</span>}</li>)}</ul></section></Reveal>
      <section id="design-process" className={styles.process} aria-labelledby="process-heading"><div className={`${shared.shell} ${styles.processGrid}`}><div className={styles.processHeading}><p className={shared.eyebrow}>How we work</p><h2 id="process-heading">Our Process</h2><p>Four steps from the first meeting to ongoing growth.</p></div><ol>{designProcess.map((step, i) => <li key={step.title}><span>{String(i + 1).padStart(2, "0")}</span><h3>{step.title}</h3><p>{step.detail}</p></li>)}</ol></div></section>
      <Reveal><Closing/></Reveal>
    </main><Footer homePrefix="/"/>
  </>;
}
