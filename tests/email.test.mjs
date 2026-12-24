import test from "node:test";
import assert from "node:assert/strict";
import { buildQuoteEmail } from "../lib/email.js";
import { calculateQuote } from "../lib/pricing.js";
import { site } from "../lib/site.js";

const fields = {
  name: "Örnek  Çelik & Metal",
  people: "35",
  date: "2027-01-11",
  region: "Avcılar",
  notes: "Öğle molası 12.30\nKapı 4",
};

test("Quote email carries the form details to the site address", () => {
  const mail = buildQuoteEmail(fields, calculateQuote("standart", 35, "intro"));
  const url = new URL(mail.href);
  assert.equal(url.protocol, "mailto:");
  assert.equal(url.pathname, site.email);
  assert.equal(mail.subject, "Teklif talebi: Örnek Çelik & Metal, 35 kişi");
  assert.equal(url.searchParams.get("subject"), mail.subject);
  const body = url.searchParams.get("body");
  assert.equal(body.replaceAll("\r\n", "\n"), mail.body);
  assert.ok(!/[^\r]\n/.test(body.replaceAll("\r\n", "")));
  for (const part of ["11.01.2027", "Bölge: Avcılar", "6.265 TL", "Kapı 4"])
    assert.ok(body.includes(part), part);
});

test("Event requests ask for a custom price in the email", () => {
  const mail = buildQuoteEmail(
    { ...fields, notes: "" },
    calculateQuote("ozel", 200),
  );
  assert.ok(mail.body.includes("Fiyat: Özel teklif talebi"));
  assert.ok(!mail.body.includes("Notlar:"));
});
