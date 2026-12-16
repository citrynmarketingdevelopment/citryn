export type AnalyticsEvent = "fit_started" | "fit_recommended" | "consultation_accepted" | "signup_exit";
// Public, allowlisted values only. No budget, contact fields, query strings, or lead IDs.
export function track(event: AnalyticsEvent, recommendation?: "onyx" | "citryn" | "scope" | "compare") {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("citryn:analytics", { detail: { event, path: window.location.pathname, ...(recommendation ? { recommendation } : {}) } }));
}
