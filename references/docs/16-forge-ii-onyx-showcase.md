# Forge II: ONYX and Citryn showcase

Updated November 11, 2026. Owner direction U06. This is the current design and content brief for the homepage expansion; the November 10 product audit remains the capability evidence.

**Implementation status (U07):** the owner approved the dark/light pair and confirmed that “15 and 16” meant **15 / 15L**. These five chapters are now implemented in the existing Next.js homepage. This approval covers the design implementation; it does not change the product's release status or supply the official URL.

## The offer

**Run your marketing with ONYX. Bring in Citryn when you need a team.**

The owner has defined ONYX as affordable automated marketing software clients can use themselves, alongside the option to hire Citryn for custom marketing, creative, and technology solutions. The homepage should demonstrate the product, explain the service relationship, and give both audiences a useful next step.

Affordability and self-service are confirmed positioning goals. They do not establish a retail price, an unlimited plan, a trial, current signup access, or a shipped general automation builder. The demonstrated automation is grounded in the audited campaign scheduling workflow. Specific AI functions, trigger-based automations, social publishing, and website analytics still need their own evidence.

Keep the name **ONYX** used throughout the project. The brief's “anyx” spelling is treated as a typo, not a rename.

## Canvas deliverables

Open `../../home.pen` and find **START HERE • FORGE II / ONYX + CITRYN • five chapters** below the approved Forge II collection.

| Frame | Role |
| --- | --- |
| `AcurD` | Overview and chapter index |
| `LMQYN` / 15 | Full dark homepage with five new chapters in the approved Forge II structure |
| `iYjUi` / 15L | Full light homepage, pearl fields and dark-gold accents |
| `R8Ru0` / 15M | 390px mobile adaptations of all five new chapters |
| `euskL` / 15S | Fifteen visual key states and motion/accessibility specifications |

The original approved frames 13 and 13L remain intact. The new full homepages retain the approved hero, introduction, service carousel, FAQ, and footer. They expand the old single ONYX panel into five chapters. The Citryn chapter incorporates the working-method story, and the two-path choice replaces the generic closing invitation.

Order: hero → company introduction → services → product reveal → campaign walkthrough → connected tools → Citryn team → questions → choose your path → footer.

The canvas contains editable interface concepts with synthetic messages and calendar availability. They are labeled as concepts, not represented as current ONYX screenshots. The Citryn creative board is labeled “Studio concept • Not client work.” Typeset brand names remain development treatments until official assets are supplied.

## Five chapter concepts

### 1. Your marketing. In your hands.

**Purpose:** establish ONYX as a product someone can use independently and show what a useful workspace could look like.

**Copy:** Affordable automated marketing software, built for doing it yourself. Meet ONYX, the workspace we’re building to simplify your everyday marketing.

**Composition:** an expansive graphite field, oversized heading, concise proposition, and a chrome-rimmed workspace. The native interface concept shows campaign navigation, a newsletter draft, audience/channel context, and an email preview. “In development. AI features planned for launch.” stays visible.

**Action:** Explore ONYX → official product website.

### 2. From an idea to a conversation.

**Purpose:** demonstrate a concrete workflow instead of promising vague automation.

**Sequence:** choose your audience → make it your message → review and schedule → follow the response. Review includes recipients, sender, timezone, consent, and expected usage when applicable; dispatch must not skip the product's actual checks.

**Composition:** a stepped narrative alongside an SMS composer and phone preview. Use one persistent preview on desktop and clear step controls. The example message, name, and campaign are synthetic. No fictional performance totals are shown.

**Supporting copy:** You choose the audience and the message. ONYX brings the steps together.

### 3. Connected where it counts.

**Purpose:** explain the modular toolset and the shared customer context.

**Composition:** SMS, Newsletters, Booking, and POS selectors; a gold Aurō Flow stage with a readable booking interface; a permanent four-tool summary below it. The selected Booking view shows example dates and times, explicitly labeled sample availability.

