"use client";



import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode, type KeyboardEvent } from "react";

import { LayoutGroup, motion, useScroll, useTransform } from "motion/react";
import { SelectionIndicator } from "./ui/selection-indicator";

import { SquaresFourIcon, CalendarBlankIcon, ChatCircleTextIcon, CheckIcon, DesktopIcon, EnvelopeSimpleIcon, ReceiptIcon, DeviceMobileIcon, UsersIcon } from "@phosphor-icons/react";

import { campaignSteps, showcaseTools } from "@/content/onyx";

import { useDragScroll } from "./use-drag-scroll";
import { usePreferences } from "./preferences";

import ui from "./home.module.css";

import s from "./onyx.module.css";



const desktopQuery = "(min-width: 1024px) and (min-height: 850px)";

function subscribeDesktop(fn: () => void) { const media = matchMedia(desktopQuery); media.addEventListener("change", fn); return () => media.removeEventListener("change", fn); }

const desktopSnapshot = () => matchMedia(desktopQuery).matches;

const serverDesktop = () => false;



function useEnhancedMotion() {

  const desktop = useSyncExternalStore(subscribeDesktop, desktopSnapshot, serverDesktop);

  const { reduced, paused } = usePreferences();

  return desktop && !reduced && !paused;

}



// Content remains visible in SSR/no-JS and when motion is paused. Motion values

// drive transforms directly; no React state updates on every scroll frame.

export function DepthReveal({ children, drift = false }: { children: ReactNode; drift?: boolean }) {

  const target = useRef<HTMLDivElement>(null);

  const active = useEnhancedMotion();

  const { scrollYProgress } = useScroll({ target, offset: ["start end", "center center"] });

  const rotateX = useTransform(scrollYProgress, [0, 1], [10, 0]);

  const scale = useTransform(scrollYProgress, [0, 1], [.94, 1]);

  const y = useTransform(scrollYProgress, [0, 1], [32, 0]);

  return <div ref={target} className={s.depthStage}><motion.div className={s.depthObject} style={active ? drift ? { y } : { rotateX, scale } : { transform: "none" }}>{children}</motion.div></div>;

}



function CampaignPreview({ step, onNext }: { step: number; onNext: () => void }) {

  const current = campaignSteps[step];

  return <div className={`${s.campaignApp} ${ui.chrome}`}>

    <div className={s.appBar}><strong>SMS / {current.label}</strong><span>Illustrative preview</span></div>

    <div className={s.campaignBody}>

      <div className={s.campaignEditor}>

        <p className={s.microLabel}>{current.label}</p><h3>{current.detail}</h3>

        <div className={s.editorState} key={step}>

          {step === 0 && <><div className={s.audienceRow}><UsersIcon size={22}/><div><strong>Newsletter subscribers</strong><p>Contacts who want to hear from you</p></div><CheckIcon size={18}/></div><div className={s.audienceRow}><ChatCircleTextIcon size={22}/><div><strong>SMS permission</strong><p>Only eligible contacts for this channel</p></div><CheckIcon size={18}/></div><p className={s.editorHint}>Your contacts. Organized around your business.</p></>}

          {step === 1 && <><div className={s.messageDraft}><p>Hi {"{{first_name}}"}, our new collection is here. Take a look at what’s new and find your next favorite.</p><p>Reply STOP to opt out.</p></div><p className={s.editorHint}>Personalize &nbsp; · &nbsp; Add a tracked link</p></>}

          {step === 2 && <><dl className={s.reviewList}><div><dt>Recipients</dt><dd>Eligible SMS contacts</dd></div><div><dt>Sender</dt><dd>Your business</dd></div><div><dt>Schedule</dt><dd>Friday · 10:00 AM</dd></div><div><dt>Time zone</dt><dd>America/Los_Angeles</dd></div></dl><p className={s.editorHint}><CheckIcon size={15}/> Review consent and expected usage before sending.</p></>}

          {step === 3 && <><div className={s.replyCard}><span className={s.avatar}>A</span><div><strong>Alex</strong><small>Sample conversation</small><p>Love the new collection. Is it available in store?</p></div></div><div className={s.replyResponse}>It is! Come by and take a look. We’d love to see you.</div><p className={s.editorHint}>Shared replies. A conversation your team can follow.</p></>}

        </div>

        <button type="button" className={s.goldButton} onClick={onNext}>{step === 3 ? "Replay walkthrough" : step === 1 ? "Review message" : "Next step"}</button>

      </div>

      <div className={s.phone} aria-label="Sample SMS conversation"><div className={s.phoneNotch}/><span>Your business</span><div className={s.phoneMessage}>Hi Alex, our new collection is here. Take a look at what’s new and find your next favorite.<small>Reply STOP to opt out.</small></div>{step === 3 && <div className={s.phoneReply}>Love the new collection. Is it available in store?</div>}<small className={s.microLabel}>Sample message</small></div>

    </div><div className={s.campaignStatus}><span>0{step + 1} / 04</span><p>{current.foot}</p><div aria-hidden="true">{campaignSteps.map((_,i)=><i key={i} data-active={i <= step}/>)}</div></div>

  </div>;

}



