"use client";
import { useState, useSyncExternalStore } from "react";
import { apps, approvedOffers, onyxAccess, type AppId } from "@/content/site";
import { ActionLink, TextLink } from "./ui";
import s from "./qualifier.module.css";
import layout from "./launch.module.css";

function subscribe(listener: () => void) { window.addEventListener("popstate", listener); return () => window.removeEventListener("popstate", listener); }
export function usePublicSearch() { return useSyncExternalStore(subscribe, () => window.location.search, () => ""); }
export function AppSelector() {
  const search = usePublicSearch();
  const fromQuery = new URLSearchParams(search).get("apps")?.split(",") || [];
  const [choices, setChoices] = useState<Partial<Record<AppId, boolean>>>({});
  const selected = apps.filter(app => choices[app.id] ?? fromQuery.includes(app.id));
  const canSignup = onyxAccess.available && !!onyxAccess.signup;
  return <div className={s.selector}>
    <fieldset className={s.fieldset}><legend>Build your app combination</legend><p className={s.help}>Choose one app or combine several. Your team manages the work.</p><div className={layout.grid2}>{apps.map(app => {
      const offer = approvedOffers[app.id];
      return <label className={s.option} key={app.id}><input type="checkbox" checked={selected.some(item => item.id === app.id)} onChange={event => setChoices(previous => ({ ...previous, [app.id]: event.target.checked }))}/><span><strong>{app.name}</strong><span>{app.description}</span>{offer ? <><b>{offer.displayPrice} · {offer.basis}</b><span>{offer.allowances}</span><span>{offer.additionalCharges}</span></> : <span>Pricing to be announced</span>}</span></label>;
    })}</div></fieldset>
    <div className={s.summary} aria-live="polite"><h3>{selected.length ? "Your app combination" : "Start with the apps you need"}</h3><p>{selected.length ? selected.map(app => app.name).join(" + ") : "No apps selected yet."}</p><p>{selected.length > 0 && selected.every(app => approvedOffers[app.id]) ? "Review the rates and allowances above. Your final subscription is confirmed in ONYX." : "Published rates and allowances are required before we can show a subscription estimate."} App selection here does not create an account or a purchase.</p></div>
    <div className={layout.actions}>{canSignup ? <ActionLink href={onyxAccess.signup} data-analytics="signup_exit">Continue to ONYX signup</ActionLink> : <ActionLink href={`/get-started/?intent=consultation&interest=onyx${selected.length ? `&apps=${selected.map(app => app.id).join(",")}` : ""}`}>Ask about these apps</ActionLink>}<TextLink href="/services/managed-plans/">Prefer Citryn to manage your marketing?</TextLink></div>
  </div>;
}