**Copy:** Customer communication, booking, and checkout. Choose the ONYX applications that fit your business, with shared contacts behind them.

**Tool summaries:** SMS campaigns and shared replies; newsletters with blocks, templates, and preview; booking calendars and rescheduling; POS checkout and receipts. This is not a claim that every application is included in a single plan.

### 4. When you need more, bring in Citryn.

**Purpose:** make the service offer substantial and explain when a client might want a team.

**Copy:** A marketing team that can turn your next goal into a considered plan, a stronger brand, and the digital experience behind it.

**Structure:** find the direction → make it unmistakably yours → build what comes next. Cover strategy, branding, websites, social/content, SEO, paid media, and custom development using the existing service taxonomy.

**Composition:** editorial service rows beside an original typographic studio concept. The preview demonstrates a coordinated creative direction; it is not attributed to a client or presented as shipped work.

**Action:** Talk with Citryn → consultation request with custom-marketing interest. A quote remains available elsewhere for a defined project.

### 5. Your tools. Our team. Your call.

**Purpose:** resolve the story into two equally understandable choices.

| Path | Promise | Action |
| --- | --- | --- |
| Run it yourself / Meet ONYX | Affordable automated marketing software built to put everyday tools in your hands | Visit ONYX ↗ |
| Bring in a team / Work with Citryn | Custom marketing, creative, and technology shaped around your business | Talk with Citryn → |

**Reassurance:** Start independently. Bring us in when you need a hand.

Keep software and service scope separate. A software subscription does not automatically include Citryn services, and an agency engagement does not automatically include software access. Visitors may discuss a combination without a promised automatic handoff, integration, or bundled price.

## Destination contract

The intended product destination is the **official ONYX website**, as requested by the owner. Its exact URL has not been supplied in this session or found in the project context. The canvas records `OWNER_URL_PENDING` in product CTA metadata; that internal value must never become a public URL or visible customer copy.

Use a centralized `onyxOfficialUrl` setting during implementation. Once the owner supplies it, verify the destination and apply it consistently to Explore ONYX and Visit ONYX. The header's ONYX item and the hero's Discover ONYX card can anchor to `#onyx-showcase`; product-exit actions inside the showcase go to the official site.

The Citryn homepage is the product showcase and service-choice surface. `/onyx` becomes an optional explanatory/legacy route, not a required intermediate step before leaving for the official site. Preserve or redirect it only after migration review and destination confirmation. Do not use the Emitrr demo, a guessed domain, or private staging as the product destination.

Until a public product URL is configured, keep the prelaunch inquiry path as an explicit fallback. The implementation uses `src/content/onyx.ts` and `NEXT_PUBLIC_ONYX_URL`; the unset case displays Talk about ONYX / Ask about ONYX, pointing to the existing contact page with product-interest intent. Header and hero anchors target `#onyx-showcase`; the legacy `#onyx` anchor still resolves. No production deployment or legacy public-route migration has been performed.

## Motion direction

