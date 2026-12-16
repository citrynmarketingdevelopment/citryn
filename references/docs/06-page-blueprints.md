# Page blueprints

Status: proposed page structure and implementation guidance. Use the [sitemap](05-sitemap-and-user-journeys.md) for canonical routes, the [copy deck](07-website-copy-deck.md) for draft wording, and the [ONYX evidence](03-onyx-product-and-claims.md) for product boundaries.

These blueprints describe the intended reading experience. Components discovered through 21st.dev MCP should serve that experience and then be adapted to Citryn's typography, themes, spacing, motion, and accessibility requirements.

## Shared page rules

Use one clear H1, a short introduction, and a visible next step. Keep substantive text in HTML. The animated shader is decorative and must not contain the only version of a headline or button.

Navigation: Services, ONYX, Work when approved examples exist, and About. The quiet action is Get a Quote. The primary action is Schedule a Consultation when a working scheduler is available; otherwise it is Request a Consultation.

On small screens, preserve the reading order, show complete service names, and stack content before supporting media. Avoid mandatory horizontal swiping for essential information. Theme and motion preferences must remain available. Never hide product availability or important form guidance only on mobile.

## Home: `/`

| Order | Content need | Component direction | Action and responsive behavior |
| --- | --- | --- | --- |
| 1. Hero | Company proposition, concise support, two actions | Spacious editorial hero over a restrained shader | Consultation and Explore ONYX. Stack buttons where necessary; reserve a quiet text area. |
| 2. Capability introduction | Explain how strategy, creative, and technology relate; introduce ONYX as Citryn's developing marketing and business platform with AI planned for launch | Short text block with purposeful typography | No competing CTA required. Keep it compact. |
| 3. Services | Six exact labels with concise buyer benefits | Approved Forge II chrome/glass carousel | Desktop controls and native scrolling; stacked mobile services |
| 4. Product reveal | Affordable self-service positioning, proposed workspace, availability | Large chrome-rimmed interface concept | Explore ONYX → official site; mobile stacks |
| 5. Campaign walkthrough | Audience, message, review/schedule, response | Persistent preview and accessible steps | Natural-flow mobile; skip link and reduced-motion state |
| 6. Connected tools | SMS, Newsletters, Booking, POS, shared contacts | Tool selector and large preview | Two-by-two mobile controls; permanent tool summaries |
| 7. Citryn team | Custom strategy, creative, marketing, development | Editorial services and labeled studio concept | Talk with Citryn → custom-marketing consultation |
| 8. Questions | Product/service fit, scope, availability | Updated Forge II FAQ | Accessible disclosure |
| 9. Choose your path | Independent software or a custom team | Two clear offer panels | Visit ONYX / Talk with Citryn; stacked on phones |
| 10. Footer | Service, product and company routes | Existing Forge II footer | Preserve useful navigation |

The five new chapters replace the single ONYX panel and incorporate the former method/closing story. Preserve the approved hero and services. Selected work remains optional when genuine assets are approved; the studio concept is not client proof. [Full design and motion brief](16-forge-ii-onyx-showcase.md).

## Services overview: `/services`

Start with a goal-oriented hero and a consultation action. Follow with the same six-card taxonomy as the homepage, expanded enough to distinguish the work. Add Reputation & Customer Engagement as a related capability below the primary grid.

Use a concise “Where should we start?” section for visitors who need guidance. Its choices can link to service pages or preselect an inquiry interest; it should not simulate a diagnostic recommendation. Finish with the working method, relevant approved work, and consultation/quote paths.

## Service detail template

Use a shared structural foundation while making examples, scope, and questions specific to the service.

1. **Hero:** unique value, concise scope, one primary action.
2. **The need:** the business situation the service addresses, without exaggerated pain language.
3. **Scope:** concrete capabilities with a short explanation that proposals define deliverables.
4. **Work:** relevant approved examples, contribution, and evidence when available.
5. **Method:** how that kind of project moves from understanding to delivery and improvement.
6. **FAQ:** answer likely scope and collaboration questions.
7. **Next step:** preselected quote or consultation interest.

