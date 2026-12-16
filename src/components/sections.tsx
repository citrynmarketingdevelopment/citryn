import { PlusIcon } from "@phosphor-icons/react/dist/ssr";
import { processSteps, questions, services } from "@/content/home";
import { legacyContactUrl, privacyUrl, smsTermsUrl } from "@/content/site";
import styles from "./home.module.css";
import { ActionLink } from "./ui/actions";
import { serviceRoutes } from "@/content/navigation";

export function Intro() {
  return <div id="about" className={`${styles.shell} ${styles.intro}`} aria-labelledby="about-title">
    <h2 id="about-title">Good ideas deserve<br/>great execution.</h2>
    <div>
      <p>A stronger identity. A website that makes sense. A campaign with a clear purpose. We help connect the pieces so your business can show up with intention.</p>
      <p>Choose ONYX for booking, payments, and customer marketing your team manages. Choose Citryn for a custom plan with our team handling the agreed strategy and execution.</p>
    </div>
  </div>;
}

export function SelectedWork() {
  return <section id="work" className={`${styles.shell} ${styles.selectedWork}`} aria-labelledby="work-title">
    <h2 id="work-title">See the work behind the strategy.</h2>
    <p className={styles.workIntro}>The business challenge. The work we delivered. The difference it made.</p>
    <div className={styles.workGrid}>
      <div className={styles.workImagePlaceholder}>
        <p>Project preview coming soon</p>
        <span>A closer look at our work is on the way.</span>
      </div>
      <div className={styles.workDetails}>
        <h3>Selected client project</h3>
        <dl>
          <div><dt>The need</dt><dd>The business challenge and where the project began.</dd></div>
          <div><dt>Citryn’s contribution</dt><dd>The strategy, creative, and digital work behind the solution.</dd></div>
          <div><dt>The outcome</dt><dd>What changed, and how the outcome was measured.</dd></div>
        </dl>
        <p className={styles.workStatus}>Case study coming soon</p>
      </div>
    </div>
    <p className={styles.workNote}>Project imagery and case-study details will be added here soon.</p>
  </section>;
}

export function Process() {
  return <section id="approach" className={`${styles.shell} ${styles.process}`} aria-labelledby="approach-title">
    <p className={styles.eyebrow}>How we work</p>
    <h2 id="approach-title" className={styles.sectionTitle}>A clear plan. A team<br className={styles.deskBreak}/> to move it forward.</h2>
    <ol className={styles.steps}>
      {processSteps.map((step, i) => <li key={step.title} className={`${styles.step} ${styles.chrome}`}>
        <span className={styles.numeral} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
        <div><h3>{step.title}</h3><p>{step.detail}</p></div>
      </li>)}
    </ol>
  </section>;
}

export function Questions() {
  return <section id="questions" className={`${styles.shell} ${styles.questions}`} aria-labelledby="questions-title">
    <div>
      <p className={styles.eyebrow}>Questions</p>
      <h2 id="questions-title" className={styles.sectionTitle}>A few things you might be wondering.</h2>
    </div>
    <div className={styles.faq}>
      {questions.map((item, i) => <details key={item.question} open={i === 0}>
        <summary>{item.question}<PlusIcon size={20} aria-hidden="true"/></summary>
        <p>{item.answer}</p>
      </details>)}
    </div>
  </section>;
}

export function Closing() {
  return <section id="contact" className={`${styles.shell} ${styles.closing}`} aria-labelledby="contact-title">
    <div className={`${styles.closingCard} ${styles.chrome}`}>
      <h2 id="contact-title">What are you<br/>ready to build?</h2>
      <p>A few questions can help you choose ONYX software or a custom Citryn plan. You can also talk directly with our team.</p>
      <div className={styles.closingActions}>
        <ActionLink href="/get-started/">Find your fit</ActionLink>
        <ActionLink variant="glass" href="/get-started/?intent=consultation">Request a consultation</ActionLink>
      </div>
    </div>
  </section>;
}

export function Footer({ homePrefix = "" }: { homePrefix?: string }) {
  const columns: [string, [string, string][]][] = [
    ["Services", [["Managed plans", "/services/managed-plans/"], ...services.map(service => [service.title, serviceRoutes[service.title] || "/services/"] as [string, string]), ["Reputation Management", "/reputation-management/"]]],
    ["ONYX by Citryn", [["Overview", "/onyx/"], ["Booking", "/onyx/booking/"], ["POS & Payments", "/onyx/pos/"], ["SMS Marketing", "/onyx/sms/"], ["Email Marketing", "/onyx/email-marketing/"], ["Apps & pricing", "/onyx/pricing/"], ["Product updates", "/learn/product-updates/"]]],
    ["Company", [["About Citryn", "/about/"], ["Solutions", "/solutions/"], ["Learn", "/learn/"], ["Find your fit", "/get-started/"], ["Request a consultation", "/get-started/?intent=consultation"], ["Contact", legacyContactUrl], ["Privacy policy", privacyUrl], ["SMS terms", smsTermsUrl]]],
  ];
  return <footer className={`${styles.shell} ${styles.footer}`}>
    <div className={styles.footerGrid}>
      <div className={styles.footerBrand}><a className={styles.wordmark} href={`${homePrefix}#top`}>citryn</a><p>Creative expertise.<br/>Practical technology.</p></div>
      {columns.map(([title, links]) => <nav key={title} aria-label={`${title} links`}><h2>{title}</h2><ul>{links.map(([label, href]) => <li key={label}><a href={href.startsWith("#") ? `${homePrefix}${href}` : href}>{label}</a></li>)}</ul></nav>)}
    </div>
    <small className={styles.copyright}>© {new Date().getFullYear()} Citryn Marketing</small>
  </footer>;
}
