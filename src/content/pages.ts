import { apps, solutions, onyxStatus } from "./site";

export const articles = [
  { slug: "choosing-apps", category: "Practical guide", title: "Start with a workflow. Choose your apps.", description: "Build an ONYX selection around the work your team actually needs to do.", sections: [
    { title: "Start with the next customer interaction", paragraphs: ["If customers need to reserve a time, start with Booking. If your team needs to complete a purchase in person, look at POS. Choose SMS for text campaigns and replies, and Email Marketing for newsletters.", "You can combine these apps. Selecting one does not mean purchasing all four, and shared customer information helps keep the selected workflows connected."] },
    { title: "Separate apps from shared capabilities", paragraphs: ["Customer profiles, staff permissions, and locations support the apps you choose. Customer memberships are associated with qualifying Booking or POS capabilities; they are not a fifth marketing app or the same thing as your ONYX subscription."] },
    { title: "Check the cost of your actual setup", paragraphs: ["Booking and POS quantities depend on active locations. SMS and Newsletters are selected per business, with messaging allowances and additional usage to consider. Review the approved pricing and payment terms before subscribing.", "One monthly bill brings the selected apps together. It does not mean unlimited messages, locations, or payment processing."] },
    { title: "Give someone ownership", paragraphs: ["Decide who will maintain schedules, handle checkout, review campaigns, and answer replies. ONYX gives your team the tools; someone still needs to manage the work. If you need Citryn to manage marketing, explore a custom plan."] },
  ] },
  { slug: "software-or-services", category: "Practical guide", title: "Choose the tools, or choose the team.", description: "The useful question is who has the time and responsibility to do the work.", sections: [
    { title: "Choose ONYX when your team owns the work", paragraphs: ["ONYX is modular software for booking, payments, newsletters, and SMS. It fits businesses with people ready to manage the selected workflows, review messages, and follow through with customers.", "Choose apps based on your needs and review their commercial terms. A software subscription does not include Citryn managing your marketing."] },
    { title: "Choose Citryn when you need managed execution", paragraphs: ["Citryn can plan, create, and manage the agreed marketing work: a website, a brand identity, content, search visibility, or campaigns. Your proposal defines deliverables, responsibilities, budget, and any ONYX access included.", "Marketing support does not automatically include operating your checkout, managing your appointments, or every service Citryn offers. Those responsibilities need a clear scope."] },
    { title: "A focused project is also an option", paragraphs: ["A one-time website, branding project, or custom application can have its own brief and quote. It does not need to fit the monthly budget used to qualify ongoing managed plans."] },
    { title: "You can ask for guidance", paragraphs: ["Find your fit offers a recommendation based on your needs, management preference, and budget. You can explore either path regardless of the recommendation. The first conversation is about what is practical for your business."] },
  ] },
  { slug: "onyx-walkthroughs", category: "ONYX walkthroughs", title: "See how the work connects.", description: "Four everyday workflows, from a customer’s first booking to your next campaign.", sections: [
    { title: "Booking: make time available", paragraphs: ["Set the services, location schedule, and availability your business wants to offer. Customers choose a time, and your team manages appointments and changes in the calendar."] },
    { title: "POS: finish the visit", paragraphs: ["Bring the selected products or services into checkout, review the payment, and keep the receipt connected to the customer context. Tips and refunds belong to that checkout workflow."] },
    { title: "SMS: send and respond", paragraphs: ["Choose an audience with permission to receive texts. Prepare the message, review recipients and expected usage, and choose when it goes out. Your team can then follow delivery and manage replies in the shared inbox."] },
    { title: "Newsletters: prepare your next update", paragraphs: ["Start with a layout, add your content, and preview it on desktop and mobile. Review the audience and schedule before sending. Engagement indicators help your team understand the response; they are not a promise of sales results."] },
  ] },
  { slug: "product-updates", category: "Product updates", title: "What we’re building with ONYX.", description: "A clear view of the product scope and the work planned next.", sections: [
    { title: "Product availability", paragraphs: [onyxStatus, "Booking, POS, SMS, and Newsletters form the core product scope. Public pricing, allowances, and access are communicated separately from development progress."] },
    { title: "Planned: task management", paragraphs: ["A Kanban-style workspace for organizing tasks is a planned future update. It is not included in current app recommendations or advertised as available to purchase."] },
    { title: "Planned: AI assistance and automation", paragraphs: ["AI assistance and automation for email, SMS, and social media campaigns are planned future updates. Release details and availability will be described here when confirmed. No release date is promised."] },
    { title: "What the previews mean", paragraphs: ["The interface concepts on this website use sample content to explain workflows. They are not live product captures or evidence of public availability. Features and appearance may change during development."] },
  ] },
] as const;

export type PageInfo = { path: string; title: string; description: string; eyebrow: string };
export const marketingPages: PageInfo[] = [
  { path: "onyx", title: "Your business tools, working together.", description: "Choose Booking, POS, SMS, or Email Marketing. Combine the apps you need in one workspace, with one monthly bill.", eyebrow: "ONYX by Citryn" },
  ...apps.map(app => ({ path: `onyx/${app.slug}`, title: app.short, description: app.description, eyebrow: `ONYX / ${app.name}` })),
  { path: "onyx/capabilities", title: "Shared context. A connected workspace.", description: "Keep customer information, people, and places connected across the apps your business selects.", eyebrow: "ONYX / Shared capabilities" },
  { path: "onyx/pricing", title: "Your apps. Your combination.", description: "Choose the tools your team needs, with selected apps on one monthly bill.", eyebrow: "ONYX / App pricing" },
  { path: "onyx/access", title: "Your ONYX workspace.", description: "Explore product availability and the next step for account access.", eyebrow: "ONYX by Citryn" },
  { path: "services", title: "A team to move your business forward.", description: "Bring us your goals. Citryn connects strategy, creative, websites, and marketing around a clear scope.", eyebrow: "Citryn services" },
  { path: "services/managed-plans", title: "Your marketing. Managed by Citryn.", description: "A custom plan, with our team handling the agreed strategy and execution. Bring the goal. We’ll define the work together.", eyebrow: "Citryn / Managed plans" },
  { path: "services/paid-campaigns", title: "Give your next campaign a clear direction.", description: "Connect your audience, offer, creative, and destination around the action you want customers to take.", eyebrow: "Citryn / Paid campaigns" },
  { path: "services/app-software-development", title: "Build the tool your business needs.", description: "Bring product thinking, interface design, and development together around a useful workflow.", eyebrow: "Citryn / App & software development" },
  { path: "solutions", title: "Start with what you want to improve.", description: "Find the tools and the support that fit your next business goal.", eyebrow: "Solutions" },
  ...solutions.map(item => ({ path: `solutions/${item.slug}`, title: item.title, description: item.description, eyebrow: "Solutions / Your next step" })),
  { path: "learn", title: "A little clarity for your next move.", description: "Practical guides, ONYX walkthroughs, and an honest view of what’s next.", eyebrow: "Learn with Citryn" },
  ...articles.map(article => ({ path: `learn/${article.slug}`, title: article.title, description: article.description, eyebrow: article.category })),
  { path: "pricing", title: "Choose the tools. Or bring in the team.", description: "Explore modular ONYX subscriptions and individually scoped Citryn plans. Start with who will manage the work.", eyebrow: "Pricing / Two ways to work" },
  { path: "about", title: "Creative expertise. Practical technology.", description: "Citryn brings marketing strategy, creative work, and digital development together, with ONYX extending that work into our own business software.", eyebrow: "About Citryn" },
];
