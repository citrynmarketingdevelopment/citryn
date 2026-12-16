import { apps, serviceLinks, solutions } from "./site";
export const marketingLinks = serviceLinks;
export const serviceRoutes: Record<string, string> = { "Websites": "/website-design/", "Branding & Design": "/graphic-design/", "Social & Content": "/social-media/", "SEO & Visibility": "/seo/", "App & Software Development": "/services/app-software-development/", "Paid Media & Campaigns": "/services/paid-campaigns/" };

/** Icon keys resolve to Phosphor glyphs in the header; tones map to the chrome palette. */
export type NavIcon = "booking" | "pos" | "sms" | "email" | "capabilities" | "pricing" | "updates" | "managed" | "website" | "brand" | "social" | "seo" | "paid" | "reputation" | "software" | "found" | "checkout" | "return" | "teams" | "team" | "citryn" | "compare" | "guide" | "walkthrough" | "about" | "library";
export type NavTone = "gold" | "blue" | "teal" | "rose" | "violet" | "peach" | "neutral";
export type NavLink = { title: string; href: string; detail: string; icon: NavIcon; tone: NavTone; badge?: string; points?: readonly string[] };
export type NavGroup = { label: string; span: 1 | 2 | 3; layout?: "list" | "cards"; links: NavLink[] };
export type NavArt = "onyx" | "services" | "fit" | "learn" | "pricing";
export type NavMenu = {
  title: string;
  tagline: string;
  groups: NavGroup[];
  featured: { eyebrow: string; title: string; detail: string; href: string; cta: string; art: NavArt };
  footer: { title: string; href: string }[];
};

// Menu details are one-line summaries; the full app descriptions live on each app page.
const appVisuals: Record<string, { icon: NavIcon; tone: NavTone; detail: string }> = {
  booking: { icon: "booking", tone: "blue", detail: "Appointments, staff calendars, and availability" },
  pos: { icon: "pos", tone: "teal", detail: "Checkout, tips, payments, and refunds" },
  sms: { icon: "sms", tone: "gold", detail: "Text campaigns and a shared reply inbox" },
  newsletters: { icon: "email", tone: "rose", detail: "Newsletters that keep your audience close" },
};
const serviceVisuals: Record<string, { icon: NavIcon; tone: NavTone; badge?: string }> = {
  "/services/managed-plans/": { icon: "managed", tone: "gold" },
  "/website-design/": { icon: "website", tone: "blue" },
  "/graphic-design/": { icon: "brand", tone: "rose" },
  "/social-media/": { icon: "social", tone: "violet" },
  "/seo/": { icon: "seo", tone: "teal" },
  "/services/paid-campaigns/": { icon: "paid", tone: "peach" },
  "/reputation-management/": { icon: "reputation", tone: "gold" },
  "/services/app-software-development/": { icon: "software", tone: "violet" },
};
const solutionVisuals: Record<string, { icon: NavIcon; tone: NavTone }> = {
  "get-found": { icon: "found", tone: "blue" }, "bookings-and-checkout": { icon: "checkout", tone: "teal" }, "bring-customers-back": { icon: "return", tone: "rose" }, "teams-and-locations": { icon: "teams", tone: "violet" },
};
const service = (href: string): NavLink => {
  const link = serviceLinks.find(item => item.href === href)!;
  return { ...link, ...serviceVisuals[href] };
};
const projectServices = ["/website-design/", "/graphic-design/", "/services/app-software-development/"];