export function CampaignWalkthrough() {

  const [step, setStep] = useState(0);

  const enhanced = useEnhancedMotion();

  const steps = useRef<(HTMLLIElement | null)[]>([]);

  const preview = useRef<HTMLDivElement>(null);

  useEffect(() => {

    if (!enhanced) return;

    let observer: IntersectionObserver;

    function observe() {

      observer?.disconnect();

      // IntersectionObserver percentage margins use root WIDTH, even vertically.

      // Use viewport-height pixels so wide screens retain a real activation band.

      observer = new IntersectionObserver(entries => {

        if (preview.current?.contains(document.activeElement)) return;

        const entry = entries.filter(item => item.isIntersecting).sort((a,b) =>

          Math.abs(a.boundingClientRect.top + a.boundingClientRect.height/2 - innerHeight/2) -

          Math.abs(b.boundingClientRect.top + b.boundingClientRect.height/2 - innerHeight/2))[0];

        if (entry) setStep(Number((entry.target as HTMLElement).dataset.step));

      }, { rootMargin: `-${innerHeight*.35}px 0px -${innerHeight*.45}px 0px`, threshold: 0 });

      steps.current.forEach(el => { if (el) observer.observe(el); });

    }

    observe(); window.addEventListener("resize", observe);

    return () => { observer.disconnect(); window.removeEventListener("resize", observe); };

  }, [enhanced]);

  function select(index: number) {

    setStep(index);

    if (enhanced) steps.current[index]?.scrollIntoView({ block: "center", behavior: "smooth" });

  }

  return <section id="onyx-workflow" className={`${s.chapter} ${s.workflow}`} aria-labelledby="workflow-title" data-enhanced={enhanced}>

    <div className={ui.shell}>

      <div className={s.workflowHeading}><h2 id="workflow-title" className={s.title}>From an idea<br/>to a conversation.</h2><a href="#onyx-tools" className={s.textLink} onClick={()=>document.getElementById("onyx-tools")?.focus({preventScroll:true})}>Skip walkthrough</a></div>

      <div className={s.walkthrough}>

        <ol className={s.storySteps}>{campaignSteps.map((item,i)=><li ref={el=>{steps.current[i]=el;}} key={item.title} data-step={i} data-current={i===step}><button type="button" aria-pressed={i===step} aria-controls="campaign-preview" onClick={()=>select(i)}><span>0{i+1}</span><strong>{item.title}</strong></button><p>{item.description}</p></li>)}</ol>

        <div ref={preview} id="campaign-preview" className={s.stickyPreview}><CampaignPreview step={step} onNext={()=>select((step+1)%4)}/></div>

      </div>

      <div className={s.chapterFoot}><p>You choose the audience and the message.<br/>ONYX brings the steps together.</p><p>A guided look at SMS and newsletter workflows. Illustrative content only; this preview doesn’t send messages. Features and access depend on launch status.</p></div>

    </div>

  </section>;

}



function BookingPreview() {

  const [day, setDay] = useState(18);

  const [time, setTime] = useState("12:30 PM");

  const days = [16,17,18,19,20], names = ["Mon","Tue","Wed","Thu","Fri"];

  return <div className={s.bookingCard}><div className={s.previewTitle}><h4>Your next appointment</h4><CalendarBlankIcon size={22} aria-hidden="true"/></div>

    <div className={s.datePicker} role="group" aria-label="Sample appointment day">{days.map((date,i)=><button key={date} type="button" aria-pressed={day===date} onClick={()=>setDay(date)}><span>{names[i]}</span>{date}</button>)}</div>

    <div className={s.timePicker} role="group" aria-label="Sample appointment time">{["10:00 AM","12:30 PM","3:00 PM"].map(slot=><button key={slot} type="button" aria-pressed={time===slot} onClick={()=>setTime(slot)}>{slot}</button>)}</div>

    <p className={s.bookingStatus} aria-live="polite">Sample selection: {names[days.indexOf(day)]} {day}, {time}. No appointment booked.</p><small className={s.microLabel}>Illustrative booking view · Sample availability</small>

  </div>;

}