Use the spacious product storytelling and clear product/support choices of [x.ai](https://x.ai/) as inspiration. The new choreography is original to Citryn. Research in this pass reviewed the current public page structure; it did not establish measured x.ai scroll timing or copy its implementation.

| Chapter | Desktop behavior | Mobile and reduced motion |
| --- | --- | --- |
| Product reveal | Short depth reveal: perspective 900px, rotateX 10° to 0°, scale .94 to 1. Material object resolves into the workspace; no long hold | Readable static workspace; no tilt or forced zoom |
| Campaign walkthrough | Visual peak. Sticky preview over at most 220vh; narrative controls update the panel. Click/keyboard activation can jump to each step | Natural flow and stacked sample previews; all step explanations remain available |
| Connected tools | Four accessible tabs. Active panel crossfade around 240ms; initial reveal may be scroll-triggered, selection stays user-controlled | Two-by-two tool controls and full-width preview; instant change with reduced motion |
| Citryn team | Copy enters with 24px translation/opacity. Creative board drifts at 0.08x scroll, capped at 32px | Static editorial order; no parallax |
| Choose your path | Natural-flow closing. Hover/focus changes only the chosen rim; both offers remain visible | Stacked paths, full-width content, no hover dependency |

Do not hijack the wheel, force horizontal scrolling, move keyboard focus on scroll, or hide essential content until animation completes. Include a skip-walkthrough link. Respect the existing pause control, reduced motion, offscreen/hidden-tab suspension, and shader fallback. Use at least 44px touch targets and visible focus. No autoplay audio.

The material-to-workspace reveal is the signature transition. The campaign walkthrough is the longest interactive beat. Other chapters provide shorter changes in pace; avoid pinning the whole homepage or animating every paragraph.

The `.pen` file remains the visual specification. The website now implements a short perspective workspace reveal, natural-scroll sticky campaign preview, four functional tool tabs, a bounded studio-board drift, and two closing choices. Desktop scroll selection uses IntersectionObserver; transforms use the existing Motion dependency. Phones and short viewports use natural flow and manual campaign controls. Reduced motion and the existing pause control remove the transforms and sticky choreography. No wheel hijacking or forced horizontal scrolling is used.

The four tool views include sample SMS personalization, desktop/mobile newsletter sizing, booking day/time selection with explicit non-booking feedback, and a sample checkout summary without payment actions. No product APIs are connected. The permanent four-tool summaries and all workflow explanations remain server-rendered.

## Materials and component research

- Reused the existing approved pen.dev Goodies materials: Aurora Graphite, Liquid Chrome rims, and Aurō Flow gold resin, referenced through `designs/shaders/`. The approved hero/navigation retain Liquid Glass. No new library assets were downloaded.
- [Container Scroll Animation, Manu Arora](https://21st.dev/@manuarora700/components/container-scroll-animation): reference for a contained perspective reveal. The public listing identifies MIT and a Framer Motion dependency.
- [Features With Panel, scrollxui](https://21st.dev/@scrollxui/components/features-with-panel): reference for a readable story with a persistent media panel. Public listing identifies MIT and Motion.
- [Scroll Gallery, soralabs](https://21st.dev/@soralabs/components/scroll-gallery): reference for changes between full visual states. Public listing identifies MIT, GSAP, and @gsap/react; this design uses restrained changes instead of a full-page lock.

21st MCP was not exposed in this session. Public listings and usage examples were reviewed; no new full component source was retrieved, copied, or installed. All new canvas UI is original. The existing site's Motion dependency can be considered during implementation after source/license and behavior review. Design-library shader license restrictions remain unchanged; the website currently uses original shader/CSS equivalents.

## Validation and remaining inputs

[Review exports](../../designs/previews/onyx-showcase/README.md) include both full homepages, the mobile sequence, the storyboard, and each new chapter.

Inspect desktop chapters in both themes, the 390px mobile sequence, and the storyboard. Audit native bounds and text sizes. Existing services carousel overflow is intentional; new chapter content must fit its parent. Preserve the original approved pages.

Remaining inputs: official ONYX URL, approved product screenshots when available, exact released AI/automation features, current public access/pricing, official brand assets, and the final Citryn lead destination. These affect release content and routing, not completion of the concept design.

### Website verification

The implemented pair was checked in Chromium at 320, 390, 768, and 1440px in both themes, including all four tool panels. Checks cover in-page anchors, honest product-inquiry fallback, service-intent links, keyboard tabs (arrows/Home/End), sample booking selection, SMS personalization, newsletter preview sizing, four campaign states/replay, scroll selection without focus movement, skip navigation, pause/reduced motion, mobile navigation, no-JavaScript content, and browser runtime errors. No horizontal page overflow was observed at those widths. [Browser captures and recorded checks](../../designs/previews/onyx-implementation/README.md).

The tests exercise the marketing showcase only. They do not test the existing external contact page’s delivery, production ONYX access, or mobile hardware. The official product URL remains unset.
