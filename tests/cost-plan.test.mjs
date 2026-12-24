import test from "node:test";
import assert from "node:assert/strict";
import { calculateQuote, costPlan } from "../lib/pricing.js";
import { quoteDetails } from "../lib/whatsapp.js";

test("Weekly and monthly cost use the right tariff and day count", () => {
  assert.deepEqual(costPlan("standart", 20, "intro", 5), {
    week: "17.900 TL",
    month: "100.760 TL",
    monthDays: 22,
  });
  assert.deepEqual(costPlan("premium", 21, "regular", 6), {
    week: "33.894 TL",
    month: "146.874 TL",
    monthDays: 26,
  });
  for (const args of [
    ["standart", 101, "intro", 5],
    ["standart", 0, "intro", 5],
    ["et-baklava", 20, "intro", 5],
    ["standart", 20, "intro", 3],
  ])
    assert.equal(costPlan(...args), null);
});

test("Working days reach the message only when chosen", () => {
  const fields = { name: "A", people: "20", date: "2027-01-04", region: "B" };
  const quote = calculateQuote("standart", 20);
  const text = (f) => quoteDetails(f, quote).join("\n");
  assert.match(text({ ...fields, days: "6" }), /haftada 6 gün/);
  assert.doesNotMatch(text(fields), /haftada/);
});
