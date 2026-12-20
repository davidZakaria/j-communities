import { SITE, SITEMAP_PAGE_IMAGES, SITEMAP_STATIC_PATHS, absoluteUrl } from "./constants.js";

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function imageNodes(origin, images) {
  if (!images?.length) return "";
  return images
    .map(
      (img) =>
        `    <image:image>\n      <image:loc>${escapeXml(absoluteUrl(origin, img.path))}</image:loc>\n      <image:title>${escapeXml(img.title)}</image:title>\n    </image:image>`,
    )
    .join("\n");
}

function urlEntry(origin, { loc, lastmod, images }) {
  const lastmodLine = lastmod ? `    <lastmod>${escapeXml(lastmod)}</lastmod>\n` : "";
  const imageBlock = imageNodes(origin, images);
  const imageLines = imageBlock ? `${imageBlock}\n` : "";
  return `  <url>\n    <loc>${escapeXml(loc)}</loc>\n${lastmodLine}${imageLines}  </url>`;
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
  const urls = SITEMAP_STATIC_PATHS.map((p) => ({
    loc: absoluteUrl(origin, p),
    lastmod: null,
    pathname: p,
    images: SITEMAP_PAGE_IMAGES[p] ?? [],
  }));

  if (deps.prisma) {
    const articles = await deps.prisma.newsArticle.findMany({
      where: { published: true },
      select: { slug: true, updatedAt: true, title: true, coverImageUrl: true },
      orderBy: { updatedAt: "desc" },
    });
    for (const article of articles) {
      const cover = article.coverImageUrl?.trim();
      const images = cover ? [{ path: cover, title: article.title }] : [];
      urls.push({
        loc: absoluteUrl(origin, `/news/${article.slug}`),
        lastmod: article.updatedAt.toISOString().slice(0, 10),
        pathname: `/news/${article.slug}`,
        images,
      });
    }
  }

  const body = urls
    .map((u) =>
      urlEntry(origin, {
        loc: u.loc,
        lastmod: u.lastmod,
        images: u.images.length ? u.images : SITEMAP_PAGE_IMAGES[u.pathname] ?? [],
      }),
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${body}\n</urlset>\n`;
}