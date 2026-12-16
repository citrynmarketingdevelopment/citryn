import type { Metadata } from "next";
import { MarketingShell } from "@/components/marketing-shell";
import { Qualifier } from "@/components/qualifier";
import { deliveryConfig } from "@/lib/consultation";
import { needs, emptyQualification, type NeedId } from "@/lib/qualification";
import forge from "@/components/home.module.css";
import styles from "@/components/launch.module.css";
export const metadata: Metadata = { title: "Find your fit | Citryn & ONYX", description: "Find the right fit for your business: ONYX software your team manages or a custom plan managed by Citryn.", alternates: { canonical: "/get-started/" }, robots: { index: false, follow: true } };
export default async function GetStarted({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = await searchParams;
  const interest = typeof query.interest === "string" ? query.interest : "";
  const map: Record<string, NeedId> = { "graphic-design": "branding", "website-design": "website", "social-media": "social", "seo": "seo", "reputation-management": "reputation", "custom-marketing": "campaigns" };
  const selected = (typeof query.apps === "string" ? query.apps.split(",") : []).filter((id): id is NeedId => needs.some(need => need.id === id && need.kind === "software"));
  if (map[interest]) selected.push(map[interest]);
  const intent = interest === "onyx" ? "onyx" : query.intent === "quote" ? "quote" : query.intent === "consultation" ? "consultation" : "fit";
  return <MarketingShell closing={false} path="/get-started/" eyebrow="Find your fit" title="A few questions. A clearer next step." description="Tell us what you need and who will manage the work. We’ll help you explore ONYX or a custom Citryn plan."><section className={`${forge.shell} ${styles.section}`}><noscript><p>Turn on JavaScript to use the fit assessment, or <a href="https://citryn.com/contact-us/">contact Citryn directly</a>.</p></noscript><Qualifier initial={{ ...emptyQualification, needs: [...new Set(selected)], engagement: intent === "quote" ? "project" : "ongoing" }} entryIntent={intent} deliveryEnabled={!!deliveryConfig()}/></section></MarketingShell>;
}
