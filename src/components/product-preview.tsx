import type { AppId } from "@/content/site";
import { TiltCard } from "./ui";
import forge from "./home.module.css";
import s from "./launch.module.css";
export function ProductPreview({ app }: { app: AppId }) {
  const labels = { booking: "Appointments", pos: "Checkout", sms: "SMS inbox", newsletters: "Newsletter preview" };
  return <figure style={{ margin: 0 }}><TiltCard surfaceClassName={`${s.preview} ${forge.chrome}`}>
    <div className={s.previewBar}><strong>ONYX / {labels[app]}</strong><span>Interface concept · Sample content</span></div>
    {app === "booking" && <><h3 className={s.previewTitle}>Make space for a good day.</h3><div className={s.previewRows}>{[["09:00", "Consultation", "Confirmed"], ["10:30", "Follow-up visit", "Confirmed"], ["13:00", "Available", "Open time"]].map(row => <div className={s.previewRow} key={row[0]}><small>{row[0]}</small><strong>{row[1]}</strong><span className={s.badge}>{row[2]}</span></div>)}</div></>}
    {app === "pos" && <><h3 className={s.previewTitle}>From visit to receipt.</h3><div className={s.previewRow}><strong>Customer visit</strong><small>Service · 1 item</small></div><div className={s.previewRow}><strong>Payment received</strong><span className={s.badge}>Complete</span></div><div className={s.previewRow}><strong>Receipt</strong><small>Connected to customer</small></div></>}
    {app === "sms" && <><h3 className={s.previewTitle}>A reply worth making time for.</h3><div className={s.previewRow}><p>Thanks for the update. Do you have any appointments on Friday?</p></div><div className={s.previewRow}><p>We do. Here’s where you can see the available times and book your visit.</p></div><small className={s.muted}>Shared inbox · Reply drafted by your team</small></>}
    {app === "newsletters" && <><small className={s.number}>THE WEEKEND EDIT</small><h3 className={s.previewTitle}>Something good<br/>is on the way.</h3><div className={s.emailArt} aria-hidden="true"/><p>A fresh update from your business, ready for your audience.</p><span className={s.badge}>Draft · Review before sending</span></>}
  </TiltCard><figcaption className={s.previewCaption}>Illustrative workflow with sample content, not a live product capture.</figcaption></figure>;
}
