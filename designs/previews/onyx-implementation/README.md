# Forge II ONYX implementation review

The approved 15 / 15L pair implemented in the Next.js homepage. These are browser captures of the actual components, not exports from the design canvas. Fixed navigation and the viewport-edge blur are hidden only for unobscured section captures; both remain present in the running website.

| Chapter | Dark | Light | Mobile dark | Mobile light |
| --- | --- | --- | --- | --- |
| Product reveal | [View](dark-onyx-showcase.png) | [View](light-onyx-showcase.png) | [View](dark-mobile-onyx-showcase.png) | [View](light-mobile-onyx-showcase.png) |
| Campaign walkthrough | [View](dark-onyx-workflow.png) | [View](light-onyx-workflow.png) | [View](dark-mobile-onyx-workflow.png) | [View](light-mobile-onyx-workflow.png) |
| Connected tools | [View](dark-onyx-tools.png) | [View](light-onyx-tools.png) | [View](dark-mobile-onyx-tools.png) | [View](light-mobile-onyx-tools.png) |
| Citryn team | [View](dark-approach.png) | [View](light-approach.png) | [View](dark-mobile-approach.png) | [View](light-mobile-approach.png) |
| Choose your path | [View](dark-contact.png) | [View](light-contact.png) | [View](dark-mobile-contact.png) | [View](light-mobile-contact.png) |

The tall campaign image captures one moment of its sticky preview. In the browser, scrolling or activating a step updates the same preview. Product concepts do not send campaigns, create bookings, or process payments. The official product URL remains pending.

See [verification results](verification.json) for the completed browser checks and [the implementation brief](../../../references/docs/16-forge-ii-onyx-showcase.md) for interaction and content decisions.

Validation: production build, TypeScript, and ESLint passed. Chromium checks cover both themes at 320/390/768/1440px, keyboard interactions, sample controls, motion preferences, natural-flow fallbacks for short viewports, and no-JavaScript content. These are desktop browser emulations, not physical-device tests. No product APIs or external lead delivery were exercised.
