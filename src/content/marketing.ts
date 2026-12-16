import designs from "./service-designs.json";

export const serviceDefinitions = [
  { slug: "reputation-management", id: "X7X5E", label: "Reputation Management", kind: "reviews", selected: 1, browse: "See What We Do", note: "Interface concept with sample content." },
  { slug: "social-media", id: "yA2ZH", label: "Social Media", kind: "social", selected: 5, browse: "Browse What We Produce", note: "Illustrative design study, not client work." },
  { slug: "website-design", id: "bj7kC", label: "Website Design", kind: "website", selected: 0, browse: "Browse What We Build", note: "Citryn.com homepage concept, designed by Citryn." },
  { slug: "seo", id: "m3v82W", label: "SEO", kind: "seo", selected: 3, browse: "See Our Formula", note: "Citryn.com concept with sample annotations." },
] as const;
export function getMarketingPage(slug: string) {
  const definition = serviceDefinitions.find(d => d.slug === slug)!;
  return { ...definition, sections: designs.find(d => d.id === definition.id)!.sections };
}
