/* Indexable lesson pages: /lessons/a1/1/ … /lessons/c2/12/
   Rendered from the same lesson data the app uses, so Google can index
   each lesson as its own page while the app keeps its hash routes. */
const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
const esc = (x) => String(x ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const parts = url.pathname.split("/").filter(Boolean); // ["lessons","a1","1"]
  const level = (parts[1] || "").toUpperCase();
  const id = Number(parts[2]);
  if (!LEVELS.includes(level) || !Number.isInteger(id) || id < 1 || id > 12 || parts.length !== 3) {
    return new Response("الدرس غير موجود", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } });
  }
  const dataUrl = new URL(`/data/${level.toLowerCase()}.js`, url.origin);
  const res = await fetch(dataUrl);
  if (!res.ok) return new Response("تعذر تحميل الدرس", { status: 502 });
  const text = await res.text();
  const json = text.slice(text.indexOf("=") + 1).replace(/;\s*$/, "");
  // data files assign window.MF_DATA.A1={...}; take object after last '='
  const objText = text.slice(text.lastIndexOf("={") + 1).replace(/;\s*$/, "");
  let data;
  try { data = JSON.parse(objText); } catch { return new Response("تعذر قراءة الدرس", { status: 502 }); }
  const unit = (data.units || []).find((u) => u.id === id);
  if (!unit) return new Response("الدرس غير موجود", { status: 404 });
  const canonical = `https://mf-french.pages.dev/lessons/${level.toLowerCase()}/${id}/`;
  const title = `درس الفرنسية ${level} ${id}: ${unit.titleAr} | MF`;
  const desc = (unit.objective || `درس ${unit.titleAr} في مستوى ${level} بالعربية مع المفردات والقواعد والأمثلة.`).slice(0, 180);
  const vocab = (unit.vocab || []).slice(0, 12);
  const examples = unit.grammar?.examples || [];
  const dialogue = (unit.dialogue || []).slice(0, 6);
  const prev = id > 1 ? `<a href="/lessons/${level.toLowerCase()}/${id - 1}/">الدرس السابق</a>` : "";
  const next = id < 12 ? `<a href="/lessons/${level.toLowerCase()}/${id + 1}/">الدرس التالي</a>` : "";
  const ld = { "@context": "https://schema.org", "@type": "LearningResource", name: title, description: desc, url: canonical, inLanguage: ["ar", "fr"], educationalLevel: level, isPartOf: { "@id": "https://mf-french.pages.dev/#course" }, provider: { "@type": "Person", name: "Mahmoud Essam Salah" } };
  const body = `<!doctype html><html lang="ar" dir="rtl" data-theme="light"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<meta name="robots" content="index,follow,max-snippet:-1,max-image-preview:large">
<meta name="theme-color" content="#f7f6f2"><meta name="color-scheme" content="light dark">
<link rel="canonical" href="${canonical}"><link rel="icon" href="/mf-favicon.png" type="image/png">
<meta property="og:type" content="article"><meta property="og:site_name" content="MF — تعلم الفرنسية">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}"><meta property="og:image" content="https://mf-french.pages.dev/assets/og-image.jpg">
<meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="https://mf-french.pages.dev/assets/og-image.jpg">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>body{margin:0;background:#f7f6f2;color:#17203a;font-family:system-ui,-apple-system,"Segoe UI",Tahoma,Arial,sans-serif;line-height:1.9}header,main,footer{max-width:880px;margin:auto;padding:24px}header{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}a{color:#0b3478;font-weight:700}h1{line-height:1.45;font-size:clamp(1.8rem,5vw,3rem)}.card{background:#fff;border:1px solid #e2e0d8;border-radius:20px;padding:28px}.btn{display:inline-block;background:#b45309;color:#fff!important;text-decoration:none;padding:12px 22px;border-radius:999px}.fr{font-weight:700}li{margin:8px 0}.theme-toggle{border:1px solid #d8d5cb;background:transparent;color:inherit;border-radius:999px;padding:8px 14px;font:inherit;cursor:pointer}html[data-theme=dark]{color-scheme:dark}html[data-theme=dark] body{background:#0a1122;color:#eef2fb}html[data-theme=dark] .card{background:#111a30;border-color:#263355}html[data-theme=dark] a{color:#93c5fd}html[data-theme=dark] .theme-toggle{border-color:#33436b}@media(max-width:640px){.card{padding:20px}}</style>
<script>try{var _t=JSON.parse(localStorage.getItem('mf.theme')||'"light"')==='dark'?'dark':'light';document.documentElement.dataset.theme=_t;document.querySelector('meta[name="theme-color"]').setAttribute('content',_t==='dark'?'#0a1122':'#f7f6f2')}catch(e){}</script>
</head><body>
<header><a href="/">MF — تعلم الفرنسية</a><span><a href="/learn-french-${level.toLowerCase()}/">مستوى ${level}</a> <button class="theme-toggle" type="button" aria-label="الوضع الليلي أو النهاري" onclick="var d=document.documentElement.dataset.theme!=='dark';document.documentElement.dataset.theme=d?'dark':'light';try{localStorage.setItem('mf.theme',JSON.stringify(d?'dark':'light'))}catch(e){}document.querySelector('meta[name=theme-color]').setAttribute('content',d?'#0a1122':'#f7f6f2')">الوضع الليلي / النهاري</button></span></header>
<main><article class="card">
<p><a href="/">الرئيسية</a> ‹ <a href="/learn-french-${level.toLowerCase()}/">مستوى ${level}</a> ‹ الدرس ${id}</p>
<h1>درس ${level} ${id}: ${esc(unit.titleAr)}</h1>
<p>${esc(unit.objective || "")}</p>
${unit.grammar ? `<h2>${esc(unit.grammar.titleAr || unit.grammar.title || "القاعدة")}</h2><p>${esc(unit.grammar.when || unit.explain || "")}</p><p>${esc(unit.grammar.form || "")}</p>` : ""}
${examples.length ? `<h2>أمثلة</h2><ul>${examples.map((e) => `<li><span class="fr" lang="fr" dir="ltr">${esc(e.t)}</span> — ${esc(e.ar)}</li>`).join("")}</ul>` : ""}
${vocab.length ? `<h2>مفردات الدرس</h2><ul>${vocab.map((v) => `<li><span class="fr" lang="fr" dir="ltr">${esc(v.fr)}</span>${v.ipa ? ` <span dir="ltr">${esc(v.ipa)}</span>` : ""} — ${esc(v.ar)}${v.gender ? ` (${esc(v.gender)})` : ""}</li>`).join("")}</ul>` : ""}
${dialogue.length ? `<h2>حوار قصير</h2><ul>${dialogue.map((d) => `<li><span class="fr" lang="fr" dir="ltr">${esc(d.fr)}</span> — ${esc(d.ar)}</li>`).join("")}</ul>` : ""}
<p><a class="btn" href="/#/lesson/${level}/${id}">ابدأ الدرس كاملًا بالصوت والتمارين</a></p>
<p>${prev} ${next}</p>
</article></main>
<footer lang="en" dir="ltr">Developed by <strong>Mahmoud Essam Salah</strong></footer>
</body></html>`;
  return new Response(body, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
