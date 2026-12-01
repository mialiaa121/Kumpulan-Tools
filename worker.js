// Entry Cloudflare Worker. Isi folder data/ dibundel ke server/catalog.generated.js oleh
// scripts/build-catalog.js (otomatis jalan saat deploy lewat wrangler.toml).
import catalog from "./server/catalog.generated.js";
import { handleFetch } from "./server/fetch.js";

const getCatalog = async () => catalog;

export default {
  fetch: (request, env) => handleFetch(request, env, getCatalog),
};
