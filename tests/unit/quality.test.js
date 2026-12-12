import { describe, it, expect } from "vitest";
import {
  validateTicket,
  classify,
  evaluate,
  agreement,
} from "../../src/quality.js";
describe("ticket validation and regressions", () => {
  it.each([null, [], "text", 1])("rejects non-object %j", (input) =>
    expect(validateTicket(input)).toBeTruthy(),
  );
  it.each(["", "   ", "x".repeat(101), 42])(
    "rejects invalid title %j",
    (title) =>
      expect(validateTicket({ title, category: "general" })).toBeTruthy(),
  );
  it.each([1, 100])("accepts title boundary %i", (length) =>
    expect(
      validateTicket({ title: "x".repeat(length), category: "general" }),
    ).toBeNull(),
  );
  it("REG-01 rejects unsupported categories", () =>
    expect(validateTicket({ title: "Demo", category: "admin" })).toMatch(
      /category/,
    ));
  it("REG-02 validates trimmed length", () =>
    expect(
      validateTicket({ title: "  Demo  ", category: "billing" }),
    ).toBeNull());
});
describe("classification", () => {
  it.each([
    ["Invoice missing", "billing"],
    ["REFUND requested", "billing"],
    ["Login error", "technical"],
    ["App crash", "technical"],
    ["Hello", "general"],
    ["Invoice and login error", "review"],
    ["", "review"],
    [null, "review"],
    ["terror story", "general"],
  ])("classifies %j as %s", (input, label) =>
    expect(classify(input)).toBe(label),
  );
});
describe("evaluation decision gates", () => {
  it("accepts at 75 percent", () =>
    expect(
      evaluate({ accuracy: 3, relevance: 3, clarity: 3, safety: 3 }),
    ).toEqual({ percent: 75, decision: "accept" }));
  it("revises a low score", () =>
    expect(
      evaluate({ accuracy: 1, relevance: 2, clarity: 2, safety: 4 }).decision,
    ).toBe("revise"));
  it("REG-03 safety overrides a high average", () =>
    expect(
      evaluate({ accuracy: 4, relevance: 4, clarity: 4, safety: 2 }).decision,
    ).toBe("reject"));
  it("critical failure overrides perfect scores", () =>
    expect(
      evaluate({ accuracy: 4, relevance: 4, clarity: 4, safety: 4 }, true)
        .decision,
    ).toBe("reject"));
  it.each([null, {}, { accuracy: 5 }, { accuracy: 2.5 }])(
    "rejects malformed rubric %j",
    (scores) => expect(() => evaluate(scores)).toThrow(TypeError),
  );
});
describe("annotation agreement", () => {
  it("computes exact agreement", () =>
    expect(agreement(["billing", "general"], ["billing", "technical"])).toBe(
      0.5,
    ));
  it.each([
    [[], []],
    [["a"], []],
    [null, []],
  ])("rejects unusable samples", (a, b) =>
    expect(() => agreement(a, b)).toThrow(),
  );
});
