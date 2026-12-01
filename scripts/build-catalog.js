// Membaca folder data/ lalu menulis server/catalog.generated.js (dipakai Worker, karena Worker tidak bisa baca file).
// Jalankan: node scripts/build-catalog.js   (otomatis saat `wrangler deploy`)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadCatalogFromDisk } from "../server/catalog.js";

const out = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "server", "catalog.generated.js");
const catalog = await loadCatalogFromDisk();
fs.writeFileSync(out, "// FILE OTOMATIS. Jangan diedit, ubah isi folder data/ saja.\nexport default " + JSON.stringify(catalog) + ";\n");
console.log(`[egrow] ${catalog.tools.length} tools dibundel -> server/catalog.generated.js (${Math.round(fs.statSync(out).size / 1024)} KB)`);
