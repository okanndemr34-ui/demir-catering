import test from "node:test";
import assert from "node:assert/strict";
import { areaPageList } from "../lib/area-pages.js";
import { areas, packages } from "../lib/catalog.js";

const textOf = (page) =>
  JSON.stringify([
    page.h1,
    page.intro,
    page.highlights,
    page.local.lead,
    page.local.cards,
    page.local.checklist,
    page.faqs,
  ]);

test("Area pages use served regions, own paths and search-length metadata", () => {
  assert.equal(new Set(areaPageList.map((p) => p.path)).size, 2);
  for (const page of areaPageList) {
    assert.ok(areas.includes(page.area));
    assert.equal(page.path, `/${page.slug}/`);
    assert.ok(page.title.includes(page.area) && page.title.length <= 65);
    assert.ok(page.description.length >= 110 && page.description.length <= 165);
    assert.ok(packages[page.defaultPackage].regular);
  }
});

test("Area page copy is not the same text with the name swapped", () => {
  const words = areaPageList.map(
    (p) =>
      new Set(
        textOf(p)
          .toLocaleLowerCase("tr")
          .match(/\p{L}{4,}/gu),
      ),
  );
  const shared = [...words[0]].filter((w) => words[1].has(w)).length;
  assert.ok(shared / Math.min(words[0].size, words[1].size) < 0.5);
});

test("Area page examples follow the catalog tariff", () => {
  const [esenyurt, hadimkoy] = areaPageList;
  assert.deepEqual(
    esenyurt.local.examples.map((r) => [r.intro, r.regular]),
    [
      ["2.685 TL", "3.435 TL"],
      ["6.265 TL", "7.665 TL"],
      ["10.740 TL", "12.540 TL"],
    ],
  );
  assert.deepEqual(
    hadimkoy.local.examples.map((r) => [r.intro, r.regular]),
    [
      ["8.360 TL", "10.760 TL"],
      ["15.675 TL", "19.425 TL"],
      ["20.900 TL", "25.900 TL"],
    ],
  );
});
