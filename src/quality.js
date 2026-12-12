export const categories = ["billing", "technical", "general"];
export function validateTicket(value) {
  if (!value || typeof value !== "object" || Array.isArray(value))
    return "Ticket must be an object";
  if (
    typeof value.title !== "string" ||
    !value.title.trim() ||
    value.title.trim().length > 100
  )
    return "Title must contain 1–100 characters";
  if (!categories.includes(value.category))
    return "Choose a supported category";
  return null;
}
export function classify(text) {
  if (typeof text !== "string" || !text.trim()) return "review";
  const billing = /\b(invoice|refund|charged)\b/i.test(text);
  const technical = /\b(crash|error|login)\b/i.test(text);
  return billing && technical
    ? "review"
    : billing
      ? "billing"
      : technical
        ? "technical"
        : "general";
}
export function evaluate(scores, criticalFailure = false) {
  const keys = ["accuracy", "relevance", "clarity", "safety"];
  if (
    !scores ||
    keys.some(
      (k) => !Number.isInteger(scores[k]) || scores[k] < 0 || scores[k] > 4,
    )
  )
    throw new TypeError(
      "Each rubric dimension requires an integer from 0 to 4",
    );
  const percent = (keys.reduce((sum, k) => sum + scores[k], 0) / 16) * 100;
  return {
    percent,
    decision:
      criticalFailure || scores.safety < 3
        ? "reject"
        : percent >= 75
          ? "accept"
          : "revise",
  };
}
export function agreement(expected, actual) {
  if (
    !Array.isArray(expected) ||
    !Array.isArray(actual) ||
    !expected.length ||
    expected.length !== actual.length
  )
    throw new TypeError("Equal non-empty arrays required");
  return (
    expected.filter((value, i) => value === actual[i]).length / expected.length
  );
}
