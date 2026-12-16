
export const onyxAction = { href: "/onyx/", label: "Explore ONYX", closingLabel: "Explore ONYX" };
export const citrynTeamUrl = "/get-started/?intent=consultation";
export const campaignSteps = [
  { title: "Choose your audience", description: "Start with the people you want to reach. Bring your contacts, lists, and channel permissions into view.", label: "Audience", detail: "Newsletter subscribers", foot: "Reach the right people, with their permission." },
  { title: "Make it your message", description: "Write a text or build a newsletter. Make it your own, then preview it before it goes.", label: "Message", detail: "A new season starts here", foot: "A little personality. A clear next step." },
  { title: "Set the moment", description: "Review the recipients, sender, time zone, and expected usage. Then choose when your campaign goes out.", label: "Review & schedule", detail: "Ready when you are", foot: "Your timing. Your final review." },
  { title: "Keep the conversation going", description: "Follow delivery and engagement, and bring SMS replies into a shared inbox your team can work from.", label: "Conversations", detail: "Keep the connection going", foot: "The message is just the beginning." },
] as const;
export const showcaseTools = [
  { id: "sms", name: "SMS", title: "A message that feels personal.", description: "Shape your campaign, choose the moment, and keep the conversation going in a shared reply inbox.", summary: "Campaigns and a shared reply inbox." },
  { id: "newsletters", name: "Newsletters", title: "Make room for your message.", description: "Start with a layout. Add your content. Preview a newsletter that feels like your business, on every screen.", summary: "Content blocks, templates, and previews." },
  { id: "booking", name: "Booking", title: "Make space for your customers.", description: "Let customers find a time. Keep calendars, locations, and appointment changes connected to the way your business works.", summary: "Calendars, scheduling, and rescheduling." },
  { id: "pos", name: "POS", title: "A thoughtful finish to every visit.", description: "Bring products, services, checkout, and receipts together, with the customer context already in view.", summary: "Checkout, receipts, and customer context." },
] as const;
export const teamServices = [
  { title: "Find the direction", description: "Strategy, audience, positioning, and a clear scope." },
  { title: "Make it unmistakably yours", description: "Branding, websites, social content, and campaign creative." },
  { title: "Build what comes next", description: "SEO, paid media, and custom apps or software." },
] as const;
