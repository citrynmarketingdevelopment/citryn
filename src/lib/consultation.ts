import { httpsUrl } from "../content/site.ts";
import { parseQualification, recommend } from "./qualification.ts";

export function deliveryConfig() {
  const url = httpsUrl(process.env.CONSULTATION_WEBHOOK_URL);
  const token = process.env.CONSULTATION_WEBHOOK_TOKEN?.trim();
  return process.env.CONSULTATION_DELIVERY_ENABLED === "true" && url && token ? { url, token } : null;
}
export function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    // Next's internal request URL may use localhost behind the public Host.
    // The browser supplies Host; the trusted ingress supplies forwarded protocol.
    const internal = new URL(request.url);
    const host = request.headers.get("host") || internal.host;
    const forwarded = request.headers.get("x-forwarded-proto");
    const protocol = forwarded === "https" ? "https:" : forwarded === "http" ? "http:" : internal.protocol;
    return origin === new URL(`${protocol}//${host}`).origin;
  } catch { return false; }
}
function field(value: unknown, max: number, required = false): string | null {
  if (typeof value !== "string") return required ? null : "";
  const text = value.trim();
  return text.length > max || (required && !text) || /[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(text) ? null : text;
}
export function parseLead(value: unknown) {
  if (!value || typeof value !== "object") return null;
  const data = value as Record<string, unknown>;
  const qualification = parseQualification(data.qualification);
  if (!qualification || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(String(data.requestId))) return null;
  if (!data.contact || typeof data.contact !== "object" || data.companyWebsite) return null;
  const contact = data.contact as Record<string, unknown>;
  const name = field(contact.name, 120, true), email = field(contact.email, 254, true), business = field(contact.business, 160, true);
  const phone = field(contact.phone, 60), website = field(contact.website, 500), brief = field(contact.brief, 4000);
  if ([name, email, business, phone, website, brief].includes(null) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email!)) return null;
  if (website) { try { if (!["http:", "https:"].includes(new URL(website).protocol)) return null; } catch { return null; } }
  const source = typeof data.source === "string" && /^\/(?:$|(?:onyx|services|solutions|learn)(?:\/[a-z-]+)?\/?$|(?:get-started|pricing|about|graphic-design|website-design|seo|social-media|reputation-management)\/?$)/.test(data.source) ? data.source : "/get-started/";
  const entryIntent = ["fit", "consultation", "quote", "onyx"].includes(data.entryIntent as string) ? data.entryIntent : "fit";
  return { requestId: data.requestId as string, contact: { name: name!, email: email!, business: business!, phone: phone!, website: website!, brief: brief! }, qualification, recommendation: recommend(qualification), source, entryIntent };
}

// The receiving service must durably accept and deduplicate by requestId before
// returning { accepted: true, requestId }. Retries retain the same key and body.
export async function deliverLead(lead: NonNullable<ReturnType<typeof parseLead>>, config: NonNullable<ReturnType<typeof deliveryConfig>>, send: typeof fetch = fetch) {
  const response = await send(config.url, {
    method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${config.token}`, "Idempotency-Key": lead.requestId },
    body: JSON.stringify({ version: 1, ...lead }), redirect: "error", signal: AbortSignal.timeout(10000), cache: "no-store",
  });
  if (!response.ok) throw new Error("Delivery was not acknowledged");
  const acknowledgment = await response.json();
  if (acknowledgment?.accepted !== true || acknowledgment.requestId !== lead.requestId) throw new Error("No durable acceptance acknowledgment");
  return { accepted: true, requestId: lead.requestId };
}
