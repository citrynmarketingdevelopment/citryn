import { CheckIcon, ChatCircleTextIcon, EnvelopeSimpleIcon, CalendarBlankIcon, ReceiptIcon, UsersIcon, PaperPlaneTiltIcon } from "@phosphor-icons/react/dist/ssr";

import { contactUrl } from "@/content/home";

import { citrynTeamUrl, onyxAction } from "@/content/onyx";
import { onyxStatus } from "@/content/site";
import { ActionLink } from "./ui";

import { UnifiedShowcase } from "./onyx-interactions";
import { Reveal } from "./reveal";
import { motionTokens } from "./motion-tokens";

import ui from "./home.module.css";

import s from "./onyx.module.css";



const toolIcons = [ChatCircleTextIcon, EnvelopeSimpleIcon, CalendarBlankIcon, ReceiptIcon];

function NewsletterPreview() {

  return <div className={s.emailSheet}>

    <small>YOUR BUSINESS</small><h4>Something good<br/>is on the way.</h4>

    <div className={s.liquidArt} aria-hidden="true"/>

    <p>A fresh outlook, made for your community.</p>

    <span className={s.emailButton}>Take a closer look</span>

    <small className={s.emailFooter}>Designed around real marketing tasks.</small>

  </div>;

}



export function Onyx() {

  return <section id="onyx-showcase" className={`${s.chapter} ${s.unifiedSection}`} aria-labelledby="onyx-title">

    <span id="onyx" className={s.anchor}/>

    <div className={ui.shell}>

      <p className={`${ui.eyebrow} ${s.productLabel}`}>ONYX / by Citryn</p>

      <div className={s.splitHeading}>

        <h2 id="onyx-title" className={s.title}>Your business tools.<br/>Working together.</h2>

        <p className={s.headingCopy}>Choose Booking, POS, SMS, or Email Marketing. Combine the apps your team needs in one workspace, with one monthly bill.</p>

      </div>

      <UnifiedShowcase overview={<div className={`${s.workspace} ${ui.chrome}`}>

          <div className={s.appBar}><strong>ONYX</strong><span>Interface concept · Sample content</span></div>

          <div className={s.workspaceBody}>

            <aside className={s.appSidebar} aria-hidden="true"><small>Your business</small><span className={s.activeNav}><PaperPlaneTiltIcon size={16}/>Campaigns</span><span><UsersIcon size={16}/>Contacts</span>{["SMS inbox", "Newsletters", "Booking", "POS"].map((name,i)=>{const Icon=toolIcons[i];return <span key={name}><Icon size={16}/>{name}</span>;})}</aside>

            <div className={s.workspaceMain}><h3>A little planning. A lot more presence.</h3><p>Start with your audience. Give your message a purpose.</p>

              <div className={s.draft}><div className={s.draftTitle}><h4>The weekend edit</h4><span>Draft</span></div><dl><div><dt>Audience</dt><dd>Newsletter subscribers</dd></div><div><dt>Channel</dt><dd>Email newsletter</dd></div><div><dt>Next step</dt><dd>Review and schedule</dd></div></dl></div>

              <div className={s.contextChips}><span>SMS campaigns</span><span>Newsletters</span><span>Shared contacts</span></div>

            </div><div className={s.workspacePreview}><span className={s.microLabel}>Email preview</span><NewsletterPreview/></div>

          </div>

        </div>}/>

      <div className={s.productFoot}>

        <div><p>{onyxStatus} Your Citryn proposal specifies any included software access.</p><small>Illustrative interfaces and sample content. Features and appearance may change.</small></div>

        <ActionLink href={onyxAction.href} variant="secondary">{onyxAction.label}</ActionLink>

      </div>

    </div>

  </section>;

}



const engagements = [

  { label: "A focused project", title: "Start with a project.", description: "Launch a website, refresh your brand, or build a focused campaign. We’ll agree the deliverables and a clear finish line.", benefits: ["A defined brief and deliverables", "Brand, website, or campaign production", "A clear handover and next steps"], action: "Request a Quote", href: `${contactUrl}?intent=quote` },

  { label: "Ongoing marketing support", title: "Bring in ongoing support.", description: "Bring in a team to plan, create, and manage your marketing, with priorities and a working rhythm agreed together.", benefits: ["Content, social, SEO, and campaigns", "A shared plan and agreed priorities", "Regular reviews to guide the next work"], action: "Request a Consultation", href: citrynTeamUrl },

];



export function CitrynTeam() {

  return <section id="approach" className={`${s.chapter} ${s.engagementSection}`} aria-labelledby="team-title"><div className={ui.shell}>

    <Reveal><h2 id="team-title" className={s.title}>A team to plan, create,<br/>and manage your marketing.</h2>

    <p className={s.engagementLead}>Work with Citryn on a defined project or bring us in for ongoing creative and marketing support.</p></Reveal>

    <div className={s.choices}>

      {engagements.map((item, i)=><Reveal key={item.title} delay={i * motionTokens.stagger}><article className={`${s.choice} ${s.engagementCard} ${ui.chrome}`}>

        <p className={ui.eyebrow} data-primary={i===0}>{item.label}</p><h3>{item.title}</h3><p>{item.description}</p>

        <ul>{item.benefits.map(text=><li key={text}><CheckIcon size={16} aria-hidden="true"/>{text}</li>)}</ul>

        <ActionLink href={item.href} variant={i === 0 ? "gold" : "secondary"}>{item.action}</ActionLink>

      </article></Reveal>)}

    </div>

    <p className={s.choiceReassurance}><ActionLink href="/services/managed-plans/" variant="secondary">Explore Citryn plans</ActionLink></p>

    <p className={s.choiceNote}>Your proposal outlines the services, responsibilities, and any ONYX access included in your plan.</p>

  </div></section>;

}

