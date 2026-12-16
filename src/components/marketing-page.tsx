import { Header } from "./header";
import { Footer, Closing } from "./sections";
import { GraphicDesignField } from "./graphic-design-field";
import { ServiceStudy } from "./service-study";
import { ActionLink, TextLink, Reveal, TiltCard, HighlightSurface, PreviewIndex } from "./ui";
import { getMarketingPage } from "@/content/marketing";
import { designProcess } from "@/content/graphic-design";
import { contactUrl } from "@/content/home";
import forge from "./home.module.css";
import gd from "./graphic-design.module.css";
import styles from "./marketing.module.css";

export function MarketingPage({ slug }: { slug: string }) {
  const page = getMarketingPage(slug);
  const [hero, index, statement, editorial] = page.sections;
  const heroTexts = hero.texts.filter(t => t.parent === "Centered proposition");
  const heading = heroTexts.find(t => t.size === 88)!.text;
  const indexTexts = index.texts.filter(t => t.parent === "Header");
  const rowTitles = index.texts.filter(t => t.size === 34);
  const descriptions = index.texts.filter(t => t.size === 16);
  const article = editorial.texts.filter(t => t.parent === "Text column");
  const extras = page.sections.slice(4, -3);
  const consultation = `${contactUrl}?intent=consultation&interest=${slug}`;
  return <><a className="skip-link" href="#main">Skip to content</a><Header currentPath={`/${slug}/`}/><main id="main" className={`${gd.page} ${styles.page}`}>
    <section id="top" className={`${gd.hero} ${styles.hero}`} aria-labelledby="service-heading"><div className={forge.fieldFallback} aria-hidden="true"/><GraphicDesignField/><div className={forge.fieldShade} aria-hidden="true"/>
      <div className={`${forge.shell} ${gd.heroCopy}`}><p className={forge.eyebrow}>{heroTexts.find(t=>t.size===12)?.text}</p><h1 id="service-heading">{heading.split("\n").map((line,i)=><span key={line}>{i>0&&<br/>}{line}</span>)}</h1><p className={gd.lead}>{heroTexts.find(t=>t.size===20)?.text}</p><div className={gd.actions}><ActionLink href={consultation}>Request a Consultation</ActionLink><TextLink href="#service-details">{page.browse}</TextLink></div></div>
      <div className={`${gd.printFan} ${styles.fan}`} aria-hidden="true">{[0,1,2].map(i=><TiltCard key={i} className={gd.print} surfaceClassName={`${gd.printSurface} ${forge.chrome}`} pressFeedback><ServiceStudy kind={page.kind} variant={i} compact/></TiltCard>)}</div>
    </section>
    <Reveal><section id="service-details" className={`${forge.shell} ${gd.section}`} aria-labelledby="details-heading"><p className={forge.eyebrow}>{indexTexts.find(t=>t.size===12)?.text}</p><h2 id="details-heading" className={gd.indexTitle}>{indexTexts.find(t=>t.size===56)?.text}</h2>{indexTexts.find(t=>t.size===17)&&<p className={styles.indexIntro}>{indexTexts.find(t=>t.size===17)?.text}</p>}<PreviewIndex id={slug} note={page.note} initialIndex={page.selected} items={rowTitles.map((t,i)=>({title:t.text,description:descriptions[i]?.text,alt:page.note,content:<ServiceStudy kind={page.kind} variant={i} title={t.text}/>}))}/></section></Reveal>
    <Reveal><section className={styles.statement} aria-label="Our perspective"><div className={forge.shell}>{statement.texts.map((t,i)=><span key={i} className={i%2===0?styles.accent:""}>{t.text} </span>)}</div></section></Reveal>
    <Reveal><section className={`${forge.shell} ${gd.branding} ${styles.editorial}`} aria-labelledby="editorial-heading"><figure>{page.kind === "reviews" ? <HighlightSurface className={`${styles.quote} ${forge.chrome}`}><p className={styles.stars}>★★★★★</p><h3>Every review gets a response, good or bad.</h3><p>How Citryn protects your reputation</p></HighlightSurface> : <ServiceStudy kind={page.kind === "seo" ? "map" : page.kind} variant={3}/>}<figcaption>{page.kind === "seo" ? "Decorative map concept with a sample listing." : page.note}</figcaption></figure><div><p className={forge.eyebrow}>{article.find(t=>t.size===12)?.text}</p><h2 id="editorial-heading">{article.find(t=>t.size===64)?.text}</h2>{article.filter(t=>[28,19,17].includes(t.size)).map((t,i)=><p key={i} className={t.size===28?gd.goldLead:i>1?gd.muted:""}>{t.text}</p>)}<ActionLink href={consultation} className={styles.articleAction}>Request a Consultation</ActionLink></div></section></Reveal>
    {extras.map(section=>{
      if(section.name.includes("questions")) { const questions=section.texts.filter(t=>t.size===26), answers=section.texts.filter(t=>t.size===18&&t.parent.startsWith("Question /")); return <Reveal key={section.id}><section className={`${forge.shell} ${styles.faq}`} aria-labelledby="seo-questions"><h2 id="seo-questions">Questions about SEO.</h2><div className={forge.faq}>{questions.map((q,i)=><details key={q.text} open={i===0}><summary>{q.text}<span aria-hidden="true">+</span></summary><p>{answers[i]?.text}</p></details>)}</div></section></Reveal>; }
      if(section.name.includes("Instagram")) return <Reveal key={section.id}><section className={`${forge.shell} ${styles.instagram}`}><h2>View Our Designs</h2><p>See work from @citrynmarketing on Instagram.</p><div className={styles.feed}>{[0,1,2].map(i=><TiltCard key={i} surfaceClassName={styles.feedTile}><ServiceStudy kind="social" variant={i}/></TiltCard>)}</div><p className={styles.caption}>Illustrative feed concept using design studies, not client work.</p><ActionLink href="https://www.instagram.com/citrynmarketing/">View Our Designs on Instagram</ActionLink></section></Reveal>;
      if(section.name.includes("typographic")) return <Reveal key={section.id}><section className={`${forge.shell} ${gd.principles}`}><div className={gd.principlesIntro}><h2>SEO Campaigns.</h2><p>{section.texts.find(t=>t.size===18)?.text}</p></div><ul>{section.texts.filter(t=>t.size===84&&t.text!=="\\").map((t,i)=><li key={i}>{t.text}<span aria-hidden="true"> \</span></li>)}</ul></section></Reveal>;
      const parents=[...new Set(section.texts.filter(t=>t.size===52).map(t=>t.parent))];
      return <Reveal key={section.id}><section className={`${forge.shell} ${styles.extraSection}`}><div className={`${styles.glassBand} ${parents.length===1?styles.single:""}`}>{parents.map((parent,i)=>{const copy=section.texts.filter(t=>t.parent===parent); const solution=parent.includes("Solution");return <HighlightSurface key={parent} className={`${styles.glassCard} ${forge.chrome}`}><p className={forge.eyebrow}>{copy.find(t=>t.size===12)?.text}</p><h2>{copy.find(t=>t.size===52)?.text}</h2><p>{solution ? "Each client and campaign is unique. We shape content, creative, and A/B testing around your business, then review the work and refine the approach as digital platforms evolve." : copy.find(t=>t.size===17)?.text}</p>{section.texts.filter(t=>t.parent.startsWith("Chip /")&&i===parents.length-1).length>0&&<ul className={styles.chips}>{section.texts.filter(t=>t.parent.startsWith("Chip /")).map(t=><li key={t.text}>{t.text}</li>)}</ul>}</HighlightSurface>;})}</div></section></Reveal>;
    })}
    <section className={gd.process} aria-labelledby="process-heading"><div className={`${forge.shell} ${gd.processGrid}`}><div className={gd.processHeading}><p className={forge.eyebrow}>How we work</p><h2 id="process-heading">Our Process</h2><p>Four steps from the first meeting to ongoing growth.</p></div><ol>{designProcess.map((step,i)=><li key={step.title}><span>{String(i+1).padStart(2,"0")}</span><h3>{step.title}</h3><p>{step.detail}</p></li>)}</ol></div></section><Reveal><Closing/></Reveal>
  </main><Footer homePrefix="/"/></>;
}