function SmsPreview() {

  const [personal, setPersonal] = useState(true);

  return <div className={s.smsSample}><div className={s.previewTitle}><h4>A new season starts here</h4><ChatCircleTextIcon size={22} aria-hidden="true"/></div><div className={s.sampleBubble}>Hi {personal ? "Alex" : "there"}, our new collection is here. Take a look at what’s new and find your next favorite.<small>Reply STOP to opt out.</small></div><button type="button" className={s.sampleControl} aria-pressed={personal} onClick={()=>setPersonal(!personal)}><CheckIcon size={16} aria-hidden="true"/>Personalize the greeting</button><small className={s.microLabel}>Sample message · Nothing is sent</small></div>;

}



function EmailPreview() {

  const [mobile, setMobile] = useState(false);

  return <div className={s.emailSample}><div className={s.previewTitle}><h4>The weekend edit</h4><div role="group" aria-label="Newsletter preview size"><button type="button" aria-label="Desktop newsletter preview" aria-pressed={!mobile} onClick={()=>setMobile(false)}><DesktopIcon size={20}/></button><button type="button" aria-label="Mobile newsletter preview" aria-pressed={mobile} onClick={()=>setMobile(true)}><DeviceMobileIcon size={20}/></button></div></div><div className={s.emailMini} data-mobile={mobile}><small>Your business</small><h4>Something good<br/>is on the way.</h4><div className={s.liquidArt} aria-hidden="true"/><p>A fresh outlook, made for your community.</p></div><small className={s.microLabel}>Interface concept · Sample newsletter</small></div>;

}



function PosPreview() {

  return <div className={s.posSample}><div className={s.previewTitle}><h4>Finish on a good note.</h4><ReceiptIcon size={22} aria-hidden="true"/></div><div className={s.receipt}><strong>Your business</strong><span>Sample checkout</span><dl><div><dt>Studio session</dt><dd>Service</dd></div><div><dt>Everyday essentials</dt><dd>Product</dd></div><div><dt>Customer</dt><dd>Alex</dd></div></dl><p><CheckIcon size={17} aria-hidden="true"/> Customer details and receipt in one place.</p></div><small className={s.microLabel}>Interface concept · No payment is processed</small></div>;

}



const icons = [ChatCircleTextIcon,EnvelopeSimpleIcon,CalendarBlankIcon,ReceiptIcon];

export function ConnectedTools() {

  const [active, setActive] = useState(2);

  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function moveTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {

    let next = index;

    if(event.key === "ArrowRight") next=(index+1)%4;

    else if(event.key === "ArrowLeft") next=(index+3)%4;

    else if(event.key === "Home") next=0;

    else if(event.key === "End") next=3;

    else return;

    event.preventDefault(); setActive(next); tabs.current[next]?.focus();

  }

  return <section id="onyx-tools" tabIndex={-1} className={`${s.chapter} ${s.toolsSection}`} aria-labelledby="tools-title"><div className={ui.shell}>

    <div className={s.splitHeading}><h2 id="tools-title" className={s.title}>Connected where<br/>it counts.</h2><p className={s.headingCopy}>Customer communication, booking, and checkout. Choose the ONYX applications that fit your business, with shared contacts behind them.</p></div>

    <div className={s.toolTabs} role="tablist" aria-label="Explore ONYX applications">{showcaseTools.map((tool,i)=>{const Icon=icons[i];return <button type="button" key={tool.id} ref={el=>{tabs.current[i]=el;}} role="tab" id={`tab-${tool.id}`} aria-selected={active===i} aria-controls={`panel-${tool.id}`} tabIndex={active===i?0:-1} onKeyDown={event=>moveTab(event,i)} onClick={()=>setActive(i)}><Icon size={19} aria-hidden="true"/>{tool.name}</button>;})}</div>

    {showcaseTools.map((tool,i)=><div key={tool.id} id={`panel-${tool.id}`} role="tabpanel" aria-labelledby={`tab-${tool.id}`} hidden={active!==i} tabIndex={0} className={s.toolPanel}>

      <div className={s.toolCopy}><h3>{tool.title}</h3><p>{tool.description}</p><p className={s.toolConnection}>One shared customer directory.<br/>The right tools around it.</p></div>

      <div className={s.goldStage}>{i===0?<SmsPreview/>:i===1?<EmailPreview/>:i===2?<BookingPreview/>:<PosPreview/>}</div>

    </div>)}

    <dl className={s.toolSummaries}>{showcaseTools.map(tool=><div key={tool.id}><dt>{tool.name}</dt><dd>{tool.summary}</dd></div>)}</dl>

  </div></section>;

}



