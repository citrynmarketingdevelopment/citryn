import { deliveryConfig, deliverLead, parseLead, isSameOrigin } from "@/lib/consultation";
export const runtime = "nodejs";
const json = (body: object, status: number) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
export async function POST(request: Request) {
  if (!isSameOrigin(request)) return json({ error: "Please submit from this website." }, 403);
  if (!request.headers.get("content-type")?.startsWith("application/json")) return json({ error: "Invalid request format." }, 415);
  const config = deliveryConfig();
  if (!config) return json({ error: "Online requests are not available yet. Please use our contact page." }, 503);
  const reader = request.body?.getReader();
  if (!reader) return json({ error: "Please complete the request." }, 400);
  let size = 0, text = "";
  const decoder = new TextDecoder();
  try {
    while (true) { const { done, value } = await reader.read(); if (done) break; size += value.byteLength; if (size > 24000) { await reader.cancel(); return json({ error: "Your request is too long." }, 413); } text += decoder.decode(value, { stream: true }); }
    text += decoder.decode();
  } catch { return json({ error: "Your request could not be read. Please retry." }, 400); }
  let body: unknown;
  try { body = JSON.parse(text); } catch { return json({ error: "Please check your request." }, 400); }
  const lead = parseLead(body);
  if (!lead) return json({ error: "Please check your contact details, website URL, and answers." }, 422);
  try { return json(await deliverLead(lead, config), 200); }
  catch { return json({ error: "We could not confirm receipt. Your details are still here. Retry this request; the same reference prevents duplicate delivery." }, 502); }
}