export const navigation: NavMenu[] = [
  {
    title: "Products",
    tagline: "Software your team runs.",
    groups: [
      { label: "ONYX apps", span: 2, links: apps.map(app => ({ title: app.name, href: `/onyx/${app.slug}/`, ...appVisuals[app.id] })) },
      { label: "Platform", span: 1, links: [
        { title: "Shared capabilities", href: "/onyx/capabilities/", detail: "Customers, teams, locations, and memberships", icon: "capabilities", tone: "violet" },
        { title: "App pricing", href: "/onyx/pricing/", detail: "Choose your apps. One monthly bill.", icon: "pricing", tone: "neutral" },
        { title: "Product updates", href: "/learn/product-updates/", detail: "Development status and planned work", icon: "updates", tone: "peach", badge: "Roadmap" },
      ] },
    ],
    featured: { eyebrow: "ONYX by Citryn", title: "Your business tools, working together.", detail: "Booking, checkout, texts, and newsletters in one workspace.", href: "/onyx/", cta: "Explore ONYX", art: "onyx" },
    footer: [{ title: "How to choose your apps", href: "/learn/choosing-apps/" }, { title: "Compare software and managed services", href: "/pricing/" }],
  },
  {
    title: "Services",
    tagline: "A team to manage the work.",
    groups: [
      { label: "Managed & ongoing", span: 2, links: serviceLinks.filter(item => !projectServices.includes(item.href)).map(item => service(item.href)) },
      { label: "Projects", span: 1, links: projectServices.map(service) },
    ],
    featured: { eyebrow: "Citryn services", title: "Bring us your goals. We’ll plan the work.", detail: "Strategy, creative, and execution around a clear scope.", href: "/services/", cta: "Explore Citryn services", art: "services" },
    footer: [{ title: "How managed plans work", href: "/services/managed-plans/" }, { title: "Request a consultation", href: "/get-started/?intent=consultation" }],
  },
  {
    title: "Solutions",
    tagline: "Begin with the outcome you want.",
    groups: [
      { label: "By goal", span: 2, links: solutions.map(item => ({ title: item.title, href: `/solutions/${item.slug}/`, detail: item.description, ...solutionVisuals[item.slug] })) },
      { label: "By who does the work", span: 1, links: [
        { title: "Run it with your team", href: "/onyx/", detail: "Choose your apps. Put your team in control.", icon: "team", tone: "neutral" },
        { title: "Have Citryn manage it", href: "/services/managed-plans/", detail: "Bring us your goals. We’ll manage the work.", icon: "citryn", tone: "gold" },
      ] },
    ],
    featured: { eyebrow: "Not sure yet?", title: "Find your fit.", detail: "A few questions. A clearer next step.", href: "/get-started/", cta: "Start the questions", art: "fit" },
    footer: [{ title: "All solutions", href: "/solutions/" }, { title: "Compare both paths", href: "/pricing/" }],
  },
  {
    title: "Learn",
    tagline: "Practical ideas for your next step.",
    groups: [
      { label: "Practical guides", span: 1, links: [
        { title: "Choose your ONYX apps", href: "/learn/choosing-apps/", detail: "Start with a workflow, then choose your tools", icon: "guide", tone: "blue" },
        { title: "Software or managed services?", href: "/learn/software-or-services/", detail: "Decide who will own the work", icon: "compare", tone: "gold" },
      ] },
      { label: "From the ONYX team", span: 1, links: [
        { title: "ONYX walkthroughs", href: "/learn/onyx-walkthroughs/", detail: "Booking, checkout, and customer marketing", icon: "walkthrough", tone: "teal" },
        { title: "Product updates", href: "/learn/product-updates/", detail: "Development status and the planned roadmap", icon: "updates", tone: "peach", badge: "Roadmap" },
      ] },
      { label: "Company", span: 1, links: [
        { title: "About Citryn", href: "/about/", detail: "Creative expertise. Practical technology.", icon: "about", tone: "neutral" },
      ] },
    ],
    featured: { eyebrow: "The library", title: "A little clarity for your next move.", detail: "Guides, walkthroughs, and product updates.", href: "/learn/", cta: "Explore the library", art: "learn" },
    footer: [{ title: "All guides & updates", href: "/learn/" }],
  },
  {
    title: "Pricing",
    tagline: "Two ways to work with Citryn.",
    groups: [
      { label: "Choose how you work", span: 3, layout: "cards", links: [
        { title: "ONYX app pricing", href: "/onyx/pricing/", detail: "Choose your apps. One monthly bill.", icon: "pricing", tone: "blue", points: ["Pick only the apps you need", "Your team manages the work", "Usage and location terms explained"] },
        { title: "Citryn custom plans", href: "/services/managed-plans/", detail: "An individual scope, managed by our team.", icon: "managed", tone: "gold", points: ["A proposal built around your goals", "Citryn handles the agreed work", "Advertising spend kept separate"] },
      ] },
    ],
    featured: { eyebrow: "Side by side", title: "Compare your options.", detail: "Software subscriptions and custom plans.", href: "/pricing/", cta: "Compare both", art: "pricing" },
    footer: [{ title: "Find your fit", href: "/get-started/" }],
  },
];