// Selection is manual: tabs never advance on a timer or while scrolling.

export function UnifiedShowcase({ overview }: { overview: ReactNode }) {
  const [active, setActive] = useState(0);
  const dragHandlers = useDragScroll({ includeButtons: true });
  const { reduced, paused } = usePreferences();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const items = [{ id: "overview", name: "Overview" }, ...showcaseTools];
  const tabIcons = [SquaresFourIcon, ...icons];
  function selectTab(index: number) {
    setActive(index);
    const button = tabs.current[index];
    const row = button?.parentElement;
    if (button && row && row.scrollWidth > row.clientWidth) {
      const left = button.getBoundingClientRect().left - row.getBoundingClientRect().left + row.scrollLeft;
      row.scrollTo({ left: left - (row.clientWidth - button.offsetWidth) / 2, behavior: reduced || paused ? "instant" : "smooth" });
    }
  }
  function moveTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % items.length;
    else if (event.key === "ArrowLeft") next = (index + items.length - 1) % items.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = items.length - 1;
    else return;
    event.preventDefault();
    selectTab(next);
    tabs.current[next]?.focus({ preventScroll: true });
  }
  return <div id="onyx-tools" className={s.unifiedShowcase}>
    <span id="onyx-workflow" className={s.anchor}/>
    <LayoutGroup id="onyx-showcase-tabs">
    <motion.div layoutScroll className={`${s.toolTabs} ${s.unifiedTabs}`} role="tablist" aria-label="Explore ONYX applications" {...dragHandlers}>
      {items.map((item, i)=>{const Icon=tabIcons[i]; return <button key={item.id} type="button" ref={el=>{tabs.current[i]=el;}} role="tab" id={`showcase-tab-${item.id}`} aria-selected={active===i} aria-controls={`showcase-panel-${item.id}`} tabIndex={active===i?0:-1} onClick={()=>selectTab(i)} onKeyDown={event=>moveTab(event,i)}>
        {active===i && <SelectionIndicator id="selected-tab" appearance="custom" className={s.tabIndicator}/>}
        <Icon size={18} aria-hidden="true"/>{item.name}</button>;})}
    </motion.div>
    </LayoutGroup>
    <div className={s.unifiedStage}>
      {items.map((item,i)=><div key={item.id} role="tabpanel" id={`showcase-panel-${item.id}`} aria-labelledby={`showcase-tab-${item.id}`} hidden={active!==i} tabIndex={0} className={s.unifiedPanel}>
        {i===0 ? overview : <div className={`${s.applicationFrame} ${ui.chrome}`}><div className={s.appBar}><strong>ONYX / {item.name}</strong><span>Interface concept · Sample content</span></div><div className={s.applicationBody}><div className={s.toolCopy}><h3>{showcaseTools[i-1].title}</h3><p>{showcaseTools[i-1].description}</p><p className={s.toolConnection}>One shared customer directory.<br/>The right tools around it.</p></div><div className={s.applicationPreview}>{i===1?<SmsPreview/>:i===2?<EmailPreview/>:i===3?<BookingPreview/>:<PosPreview/>}</div></div></div>}
      </div>)}
    </div>
  </div>;
}

const previews = { sms: SmsPreview, newsletters: EmailPreview, booking: BookingPreview, pos: PosPreview } as const;

/** One labeled ONYX concept window for scroll stories and app pages. Sample content only. */
export function OnyxAppFrame({ app }: { app: keyof typeof previews }) {
  const Preview = previews[app];
  const name = showcaseTools.find(tool => tool.id === app)?.name ?? app;
  return <div className={`${s.applicationFrame} ${s.storyFrame} ${ui.chrome}`}>
    <div className={s.appBar}><strong>ONYX / {name}</strong><span>Interface concept · Sample content</span></div>
    <div className={s.storyStage}><div className={s.storyPreview}><Preview/></div></div>
  </div>;
}
