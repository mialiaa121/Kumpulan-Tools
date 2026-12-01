// MCP server minimal (JSON-RPC lewat HTTP, mode stateless) untuk ChatGPT Apps.
// Dua tools:
//   tampilkan_tools : menampilkan menu + form (widget). Daftar tools dan opsi dikirim lewat _meta,
//                     jadi tidak memenuhi konteks model.
//   buat_konten     : mengembalikan prompt lengkap (instruction + knowledge dari folder data + brief user).

import { publicCatalog, resolveBrief, buildPrompt } from "./prompt.js";
import { renderWidget, WIDGET_URI } from "./widget.js";

const SUPPORTED = ["2025-06-18", "2025-03-26", "2024-11-05"];
const SERVER_INFO = { name: "egrow-tools", title: "Egrow Tools", version: "2.0.0" };

const rpcError = (id, code, message) => ({ jsonrpc: "2.0", id: id ?? null, error: { code, message } });
const rpcResult = (id, result) => ({ jsonrpc: "2.0", id, result });

async function toolDefs(getCatalog) {
  const { tools } = await getCatalog();
  const ids = tools.map((t) => t.id);
  const list = tools.map((t) => `- ${t.id}: ${t.label}`).join("\n");
  const fieldDoc = tools
    .map((t) => `- ${t.id}: ${t.fields.length ? t.fields.map((f) => f.name + (f.required ? "*" : "")).join(", ") : "(tanpa kolom)"}`)
    .join("\n");

  return [
    {
      name: "tampilkan_tools",
      title: "Tampilkan Egrow Tools",
      description:
        "Menampilkan menu Egrow Tools (generator konten: animasi AI, fakta unik, object talk, game edukasi, dll) lengkap dengan form brief dan tombol Mulai. " +
        "Pakai saat user ingin melihat atau memilih tools, atau ingin membuat konten tapi belum jelas jenisnya. " +
        "Kalau jenis tools sudah jelas, isi tool_id agar form-nya langsung terbuka.\n\nTools tersedia:\n" + list,
      inputSchema: {
        type: "object",
        properties: {
          tool_id: { type: "string", enum: ids, description: "Opsional. ID tools yang langsung dibuka." },
        },
        additionalProperties: false,
      },
      annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
      _meta: {
        "openai/outputTemplate": WIDGET_URI,
        "openai/toolInvocation/invoking": "Membuka Egrow Tools…",
        "openai/toolInvocation/invoked": "Egrow Tools siap",
        "openai/widgetAccessible": false,
      },
    },
    {
      name: "buat_konten",
      title: "Buat konten dari tools",
      description:
        "Mengambil panduan lengkap (knowledge) sebuah tools beserta brief user, lalu kamu kerjakan hasilnya sesuai panduan itu. " +
        "Panggil ini setiap kali user ingin membuat konten dengan salah satu tools, termasuk saat pesan user berisi 'Jalankan tool buat_konten'. " +
        "Setelah menerima hasilnya, langsung tulis kontennya untuk user.\n\nKolom brief per tools (* = wajib):\n" + fieldDoc,
      inputSchema: {
        type: "object",
        properties: {
          tool_id: { type: "string", enum: ids, description: "ID tools yang dipakai." },
          brief: {
            type: "object",
            additionalProperties: { type: "string" },
            description: "Isi brief user. Kunci = nama kolom atau label kolom, nilai = isi dari user, apa adanya.",
          },
        },
        required: ["tool_id"],
        additionalProperties: false,
      },
      annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
      _meta: {
        "openai/toolInvocation/invoking": "Menyiapkan panduan…",
        "openai/toolInvocation/invoked": "Panduan siap",
      },
    },
  ];
}

