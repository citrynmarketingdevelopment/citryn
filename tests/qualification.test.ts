import { test } from "node:test";
import assert from "node:assert/strict";
import { recommend, parseQualification, emptyQualification, type Qualification } from "../src/lib/qualification.ts";
import { MANAGED_MINIMUM, httpsUrl } from "../src/content/site.ts";
const sample = (overrides: Partial<Qualification> = {}): Qualification => ({ ...emptyQualification, needs: ["sms"], ownership: "citryn", budget: MANAGED_MINIMUM, ...overrides });
test("managed threshold includes exactly $1,200 and excludes $1,199", () => {
  assert.equal(recommend(sample({ budget: 1199 })).kind, "scope");
  assert.equal(recommend(sample({ budget: 1200 })).kind, "citryn");
  assert.equal(recommend(sample({ budget: 1201 })).kind, "citryn");
});
test("software remains self-service at any budget; low-budget managed work needs explicit willingness", () => {
  for (const budget of [0, 500, 1200, 5000, null]) assert.equal(recommend(sample({ ownership: "team", budget })).kind, "onyx");
  assert.equal(recommend(sample({ budget: 800, willingToManage: true })).kind, "onyx");
  assert.equal(recommend(sample({ budget: 800, willingToManage: false })).kind, "scope");
});
test("custom or mixed needs never become a software-only recommendation", () => {
  for (const needs of [["website"], ["seo", "sms"], ["development", "booking"]] as Qualification["needs"][]) {
    assert.equal(recommend(sample({ needs, budget: 100, willingToManage: true })).kind, "scope");
    assert.equal(recommend(sample({ needs, budget: 1200 })).kind, "citryn");
    assert.notEqual(recommend(sample({ needs, ownership: "team" })).kind, "onyx");
  }
});
test("one-time custom projects bypass the monthly threshold", () => {
  for (const budget of [0, 100, null]) assert.equal(recommend(sample({ needs: ["branding"], engagement: "project", budget })).kind, "citryn");
});
test("undecided preferences or managed budget lead to comparison", () => {
  assert.equal(recommend(sample({ ownership: "unsure" })).kind, "compare");
  assert.equal(recommend(sample({ budget: null })).kind, "compare");
  assert.equal(recommend(sample({ needs: [] })).kind, "compare");
});
test("shared capabilities do not silently select all apps or invent membership SKUs", () => {
  assert.deepEqual(recommend(sample({ needs: ["memberships", "teams", "sms"], ownership: "team" })).apps, ["sms"]);
});
test("reject malformed input and future features", () => {
  for (const budget of [-1, Infinity, NaN, "1200"]) assert.equal(parseQualification({ ...sample(), budget }), null);
  for (const needs of [["ai"], ["tasks"], "sms"]) assert.equal(parseQualification({ ...sample(), needs }), null);
  assert.equal(parseQualification({ ...sample(), ownership: "robot" }), null);
  assert.deepEqual(parseQualification(sample({ needs: ["sms", "sms"] }))?.needs, ["sms"]);
});
test("application destinations require HTTPS and no embedded credentials", () => {
  for (const value of [undefined, "javascript:alert(1)", "http://example.com", "https://user:pass@example.com"]) assert.equal(httpsUrl(value), undefined);
  assert.equal(httpsUrl("https://example.com/login"), "https://example.com/login");
});
