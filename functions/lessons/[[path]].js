/* Indexable lesson pages: /lessons/a1/1/ … /lessons/c2/12/
   Rendered from the same lesson data the app uses, so Google can index
   each lesson as its own page while the app keeps its hash routes.
   Round-35: the base data/<level>.js files hold templated placeholder
   objective/dialogue/vocab examples; the hand-written content lives in
   data/parts/s?-<level><a|b>.js overrides (applied by the stage loaders
   in the app). This function now merges the same override, so the
   indexed page shows the real lesson, not the template. Workers cannot
   eval, so the parts literal is read with the small parser below
   (objects/arrays/strings/numbers/booleans only — verified against all
   12 parts files). If the override cannot be read, the base unit still
   renders instead of failing the page. */
const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
const PART_STAGE = { A1: "s2", A2: "s2", B1: "s3", B2: "s3", C1: "s4", C2: "s4" };
const esc = (x) => String(x ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* Minimal JS-literal parser for the parts files:
   Object.assign(window.MF_STAGE3||{},{ "B2-1": { ... }, ... }); */
function parseLiteral(src, start) {
  let i = start;
  const ws = () => { while (i < src.length && /\s/.test(src[i])) i++; };
  function str() {
    const q = src[i++]; let out = "";
    while (i < src.length) {
      const c = src[i++];
      if (c === q) return out;
      if (c === "\\") {
        const e = src[i++];
        if (e === "n") out += "\n";
        else if (e === "r") out += "\r";
        else if (e === "t") out += "\t";
        else if (e === "b") out += "\b";
        else if (e === "f") out += "\f";
        else if (e === "v") out += "\v";
        else if (e === "0") out += "\0";
        else if (e === "u") { out += String.fromCharCode(parseInt(src.slice(i, i + 4), 16)); i += 4; }
        else if (e === "x") { out += String.fromCharCode(parseInt(src.slice(i, i + 2), 16)); i += 2; }
        else out += e; // \' \" \\ \/ and any other escaped char
      } else out += c;
    }
    throw new Error("unterminated string");
  }
  function value() {
    ws();
    const c = src[i];
    if (c === "{") {
      i++; const obj = {}; ws();
      if (src[i] === "}") { i++; return obj; }
      for (;;) {
        ws();
        let key;
        if (src[i] === '"' || src[i] === "'") key = str();
        else { const m = /^[A-Za-z_$][\w$]*/.exec(src.slice(i)); if (!m) throw new Error("bad key"); key = m[0]; i += key.length; }
        ws(); if (src[i] !== ":") throw new Error("expected :"); i++;
        obj[key] = value();
        ws();
        if (src[i] === ",") { i++; ws(); if (src[i] === "}") { i++; return obj; } continue; }
        if (src[i] === "}") { i++; return obj; }
        throw new Error("expected , or }");
      }
    }
    if (c === "[") {
      i++; const arr = []; ws();
      if (src[i] === "]") { i++; return arr; }
      for (;;) {
        arr.push(value());
        ws();
        if (src[i] === ",") { i++; ws(); if (src[i] === "]") { i++; return arr; } continue; }
        if (src[i] === "]") { i++; return arr; }
        throw new Error("expected , or ]");
      }
    }
    if (c === '"' || c === "'") return str();
    const rest = src.slice(i);
    let m = /^-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/.exec(rest);
    if (m) { i += m[0].length; return Number(m[0]); }
    m = /^(true|false|null|undefined)\b/.exec(rest);
    if (m) { i += m[0].length; return m[0] === "true" ? true : m[0] === "false" ? false : null; }
    throw new Error("unexpected token");
  }
  return value();
}

function parseParts(text) {
  const at = text.indexOf(",{");
  if (at < 0) throw new Error("parts object not found");
  return parseLiteral(text, at + 1);
}

/* Same merge the stage loaders apply in the app. */
function applyOverride(unit, c) {
  if (!c) return unit;
  if (c.titleFr) unit.titleFr = c.titleFr;
  if (c.objective) unit.objective = c.objective;
  if (c.explain) unit.explain = c.explain;
  if (c.vocab) (unit.vocab || []).forEach((w) => { const v = c.vocab[w.base]; if (v) { w.ipa = v[0]; w.ex = v[1]; w.exAr = v[2]; } });
  if (c.grammar) unit.grammar = c.grammar;
  if (c.dialogue) unit.dialogue = c.dialogue;
  if (c.reading) unit.reading = c.reading;
  if (c.writing) unit.writing = c.writing;
  return unit;
}

const STYLE = `body{margin:0;background:#f7f6f2;color:#17203a;font-family:system-ui,-apple-system,"Segoe UI",Tahoma,Arial,sans-serif;line-height:1.9}header,main,footer{max-width:880px;margin:auto;padding:24px}header{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}a{color:#0b3478;font-weight:700}h1{line-height:1.45;font-size:clamp(1.8rem,5vw,3rem)}.card{background:#fff;border:1px solid #e2e0d8;border-radius:20px;padding:28px}.btn{display:inline-block;background:#b45309;color:#fff!important;text-decoration:none;padding:12px 22px;border-radius:999px}.fr{font-weight:700}li{margin:8px 0}li a{display:inline-block;padding:5px 2px}header a{padding:8px 2px}p>a:not(.btn){display:inline-block;padding:5px 2px}.theme-toggle{border:1px solid #d8d5cb;background:transparent;color:inherit;border-radius:999px;padding:8px 14px;font:inherit;cursor:pointer}html[data-theme=dark]{color-scheme:dark}html[data-theme=dark] body{background:#0a1122;color:#eef2fb}html[data-theme=dark] .card{background:#111a30;border-color:#263355}html[data-theme=dark] a{color:#93c5fd}html[data-theme=dark] .theme-toggle{border-color:#33436b}@media(max-width:640px){.card{padding:20px}}`;
const themeScript = build => `<script src="/js/seo-theme.js${build}"></script>`;

/* Security audit (build 247): this Function response carries
   the full header set itself, matching _headers.
   It needs only its inline style + seo-theme.js: everything else
   is 'none'. */
const SEC = {"content-security-policy":"default-src 'self'; script-src 'self'; style-src 'unsafe-inline'; img-src 'self' data:; connect-src 'none'; media-src 'none'; worker-src 'none'; manifest-src 'none'; frame-src 'none'; object-src 'none'; form-action 'none'; base-uri 'self'; frame-ancestors 'self'","strict-transport-security":"max-age=31536000; includeSubDomains","x-content-type-options":"nosniff","referrer-policy":"strict-origin-when-cross-origin","x-frame-options":"SAMEORIGIN","permissions-policy":"camera=(), microphone=(), geolocation=(), payment=(), usb=(), bluetooth=(), serial=(), hid=(), midi=(), display-capture=(), xr-spatial-tracking=(), browsing-topics=(), attribution-reporting=()","x-permitted-cross-domain-policies":"none"};
async function buildStamp(url) {
  try { const v = await fetch(new URL("/version.json", url.origin)); if (v.ok) { const b = String((await v.json()).build); if (/^\d+$/.test(b)) return "?v=" + b; } } catch {}
  return "";
}
function notFound(build = "") {
  const body = `<!doctype html><html lang="ar" dir="rtl" data-theme="light"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>الدرس غير موجود | Mafrench-Online</title><meta name="robots" content="noindex,follow">
<meta name="theme-color" content="#f7f6f2"><meta name="color-scheme" content="light dark">
<link rel="icon" href="/mf-favicon.png" type="image/png">
<style>${STYLE}</style>
${themeScript(build)}
</head><body>
<header><a href="/">Mafrench-Online — تعلم الفرنسية</a></header>
<main><article class="card">
<h1>الدرس غير موجود</h1>
<p>الرابط ده مش بيودّي لدرس موجود. الدروس من A1 إلى C2، وكل مستوى فيه 12 درسًا.</p>
<p><a class="btn" href="/">ابدأ من الصفحة الرئيسية</a></p>
<p><a href="/learn-french/">كل المستويات من A1 إلى C2</a></p>
</article></main>
<footer lang="en" dir="ltr">Developed by <strong>Mahmoud Essam Salah</strong></footer>
</body></html>`;
  return new Response(body, { status: 404, headers: { "content-type": "text/html; charset=utf-8", ...SEC } });
}

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (context.request.method !== "GET" && context.request.method !== "HEAD") {
    return new Response("الطريقة غير مسموحة", { status: 405, headers: { "content-type": "text/plain; charset=utf-8", allow: "GET, HEAD", ...SEC } });
  }
  const parts = url.pathname.split("/").filter(Boolean); // ["lessons","a1","1"]
  const level = (parts[1] || "").toUpperCase();
  const id = Number(parts[2]);
  if (!LEVELS.includes(level) || !Number.isInteger(id) || id < 1 || id > 12 || parts.length !== 3) {
    return notFound(await buildStamp(url));
  }
  const lc = level.toLowerCase();
  /* One canonical URL per lesson: /lessons/A1/1, /lessons/a1/01/ and the
     no-trailing-slash form all redirect to /lessons/a1/1/. */
  if (url.pathname !== `/lessons/${lc}/${id}/`) {
    return new Response(null, { status: 301, headers: { location: `${url.origin}/lessons/${lc}/${id}/`, ...SEC } });
  }
  const half = id <= 6 ? "a" : "b";
  const build = await buildStamp(url);
  const [res, partRes] = await Promise.all([
    fetch(new URL(`/data/${lc}.js${build}`, url.origin)),
    fetch(new URL(`/data/parts/${PART_STAGE[level]}-${lc}${half}.js${build}`, url.origin)).catch(() => null),
  ]);
  if (!res.ok) return new Response("تعذر تحميل الدرس", { status: 502, headers: { "content-type": "text/plain; charset=utf-8", "x-robots-tag": "noindex", ...SEC } });
  const text = await res.text();
  // data files assign window.MF_DATA.A1={...}; take object after last '='
  const objText = text.slice(text.lastIndexOf("={") + 1).replace(/;\s*$/, "");
  let data;
  try { data = JSON.parse(objText); } catch { return new Response("تعذر قراءة الدرس", { status: 502, headers: { "content-type": "text/plain; charset=utf-8", "x-robots-tag": "noindex", ...SEC } }); }
  let unit = (data.units || []).find((u) => u.id === id);
  if (!unit) return notFound(build);
  if (partRes && partRes.ok) {
    try { unit = applyOverride(unit, parseParts(await partRes.text())[`${level}-${id}`]); } catch { /* base unit still renders */ }
  }
  if (level === "A1" && id === 1) unit.titleAr = "في المقهى: الأكل والشرب"; // applySampleLesson title in app.js
  const canonical = `https://mafrench-online.pages.dev/lessons/${lc}/${id}/`;
  const title = `درس الفرنسية ${level} ${id}: ${unit.titleAr} | Mafrench-Online`;
  const descFull = unit.objective || `درس ${unit.titleAr} في مستوى ${level} بالعربية مع المفردات والقواعد والأمثلة.`;
  const desc = descFull.length <= 160 ? descFull : descFull.slice(0, 159).replace(/\s+\S*$/, "") + "…";
  const vocab = unit.vocab || [];
  const examples = unit.grammar?.examples || [];
  const dialogue = unit.dialogue || [];
  const li = LEVELS.indexOf(level);
  const prev = id > 1 ? `<a href="/lessons/${lc}/${id - 1}/">الدرس السابق</a>`
    : li > 0 ? `<a href="/lessons/${LEVELS[li - 1].toLowerCase()}/12/">الدرس السابق (${LEVELS[li - 1]} 12)</a>` : "";
  const next = id < 12 ? `<a href="/lessons/${lc}/${id + 1}/">الدرس التالي</a>`
    : li < LEVELS.length - 1 ? `<a href="/lessons/${LEVELS[li + 1].toLowerCase()}/1/">الدرس التالي (${LEVELS[li + 1]} 1)</a>` : "";
  const ld = { "@context": "https://schema.org", "@graph": [
    { "@type": "LearningResource", "@id": canonical + "#lesson", name: title, description: desc, url: canonical, inLanguage: ["ar", "fr"], educationalLevel: level, isPartOf: { "@id": "https://mafrench-online.pages.dev/#course" }, provider: { "@id": "https://mafrench-online.pages.dev/#author" }, breadcrumb: { "@id": canonical + "#breadcrumb" } },
    { "@type": "BreadcrumbList", "@id": canonical + "#breadcrumb", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Mafrench-Online — تعلم الفرنسية", item: "https://mafrench-online.pages.dev/" },
      { "@type": "ListItem", position: 2, name: `مستوى ${level}`, item: `https://mafrench-online.pages.dev/learn-french-${lc}/` },
      { "@type": "ListItem", position: 3, name: title, item: canonical } ] } ] };
  const body = `<!doctype html><html lang="ar" dir="rtl" data-theme="light"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<meta name="robots" content="index,follow,max-snippet:-1,max-image-preview:large">
<meta name="theme-color" content="#f7f6f2"><meta name="color-scheme" content="light dark">
<meta name="author" content="Mahmoud Essam Salah">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="ar" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${canonical}"><link rel="icon" href="/mf-favicon.png" type="image/png"><link rel="apple-touch-icon" href="/mf-icon-180.png">
<meta property="og:type" content="article"><meta property="og:site_name" content="Mafrench-Online — تعلم الفرنسية">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}"><meta property="og:image" content="https://mafrench-online.pages.dev/assets/og-image.jpg${build}">
<meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="برج إيفل في باريس"><meta property="og:locale" content="ar_EG">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="https://mafrench-online.pages.dev/assets/og-image.jpg${build}"><meta name="twitter:image:alt" content="برج إيفل في باريس، رمز تعلم اللغة الفرنسية">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029")}</script>
<style>${STYLE}</style>
${themeScript(build)}
</head><body>
<header><a href="/">Mafrench-Online — تعلم الفرنسية</a><span><a href="/learn-french-${lc}/">مستوى ${level}</a> <button class="theme-toggle" type="button" aria-label="الوضع الليلي أو النهاري">الوضع الليلي / النهاري</button></span></header>
<main><article class="card">
<p><a href="/">الرئيسية</a> ‹ <a href="/learn-french-${lc}/">مستوى ${level}</a> ‹ الدرس ${id}</p>
<h1>درس ${level} ${id}: ${esc(unit.titleAr)}</h1>
<p>${esc(unit.objective || "")}</p>
${unit.explain ? `<p>${esc(unit.explain)}</p>` : ""}
${unit.grammar ? `<h2>${esc(unit.grammar.titleAr || unit.grammar.title || "القاعدة")}</h2><p>${esc(unit.grammar.when || "")}</p><p>${esc(unit.grammar.form || "")}</p>` : ""}
${examples.length ? `<h2>أمثلة</h2><ul>${examples.map((e) => `<li><span class="fr" lang="fr" dir="ltr">${esc(e.t)}</span> — ${esc(e.ar)}</li>`).join("")}</ul>` : ""}
${vocab.length ? `<h2>مفردات الدرس</h2><ul>${vocab.map((v) => `<li><span class="fr" lang="fr" dir="ltr">${esc(v.fr)}</span>${v.ipa ? ` <span dir="ltr">${esc(v.ipa)}</span>` : ""} — ${esc(v.ar)}${v.gender && v.gender !== "—" ? ` (${esc(v.gender)})` : ""}${v.ex ? `<br><span lang="fr" dir="ltr">${esc(v.ex)}</span> — ${esc(v.exAr || "")}` : ""}</li>`).join("")}</ul>` : ""}
${dialogue.length ? `<h2>حوار قصير</h2><ul>${dialogue.map((d) => `<li><span class="fr" lang="fr" dir="ltr">${esc(d.fr)}</span> — ${esc(d.ar)}</li>`).join("")}</ul>` : ""}
${unit.reading?.fr ? `<h2>قراءة</h2><p lang="fr" dir="ltr">${esc(unit.reading.fr)}</p><p>${esc(unit.reading.ar || "")}</p>` : ""}
<p><a class="btn" href="/#/lesson/${level}/${id}">ابدأ الدرس كاملًا بالصوت والتمارين</a></p>
<p>${prev} ${next}</p>
</article></main>
<footer lang="en" dir="ltr">Developed by <strong>Mahmoud Essam Salah</strong></footer>
</body></html>`;
  return new Response(body, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=3600, stale-while-revalidate=86400", ...SEC } });
}
