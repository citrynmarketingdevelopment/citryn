// Existing public contact destination until the owner confirms new lead routing.
export const contactUrl = "/get-started/";

export const heroLead = "Turn ideas into";
export const heroPhrases = ["distinctive brands.", "better websites.", "focused campaigns.", "connected software."];

export const startPaths = [
  { id: "consultation", title: "Request a Consultation", detail: "Talk through the opportunity and the kind of support that could fit.", href: `${contactUrl}?intent=consultation` },
  { id: "quote", title: "Get a Quote", detail: "Tell us about the project and the scope you have in mind.", href: `${contactUrl}?intent=quote` },
  { id: "onyx", title: "Discover ONYX", detail: "Affordable marketing software to run yourself. Bring in our team when you need more.", href: "/onyx/" },
] as const;

export const services = [
  { title: "Websites", cta: "Explore Websites", description: "Make a stronger first impression and give visitors a clear next step.", scope: "Custom websites and redesigns, content structure, responsive development, and ongoing optimization. We define the platform, features, and support around your business.", tags: ["Web design", "Development", "Optimization"] },
  { title: "App & Software Development", cta: "Explore Development", description: "Turn a useful idea into a thoughtful digital experience.", scope: "Product planning, UI/UX, mobile and web applications, and scoped integrations. Start with the people using it, then build the workflow they need.", tags: ["Product strategy", "UI/UX", "Custom software"] },
  { title: "Branding & Design", cta: "Explore Branding & Design", description: "Make every touchpoint feel like the same recognizable brand.", scope: "Identity development, logos, visual direction, digital creative, and print collateral. The project scope defines the assets and applications your business needs.", tags: ["Identity", "Art direction", "Creative"] },
  { title: "Social & Content", cta: "Explore Social & Content", description: "Bring consistency, personality, and purpose to the way you show up.", scope: "Content planning, graphic design, original photo and video production, reels, and stories. Channels, cadence, approvals, and reporting are shaped around each engagement.", tags: ["Content strategy", "Photo & video", "Social"] },
  { title: "SEO & Visibility", cta: "Explore SEO & Visibility", description: "Connect useful content and a stronger website around how people search.", scope: "Technical structure, website performance, content priorities, and ongoing search optimization. We identify the issues and opportunities that matter to your site.", tags: ["Technical SEO", "Content", "Search strategy"] },
  { title: "Paid Media & Campaigns", cta: "Explore Paid Media", description: "Bring your audience, message, and offer into focus.", scope: "Campaign strategy, creative, landing experiences, and measurement for paid social on Facebook, Instagram, and LinkedIn. Media spend and management scope are defined separately.", tags: ["Paid social", "Campaign creative", "Measurement"] },
];

export const onyxTools = [
  { name: "SMS", scope: "Campaigns, templates, scheduling, and a shared reply inbox." },
  { name: "Newsletters", scope: "Starter layouts and reusable templates with desktop and mobile preview." },
  { name: "Booking", scope: "Public and staff booking, calendars, location schedules, and rescheduling." },
  { name: "POS", scope: "Checkout for products and services, with tax, tips, and receipts." },
];

export const processSteps = [
  { title: "Understand the goal.", detail: "We start with your business, your audience, and the opportunity you want to pursue." },
  { title: "Define the work.", detail: "Bring the priorities, scope, and direction into focus before creating." },
  { title: "Make it real.", detail: "Connect the strategy with the design, content, and development the project needs." },
  { title: "Keep improving.", detail: "Review what the work is doing and discuss the right next steps." },
];

export const questions = [
  { question: "What is the difference between ONYX and Citryn plans?", answer: "ONYX is software your own team manages. With a Citryn-managed plan, our team handles the agreed marketing work. Choose based on the tools you need and who will do the work." },
  { question: "Can I choose just one ONYX app?", answer: "Yes. Booking, POS, SMS, and Newsletters are modular. Choose one or combine several, with selected apps on one monthly bill. Pricing, location quantities, and usage allowances are explained with the commercial terms." },
  { question: "Is ONYX included in a Citryn plan?", answer: "Your custom proposal specifies any included ONYX access, apps, and responsibilities. Many managed SMS marketing plans include ONYX access, but there is no automatic all-app bundle." },
  { question: "Can we work with Citryn on one project?", answer: "Yes. A website, brand, or custom application can have its own project scope and quote. The monthly managed-plan qualification threshold does not apply to one-time projects." },
  { question: "Does ONYX include AI or task management?", answer: "Task management and AI assistance for email, SMS, and social media campaigns are planned future updates. They are not included in current purchase recommendations. See product updates for the development status." },
  { question: "Does the fit assessment book a meeting?", answer: "No. It recommends a path and lets you request a consultation. Citryn reviews the request and contacts you to arrange the conversation. You can choose either path regardless of the recommendation." },
];
