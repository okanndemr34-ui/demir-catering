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
  assert.equal(new Set(areaPageList.map((p) => p.path)).size, 5);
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
  for (let i = 0; i < words.length; i++)
    for (let j = i + 1; j < words.length; j++) {
      const shared = [...words[i]].filter((w) => words[j].has(w)).length;
      const ratio = shared / Math.min(words[i].size, words[j].size);
      assert.ok(
        ratio < 0.5,
        `${areaPageList[i].slug} / ${areaPageList[j].slug}: ${ratio}`,
      );
    }
});

test("Area page examples follow the catalog tariff", () => {
  const [esenyurt, hadimkoy, beylikduzu, buyukcekmece, avcilar] = areaPageList;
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
  assert.deepEqual(
    [beylikduzu, buyukcekmece, avcilar].map((page) =>
      page.local.examples.map((r) => [r.count, r.intro, r.regular]),
    ),
    [
      [
        [50, "8.950 TL", "10.950 TL"],
        [51, "9.129 TL", "10.659 TL"],
        [90, "16.110 TL", "18.810 TL"],
      ],
      [
        [12, "2.148 TL", "2.748 TL"],
        [25, "4.475 TL", "5.475 TL"],
        [80, "14.320 TL", "16.720 TL"],
      ],
      [
        [8, "1.432 TL", "1.832 TL"],
        [20, "3.580 TL", "4.580 TL"],
        [21, "3.759 TL", "4.599 TL"],
      ],
    ],
  );
});
