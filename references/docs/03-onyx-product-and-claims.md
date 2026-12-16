# ONYX product context and claim rules

**Current offer (U06, November 11):** ONYX is intended as affordable automated marketing software clients can use themselves. Citryn supplies custom marketing, creative, and technology as a separate option. The homepage expands to five chapters and an official ONYX website exit. See [the current design brief](16-forge-ii-onyx-showcase.md). This positioning does not alter the dated implementation audit below.


**Last researched:** November 10, 2026  
**Audience:** Codex, designers, copywriters and the Citryn team.  
**Status:** Repository-grounded internal context, updated with owner-confirmed product identity and AI launch scope. Exact website wording below remains proposed.  
**Source:** Private `citrynmarketingdevelopment/onyx` repository, `main`, commit `3311bb2bc27b70ff1c91af7d9c226767f7d78998`.

## 1. The product this repository supports

ONYX is Citryn's developing marketing and business software platform, with AI features confirmed by the owner as part of its planned launch. The inspected implementation contains four applications: **Booking, POS, SMS and Newsletters**, with shared contacts, teams, locations, catalog and account infrastructure. A business can select applications independently; consumer memberships are an included capability of Booking or POS. [O1][O2][O3] The AI launch commitment comes from the owner's clarification in this conversation, recorded as U05 in [the source register](13-evidence-and-source-register.md).

At the inspected revision, the README describes private hosted staging with 8 of 12 original phases complete. Hosted qualification remains in progress; production readiness and controlled launch have not started. This is a phase-checklist count, not a measure of how much development time remains. The owner's AI clarification does not change this dated implementation snapshot. [O1][O4]

**Code presence, restricted pilot success and public availability are different facts.** The website may explain verified workflows, but must not imply immediate public signup, unrestricted sending, approved retail prices or production readiness without updated evidence and a commercial decision.

### Confirmed product identity and AI launch direction

Brandon confirmed that the linked citrynmarketingdevelopment/onyx repository is the ONYX product Citryn intends to promote. He also confirmed that launch features will include AI. Product identity and general AI inclusion at launch are resolved decisions.

Specific AI functions were not provided by this clarification, and their implementation or current availability was not established by the earlier audit. Prior references to AI content generation, social post creation/publishing, general analytics, and website analytics do not automatically become confirmed launch features.

Use **“Citryn's marketing and business software platform, with AI features planned for launch”** as the current prelaunch description. **“AI-enabled marketing and business software”** is a proposed launch-positioning category; use present-tense feature claims when the released functions and public availability support them.

Expanded CRM and Automations remain future work in the inspected plan. The owner's confirmed AI direction is an additional planning source, not a claim that those earlier roadmap items or any particular AI function have shipped. [O5] This decision is recorded in [the decision log](14-decisions-assets-and-launch.md).

| Area | Confirmed status | Website treatment |
| --- | --- | --- |
| Product identity | Owner confirmed the linked repository | Promote this ONYX product; do not request another repository |
| Existing four applications | Supported by the inspected code | Describe their workflows with accurate availability context |
| AI at launch | Owner-confirmed planned launch scope | Include AI in positioning with planned-launch wording |
| Specific AI functions | Not supplied in this clarification | Use the exact feature details when supplied; do not invent them |
| Public release and access | Not established by the clarification | Retain the current availability statement and inquiry CTA |

## 2. Capability and claim matrix

“Implemented” below means source paths and supporting implementation or dated acceptance evidence were inspected. It does not mean production access is available.

