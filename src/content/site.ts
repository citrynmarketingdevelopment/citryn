export const MANAGED_MINIMUM = 1200;
export const managedMinimumLabel = `$${MANAGED_MINIMUM.toLocaleString("en-US")}`;
export const siteUrl = "https://citryn.com";
export const legacyContactUrl = "https://citryn.com/contact-us/";
export const privacyUrl = "https://citryn.com/privacy-practices/";
export const smsTermsUrl = "https://citryn.com/sms-terms/";
export function httpsUrl(value: string | undefined): string | undefined {
  try { const url = new URL(value?.trim() || ""); return url.protocol === "https:" && !url.username && !url.password ? url.href : undefined; } catch { return undefined; }
}
export const onyxAccess = {
  available: process.env.NEXT_PUBLIC_ONYX_AVAILABLE === "true",
  signup: httpsUrl(process.env.NEXT_PUBLIC_ONYX_SIGNUP_URL),
  login: httpsUrl(process.env.NEXT_PUBLIC_ONYX_LOGIN_URL),
};
export const onyxStatus = onyxAccess.available ? "Choose the apps that fit your business." : "ONYX is in development. Public signup and commercial terms have not been announced.";
export const indexable = process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true";
export type AppId = "booking" | "pos" | "sms" | "newsletters";
export const apps = [
  { id: "booking", slug: "booking", name: "Booking", short: "Make room for your customers.", description: "Let customers book appointments while your team manages schedules and availability.", features: ["Online appointments and staff calendars", "Location schedules and availability", "Appointment changes and rescheduling", "Customer memberships through qualifying apps"], workflow: ["Set your services and availability", "Let customers choose a time", "Manage the appointment from your calendar"], billing: "Booking quantities depend on active locations. Customer membership capabilities are distinct from your ONYX subscription." },
  { id: "pos", slug: "pos", name: "POS & Payments", short: "A thoughtful finish to every visit.", description: "Handle customer and walk-in checkout, tips, payments, and refunds.", features: ["Checkout for products and services", "Tips, payments, and receipts", "Refund handling", "Customer context and memberships"], workflow: ["Choose the products or services", "Review checkout and payment", "Keep the receipt with the customer record"], billing: "POS quantities depend on active locations. Payment processing charges and any hardware requirements will be explained with the commercial terms." },
  { id: "sms", slug: "sms", name: "SMS Marketing", short: "Start a conversation. Keep it going.", description: "Send text campaigns and manage customer replies in a shared inbox.", features: ["Audience lists and campaign preparation", "Message templates and scheduling", "Shared SMS reply inbox", "Delivery, replies, and usage visibility"], workflow: ["Choose an audience with permission to receive messages", "Write, review, and schedule your message", "Follow delivery and respond to replies"], billing: "SMS is selected per business. Messaging allowances and additional credits are separate from unlimited sending; approved rates will be published here." },
  { id: "newsletters", slug: "email-marketing", name: "Email Marketing", short: "Make room for your message.", description: "Build and send newsletters that keep your audience connected to your business.", features: ["Layouts and reusable templates", "Content blocks and campaign preparation", "Desktop and mobile previews", "Scheduling and engagement indicators"], workflow: ["Choose your newsletter audience", "Add your content and preview the layout", "Review, schedule, and follow engagement"], billing: "The Newsletters app is selected per business. Email allowances and additional usage will be listed with approved pricing." },
] as const satisfies readonly { id: AppId; slug: string; name: string; short: string; description: string; features: readonly string[]; workflow: readonly string[]; billing: string }[];
// Populate only from approved commercial terms, never sandbox prices.
export type CommercialOffer = { displayPrice: string; basis: string; allowances: string; additionalCharges: string };
export const approvedOffers: Partial<Record<AppId, CommercialOffer>> = {};
export const serviceLinks = [
  { title: "Managed Plans", href: "/services/managed-plans/", detail: "Strategy and execution, managed by Citryn" },
  { title: "Website Design", href: "/website-design/", detail: "A clearer presence and a useful customer experience" },
  { title: "Branding & Graphic Design", href: "/graphic-design/", detail: "Identity, digital creative, and print" },
  { title: "Social & Content", href: "/social-media/", detail: "Content planning, production, and engagement" },
  { title: "SEO", href: "/seo/", detail: "Search visibility and ongoing optimization" },
  { title: "Paid Campaigns", href: "/services/paid-campaigns/", detail: "Audience, creative, and paid promotion" },
  { title: "Reputation Management", href: "/reputation-management/", detail: "Reviews and customer communication" },
  { title: "App & Software Development", href: "/services/app-software-development/", detail: "Custom tools built around your workflow" },
];
export const solutions = [
  { slug: "get-found", title: "Get found", description: "Build a clearer presence where your next customers are looking.", need: "A customer needs to understand what you do, trust your business, and know what to do next.", onyx: "Use SMS or newsletters to stay connected once people have chosen to hear from you. ONYX does not replace a website project or managed SEO.", services: "Citryn can shape your website, identity, search strategy, and paid campaigns around how customers discover you.", appIds: ["sms", "newsletters"], serviceHrefs: ["/website-design/", "/seo/", "/services/paid-campaigns/"] },
  { slug: "bookings-and-checkout", title: "Manage bookings and checkout", description: "Connect the appointment, the visit, and the payment.", need: "Your team needs to see availability, keep appointments organized, and finish each visit with a clear checkout.", onyx: "Combine Booking and POS for scheduling and checkout, with connected customer information and qualifying customer membership capabilities.", services: "Citryn can create the website and supporting creative that introduce your business. Your team still manages appointments and checkout unless a proposal explicitly says otherwise.", appIds: ["booking", "pos"], serviceHrefs: ["/website-design/", "/graphic-design/"] },
  { slug: "bring-customers-back", title: "Bring customers back", description: "Give your customers a reason to stay connected.", need: "A useful update, a timely offer, and a thoughtful reply can keep the relationship going beyond the first visit.", onyx: "Prepare newsletters, send SMS campaigns, and work through customer replies with your own team. Add Booking or POS when customer memberships fit your business.", services: "Citryn can plan and manage the agreed campaign work, including creative and content. Your proposal defines channels, responsibilities, and any included ONYX access.", appIds: ["sms", "newsletters", "booking", "pos"], serviceHrefs: ["/services/managed-plans/", "/social-media/", "/reputation-management/"] },
  { slug: "teams-and-locations", title: "Manage teams and locations", description: "Keep the people and places in your business connected.", need: "As more people participate, permissions, location context, and shared customer information matter.", onyx: "Manage staff, permissions, and locations within the apps you select. Your team owns the day-to-day operations.", services: "Citryn can coordinate your agreed marketing work across locations or discuss a custom application when your workflow needs something different.", appIds: ["booking", "pos", "sms", "newsletters"], serviceHrefs: ["/services/managed-plans/", "/services/app-software-development/"] },
] as const;
