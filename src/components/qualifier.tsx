"use client";
import { useRef, useState, type FormEvent } from "react";
import { apps, legacyContactUrl, managedMinimumLabel, privacyUrl } from "@/content/site";
import { needs, recommend, type Qualification } from "@/lib/qualification";
import { track } from "@/lib/analytics";
import { ActionButton, ActionLink, TextLink } from "./ui";
import s from "./qualifier.module.css";

type Intent = "fit" | "consultation" | "quote" | "onyx";
export function Qualifier({ initial, entryIntent, deliveryEnabled }: { initial: Qualification; entryIntent: Intent; deliveryEnabled: boolean }) {
  const [answers, setAnswers] = useState(initial);
  const [step, setStep] = useState(entryIntent === "fit" ? 0 : 3);
  const [contactOpen, setContactOpen] = useState(entryIntent !== "fit");
  const [status, setStatus] = useState<"idle" | "sending" | "accepted" | "error">("idle");
  const [error, setError] = useState("");
  const [budgetKnown, setBudgetKnown] = useState(true);
  const [budgetText, setBudgetText] = useState("");
  const title = useRef<HTMLHeadingElement>(null);
  const busy = useRef(false);
  const attempt = useRef<{ fingerprint: string; id: string } | null>(null);
  const [contact, setContact] = useState({ name: "", email: "", business: "", phone: "", website: "", brief: "" });
  const result = recommend(answers);
  function move(next: number) { setError(""); setStep(next); requestAnimationFrame(() => { title.current?.focus(); title.current?.scrollIntoView({ block: "nearest", behavior: "instant" }); }); }
  function next(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step === 0 && !answers.needs.length) { setError("Choose at least one need, or select Help deciding."); return; }
    if (step === 2 && budgetKnown && (!budgetText.trim() || !Number.isFinite(Number(budgetText)) || Number(budgetText) < 0)) { setError("Enter a budget of zero or more, or choose Not sure yet."); return; }
    if (step === 0) track("fit_started");
    if (step === 2) { track("fit_recommended", result.kind); setContactOpen(false); }
    move(step + 1);
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current || status === "accepted" || !deliveryEnabled) return;
    busy.current = true; setStatus("sending"); setError("");
    let source = "/get-started/";
    try { const referrer = new URL(document.referrer); if (referrer.origin === location.origin) source = referrer.pathname; } catch { /* Direct visit. */ }
    const form = new FormData(event.currentTarget);
    const body = { contact, qualification: answers, source, entryIntent, companyWebsite: form.get("companyWebsite") || "" };
    const fingerprint = JSON.stringify(body);
    if (!attempt.current || attempt.current.fingerprint !== fingerprint) attempt.current = { fingerprint, id: crypto.randomUUID() };
    try {
      const response = await fetch("/api/consultation", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...body, requestId: attempt.current.id }), signal: AbortSignal.timeout(15000) });
      const data = await response.json();
      if (!response.ok || data.accepted !== true || data.requestId !== attempt.current.id) throw new Error(data.error || "We could not confirm receipt. Please retry this request.");
      setStatus("accepted"); track("consultation_accepted", result.kind);
    } catch (caught) { setStatus("error"); setError(caught instanceof Error && caught.name !== "TimeoutError" ? caught.message : "We could not confirm receipt. Your answers are retained. Retry to check or deliver the same request without a duplicate."); }
    finally { busy.current = false; }
  }
  const softwareHref = `/onyx/pricing/${result.apps.length ? `?apps=${result.apps.join(",")}` : ""}`;
  return <div className={s.layout}><div className={s.form}>
    <ol className={s.progress} aria-label="Your progress">{["Your needs", "Your team", "Your budget", "Your fit"].map((label, index) => <li key={label} aria-current={step === index ? "step" : undefined}>{index + 1}. {label}</li>)}</ol>
    {step < 3 ? <form onSubmit={next}>
      <h2 className={s.heading} ref={title} tabIndex={-1}>{["What do you need help with?", "Who will manage the work?", "What budget are you considering?"][step]}</h2>
      {error && <p className={s.error} role="alert">{error}</p>}
      {step === 0 && <><fieldset className={s.fieldset}><legend>Select what fits</legend><div className={s.options}>{needs.map(need => <label className={s.option} key={need.id}><input type="checkbox" checked={answers.needs.includes(need.id)} onChange={event => setAnswers(previous => ({ ...previous, needs: event.target.checked ? [...previous.needs, need.id] : previous.needs.filter(id => id !== need.id) }))}/><span>{need.label}</span></label>)}</div></fieldset><fieldset className={s.fieldset}><legend>What kind of help?</legend>{[["ongoing", "Ongoing tools or support"], ["project", "A one-time project"], ["unsure", "Not sure yet"]].map(([value, label]) => <label className={s.check} key={value}><input type="radio" name="engagement" value={value} checked={answers.engagement === value} onChange={() => setAnswers(previous => ({ ...previous, engagement: value as Qualification["engagement"] }))}/>{label}</label>)}</fieldset></>}
      {step === 1 && <fieldset className={s.fieldset}><legend>Choose who will own the day-to-day work</legend>{[["team", "My team", "We want software and will manage the work ourselves."], ["citryn", "Citryn", "We want a team to plan and manage the agreed marketing work."], ["unsure", "Not sure yet", "Help us understand the options."]].map(([value, label, detail]) => <label className={s.option} key={value} style={{ marginBottom: 12 }}><input type="radio" name="ownership" checked={answers.ownership === value} onChange={() => setAnswers(previous => ({ ...previous, ownership: value as Qualification["ownership"], willingToManage: false }))}/><span><strong>{label}</strong><span>{detail}</span></span></label>)}{answers.ownership === "citryn" && <label className={s.check}><input type="checkbox" checked={answers.willingToManage} onChange={event => setAnswers(previous => ({ ...previous, willingToManage: event.target.checked }))}/>If managed services don’t fit our budget, our team could manage the software.</label>}</fieldset>}
      {step === 2 && <><p className={s.help}>{answers.engagement === "project" ? "For a one-time project, share your total project budget. The monthly managed-plan threshold does not apply." : answers.ownership === "team" ? "Share your monthly software budget. We won’t treat this as an ONYX price quote; actual costs depend on apps, locations, and usage." : `For ongoing Citryn management, share your monthly management budget excluding advertising spend. Our fit assessment uses ${managedMinimumLabel}/month or more; your actual plan is quoted to scope.`}</p><label className={s.check}><input type="checkbox" checked={!budgetKnown} onChange={event => { const known = !event.target.checked; setBudgetKnown(known); setAnswers(previous => ({ ...previous, budget: known && budgetText ? Number(budgetText) : null })); }}/>Not sure yet</label>{budgetKnown && <label className={s.field}>{answers.engagement === "project" ? "Project budget (USD)" : "Monthly budget (USD)"}<input type="number" min="0" max="100000000" step="1" required value={budgetText} onChange={event => { setBudgetText(event.target.value); setAnswers(previous => ({ ...previous, budget: event.target.value === "" ? null : Number(event.target.value) })); }}/></label>}</>}
      <div className={s.controls}>{step > 0 && <ActionButton onClick={() => move(step - 1)}>Back</ActionButton>}<ActionButton type="submit" variant="primary">{step === 2 ? "See my recommendation" : "Continue"}</ActionButton></div>
    </form> : <div className={s.result}>
      <h2 ref={title} tabIndex={-1} className={s.heading}>{entryIntent !== "fit" && answers.needs.length === 0 ? "Tell us what you have in mind." : result.title}</h2>
      <p>{entryIntent !== "fit" && answers.needs.length === 0 ? "Share your goals below. Our team will review your request and help arrange a conversation about the right scope." : result.reason}</p>
      {answers.needs.length > 0 && <div className={s.summary}><h3>Your selected needs</h3><ul>{needs.filter(need => answers.needs.includes(need.id)).map(need => <li key={need.id}>{need.label}</li>)}</ul>{result.apps.length > 0 && <p>Apps to explore: {apps.filter(app => result.apps.includes(app.id)).map(app => app.name).join(", ")}.</p>}{answers.needs.includes("memberships") && <p>Customer memberships require qualifying Booking or POS capabilities. Choose the app that fits your booking or checkout workflow.</p>}{answers.needs.includes("teams") && <p>Teams, locations, and customer profiles support the apps you select; they are not a separate app purchase.</p>}</div>}
      {status !== "accepted" && <div className={s.controls}>{result.kind === "onyx" ? <><ActionLink href={softwareHref}>Explore your ONYX apps</ActionLink><ActionButton onClick={() => setContactOpen(true)}>Prefer Citryn to manage the work?</ActionButton></> : <><ActionButton variant="primary" onClick={() => setContactOpen(true)}>Request a consultation</ActionButton><TextLink href={softwareHref}>Explore ONYX instead</TextLink></>}<ActionButton disabled={status === "sending"} onClick={() => move(0)}>Review my answers</ActionButton></div>}
      {status === "accepted" ? <div className={s.success} role="status"><h3>Your request has been received.</h3><p>Citryn will review your goals and contact you to arrange a consultation. An appointment has not been booked.</p></div> : contactOpen && <div className={s.contact}><h3>Let’s start a conversation.</h3>{!deliveryEnabled ? <><p className={s.help}>Please use our contact page to request a consultation while this new request form is being connected. Your answers remain here for reference.</p><ActionLink href={legacyContactUrl}>Contact Citryn</ActionLink></> : <form onSubmit={submit}>
        <p className={s.help}>Your answers above will accompany your request. We’ll review it and contact you to arrange a conversation.</p>
        {error && <p role="alert" className={s.error}>{error}</p>}
        <fieldset className={s.fieldset} disabled={status === "sending"}><legend className="sr-only">Contact details</legend><div className={s.contactGrid}>{([
          ["name", "Your name", "text", "name", true, 120], ["email", "Email", "email", "email", true, 254], ["business", "Business name", "text", "organization", true, 160], ["phone", "Phone (optional)", "tel", "tel", false, 60], ["website", "Website (optional)", "url", "url", false, 500],
        ] as const).map(([key, label, type, autoComplete, required, maxLength]) => <label className={s.field} key={key}>{label}<input name={key} type={type} autoComplete={autoComplete} required={required} maxLength={maxLength} value={contact[key]} onChange={event => setContact(previous => ({ ...previous, [key]: event.target.value }))}/></label>)}</div><label className={s.field}>What would you like us to know? (optional)<textarea name="brief" maxLength={4000} value={contact.brief} onChange={event => setContact(previous => ({ ...previous, brief: event.target.value }))}/></label><div className={s.honeypot} aria-hidden="true"><label>Leave this blank<input name="companyWebsite" tabIndex={-1} autoComplete="off"/></label></div></fieldset>
        <p className={s.help}>We’ll use these details to respond to your request. <a href={privacyUrl}>Privacy policy</a>.</p><ActionButton type="submit" variant="primary" disabled={status === "sending"}>{status === "sending" ? "Sending your request…" : status === "error" ? "Retry request" : "Send consultation request"}</ActionButton>
      </form>}</div>}
    </div>}
  </div><aside className={s.sidebar}><h2>Two ways to work.</h2><p><strong>ONYX by Citryn</strong><br/>Software your team manages. Choose the apps you need.</p><p><strong>Citryn managed services</strong><br/>A custom scope, managed by our team. Your proposal specifies any included ONYX access.</p><TextLink href="/onyx/pricing/">Go directly to ONYX apps</TextLink><TextLink href="/services/managed-plans/">Explore managed plans</TextLink><p>Your recommendation is a starting point. You can choose either path.</p></aside></div>;
}
