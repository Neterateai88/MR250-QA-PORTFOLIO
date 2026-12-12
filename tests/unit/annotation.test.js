import { readFileSync } from "node:fs";
import { it, expect } from "vitest";
import { classify, agreement } from "../../src/quality.js";
const rows = JSON.parse(
  readFileSync(new URL("../../data/annotations.json", import.meta.url), "utf8"),
);
it("annotation fixture has unique IDs and valid labels", () => {
  expect(new Set(rows.map((r) => r.id)).size).toBe(rows.length);
  for (const row of rows) {
    expect(typeof row.text).toBe("string");
    for (const field of ["gold", "reviewerA", "reviewerB"])
      expect(["billing", "technical", "general", "review"]).toContain(
        row[field],
      );
  }
});
it.each(rows)("baseline matches synthetic gold $id", (row) =>
  expect(classify(row.text)).toBe(row.gold),
);
it("computes fixture reviewer agreement and gold match", () => {
  expect(
    agreement(
      rows.map((r) => r.reviewerA),
      rows.map((r) => r.reviewerB),
    ),
  ).toBe(0.8);
  for (const field of ["reviewerA", "reviewerB"])
    expect(
      agreement(
        rows.map((r) => r.gold),
        rows.map((r) => r[field]),
      ),
    ).toBe(0.9);
});