| Capability | Evidence-backed scope | Status and copy boundary |
| --- | --- | --- |
| AI launch features | Owner-confirmed launch scope; exact functions and packaging have not been supplied here. [U05 in the source register](13-evidence-and-source-register.md) | Planned for launch. This row does not establish live functionality, a fifth sellable application, or current access. |
| Booking | Public/staff booking, calendars, location schedules, blocked time, conflict controls, cancellation and rescheduling. [O2][O6] | Implemented; development acceptance recorded. Describe workflows without promising current public access. |
| POS | Walk-in/existing-customer checkout, products/services, tax/tips, receipts, authorized refunds and optional appointment completion. [O2][O7] | Implemented with sandbox evidence. Current plan retains physical card-reader acceptance as an open gate. Do not promise universal hardware or payment support. |
| SMS campaigns | Audience selection, text composition, supported personalization, templates, tracked links, segment estimates, review, scheduling and results. [O8][O9][O10] | Implemented; restricted real-provider pilot recorded. Sender setup and broader activation remain gated. No MMS in inspected scope. |
| SMS inbox | Shared replies, search, assignment and conversation status, with explicit role/location access. [O8][O10] | Implemented. This is not evidence of an omnichannel social/email inbox. |
| Newsletters | Starter layouts; heading, text, image and button blocks; reusable templates; desktop/mobile preview; unsubscribe footer. [O8][O9] | Implemented; restricted real email qualification recorded. Do not describe an unrestricted HTML/design editor. |
| Campaign results | Delivery states, tracked clicks, replies, opt-outs, credit usage and email engagement indicators. [O8][O11] | Messaging reporting. No evidence here for website traffic analytics, cross-channel attribution, ROAS or ordinary SMS read receipts. Email opens are indicative. |
| Contacts | Shared directory, lists/tags, location association, channel-consent evidence and CSV import workflow. [O8][O12] | Implemented. Use “contacts” rather than “complete CRM” or unsupported sales-pipeline claims. |
| Team and locations | Shared workspace, staff invitations and role/location boundaries. [O1][O2] | Implemented. No unlimited-scale or enterprise administration guarantee follows. |
| Consumer memberships | Optional customer membership plans and benefits associated with Booking or POS. [O3][O7] | Included capability, distinct from the business's ONYX software subscription. |
| App selection and billing | Independently selectable applications on a combined business subscription/invoice. [O3][O8] | Implemented structure. Public prices, allowances, trial terms and launch access remain unconfirmed. |
| Messaging usage | Separate SMS/email pools, review before sending and explicit extra-credit purchase flow. [O8][O9] | Rules implemented; do not publish illustrative balances, sample prices or unapproved retail allowances. |
| Privacy and permissions | Consent/withdrawal handling and scoped access mechanisms. [O8][O10][O12] | Factual controls, not compliance certification or an absolute security guarantee. |

## 3. The clearest marketing story

Use the verified communication workflow as a practical ONYX demonstration:

1. **Choose an audience:** contacts, lists/tags and permitted locations.
2. **Create the message:** compose text or email, personalize within supported fields and preview.
3. **Review the details:** sender, recipients, time zone and expected credit use.
4. **Send or schedule:** applicable access, sender and consent checks remain part of dispatch.
5. **Follow the response:** delivery/engagement results and SMS conversations. [O8][O9][O10][O11]

This is supported by authenticated UI and API handlers, tenant-scoped persistence and background/provider wiring. It is more than a simulated screen. The same source explicitly distinguishes development previews and restricted provider qualification from launch availability. [O1][O10][O11][O13]

Keep the visitor's focus on tasks and benefits. Database, queue and provider terminology belongs in implementation documentation.

### Recommended hero copy

**Your customers. Your tools. Connected.**

Explore ONYX, Citryn's developing platform for marketing, customer communication, booking, and checkout, with AI features planned for launch.

**Primary CTA:** Explore ONYX → official ONYX website (exact URL pending)  
**Secondary CTA:** Explore the Tools

Where current prelaunch status still applies, add this concise availability line:

**ONYX is in development. Talk with Citryn about current capabilities and availability.**

### Recommended feature copy

**AI is part of what's next.**  
AI features are planned for ONYX's launch. Talk with Citryn about the launch feature set and availability.

This is planned-feature copy supported by the owner. It should have a visible planned-launch label until the applicable features are released.

**From audience to action.**  
Choose who you want to reach, shape the message and review the next step in one guided workflow.

**Keep the conversation moving.**  
Bring text campaigns and customer replies into a shared workspace your team can follow.

**Make room for your message.**  
Build newsletters for announcements, promotions and updates with guided content blocks and reusable templates.

**Connect the next step.**  
Explore booking and checkout tools alongside customer communication, with shared information across the applications your business uses.

The AI paragraph describes confirmed planned launch scope. The other paragraphs describe evidenced workflows. These drafts do not promise current account access, implementation speed, or business outcomes.

## 4. Public acquisition and purchase rules

The owner-directed acquisition model has two paths:

- **Software:** homepage product showcase → Explore ONYX / Visit ONYX → official ONYX website. The exact URL is pending; centralize it as `onyxOfficialUrl`, verify it before enabling a public exit, and never guess a domain.
- **Custom services:** Talk with Citryn → `/consultation?interest=custom-marketing`. Get a Quote remains available for a defined project.
- Header ONYX and hero Discover ONYX may anchor to `#onyx-showcase`. `/onyx` is an optional explanation/legacy route, not a required intermediate funnel.
- Talk About ONYX at `/consultation?interest=onyx` remains a secondary question route or explicit prelaunch fallback while the official destination is unresolved.
- Form interests can include Text Campaigns, Newsletters, Booking, POS, Planned AI Features, and Not Sure Yet. AI does not thereby become a fifth sellable application.
- Do not invent a public app URL, private staging exit, price, trial, purchase, or signup promise. Official-site navigation does not imply immediate availability.
- Affordability is owner-confirmed positioning, not a comparative price claim. Automated marketing is the intended category; specific functions still need evidence. Campaign scheduling is supported by the audit; a general trigger builder is not.

### Understand the commercial model before writing copy

Booking and POS quantities depend on active locations; SMS and Newsletters use one product quantity per business. Selected applications share a combined business subscription/invoice. That does not mean every feature is automatically included in every purchase. [O3][O8]

Consumer memberships are something a business can offer its customers through the qualifying applications. They are separate from the business paying Citryn/ONYX for software.

The source contains versioned sandbox offers and simulated preview values. Those are not approved public prices. Do not transfer them to a pricing page. Likewise, Citryn service engagements do not automatically include ONYX access unless the business explicitly establishes that bundle.

## 5. Claims that remain out of scope

| Do not publish yet | Evidence required to change this |
| --- | --- |
| Specific AI functions or claims of current AI availability | Supplied feature scope plus implementation/release evidence as appropriate. Broad statements that AI features are planned for launch are already supported by the owner. |
| Social creation, scheduling or publishing integrations | Actual supported networks, functions and live release status |
| Website analytics, revenue attribution or unified advertising dashboards | Product implementation and verified data sources |
| Full CRM or automation builder | Expanded capability implementation; current plan lists CRM/Automations as future |
| “Available now,” “Start free,” “No credit card required,” public prices | Approved commercial terms and working acquisition destination |
| Guaranteed growth, time savings, conversions, ROI or deliverability | Appropriate measured evidence with scope and date |
| Enterprise-grade, SOC 2, HIPAA or other certification language | Specific current certification/contractual evidence and approved wording |
| Unlimited contacts, locations, sends, integrations or storage | Approved plan limits and qualified operational support |
| Mobile app store badges or native-app claims | Released native applications and authorized store destinations |

Absence of evidence in this audit is not proof a feature exists nowhere. It is a reason to keep that claim out of the site until resolved.

## 6. Optional product overview structure

The current homepage uses the [five-chapter Forge II showcase](16-forge-ii-onyx-showcase.md). This longer overview is optional; it does not replace the official-site exit.

| Section | Role |
| --- | --- |
| Hero | Explain self-service ONYX and provide the official product-site action |
| Four tools | Introduce SMS, Newsletters, Booking and POS with a coherent hierarchy |
| AI planned for launch | Show the confirmed AI direction without invented functions, screenshots, or current-access claims |
| Campaign walkthrough | Show audience → message → review → schedule → results |
| Contacts and conversations | Explain the shared information and SMS reply workflow |
| Booking and checkout | Show business operations beyond messaging without overloading the hero |
| Choose what fits | Communicate modular selection; omit unapproved prices |
| Questions and availability | Clarify access, supported scope and how Citryn can help |
| Next step | Official ONYX website, with a secondary product inquiry for questions |

Recommended FAQ language:

**What is ONYX?**  
ONYX is Citryn's developing marketing and business software platform, connecting messaging, booking, and checkout tools in a shared workspace, with AI features planned for launch.

**Will ONYX include AI?**  
Yes. AI features are planned for ONYX's launch. Talk with Citryn about the launch feature set and availability.

**Do I need every application?**  
ONYX is designed around independently selectable applications. Our team can explain the available options and which combination fits your workflow.

**Can Citryn help with the campaigns themselves?**  
Talk with Citryn about strategy, content and creative, and how ONYX can fit into the work. Confirm the service/software relationship in the proposal rather than implying an automatic bundle.

## 7. Product proof, assets and privacy

