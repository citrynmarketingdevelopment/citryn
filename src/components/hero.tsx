import { heroLead, heroPhrases } from "@/content/home";
import { GraphicDesignField } from "./graphic-design-field";
import { HeroHeadline } from "./hero-headline";
import { ActionLink } from "./ui";
import styles from "./home.module.css";

export function Hero() {
  return <section id="top" className={styles.hero} aria-labelledby="hero-heading">
    <div className={styles.fieldFallback} aria-hidden="true"/><GraphicDesignField/><div className={styles.fieldShade} aria-hidden="true"/>
    <div className={styles.shell}>
      <div className={styles.heroCopy}>
        <p className={styles.eyebrow}>Citryn / Software & managed services</p>
        <HeroHeadline lead={heroLead} phrases={heroPhrases}/>
        <p className={styles.heroSupport}>Build your brand with our team. Run your business with ONYX. Choose the support that fits.</p>
        <div className={styles.heroActions}>
          <div className={styles.heroAction}>
            <ActionLink href="/get-started/?intent=consultation" aria-describedby="citryn-path-description">Work with Citryn</ActionLink>
            <p id="citryn-path-description">Managed by our team</p>
          </div>
          <div className={styles.heroAction}>
            <ActionLink href="/onyx/" variant="secondary" aria-describedby="onyx-path-description">Explore ONYX</ActionLink>
            <p id="onyx-path-description">Software for yours</p>
          </div>
        </div>
      </div>
    </div>
  </section>;
}
