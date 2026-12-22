import { escapeHtmlAttr } from "./escape.js";
import { HOME, JAMILA, JURA, NAV, PORTFOLIO } from "./ssrCopy.js";

export function escapeHtmlText(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function primaryNav() {
  const links = NAV.map(
    (item) =>
      `<li><a href="${escapeHtmlAttr(item.href)}">${escapeHtmlText(item.label)}</a></li>`,
  ).join("");
  return `<nav aria-label="Primary"><ul>${links}</ul></nav>`;
}

function portfolioBlock() {
  const cards = PORTFOLIO.map((p) => {
    const href = `/projects/${p.slug}`;
    return `<li>
      <h3><a href="${escapeHtmlAttr(href)}" aria-label="${escapeHtmlAttr(`${p.seoLabel} — official developer page by J Communities`)}">${escapeHtmlText(p.name)}</a></h3>
      <p>${escapeHtmlText(p.location)}</p>
      <p>${escapeHtmlText(p.summary)}</p>
    </li>`;
  }).join("");
  return `<section id="projects">
    <h2>${escapeHtmlText(HOME.projectsTitle)}</h2>
    <p>${escapeHtmlText(HOME.projectsLead)}</p>
    <ul>${cards}</ul>
  </section>`;
}

export function buildHomeSsrBody() {
  const headline = HOME.headline.replace("\n", " ");
  return `<main id="main-content">
${primaryNav()}
<h1>${escapeHtmlText(headline)}</h1>
<p>${escapeHtmlText(HOME.center)}</p>
<p>${escapeHtmlText(HOME.introBody)}</p>
${portfolioBlock()}
<p><a href="/news">${escapeHtmlText(HOME.newsTitle)}</a> — ${escapeHtmlText(HOME.newsLead)}</p>
</main>`;
}

export function buildNewsIndexSsrBody() {
  return `<main id="main-content">
${primaryNav()}
<h1>${escapeHtmlText(HOME.newsTitle)}</h1>
<p>${escapeHtmlText(HOME.newsLead)}</p>
<p><a href="/">J Communities</a></p>
${portfolioBlock()}
</main>`;
}

export function buildJamilaSsrBody() {
  const sibling = PORTFOLIO.find((p) => p.slug === "jura-sokhna");
  return `<main id="main-content">
<p><a href="/">J Communities</a></p>
<p>${escapeHtmlText("Jamila North Coast")}</p>
<h1>${escapeHtmlText(JAMILA.heroTitle)}</h1>
<p>${escapeHtmlText(JAMILA.heroBody)}</p>
<h2>${escapeHtmlText(JAMILA.locationTitle)}</h2>
<p>${escapeHtmlText(JAMILA.locationBody)}</p>
<p>Official developer: <a href="/">J Communities</a>. Related project: <a href="/projects/jura-sokhna" aria-label="${escapeHtmlAttr(`${sibling?.seoLabel ?? "Jura El Sokhna"} — official developer page`)}">${escapeHtmlText(sibling?.name ?? "Jura Sokhna Red Sea")}</a>.</p>
</main>`;
}

export function buildJuraSsrBody() {
  const sibling = PORTFOLIO.find((p) => p.slug === "jamila");
  return `<main id="main-content">
<p><a href="/">J Communities</a></p>
<p>${escapeHtmlText(JURA.displayName)}</p>
<h1>${escapeHtmlText(JURA.heroTitle)}</h1>
<p>${escapeHtmlText(JURA.heroBody)}</p>
<h2>${escapeHtmlText(JURA.aboutTitle)}</h2>
<p>${escapeHtmlText(JURA.aboutBody)}</p>
<p>Official developer: <a href="/">J Communities</a>. Related project: <a href="/projects/jamila" aria-label="${escapeHtmlAttr(`${sibling?.seoLabel ?? "Jamila North Coast"} — official developer page`)}">${escapeHtmlText(sibling?.name ?? "Jamila North Coast")}</a>.</p>
</main>`;
}

/**
 * @param {string} pathname - Normalized pathname
 * @param {{ title?: string; excerpt?: string; slug?: string } | null} article
 */
export function buildSsrBody(pathname, article = null) {
  if (pathname === "/") return buildHomeSsrBody();
  if (pathname === "/news") return buildNewsIndexSsrBody();
  if (pathname === "/projects/jamila") return buildJamilaSsrBody();
  if (pathname === "/projects/jura-sokhna") return buildJuraSsrBody();
  if (article?.title && article?.slug) {
    return `<main id="main-content">
${primaryNav()}
<h1>${escapeHtmlText(article.title)}</h1>
<p>${escapeHtmlText(article.excerpt ?? "")}</p>
<p><a href="/news">News &amp; Press</a> · <a href="/">J Communities</a></p>
<p><a href="/projects/jamila" aria-label="Jamila North Coast — official developer page">Jamila North Coast</a> · <a href="/projects/jura-sokhna" aria-label="Jura El Sokhna — official developer page">Jura Sokhna Red Sea</a></p>
</main>`;
  }
  return null;
}