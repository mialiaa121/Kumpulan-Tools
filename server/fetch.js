// Handler berbasis Fetch API (Request/Response). Dipakai Cloudflare Worker, dev.js, dan test.

import { handleBody } from "./mcp.js";
import { publicCatalog } from "./prompt.js";
import { renderWidget } from "./widget.js";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, Accept, Mcp-Session-Id, MCP-Protocol-Version, Last-Event-ID",
  "Access-Control-Expose-Headers": "Mcp-Session-Id",
};

const reply = (status, body = null, headers = {}) =>
  new Response(body === null || status === 204 || status === 202 ? null : typeof body === "string" ? body : JSON.stringify(body), {
    status,
    headers: { ...CORS, ...(typeof body === "string" ? {} : { "Content-Type": "application/json; charset=utf-8" }), ...headers },
  });

// Kunci akses opsional: isi secret MCP_KEY di Cloudflare, lalu pakai https://domain/mcp?key=KUNCI di ChatGPT.
function authorized(request, url, env) {
  const key = env && env.MCP_KEY;
  if (!key) return true;
  const bearer = (request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  return url.searchParams.get("key") === key || bearer === key;
}

const LANDING = `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Egrow Tools MCP</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap">
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#ffe8f1;color:#6b1c3f;font-family:'Inter',system-ui,sans-serif;padding:20px}
.box{max-width:480px;width:100%;background:#fff;border:1.5px solid #f6c4d8;border-radius:22px;padding:24px}
h1{margin:0 0 6px;font-size:1.4rem}p{color:#b0648a;font-size:.95rem;line-height:1.5}
code{display:block;word-break:break-all;background:#fff7fb;border:1.5px solid #f6c4d8;border-radius:12px;padding:12px;color:#8a3a5f;margin:10px 0}
a{color:#ec5d93}.ok{color:#1f9d63;font-weight:500}</style></head><body><div class="box">
<h1>Egrow Tools MCP</h1><p class="ok">Server aktif.</p>
<p>Tempel alamat ini di ChatGPT (Settings → Apps / Connectors):</p><code id="u">/mcp</code>
<p><a href="/preview">Lihat tampilan widget</a> (pratinjau tanpa ChatGPT).</p></div>
<script>document.getElementById('u').textContent=location.origin+'/mcp'</script></body></html>`;

// Halaman /preview: widget yang sama dengan window.openai tiruan, agar bisa dilihat di browser biasa.
async function preview(url, getCatalog) {
  const catalog = await getCatalog();
  const open = url.searchParams.get("tool");
  const preamble =
    "window.openai=" +
    JSON.stringify({ toolOutput: { open: open || null }, toolResponseMetadata: { catalog: publicCatalog(catalog) }, theme: "dark" }).replace(/</g, "\\u003c") +
    ";window.openai.sendFollowUpMessage=function(a){var d=document.createElement('pre');" +
    "d.style.cssText='position:fixed;inset:auto 12px 12px 12px;max-height:45vh;overflow:auto;background:#000c;color:#fff;padding:12px;border-radius:12px;white-space:pre-wrap;font:12px/1.4 monospace;z-index:99';" +
    "d.textContent='[Preview] Pesan yang dikirim ke chat:\\n\\n'+a.prompt;d.onclick=function(){d.remove()};document.body.appendChild(d);return Promise.resolve();};";
  return reply(200, renderWidget({ logo: catalog.site.logo, preamble }), { "Content-Type": "text/html; charset=utf-8" });
}

export async function handleFetch(request, env, getCatalog) {
  const url = new URL(request.url);
  if (request.method === "OPTIONS") return reply(204);

  if (url.pathname === "/mcp") {
    if (!authorized(request, url, env)) return reply(401, { error: "Unauthorized" });
    if (request.method !== "POST") return reply(405, { error: "Gunakan POST untuk endpoint MCP ini." }, { Allow: "POST, OPTIONS" });
    let body;
    try {
      body = JSON.parse(await request.text());
    } catch {
      return reply(400, { jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } });
    }
    const out = await handleBody(body, getCatalog);
    return out === null ? reply(202) : reply(200, out);
  }

  if (url.pathname === "/preview") return preview(url, getCatalog);
  if (url.pathname === "/") return reply(200, LANDING, { "Content-Type": "text/html; charset=utf-8" });
  return reply(404, { error: "Not found" });
}
