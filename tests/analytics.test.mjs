import test from "node:test";
import assert from "node:assert/strict";
import {
  startAnalytics,
  stopAnalytics,
  trackContactClick,
  trackEvent,
} from "../lib/analytics.js";

const scripts = [];
globalThis.window = { location: { hostname: "www.demircatering.com" } };
globalThis.document = {
  cookie: "",
  createElement: () => ({}),
  head: { appendChild: (node) => scripts.push(node) },
};
const events = () =>
  (window.dataLayer ?? [])
    .map((args) => [...args])
    .filter(([kind]) => kind === "event");
const click = (href) =>
  trackContactClick({
    target: { closest: () => ({ getAttribute: () => href }) },
  });

test("Nothing loads or is sent before consent or without an ID", () => {
  trackEvent("teklif_formu", { menu: "standart" });
  click("tel:+905342736607");
  startAnalytics("");
  assert.equal(scripts.length, 0);
  assert.equal(window.dataLayer, undefined);
});
test("After consent, quote and contact taps are counted without numbers", () => {
  startAnalytics("G-TEST");
  assert.equal(scripts.length, 1);
  trackEvent("teklif_formu", { menu: "standart" });
  click("tel:+905342736607");
  click("https://wa.me/905342736607");
  click("mailto:teklif@example.com");
  click("/personel-yemegi/");
  assert.deepEqual(events(), [
    ["event", "teklif_formu", { menu: "standart" }],
    ["event", "telefon_tiklama", {}],
    ["event", "whatsapp_tiklama", {}],
    ["event", "eposta_tiklama", {}],
  ]);
});
test("Withdrawing consent stops counting", () => {
  stopAnalytics("G-TEST");
  click("tel:+905342736607");
  assert.equal(events().length, 4);
  assert.equal(window["ga-disable-G-TEST"], true);
});
