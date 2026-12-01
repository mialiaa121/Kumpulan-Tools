// Server lokal tanpa wrangler: node dev.js -> http://localhost:3000/mcp dan /preview
import http from "node:http";
import { handleFetch } from "./server/fetch.js";
import { loadCatalogFromDisk } from "./server/catalog.js";

let cache;
const getCatalog = () => (cache ??= loadCatalogFromDisk());
const port = process.env.PORT || 3000;

http
  .createServer(async (req, res) => {
    try {
      const chunks = [];
      for await (const c of req) chunks.push(c);
      const body = chunks.length ? Buffer.concat(chunks) : undefined;
      const request = new Request(`http://localhost:${port}${req.url}`, { method: req.method, headers: req.headers, body: ["GET", "HEAD"].includes(req.method) ? undefined : body });
      const r = await handleFetch(request, process.env, getCatalog);
      res.writeHead(r.status, Object.fromEntries(r.headers));
      res.end(Buffer.from(await r.arrayBuffer()));
    } catch (e) {
      console.error(e);
      res.writeHead(500).end(String(e.message));
    }
  })
  .listen(port, () => console.log(`Egrow Tools MCP: http://localhost:${port}/mcp  |  Tampilan: http://localhost:${port}/preview`));
