import { beforeEach, afterEach, it, expect } from "vitest";
import { createServer } from "../../src/server.js";
let server, base;
beforeEach(async () => {
  server = createServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});
afterEach(async () => {
  await new Promise((resolve) => server.close(resolve));
});
const post = (body, headers = { "Content-Type": "application/json" }) =>
  fetch(`${base}/api/tickets`, {
    method: "POST",
    headers,
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
it("API-01 starts empty", async () =>
  expect(await (await fetch(`${base}/api/tickets`)).json()).toEqual({
    tickets: [],
  }));
it("API-02 creates, trims and lists a ticket", async () => {
  const response = await post({
    title: "  Synthetic issue  ",
    category: "billing",
    status: "closed",
    id: 999,
  });
  expect(response.status).toBe(201);
  expect(await response.json()).toEqual({
    id: 1,
    title: "Synthetic issue",
    category: "billing",
    status: "open",
  });
  expect(
    (await (await fetch(`${base}/api/tickets`)).json()).tickets,
  ).toHaveLength(1);
});
it("API-03 assigns distinct IDs", async () => {
  await post({ title: "A", category: "general" });
  expect(
    (await (await post({ title: "B", category: "technical" })).json()).id,
  ).toBe(2);
});
it.each([
  { title: " ", category: "general" },
  { title: "x".repeat(101), category: "billing" },
  { title: "Demo", category: "other" },
  null,
])("API-04 rejects invalid input without mutation %j", async (body) => {
  expect((await post(body)).status).toBe(422);
  expect((await (await fetch(`${base}/api/tickets`)).json()).tickets).toEqual(
    [],
  );
});
it("API-05 malformed JSON", async () =>
  expect((await post("{")).status).toBe(400));
it("API-06 unsupported media", async () =>
  expect((await post("demo", { "Content-Type": "text/plain" })).status).toBe(
    415,
  ));
it("API-07 payload limit", async () =>
  expect(
    (await post({ title: "x".repeat(9000), category: "general" })).status,
  ).toBe(413));
it("API-08 method restriction", async () =>
  expect(
    (await fetch(`${base}/api/tickets`, { method: "DELETE" })).status,
  ).toBe(405));
it("API-09 unknown route", async () =>
  expect((await fetch(`${base}/missing`)).status).toBe(404));
it("API-10 serves demonstration", async () => {
  const response = await fetch(base);
  expect(response.headers.get("content-type")).toContain("text/html");
  expect(await response.text()).toContain("Quality Desk");
});
