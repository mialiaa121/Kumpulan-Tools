// Uji cepat tanpa dependency: node test/smoke.js
import assert from "node:assert/strict";

import { handleFetch } from "../server/fetch.js";
import generated from "../server/catalog.generated.js";

const env = {};
const getCatalog = async () => generated;
const call = (path, init) => handleFetch(new Request("http://x" + path, init), env, getCatalog);

const rpc = async (method, params, id = 1) => {
  const r = await call("/mcp", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" },
    body: JSON.stringify({ jsonrpc: "2.0", id, method, params }),
  });
  return { status: r.status, json: r.status === 202 ? null : await r.json() };
};

let r = await rpc("initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "t", version: "1" } });
assert.equal(r.json.result.protocolVersion, "2025-06-18");

r = await call("/mcp", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }) });
assert.equal(r.status, 202);

r = await rpc("tools/list");
const names = r.json.result.tools.map((t) => t.name);
assert.deepEqual(names, ["tampilkan_tools", "buat_konten"]);
assert.ok(r.json.result.tools[0]._meta["openai/outputTemplate"]);

r = await rpc("resources/read", { uri: "ui://widget/egrow-tools-v1.html" });
const c = r.json.result.contents[0];
assert.equal(c.mimeType, "text/html+skybridge");
assert.ok(c.text.includes("Fredoka") && c.text.includes("openai:set_globals"));

r = await rpc("tools/call", { name: "tampilkan_tools", arguments: {} });
const meta = r.json.result._meta.catalog;
assert.ok(meta.tools.length >= 5);
assert.ok(!JSON.stringify(r.json.result).includes("KNOWLEDGE"));
assert.equal(meta.site.title, "Mau bikin apa hari ini???");
console.log("tools:", meta.tools.map((t) => t.id).join(", "));

r = await rpc("tools/call", { name: "buat_konten", arguments: { tool_id: "animasiai", brief: {} } });
assert.equal(r.json.result.isError, true);

r = await rpc("tools/call", { name: "buat_konten", arguments: { tool_id: "animasiai", brief: { "Topik atau tema cerita": "Kucing belajar naik bus", gaya: "3D Pixar", scene: "8 Scene" } } });
const text = r.json.result.content[0].text;
assert.ok(text.includes("## KNOWLEDGE") && text.includes("- Topik atau tema cerita: Kucing belajar naik bus") && text.includes("- Gaya visual: 3D Pixar"));
console.log("prompt buat_konten:", text.length, "karakter");

r = await rpc("nope");
assert.equal(r.json.error.code, -32601);

assert.equal((await call("/mcp")).status, 405);
assert.equal((await call("/preview")).status, 200);
assert.equal((await call("/")).status, 200);
const locked = await handleFetch(new Request("http://x/mcp", { method: "POST", body: "{}" }), { MCP_KEY: "k" }, getCatalog);
assert.equal(locked.status, 401);
const open = await handleFetch(new Request("http://x/mcp?key=k", { method: "POST", body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "ping" }) }), { MCP_KEY: "k" }, getCatalog);
assert.equal(open.status, 200);
console.log("SEMUA UJI LULUS");
