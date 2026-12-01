// Widget yang tampil di dalam ChatGPT. Dibuat dari 3 bagian: CSS, kode klien (teks `CLIENT`), dan HTML.
// Kode klien ditulis sebagai fungsi biasa lalu disisipkan lewat toString(), jadi tidak ada file tambahan
// yang harus ikut ter-deploy.

export const WIDGET_URI = "ui://widget/egrow-tools-v1.html";

const CSS = `
:root{
  color-scheme:dark;
  --bg:#100c18; --surface:#1b1724; --surface-2:#15111d; --line:#2d2542;
  --text:#fff; --soft:#dccbff; --muted:#8c82a8; --brand:#b24be8; --brand-2:#7f56f0;
  --grad:linear-gradient(135deg,#c13bf0,#7f56f0); --err:#ff6b7a; --ok:#6be3a4;
}
*{box-sizing:border-box}
html{background:transparent}
body{
  margin:0; font-family:'Fredoka',ui-rounded,'Segoe UI',system-ui,sans-serif;
  font-size:15px; line-height:1.5; color:var(--text);
  background:radial-gradient(120% 60% at 50% -10%,rgba(127,86,240,.22),transparent 60%),var(--bg);
  border:1px solid var(--line); border-radius:22px; overflow:hidden;
}
button,input,textarea,select{font:inherit}
button{color:inherit}

.topbar{display:flex;align-items:center;gap:11px;padding:14px 20px;border-bottom:1px solid var(--line);background:rgba(16,12,24,.6)}
.logo{width:38px;height:38px;border-radius:11px;flex:none;display:grid;place-items:center;overflow:hidden;
  background:linear-gradient(145deg,#e0d4ff,#b9a3f5);color:#4b2a9a;font-weight:700;font-size:1.1rem;
  box-shadow:0 4px 14px rgba(127,86,240,.35)}
.logo img{width:100%;height:100%;object-fit:cover}
.brand-name{font-weight:600;font-size:1.02rem;letter-spacing:.01em;color:#fff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}

.wrap{max-width:720px;margin:0 auto;padding:24px 20px 28px;animation:rise .35s ease both}
.eyebrow{margin:0 0 6px;font-size:.78rem;font-weight:500;letter-spacing:.1em;color:#a56bf0}
.page-title{margin:0;font-size:clamp(1.45rem,5.4vw,1.85rem);font-weight:700;letter-spacing:-.01em;line-height:1.2}
.bar{display:block;width:72px;height:4px;border-radius:4px;margin:14px 0 22px;background:linear-gradient(90deg,#c13bf0,#7b5cf0)}
.page-sub{margin:-8px 0 20px;font-size:.95rem;color:var(--muted)}

.list{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.list li{animation:rise .4s ease both}
.card{width:100%;display:flex;align-items:center;gap:13px;min-height:58px;padding:12px 14px;text-align:left;cursor:pointer;
  background:linear-gradient(180deg,rgba(255,255,255,.035),rgba(255,255,255,0)),var(--surface);
  border:1px solid var(--line);border-radius:22px;transition:border-color .15s,transform .15s,box-shadow .15s}
.card:hover{border-color:rgba(178,75,232,.65);transform:translateY(-1px);box-shadow:0 8px 22px rgba(127,86,240,.16)}
.card:active{transform:translateY(0)}
.num{flex:none;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:var(--grad);
  color:#fff;font-weight:600;font-size:.9rem;box-shadow:0 3px 10px rgba(178,75,232,.4)}
.card-title{flex:1;min-width:0;color:var(--soft);font-weight:500;font-size:1rem;line-height:1.25}
.go{flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;color:#b7a2f5;border:1px solid rgba(255,255,255,.2)}

.back{display:inline-flex;align-items:center;gap:6px;background:none;border:0;padding:0;margin-bottom:16px;color:#b79bf5;font-weight:500;font-size:.95rem;cursor:pointer}
.back:hover{text-decoration:underline}

.panel{background:var(--surface);border:1px solid var(--line);border-radius:22px;padding:20px 16px}
.form{display:grid;gap:18px;margin-bottom:22px}
.field{display:grid;gap:7px}
.field label{font-weight:600;font-size:.92rem}
.field em{font-style:normal;font-weight:400;color:var(--muted)}
input,textarea,select{width:100%;padding:11px 14px;font-size:.93rem;font-weight:400;color:#fff;background:var(--surface-2);
  border:1px solid var(--line);border-radius:14px;transition:border-color .15s,box-shadow .15s}
select option,select optgroup{background:var(--surface);color:#fff}
input::placeholder,textarea::placeholder{color:#6f6590}
textarea{resize:vertical}
input:focus,textarea:focus,select:focus{outline:none;border-color:var(--brand);box-shadow:0 0 0 3px rgba(178,75,232,.25)}
.field.invalid input,.field.invalid textarea,.field.invalid select{border-color:var(--err);background:rgba(255,107,122,.08)}
.checks{display:grid;gap:2px;max-height:272px;overflow:auto;padding:8px 10px;background:var(--surface-2);border:1px solid var(--line);border-radius:14px}
.check{display:flex;gap:10px;align-items:flex-start;padding:7px 2px;font-size:.9rem;color:var(--soft);cursor:pointer;line-height:1.35}
.check input{flex:none;width:18px;height:18px;margin:1px 0 0;padding:0;accent-color:#b24be8;cursor:pointer}
.check-group{margin:8px 0 2px;font-size:.76rem;color:var(--muted);letter-spacing:.06em}
.hint{color:var(--muted);font-size:.8rem}
.error{display:none;color:var(--err);font-size:.85rem;font-weight:500}
.field.invalid .error{display:block}

.generate{width:100%;padding:14px;cursor:pointer;font-weight:600;font-size:1rem;color:#fff;background:var(--grad);border:0;border-radius:16px;
  box-shadow:0 8px 24px rgba(178,75,232,.35);transition:transform .15s,filter .15s}
.generate:hover{filter:brightness(1.07)}
.generate:active{transform:scale(.99)}
.generate:disabled{opacity:.5;cursor:not-allowed;box-shadow:none}
.status{margin:14px 0 0;padding:11px 13px;border-radius:10px;font-size:.9rem;background:rgba(178,75,232,.12);border-left:4px solid var(--brand)}
.status.ok{background:rgba(107,227,164,.1);border-left-color:var(--ok)}
.status.err{background:rgba(255,107,122,.1);border-left-color:var(--err)}
.status:empty{display:none}
.empty{padding:36px 8px;text-align:center;color:var(--muted)}

:focus-visible{outline:3px solid var(--brand);outline-offset:2px}
@keyframes rise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;

// Kode yang dijalankan di browser/ChatGPT, disimpan sebagai teks (bukan fungsi) supaya
// tidak diubah oleh bundler Cloudflare. Jangan pakai backtick atau dollar-kurung di dalamnya.
const CLIENT = String.raw`(function () {
  const app = document.getElementById("app");
  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const host = () => window.openai || {};

  const state = { catalog: null, sig: "", tool: null, values: {} };

  const readCatalog = () => {
    const h = host();
    return (h.toolResponseMetadata && h.toolResponseMetadata.catalog) || null;
  };
  const readOpen = () => {
    const h = host();
    return (h.toolOutput && h.toolOutput.open) || null;
  };

  const arrow =
    '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M6 13l6 6 6-6"/></svg>';

  const resize = () => {
    try {
      const h = host();
      if (typeof h.notifyIntrinsicHeight === "function") h.notifyIntrinsicHeight();
    } catch (e) {}
  };

  const header = (site) =>
    '<header class="topbar"><span class="logo">' +
    (window.__EGROW_LOGO__ ? '<img src="' + window.__EGROW_LOGO__ + '" alt="">' : esc((site.brand || "E").charAt(0).toUpperCase())) +
    '</span><span class="brand-name">' + esc(site.brand) + "</span></header>";

  function renderLoading() {
    app.innerHTML = '<main class="wrap"><p class="empty">Memuat…</p></main>';
  }

  function renderHome() {
    const { site, tools } = state.catalog;
    state.tool = null;
    app.innerHTML =
      header(site) +
      '<main class="wrap">' +
      (site.tagline ? '<p class="eyebrow">' + esc(site.tagline) + "</p>" : "") +
      '<h1 class="page-title">' + esc(site.title) + "</h1><span class=\"bar\"></span>" +
      '<ul class="list">' +
      tools
        .map(
          (t, i) =>
            '<li style="animation-delay:' + Math.min(i * 40, 400) + 'ms"><button class="card" data-id="' + esc(t.id) + '">' +
            '<span class="num">' + (i + 1) + "</span>" +
            '<span class="card-title">' + esc(t.label) + "</span>" +
            '<span class="go" aria-hidden="true">' + arrow + "</span></button></li>"
        )
        .join("") +
      "</ul></main>";
    app.querySelectorAll(".card").forEach((b) =>
      b.addEventListener("click", () => openTool(tools.find((t) => t.id === b.dataset.id)))
    );
    resize();
  }

  function fieldHtml(f, i) {
    const id = "f-" + i;
    let control = "";
    const rows = f.rows || 4;
    if (f.type === "textarea") {
      control = '<textarea id="' + id + '" rows="' + rows + '" placeholder="' + esc(f.placeholder) + '"></textarea>';
    } else if (f.type === "text") {
      control = '<input id="' + id + '" type="text" placeholder="' + esc(f.placeholder) + '">';
    } else if (f.type === "multi") {
      const boxes = (f.groups || [])
        .map((g) =>
          (g.label ? '<p class="check-group">' + esc(g.label) + "</p>" : "") +
          g.items.map((o) => '<label class="check"><input type="checkbox" value="' + esc(o) + '"><span>' + esc(o) + "</span></label>").join("")
        )
        .join("");
      control =
        '<div class="checks" role="group" aria-label="' + esc(f.label) + '">' + boxes + "</div>" +
        '<small class="hint">Boleh pilih lebih dari satu.</small>' +
        (f.allowCustom
          ? '<textarea id="' + id + '" rows="' + (f.rows || 5) + '" aria-label="' + esc(f.label) + ' (bisa diedit)" placeholder="' + esc(f.customPlaceholder) + '"></textarea>'
          : "");
    } else {
      const opts = (f.groups || [])
        .map((g) => {
          const items = g.items.map((o) => '<option value="' + esc(o) + '">' + esc(o) + "</option>").join("");
          return g.label ? '<optgroup label="' + esc(g.label) + '">' + items + "</optgroup>" : items;
        })
        .join("");
      control =
        '<select id="s-' + i + '"><option value="">' + esc(f.placeholder || "Pilih " + f.label.toLowerCase()) + "</option>" + opts + "</select>" +
        (f.allowCustom
          ? '<textarea id="' + id + '" rows="' + (f.rows || 2) + '" aria-label="' + esc(f.label) + ' (bisa diedit)" placeholder="' + esc(f.customPlaceholder) + '"></textarea>'
          : "");
    }
    return (
      '<div class="field" data-i="' + i + '"><label for="' + (f.type === "choice" && !f.allowCustom ? "s-" + i : id) + '">' +
      esc(f.label) + (f.required ? "<em> (wajib)</em>" : "") + "</label>" +
      '<small class="error">Kolom ini wajib diisi</small>' + control + "</div>"
    );
  }

  function openTool(t) {
    if (!t) return renderHome();
    const { site } = state.catalog;
    state.tool = t;
    state.values = {};
    t.fields.forEach((f) => {
      if (f.initial) state.values[f.name] = f.initial;
    });

    app.innerHTML =
      header(site) +
      '<main class="wrap">' +
      '<button class="back" id="back">← ' + esc(site.backLabel || "Kembali") + "</button>" +
      '<h1 class="page-title">' + esc(t.label) + '</h1><span class="bar"></span>' +
      (t.description ? '<p class="page-sub">' + esc(t.description) + "</p>" : "") +
      '<div class="panel"><div class="form">' + t.fields.map(fieldHtml).join("") + "</div>" +
      '<button class="generate" id="go">' + esc(site.startLabel || "Mulai") + "</button>" +
      '<p class="status" id="status" role="status" aria-live="polite"></p></div></main>';

    document.getElementById("back").addEventListener("click", renderHome);
    document.getElementById("go").addEventListener("click", start);

    t.fields.forEach((f, i) => {
      const main = document.getElementById("f-" + i);
      const sel = document.getElementById("s-" + i);
      const field = app.querySelector('.field[data-i="' + i + '"]');
      const set = (v) => {
        state.values[f.name] = v;
        if (v.trim()) field.classList.remove("invalid");
      };
      if (main) {
        main.value = state.values[f.name] || "";
        main.addEventListener("input", () => {
          set(main.value);
          if (sel) {
            const all = (f.groups || []).reduce((a, g) => a.concat(g.items), []);
            sel.value = all.indexOf(main.value) >= 0 ? main.value : "";
          }
        });
      }
      if (f.type === "multi") {
        const boxes = field.querySelectorAll(".check input");
        const compose = () => {
          const picked = [];
          boxes.forEach((bx) => {
            if (bx.checked) picked.push(bx.value);
          });
          const text = picked
            .map((p, n) => (f.prefix ? f.prefix + " " + (n + 1) + " : " + p + "." : p))
            .join(f.prefix ? " " : ", ");
          set(text);
          if (main) main.value = text;
        };
        boxes.forEach((bx) => bx.addEventListener("change", compose));
      }
      if (sel) {
        sel.addEventListener("change", () => {
          set(sel.value);
          if (main) main.value = sel.value;
        });
      }
    });
    window.scrollTo({ top: 0 });
    resize();
  }

  function setStatus(msg, kind) {
    const el = document.getElementById("status");
    if (!el) return;
    el.textContent = msg || "";
    el.className = "status" + (kind ? " " + kind : "");
    resize();
  }

  function start() {
    const t = state.tool;
    const missing = t.fields.filter((f) => f.required && !(state.values[f.name] || "").trim());
    app.querySelectorAll(".field").forEach((el) => {
      const f = t.fields[Number(el.dataset.i)];
      el.classList.toggle("invalid", missing.indexOf(f) >= 0);
    });
    if (missing.length) {
      setStatus("Isi dulu kolom yang wajib: " + missing.map((f) => f.label).join(", ") + ".", "err");
      const idx = t.fields.indexOf(missing[0]);
      const el = document.getElementById("f-" + idx) || document.getElementById("s-" + idx);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        el.focus({ preventScroll: true });
      }
      return;
    }

    const lines = t.fields
      .filter((f) => (state.values[f.name] || "").trim())
      .map((f) => "- " + f.label + ": " + state.values[f.name].trim());
    const prompt =
      "Buatkan konten dengan tools " + t.label + ".\n\n" +
      (lines.length ? "Brief saya:\n" + lines.join("\n") + "\n\n" : "") +
      'Jalankan tool buat_konten dengan tool_id "' + t.id + '" dan isi brief di atas, lalu kerjakan hasilnya sampai selesai.';

    const h = host();
    if (typeof h.sendFollowUpMessage !== "function") {
      setStatus("Tombol Mulai hanya berfungsi di dalam ChatGPT.", "err");
      return;
    }
    const btn = document.getElementById("go");
    btn.disabled = true;
    Promise.resolve()
      .then(() => h.sendFollowUpMessage({ prompt: prompt }))
      .then(() => setStatus("Brief terkirim ke chat. ChatGPT sedang mengerjakannya.", "ok"))
      .catch(() => setStatus("Gagal mengirim ke chat. Coba tekan Mulai sekali lagi.", "err"))
      .then(() => {
        btn.disabled = false;
      });
  }

  function sync() {
    const c = readCatalog();
    if (!c) return renderLoading();
    const open = readOpen();
    const sig = open + "|" + c.tools.map((t) => t.id).join(",");
    if (sig === state.sig && state.catalog) return;
    state.sig = sig;
    state.catalog = c;
    const t = open && c.tools.find((x) => x.id === open);
    if (t) openTool(t);
    else renderHome();
  }

  window.addEventListener("openai:set_globals", sync);
  sync();
  // Cadangan kalau data datang sedikit terlambat.
  let tries = 0;
  const timer = setInterval(() => {
    if (state.catalog || ++tries > 40) return clearInterval(timer);
    sync();
  }, 150);
})();`;

// preamble: skrip tambahan sebelum kode utama (dipakai halaman /preview untuk meniru window.openai).
export function renderWidget({ logo = "", preamble = "" } = {}) {
  return (
    '<!doctype html><html lang="id"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    "<title>Egrow Tools</title>" +
    '<link rel="preconnect" href="https://fonts.googleapis.com">' +
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' +
    '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&display=swap">' +
    "<style>" + CSS + "</style></head><body>" +
    '<div id="app"></div>' +
    "<script>window.__EGROW_LOGO__=" + JSON.stringify(logo).replace(/</g, "\\u003c") + ";</script>" +
    (preamble ? "<script>" + preamble + "</script>" : "") +
    "<script>" + CLIENT + "</script>" +
    "</body></html>"
  );
}