| Route | Scope emphasis | Useful media | CTA |
| --- | --- | --- | --- |
| `/services/websites` | Content, design, useful interactions, optimization | Real responsive website work | Get a Website Quote |
| `/services/app-software-development` | Users, workflows, interface, integrations | Approved app screens or workflow | Discuss Your Project → quote |
| `/services/branding-design` | Identity, consistency, practical applications | Brand system and collateral | Explore a Branding Project → quote |
| `/services/social-content` | Themes, production, publishing collaboration | Approved campaign sequence | Consultation |
| `/services/seo` | Structure, content, search priorities, measurement | A documented audit or project example | Consultation |
| `/services/paid-media` | Audience, offer, creative, destination, tracking | Actual creative and landing experience | Consultation |
| `/services/reputation-engagement` | Authentic feedback and customer communication | A truthful, approved workflow | Consultation |

Use stacked media/text sections on mobile. Do not turn the scope into an animated carousel. Place a useful CTA after the scope and at the close, rather than after every paragraph.

## Optional ONYX overview: `/onyx`

The homepage now carries the product showcase and official-site exit. Retain this longer overview only if useful after migration review; it is not a required intermediate page.

| Order | Content need | Component direction |
| --- | --- | --- |
| 1. Hero | Your customers. Your tools. Connected. Marketing/business scope, planned AI, and development status | Product hero with HTML copy and an approved interface |
| 2. Four tools | Text campaigns, newsletters, booking, checkout | Four short feature cards; no pricing |
| 3. AI at launch | AI features are part of the confirmed launch plan; exact functions are not supplied here | Concise planned-feature section; expand with verified feature details and assets when supplied |
| 4. Campaign workflow | Audience, message, review, schedule, response | Tabbed or stepped walkthrough with keyboard access |
| 5. Shared information | Contacts, lists/tags, team/location scope, SMS replies | Product detail block grounded in real screens |
| 6. Booking and checkout | Explain the business workflows beyond messaging | Two focused sections; no unsupported hardware claim |
| 7. Choose what fits | Modular applications and conversation about fit | Brief explanation, no invented plan tiers |
| 8. Questions | Availability, planned AI, apps, campaigns, service relationship | FAQ disclosures |
| 9. Next step | Preserve the software/team choice | Official ONYX website; secondary Citryn inquiry |

The workflow preview must distinguish static demonstration from working software. On mobile, use a readable ordered sequence if tabs become cramped. Include the owner-confirmed AI launch direction without inventing specific AI functions or a working AI interface. Social publishing, website analytics, and full CRM claims still require their own evidence. Planned AI does not automatically establish those capabilities or a fifth sellable application.

## Work and project pages

`/work` introduces approved examples, then uses simple service filters only if the collection needs them. Project cards need a title, accurate service tags, approved visual, and genuine destination.

`/work/[slug]` follows context → objective → Citryn's scope → approach → delivered work → evidenced outcome → related inquiry. Without a measured result, describe the work delivered. Keep all internal placeholders out of public HTML and metadata. Never publish a project solely to complete a grid.

## About: `/about`

Use company introduction → principles → working method → verified team/company material → consultation invitation. A software aesthetic can still include genuine people and a human perspective. Use authentic approved team photography; include no invented biographies, dates, awards, or office locations.

## Consultation, quote, and contact

Use a focused two-part layout: short expectation-setting copy and the action area. Stack copy above the form on mobile. Keep fields labeled, errors associated with fields, entered values retained, and the submit action visible without a sticky overlay covering content.

The consultation page has two distinct implementation modes: a confirmed scheduler experience or a request form. Its title, button, and success state must match the mode. Quote intake captures project scope; Contact supports general questions and approved direct contact options.

`/thank-you` shows an acknowledgement only after the system confirms the request. Booking confirmation requires the scheduling provider's confirmed time and timezone. Treat failures and uncertain submission outcomes separately. See the [conversion-state contract](05-sitemap-and-user-journeys.md#conversion-state-contract).

## Content readiness checks

Before a page becomes public, confirm the actual scope, truthful CTA destination, approved assets, source of any result, and absence of unresolved internal fields. Unavailable proof should reduce the layout's content requirements. A complete, useful page can be shorter than the initial blueprint.
