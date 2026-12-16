import { MANAGED_MINIMUM, type AppId } from "../content/site.ts";
export const needs = [
  { id: "booking", label: "Online booking", kind: "software" },
  { id: "pos", label: "Checkout & payments", kind: "software" },
  { id: "sms", label: "SMS campaigns & replies", kind: "software" },
  { id: "newsletters", label: "Email newsletters", kind: "software" },
  { id: "memberships", label: "Customer memberships", kind: "software" },
  { id: "teams", label: "Teams, locations & customer profiles", kind: "software" },
  { id: "website", label: "A website", kind: "service" },
  { id: "branding", label: "Branding & design", kind: "service" },
  { id: "social", label: "Managed social & content", kind: "service" },
  { id: "seo", label: "SEO & visibility", kind: "service" },
  { id: "campaigns", label: "Managed campaigns", kind: "service" },
  { id: "reputation", label: "Reputation management", kind: "service" },
  { id: "development", label: "Custom software", kind: "service" },
  { id: "unsure", label: "Help deciding", kind: "other" },
] as const;
export type NeedId = typeof needs[number]["id"];
export type Qualification = { needs: NeedId[]; engagement: "ongoing" | "project" | "unsure"; ownership: "team" | "citryn" | "unsure"; willingToManage: boolean; budget: number | null };
export type Recommendation = { kind: "onyx" | "citryn" | "scope" | "compare"; title: string; reason: string; apps: AppId[] };
export const emptyQualification: Qualification = { needs: [], engagement: "ongoing", ownership: "unsure", willingToManage: false, budget: null };
export function recommend(input: Qualification): Recommendation {
  const selectedApps = (["booking", "pos", "sms", "newsletters"] as AppId[]).filter(id => input.needs.includes(id));
  const custom = input.needs.some(id => needs.find(need => need.id === id)?.kind === "service");
  const below = input.budget !== null && input.budget < MANAGED_MINIMUM;
  const result = (kind: Recommendation["kind"], title: string, reason: string): Recommendation => ({ kind, title, reason, apps: selectedApps });
  if (input.engagement === "project" && custom) return result("citryn", "Let’s talk about your project.", "A focused project needs its own scope and quote. The monthly managed-plan threshold does not apply to one-time work.");
  if (custom) return result(below && input.engagement === "ongoing" ? "scope" : "citryn", "Your goals call for custom work.", below && input.engagement === "ongoing" ? "Your budget is below the managed-plan qualification level. We can discuss scope; ONYX alone cannot deliver the custom services you selected." : "Citryn can review the custom services you selected and define the work. Any ONYX access included will be specified in your proposal.");
  if (!input.needs.length || input.needs.includes("unsure") || input.ownership === "unsure" || input.engagement === "unsure") return result("compare", "Let’s find the right kind of support.", "ONYX gives your team software to manage. Citryn manages agreed marketing work for you. You can explore either path or ask us to help decide.");
  if (input.ownership === "team") return result("onyx", "ONYX looks like a good fit.", "Your team can manage the tools you selected with a monthly software subscription. Actual cost depends on your apps, locations, and usage.");
  if (input.budget === null) return result("compare", "Let’s talk through the scope and budget.", "You prefer Citryn to manage the work. A consultation request can help establish a suitable scope and budget; ONYX requires someone on your team to run it.");
  if (!below) return result("citryn", "A Citryn-managed plan looks like a good fit.", "Your management preference and budget fit a conversation about a custom plan. Your proposal will define the work and any included ONYX access. Day-to-day booking and checkout remain your team’s responsibility unless explicitly scoped.");
  if (input.willingToManage) return result("onyx", "Consider ONYX with your own team.", "Your budget is below the managed-plan qualification level, and you’re open to managing the work. Explore the apps and their commercial terms to check the fit.");
  return result("scope", "Let’s discuss what is practical.", "Your budget is below the managed-plan qualification level, and you need someone to manage the work. ONYX supplies software, so it would not replace the team you need.");
}
export function parseQualification(value: unknown): Qualification | null {
  if (!value || typeof value !== "object") return null;
  const q = value as Record<string, unknown>;
  if (!Array.isArray(q.needs) || q.needs.length > needs.length || !q.needs.every(id => needs.some(n => n.id === id))) return null;
  if (!["ongoing", "project", "unsure"].includes(q.engagement as string) || !["team", "citryn", "unsure"].includes(q.ownership as string) || typeof q.willingToManage !== "boolean") return null;
  if (q.budget !== null && (typeof q.budget !== "number" || !Number.isFinite(q.budget) || q.budget < 0 || q.budget > 100000000)) return null;
  return { needs: [...new Set(q.needs)] as NeedId[], engagement: q.engagement as Qualification["engagement"], ownership: q.ownership as Qualification["ownership"], willingToManage: q.willingToManage, budget: q.budget as number | null };
}
