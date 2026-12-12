import { test, expect } from "@playwright/test";
test.beforeEach(async ({ page }) => {
  let tickets = [];
  await page.route("**/api/tickets", async (route) => {
    if (route.request().method() === "POST") {
      const input = route.request().postDataJSON();
      const ticket = { ...input, id: tickets.length + 1, status: "open" };
      tickets.push(ticket);
      await route.fulfill({ status: 201, json: ticket });
    } else await route.fulfill({ json: { tickets } });
  });
  await page.goto("/");
});
test("UI-01 empty state and accessible form", async ({ page }) => {
  await expect(
    page.getByRole("heading", { name: "Quality Desk", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("No tickets yet.", { exact: true }),
  ).toBeVisible();
  await expect(page.getByLabel("Issue title")).toBeVisible();
});
test("UI-02 create and filter tickets", async ({ page }) => {
  await page.getByLabel("Issue title").fill("Synthetic invoice issue");
  await page.getByLabel("Category", { exact: true }).selectOption("billing");
  await page.getByRole("button", { name: "Submit ticket" }).click();
  await expect(page.getByRole("status")).toHaveText("Ticket created.");
  await expect(page.getByRole("listitem")).toContainText(
    "Synthetic invoice issue",
  );
  await page.getByLabel("Filter by category").selectOption("technical");
  await expect(page.getByText("No matching tickets.")).toBeVisible();
  await page.getByLabel("Filter by category").selectOption("all");
  await expect(page.getByRole("listitem")).toHaveCount(1);
});
test("UI-03 required and maximum length", async ({ page }) => {
  await page.getByRole("button", { name: "Submit ticket" }).click();
  await expect(page.getByRole("listitem")).toHaveCount(0);
  expect(
    await page
      .getByLabel("Issue title")
      .evaluate((el) => el.validity.valueMissing),
  ).toBe(true);
  await page.getByLabel("Issue title").fill("x".repeat(120));
  expect((await page.getByLabel("Issue title").inputValue()).length).toBe(100);
});
test("UI-04 server failure preserves entry and enables retry", async ({
  page,
}) => {
  await page.route("**/api/tickets", (route) =>
    route.fulfill({ status: 503, json: { error: "Synthetic outage" } }),
  );
  await page.getByLabel("Issue title").fill("Retry example");
  await page.getByRole("button", { name: "Submit ticket" }).click();
  await expect(page.getByRole("status")).toContainText("Synthetic outage");
  await expect(page.getByLabel("Issue title")).toHaveValue("Retry example");
  await expect(page.getByRole("button")).toBeEnabled();
});
test("UI-05 literal markup cannot execute", async ({ page }) => {
  await page.getByLabel("Issue title").fill("<img src=x onerror=alert(1)>");
  await page.getByRole("button").click();
  await expect(page.getByRole("listitem")).toContainText("<img");
  await expect(page.locator("#tickets img")).toHaveCount(0);
});
test("UI-06 keyboard navigation", async ({ page }) => {
  await page.getByLabel("Issue title").focus();
  await page.keyboard.press("Tab");
  await expect(page.getByLabel("Category", { exact: true })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button")).toBeFocused();
});
test("UI-07 viewport fit and touch target", async ({ page }) => {
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  const box = await page.getByRole("button").boundingBox();
  expect(box.height).toBeGreaterThanOrEqual(44);
  await page.screenshot({
    path: `test-results/usability-${test.info().project.name}.png`,
    fullPage: true,
  });
});
test("UI-08 load failure announced", async ({ page }) => {
  await page.route("**/api/tickets", (route) => route.abort());
  await page.reload();
  await expect(page.getByRole("status")).toHaveText(
    "Could not load tickets. Reload to retry.",
  );
});
test("UI-09 real API integration", async ({ page }) => {
  await page.unroute("**/api/tickets");
  await page.reload();
  const title = `Integration ${test.info().project.name}`;
  await page.getByLabel("Issue title").fill(title);
  await page.getByRole("button").click();
  await expect(page.getByRole("status")).toHaveText("Ticket created.");
  await page.reload();
  await expect(
    page.getByRole("listitem").filter({ hasText: title }),
  ).toHaveCount(1);
});
test("UI-10 REG-04 slow initial load cannot submit before ready", async ({
  page,
}) => {
  let release;
  const gate = new Promise((resolve) => {
    release = resolve;
  });
  await page.route("**/api/tickets", async (route) => {
    if (route.request().method() === "GET") {
      await gate;
      await route.fulfill({ json: { tickets: [] } });
    } else {
      await route.fulfill({
        status: 201,
        json: {
          id: 1,
          title: "After loading",
          category: "general",
          status: "open",
        },
      });
    }
  });
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.getByRole("button")).toBeDisabled();
  await expect(page.getByRole("status")).toHaveText("Loading tickets…");
  release();
  await expect(page.getByRole("button")).toBeEnabled();
  await page.getByLabel("Issue title").fill("After loading");
  await page.getByRole("button").click();
  await expect(page.getByRole("status")).toHaveText("Ticket created.");
});
