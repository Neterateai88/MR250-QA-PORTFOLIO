import http from "node:http";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { validateTicket } from "./quality.js";

export function createServer() {
  const tickets = [];
  return http.createServer(async (req, res) => {
    const send = (status, data) => {
      res.writeHead(status, {
        "Content-Type": "application/json",
        "Cache-Control": "no-store",
      });
      res.end(JSON.stringify(data));
    };
    const path = new URL(req.url, "http://localhost").pathname;
    if (path === "/api/tickets") {
      if (req.method === "GET") return send(200, { tickets });
      if (req.method !== "POST")
        return send(405, { error: "Method not allowed" });
      if (!req.headers["content-type"]?.startsWith("application/json"))
        return send(415, { error: "JSON required" });
      let body = "";
      try {
        for await (const chunk of req) {
          body += chunk;
          if (Buffer.byteLength(body) > 8192)
            return send(413, { error: "Payload too large" });
        }
        const input = JSON.parse(body);
        const error = validateTicket(input);
        if (error) return send(422, { error });
        const ticket = {
          id: tickets.length + 1,
          title: input.title.trim(),
          category: input.category,
          status: "open",
        };
        tickets.push(ticket);
        return send(201, ticket);
      } catch {
        return send(400, { error: "Invalid JSON" });
      }
    }
    if (path === "/" && req.method === "GET") {
      try {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(
          await readFile(new URL("../public/index.html", import.meta.url)),
        );
      } catch {
        res.end("Demo unavailable");
      }
      return;
    }
    send(404, { error: "Not found" });
  });
}
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  createServer().listen(Number(process.env.PORT || 4173), "127.0.0.1", () =>
    console.log("Synthetic QA demo: http://127.0.0.1:4173"),
  );
}
