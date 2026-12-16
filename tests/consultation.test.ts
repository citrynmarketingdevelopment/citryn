import { test } from "node:test";
import assert from "node:assert/strict";
import { parseLead, deliverLead, deliveryConfig, isSameOrigin } from "../src/lib/consultation.ts";
import { emptyQualification } from "../src/lib/qualification.ts";
const id = "14d02465-4998-4ba7-a5ca-d84f0d2c6e28";
const payload = () => ({ requestId: id, contact: { name: "Test Person", email: "person@example.test", business: "Test Business", brief: "Synthetic test request" }, qualification: { ...emptyQualification, needs: ["seo", "sms"], ownership: "citryn", budget: 1000 }, recommendation: { kind: "onyx" }, source: "/services/managed-plans/", entryIntent: "fit" });
test("origin follows the public host and ingress protocol without allowing foreign sites", () => {
  const request = (origin: string) => new Request("http://localhost:3219/api/consultation", { headers: { host: "citryn.com", "x-forwarded-proto": "https", origin } });
  assert.equal(isSameOrigin(request("https://citryn.com")), true);
  for (const origin of ["https://evil.example", "http://citryn.com", "https://citryn.com.evil.example", "null"]) assert.equal(isSameOrigin(request(origin)), false);
});
test("server recomputes recommendation and keeps source and answers", () => {
  const lead = parseLead(payload());
  assert.ok(lead);
  assert.equal(lead.recommendation.kind, "scope");
  assert.equal(lead.qualification.budget, 1000);
  assert.equal(lead.source, "/services/managed-plans/");
});
test("invalid contact, excessive input, bots, and non-web URLs are rejected", () => {
  assert.equal(parseLead({ ...payload(), requestId: "bad" }), null);
  assert.equal(parseLead({ ...payload(), companyWebsite: "spam" }), null);
  for (const contact of [{ ...payload().contact, email: "bad" }, { ...payload().contact, name: "" }, { ...payload().contact, brief: "x".repeat(4001) }, { ...payload().contact, website: "javascript:alert(1)" }]) assert.equal(parseLead({ ...payload(), contact }), null);
});
test("source strips private queries and external locations", () => {
  for (const source of ["/get-started/?email=private@example.test", "https://other.example/", "/private/people"]) assert.equal(parseLead({ ...payload(), source })?.source, "/get-started/");
});
test("submission remains disabled without explicitly enabled real delivery", () => {
  const prior = process.env.CONSULTATION_DELIVERY_ENABLED;
  delete process.env.CONSULTATION_DELIVERY_ENABLED;
  assert.equal(deliveryConfig(), null);
  if (prior !== undefined) process.env.CONSULTATION_DELIVERY_ENABLED = prior;
});
test("successful retries use the same idempotency key and payload", async () => {
  const calls: RequestInit[] = [];
  const mock = (async (_url: unknown, options: RequestInit) => { calls.push(options); return Response.json({ accepted: true, requestId: id }); }) as typeof fetch;
  const lead = parseLead(payload())!;
  for (let i = 0; i < 2; i++) assert.deepEqual(await deliverLead(lead, { url: "https://receiver.example.test", token: "test-token" }, mock), { accepted: true, requestId: id });
  assert.deepEqual(calls[0].headers, calls[1].headers);
  assert.equal((calls[0].headers as Record<string, string>)["Idempotency-Key"], id);
  assert.equal(calls[0].body, calls[1].body);
  assert.equal(calls[0].redirect, "error");
});
test("HTTP errors, ambiguous success, wrong IDs, and network failures never become accepted", async () => {
  const replies = [() => new Response("failed", { status: 500 }), () => Response.json({ ok: true }), () => Response.json({ accepted: true, requestId: "another-request" }), () => { throw new Error("timeout"); }];
  for (const reply of replies) await assert.rejects(deliverLead(parseLead(payload())!, { url: "https://receiver.example.test", token: "test-token" }, (async () => reply()) as typeof fetch));
});
