// Builds the static site into dist/. No dependencies.
import { mkdirSync, writeFileSync, rmSync, cpSync } from "node:fs";
import { shared, quotes, en, ro } from "./content.mjs";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const month = (lang, ym) => new Intl.DateTimeFormat(lang === "ro" ? "ro-RO" : "en-GB", { month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(ym + "-01T00:00:00Z"));

function page(t) {
  const range = (r) => `${month(t.lang, r.from)} – ${r.to ? month(t.lang, r.to) : t.now}`;
  return `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.description)}">
<meta name="theme-color" content="#ffffff">
<link rel="canonical" href="https://adrian.samplus.com${t.path}">
<link rel="alternate" hreflang="en" href="https://adrian.samplus.com/">
<link rel="alternate" hreflang="ro" href="https://adrian.samplus.com/ro/">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<script src="/cv.js"></script>
<link rel="stylesheet" href="/cv.css">
</head>
<body>
<header class="nav"><div class="wrap">
  <a class="brand" href="${shared.company}"><img class="light" src="/logo.svg" alt="Samplus"><img class="dark" src="/logo-white.svg" alt="Samplus"></a>
  <div class="tools">
    <a class="round" href="${t.other.href}" hreflang="${t.lang === "en" ? "ro" : "en"}" title="${esc(t.other.title)}">${t.other.label}</a>
    <button class="round" type="button" data-theme-toggle aria-label="${esc(t.theme)}" title="${esc(t.theme)}"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg></button>
    <button class="btn" type="button" data-print>${esc(t.save)}</button>
  </div>
</div></header>
<main>
<section class="hero"><div class="wrap">
  <div class="id">
    <h1>${esc(shared.name)}</h1>
    <p class="role">${esc(t.role)}</p>
    <p class="place">${esc(t.place)}</p>
    <p class="intro">${esc(t.intro)}</p>
    <ul class="contact">
      <li data-secret="mail"><button type="button" class="reveal" data-reveal>${esc(t.show)}</button></li>
      <li data-secret="tel" hidden></li>
      <li><a href="${shared.linkedin}">linkedin.com/in/subitz</a></li>
      <li><a href="${shared.company}">samplus.com</a></li>
      <li class="paper">adrian.samplus.com</li>
    </ul>
  </div>
  <div class="face"><img src="/photo.jpg" width="640" height="640" alt="${esc(shared.name)}"></div>
</div></section>

<section class="wrap split about"><h2>${esc(t.h.about)}</h2><div>${t.about.map((p) => `<p>${esc(p)}</p>`).join("")}</div></section>

<section class="wrap split"><h2>${esc(t.h.experience)}</h2><ol class="route">
${t.jobs.map((j) => `<li class="org${j.current ? " on" : ""}"><h3>${esc(j.org)}</h3><ol>${j.roles.map((r) => `<li><div class="when">${esc(range(r))}</div><h4>${esc(r.role)}</h4><p>${esc(r.text)}</p></li>`).join("")}</ol></li>`).join("\n")}
</ol></section>

<section class="wrap split"><h2>${esc(t.h.projects)}</h2><div class="grid">
${t.projects.map((p) => `<article><h3>${esc(p.name)}</h3><p>${esc(p.text)}</p></article>`).join("\n")}
</div></section>

<section class="wrap split"><h2>${esc(t.h.skills)}</h2><dl class="skills">
${t.skills.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v.map((s) => `<span>${esc(s)}</span>`).join("")}</dd></div>`).join("\n")}
</dl></section>

<section class="wrap split recs"><h2>${esc(t.h.recs)}</h2><div>
${t.quoteNote ? `<p class="note">${esc(t.quoteNote)}</p>` : ""}<div class="grid">
${quotes.map((q) => `<figure${q.print ? "" : ' class="screen"'}><blockquote lang="en">“${esc(q.text)}”</blockquote><figcaption><b>${esc(q.who)}</b>, ${esc(month(t.lang, q.date))}</figcaption></figure>`).join("\n")}
</div><p class="more"><a href="${shared.linkedin}details/recommendations/">${esc(t.more)}</a></p></div></section>

<section class="wrap split last"><h2>${esc(t.h.education)}</h2><div class="three">
  <div><h3>${esc(t.education.degree)}</h3><p>${esc(t.education.school)}<br>${t.education.years}</p></div>
  <div><h3>${esc(t.h.languages)}</h3><p>${t.languages.map(esc).join("<br>")}</p></div>
  <div><h3>${esc(t.h.interests)}</h3><p>${esc(t.interests)}</p></div>
</div></section>
</main>
<footer class="wrap"><a href="${shared.company}">samplus.com</a><span>© ${new Date().getFullYear()} ${esc(shared.name)}</span></footer>
</body>
</html>
`;
}

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist/ro", { recursive: true });
cpSync("src", "dist", { recursive: true });
writeFileSync("dist/index.html", page(en));
writeFileSync("dist/ro/index.html", page(ro));
console.log("built dist/");
