import { SITE, SITEMAP_STATIC_PATHS, absoluteUrl } from "./constants.js";

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function aiBotBlock(userAgent) {
  return [
    `User-agent: ${userAgent}`,
    "Allow: /",
    "Disallow: /admin",
    "Disallow: /api/",
  ];
}

export function buildRobotsTxt(origin = SITE.origin) {
  const lines = [
    "User-agent: *",
    "Allow: /",
    "Disallow: /admin",
    "Disallow: /api/",
    "",
    ...aiBotBlock("Googlebot"),
    "",
    ...aiBotBlock("Google-Extended"),
    "",
    ...aiBotBlock("Bingbot"),
    "",
    ...aiBotBlock("Applebot"),
    "",
    ...aiBotBlock("OAI-SearchBot"),
    "",
    ...aiBotBlock("GPTBot"),
    "",
    ...aiBotBlock("PerplexityBot"),
    "",
    ...aiBotBlock("ClaudeBot"),
    "",
    `Sitemap: ${absoluteUrl(origin, "/sitemap.xml")}`,
    "",
  ];
  return lines.join("\n");
}

/**
 * @param {{ prisma?: import('@prisma/client').PrismaClient; origin?: string }} deps
 */
export async function buildSitemapXml(deps = {}) {
  const origin = deps.origin || SITE.origin;
  const urls = SITEMAP_STATIC_PATHS.map((p) => ({ loc: absoluteUrl(origin, p), lastmod: null }));

  if (deps.prisma) {
    const articles = await deps.prisma.newsArticle.findMany({
      where: { published: true },
      select: { slug: true, updatedAt: true },
      orderBy: { updatedAt: "desc" },
    });
    for (const article of articles) {
      urls.push({
        loc: absoluteUrl(origin, `/news/${article.slug}`),
        lastmod: article.updatedAt.toISOString().slice(0, 10),
      });
    }
  }

  const body = urls
    .map((u) => {
      const lastmod = u.lastmod ? `    <lastmod>${escapeXml(u.lastmod)}</lastmod>\n` : "";
      return `  <url>\n    <loc>${escapeXml(u.loc)}</loc>\n${lastmod}  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}