Use an exact, approved ONYX logo. The application has its own black/orange/yellow identity; the approved Citryn light/dark gradient references govern the Citryn website. A product presentation can preserve ONYX's identity inside that wider design system. [O4]

Product captures must use synthetic or explicitly approved data. Remove customer names, contact details, account identifiers, private URLs, credentials and internal operational information. Do not use screenshots of fixture prices, balances or results as customer proof.

A representative mockup must be labeled when its behavior/data are illustrative. Prefer real approved product captures for evidenced workflows. Do not invent testimonials, customer logos, outcome metrics or “trusted by” counts.

Availability and claim checks are part of the publishing requirements in [14-decisions-assets-and-launch.md](14-decisions-assets-and-launch.md). The broader evidence register is [13-evidence-and-source-register.md](13-evidence-and-source-register.md).

## 8. Audit method and sources

Read-only review covered repository metadata and tracked-file inventory, current README/canonical plan, the product registry/contracts, selected authenticated UI, API handlers, persistence, worker/provider code and dated acceptance documents. No test suite or live workflow was rerun. Repository reports retain their original dates and limitations. The subsequent owner clarification confirms product identity and AI inclusion at launch; this update did not re-audit the code or validate any specific AI implementation.

All links below are pinned to the inspected commit and require repository access. Current README/plan status supersedes historical “next phase” wording in older acceptance reports.

- [O1] Current README and readiness.
- [O2] UI application registry.
- [O3] Product IDs, quantities and included capabilities.
- [O4] Canonical implementation plan and design amendments.
- [O5] Explicit future-app scope.
- [O6] Booking acceptance report.
- [O7] POS implementation/acceptance report.
- [O8] Messaging scope, pilot status, limits and commercial rules.
- [O9] Campaign/content contracts.
- [O10] Authenticated campaign and inbox API handlers.
- [O11] Tenant-scoped campaign persistence and reporting.
- [O12] Contact/import contracts.
- [O13] Provider delivery implementation and staging boundaries.

[O1]: https://github.com/citrynmarketingdevelopment/onyx/blob/3311bb2bc27b70ff1c91af7d9c226767f7d78998/README.md#L1-L36
[O2]: https://github.com/citrynmarketingdevelopment/onyx/blob/3311bb2bc27b70ff1c91af7d9c226767f7d78998/apps/web/lib/product-registry.ts
[O3]: https://github.com/citrynmarketingdevelopment/onyx/blob/3311bb2bc27b70ff1c91af7d9c226767f7d78998/packages/contracts/src/products.ts
[O4]: https://github.com/citrynmarketingdevelopment/onyx/blob/3311bb2bc27b70ff1c91af7d9c226767f7d78998/ONYX_PLAN.md
[O5]: https://github.com/citrynmarketingdevelopment/onyx/blob/3311bb2bc27b70ff1c91af7d9c226767f7d78998/ONYX_PLAN.md#L795-L815
[O6]: https://github.com/citrynmarketingdevelopment/onyx/blob/3311bb2bc27b70ff1c91af7d9c226767f7d78998/docs/phase-5f/README.md
[O7]: https://github.com/citrynmarketingdevelopment/onyx/blob/3311bb2bc27b70ff1c91af7d9c226767f7d78998/docs/phase-8/README.md
[O8]: https://github.com/citrynmarketingdevelopment/onyx/blob/3311bb2bc27b70ff1c91af7d9c226767f7d78998/docs/phase-9f/README.md#L1-L145
[O9]: https://github.com/citrynmarketingdevelopment/onyx/blob/3311bb2bc27b70ff1c91af7d9c226767f7d78998/packages/contracts/src/messaging-campaigns.ts
[O10]: https://github.com/citrynmarketingdevelopment/onyx/blob/3311bb2bc27b70ff1c91af7d9c226767f7d78998/apps/api/src/application.ts#L1080-L1125
[O11]: https://github.com/citrynmarketingdevelopment/onyx/blob/3311bb2bc27b70ff1c91af7d9c226767f7d78998/packages/db/src/messaging-campaigns.ts
[O12]: https://github.com/citrynmarketingdevelopment/onyx/blob/3311bb2bc27b70ff1c91af7d9c226767f7d78998/packages/contracts/src/contacts.ts
[O13]: https://github.com/citrynmarketingdevelopment/onyx/blob/3311bb2bc27b70ff1c91af7d9c226767f7d78998/packages/providers/src/messaging-delivery.ts