async function callTool(name, args, getCatalog) {
  const catalog = await getCatalog();

  if (name === "tampilkan_tools") {
    const wanted = args.tool_id ? catalog.tools.find((t) => t.id === args.tool_id) : null;
    const text = wanted
      ? `Form "${wanted.label}" sudah tampil di layar user. Jangan ulangi isi form; cukup minta user mengisi brief lalu menekan Mulai.`
      : `Menu Egrow Tools (${catalog.tools.length} tools) sudah tampil di layar user. Jangan ulangi daftarnya; cukup ajak user memilih tools.`;
    return {
      content: [{ type: "text", text }],
      structuredContent: { open: wanted ? wanted.id : null, tools: catalog.tools.map((t) => ({ id: t.id, label: t.label })) },
      _meta: { catalog: publicCatalog(catalog) },
    };
  }

  if (name === "buat_konten") {
    const tool = catalog.tools.find((t) => t.id === args.tool_id);
    if (!tool) {
      return {
        isError: true,
        content: [{ type: "text", text: `tool_id "${args.tool_id}" tidak ditemukan. Pilihan: ${catalog.tools.map((t) => t.id).join(", ")}.` }],
      };
    }
    const resolved = resolveBrief(tool, args.brief);
    if (resolved.missing.length) {
      return {
        isError: true,
        content: [{ type: "text", text: `Kolom wajib belum diisi: ${resolved.missing.map((f) => f.label).join(", ")}. Tanyakan dulu ke user.` }],
      };
    }
    return { content: [{ type: "text", text: buildPrompt(tool, resolved) }] };
  }

  const err = new Error(`Tool tidak dikenal: ${name}`);
  err.code = -32602;
  throw err;
}

async function widgetResource(getCatalog) {
  const { site } = await getCatalog();
  const csp = {
    connect_domains: [],
    resource_domains: ["https://fonts.googleapis.com", "https://fonts.gstatic.com", ...(site.logoOrigin ? [site.logoOrigin] : [])],
  };
  return {
    uri: WIDGET_URI,
    name: "Egrow Tools",
    description: "Menu dan form brief Egrow Tools",
    mimeType: "text/html+skybridge",
    _meta: {
      "openai/widgetDescription": "Menu pilihan tools pembuat konten dan form brief dengan tombol Mulai.",
      "openai/widgetPrefersBorder": false,
      "openai/widgetCSP": csp,
    },
    text: renderWidget({ logo: site.logo }),
  };
}

// Mengembalikan objek respons JSON-RPC, atau null untuk notifikasi (tanpa balasan).
export async function handleMessage(msg, getCatalog) {
  if (!msg || typeof msg !== "object" || msg.jsonrpc !== "2.0" || typeof msg.method !== "string") {
    return rpcError(msg && msg.id, -32600, "Invalid Request");
  }
  const { id, method, params = {} } = msg;
  const isNotification = id === undefined || id === null;

  try {
    switch (method) {
      case "initialize": {
        const asked = params.protocolVersion;
        return rpcResult(id, {
          protocolVersion: SUPPORTED.includes(asked) ? asked : SUPPORTED[0],
          capabilities: { tools: { listChanged: false }, resources: { listChanged: false, subscribe: false } },
          serverInfo: SERVER_INFO,
          instructions:
            "Egrow Tools: kumpulan generator konten. Panggil tampilkan_tools untuk menampilkan menu, dan buat_konten untuk mengambil panduan lalu menulis konten sesuai brief user.",
        });
      }
      case "ping":
        return rpcResult(id, {});
      case "tools/list":
        return rpcResult(id, { tools: await toolDefs(getCatalog) });
      case "tools/call":
        return rpcResult(id, await callTool(params.name, params.arguments || {}, getCatalog));
      case "resources/list": {
        const r = await widgetResource(getCatalog);
        return rpcResult(id, { resources: [{ uri: r.uri, name: r.name, description: r.description, mimeType: r.mimeType, _meta: r._meta }] });
      }
      case "resources/read": {
        if (params.uri !== WIDGET_URI) return rpcError(id, -32602, `Resource tidak ditemukan: ${params.uri}`);
        const { text, uri, mimeType, _meta } = await widgetResource(getCatalog);
        return rpcResult(id, { contents: [{ uri, mimeType, text, _meta }] });
      }
      case "resources/templates/list":
        return rpcResult(id, { resourceTemplates: [] });
      case "prompts/list":
        return rpcResult(id, { prompts: [] });
      default:
        if (method.startsWith("notifications/") || isNotification) return null;
        return rpcError(id, -32601, `Method not found: ${method}`);
    }
  } catch (e) {
    if (isNotification) return null;
    return rpcError(id, e.code || -32603, e.message || "Internal error");
  }
}

export async function handleBody(body, getCatalog) {
  if (Array.isArray(body)) {
    const out = (await Promise.all(body.map((b) => handleMessage(b, getCatalog)))).filter(Boolean);
    return out.length ? out : null;
  }
  return handleMessage(body, getCatalog);
}
