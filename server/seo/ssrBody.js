import { PROJECT_CARD_IMAGES, SITE } from "./constants.js";
import { escapeHtmlAttr } from "./escape.js";
import { HOME, JAMILA, JURA, NAV, PORTFOLIO } from "./ssrCopy.js";

export function escapeHtmlText(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function ssrImg(src, alt) {
  return `<img src="${escapeHtmlAttr(src)}" alt="${escapeHtmlText(alt)}" />`;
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
    const imagePath = PROJECT_CARD_IMAGES[p.slug];
    const img = imagePath
      ? `${ssrImg(imagePath, p.name)} `
      : "";
    return `<li>
      ${img}<h3><a href="${escapeHtmlAttr(href)}">${escapeHtmlText(p.name)}</a></h3>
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
${ssrImg(SITE.ogImagePath, SITE.ogImageAlt)}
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
${ssrImg(PROJECT_CARD_IMAGES.jamila, "Jamila North Coast")}
<h1>${escapeHtmlText(JAMILA.heroTitle)}</h1>
<p>${escapeHtmlText(JAMILA.heroBody)}</p>
<h2>${escapeHtmlText(JAMILA.locationTitle)}</h2>
<p>${escapeHtmlText(JAMILA.locationBody)}</p>
<p>Official developer: <a href="/">J Communities</a>. Related project: <a href="/projects/jura-sokhna">${escapeHtmlText(sibling?.name ?? "Jura Sokhna Red Sea")}</a>.</p>
</main>`;
}

export function buildJuraSsrBody() {
  const sibling = PORTFOLIO.find((p) => p.slug === "jamila");
  return `<main id="main-content">
<p><a href="/">J Communities</a></p>
<p>${escapeHtmlText(JURA.displayName)}</p>
${ssrImg(PROJECT_CARD_IMAGES["jura-sokhna"], JURA.displayName)}
<h1>${escapeHtmlText(JURA.heroTitle)}</h1>
<p>${escapeHtmlText(JURA.heroBody)}</p>
<h2>${escapeHtmlText(JURA.aboutTitle)}</h2>
<p>${escapeHtmlText(JURA.aboutBody)}</p>
<p>Official developer: <a href="/">J Communities</a>. Related project: <a href="/projects/jamila">${escapeHtmlText(sibling?.name ?? "Jamila North Coast")}</a>.</p>
</main>`;
}

/**
 * @param {string} pathname - Normalized pathname
 * @param {{ title?: string; excerpt?: string; slug?: string; coverImageUrl?: string } | null} article
 */
export function buildSsrBody(pathname, article = null) {
  if (pathname === "/") return buildHomeSsrBody();
  if (pathname === "/news") return buildNewsIndexSsrBody();
  if (pathname === "/projects/jamila") return buildJamilaSsrBody();
  if (pathname === "/projects/jura-sokhna") return buildJuraSsrBody();
  if (article?.title && article?.slug) {
    const cover = article.coverImageUrl?.trim();
    const coverImg = cover ? `${ssrImg(cover, article.title)}\n` : "";
    return `<main id="main-content">
${primaryNav()}
${coverImg}<h1>${escapeHtmlText(article.title)}</h1>
<p>${escapeHtmlText(article.excerpt ?? "")}</p>
<p><a href="/news">News &amp; Press</a> · <a href="/">J Communities</a></p>
<p><a href="/projects/jamila">Jamila North Coast</a> · <a href="/projects/jura-sokhna">Jura Sokhna Red Sea</a></p>
</main>`;
  }
  return null;
}