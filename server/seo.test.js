import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { describe, expect, it, beforeAll } from "vitest";
import { INDEX_ROBOTS } from "./seo/constants.js";
import { buildLlmsTxt } from "./seo/llms.js";
import { buildRobotsTxt, buildSitemapXml } from "./seo/sitemap.js";
import { escapeHtmlAttr, safeJsonLd } from "./seo/escape.js";
import { loadHtmlTemplate, injectSeoIntoHtml, resolveRouteMeta, trimMetaDescription } from "./seo/meta.js";
import { resolveProjectRedirect } from "./seo/routes.js";
import { getVerifiedSameAs } from "./seo/social.js";
import { SITE } from "./seo/constants.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const fixtureHtml = `<!DOCTYPE html><html><head>
<title>Old</title>
<meta name="description" content="old" />
<meta name="robots" content="index, follow, max-image-preview:large" />
<meta property="og:title" content="old" />
<script type="application/ld+json">{"@type":"Organization"}</script>
</head><body><div id="root"></div></body></html>`;

const VERIFIED_SOCIAL = [
  "https://www.facebook.com/jcommunitiesofficial/",
  "https://www.instagram.com/jcommunities_/",
  "https://www.linkedin.com/company/jcommunities/",
  "https://www.youtube.com/@jcommunities",
];

async function renderRouteHtml(pathname, deps = {}) {
  const meta = await resolveRouteMeta(pathname, deps);
  return injectSeoIntoHtml(fixtureHtml, meta);
}

function jsonLdBlocks(html) {
  const matches = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  return matches.map((m) => JSON.parse(m[1]));
}

function rootInnerHtml(html) {
  const m = html.match(/<div id="root">([\s\S]*?)<\/div>/i);
  return m?.[1] ?? "";
}

function expectNoscriptWrappedRoot(html) {
  const inner = rootInnerHtml(html).trim();
  expect(inner.startsWith("<noscript>"), "root inner should start with <noscript>").toBe(true);
  expect(inner.endsWith("</noscript>"), "root inner should end with </noscript>").toBe(true);
  expect(inner).toMatch(/^<noscript>[\s\S]*<\/noscript>$/);
}

function ssrContentInsideNoscript(html) {
  const inner = rootInnerHtml(html).trim();
  const m = inner.match(/^<noscript>([\s\S]*)<\/noscript>$/);
  return m?.[1] ?? "";
}

function parseImgTags(html) {
  return [...html.matchAll(/<img\s+([^>]+)>/gi)].map((m) => {
    const attrs = m[1];
    const src = attrs.match(/\bsrc="([^"]*)"/i)?.[1];
    const alt = attrs.match(/\balt="([^"]*)"/i)?.[1];
    return { src, alt };
  });
}

function expectNoindex404Html(html) {
  expect(html).toContain("<title>Page Not Found | J Communities</title>");
  expect(html).toContain('name="robots" content="noindex, nofollow"');
}

function parseSitemapXml(xml) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(xml, "application/xml");
  const parseError = doc.querySelector("parsererror");
  if (parseError) {
    throw new Error(parseError.textContent || "Invalid XML");
  }
  return doc;
}

describe("seo escape", () => {
  it("escapes HTML attribute entities", () => {
    expect(escapeHtmlAttr(`J "Communities" & <Co>`)).toBe("J &quot;Communities&quot; &amp; &lt;Co&gt;");
  });

  it("escapes script breakouts in JSON-LD", () => {
    const raw = safeJsonLd({ x: "</script><script>alert(1)</script>" });
    expect(raw).not.toContain("</script>");
    expect(raw).toContain("\\u003c/script");
  });
});

describe("injectSeoIntoHtml", () => {
  it("injects title, canonical, and robots", () => {
    const html = injectSeoIntoHtml(fixtureHtml, {
      title: `Jamila North Coast — Official Developer | J Communities`,
      description: "Coastal destination on the Mediterranean.",
      canonical: "https://www.j-communities.com/projects/jamila",
      robots: INDEX_ROBOTS,
      ogType: "website",
      ogImage: "https://www.j-communities.com/og-image.jpg",
      ogImageWidth: "1200",
      ogImageHeight: "630",
      ogImageAlt: "Jamila",
      jsonLd: [{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [] }],
    });
    expect(html).toContain("<title>Jamila North Coast — Official Developer | J Communities</title>");
    expect(html).toContain('rel="canonical" href="https://www.j-communities.com/projects/jamila"');
    expect(html).toContain('name="robots" content="index, follow, max-image-preview:large"');
    expect(html).toContain('id="jsonld-ssr-0"');
    expect(html).not.toContain('{"@type":"Organization"}');
  });

  it("escapes malicious description content", () => {
    const html = injectSeoIntoHtml(fixtureHtml, {
      title: "Test",
      description: `"><img onerror=alert(1) x="`,
      canonical: "https://www.j-communities.com/",
      robots: INDEX_ROBOTS,
      ogType: "website",
      ogImage: "https://www.j-communities.com/og-image.jpg",
      jsonLd: [],
    });
    expect(html).not.toMatch(/content=""><img/);
    expect(html).toContain('content="&quot;&gt;&lt;img onerror=alert(1) x=&quot;"');
  });
});

describe("resolveRouteMeta", () => {
  it("marks admin routes noindex", async () => {
    const meta = await resolveRouteMeta("/admin/news");
    expect(meta.robots).toBe("noindex, nofollow");
    expect(meta.statusCode).toBeUndefined();
  });

  it("returns homepage organization JSON-LD with image array", async () => {
    const meta = await resolveRouteMeta("/");
    expect(meta.title).toContain("Real Estate Developments in Egypt");
    expect(meta.robots).toBe(INDEX_ROBOTS);
    expect(meta.jsonLd.some((b) => b["@type"] === "Organization")).toBe(true);
    expect(meta.jsonLd.some((b) => b["@type"] === "WebSite")).toBe(true);
    const website = meta.jsonLd.find((b) => b["@type"] === "WebSite");
    expect(website?.name).toBe("J Communities");
    expect(website?.alternateName).toEqual(["J Communities Developments", "j-communities.com"]);
    expect(website?.url).toBe("https://www.j-communities.com/");
    expect(meta.jsonLd.some((b) => b["@type"] === "ItemList")).toBe(true);
    const org = meta.jsonLd.find((b) => b["@type"] === "Organization");
    expect(org?.sameAs).toEqual(VERIFIED_SOCIAL);
    expect(org?.founder?.name).toBe("Eng. Girgis Youssef");
    expect(org?.member?.jobTitle).toBe("Chairman & CEO");
    expect(org?.image).toEqual(
      expect.arrayContaining([
        "https://www.j-communities.com/og-image.jpg",
        "https://www.j-communities.com/assets/projects/jura/gallery-exterior/exterior-08.webp",
        "https://www.j-communities.com/assets/projects/jamila/gallery-new/render-33.webp",
      ]),
    );
    const list = meta.jsonLd.find((b) => b["@type"] === "ItemList");
    expect(list?.itemListElement?.length).toBe(4);
    const jamila = list?.itemListElement?.find((item) => item.name === "Jamila North Coast");
    expect(jamila?.image).toContain("/assets/projects/jamila/gallery-new/render-33.webp");
    const jura = list?.itemListElement?.find((item) => item.name === "Jura Sokhna");
    expect(jura?.image).toContain("/assets/projects/jura/gallery-exterior/exterior-08.webp");
    const green = list?.itemListElement?.find((item) => item.name === "Green Avenue");
    expect(green?.url).toBe("https://www.j-communities.com/#projects");
    expect(green?.url).not.toContain("/projects/green-avenue");
  });

  it("returns project metadata for jamila with beachfront og image", async () => {
    const meta = await resolveRouteMeta("/projects/jamila");
    expect(meta.title).toBe("Jamila North Coast — Official Developer | J Communities");
    expect(meta.description).toContain("Jamila North Coast");
    expect(meta.description).toContain("J Communities");
    expect(meta.jsonLd.some((b) => b["@type"] === "Residence")).toBe(true);
    expect(meta.robots).toBe(INDEX_ROBOTS);
    expect(meta.ogImage).toContain("/assets/projects/jamila/gallery-new/render-33.webp");
    expect(meta.ogImage).not.toContain("/hero.webp");
  });

  it("returns project metadata for jura-sokhna with beachfront og image", async () => {
    const meta = await resolveRouteMeta("/projects/jura-sokhna");
    expect(meta.title).toBe("Jura Sokhna — Official Developer | J Communities");
    expect(meta.description).toContain("Jura Sokhna");
    expect(meta.description).toContain("J Communities");
    expect(meta.ogImage).toContain("/assets/projects/jura/gallery-exterior/exterior-08.webp");
    expect(meta.ogImage).not.toContain("/hero.webp");
    const residence = meta.jsonLd.find((b) => b["@type"] === "Residence");
    expect(residence?.name).toBe("Jura Sokhna");
    expect(residence?.alternateName).toEqual(["Jura Sokhna Red Sea"]);
    expect(residence?.containedInPlace?.name).toBe("Ain Sokhna, Egypt");
    expect(residence?.developer?.name).toBe("J Communities");
  });

  it("returns 404 meta for missing projects and unknown routes", async () => {
    for (const path of [
      "/not-found",
      "/projects/green-avenue",
      "/projects/genesis-tower",
      "/projects/does-not-exist",
      "/totally-unknown",
    ]) {
      const meta = await resolveRouteMeta(path);
      expect(meta.statusCode, path).toBe(404);
      expect(meta.title, path).toBe("Page Not Found | J Communities");
      expect(meta.robots, path).toBe("noindex, nofollow");
      const html = injectSeoIntoHtml(fixtureHtml, meta);
      expectNoindex404Html(html);
    }
  });

  it("returns indexable news and project list routes with max-image-preview", async () => {
    const home = await resolveRouteMeta("/");
    const news = await resolveRouteMeta("/news");
    const jamila = await resolveRouteMeta("/projects/jamila");
    const jura = await resolveRouteMeta("/projects/jura-sokhna");
    for (const meta of [home, news, jamila, jura]) {
      expect(meta.statusCode).toBeUndefined();
      expect(meta.robots).toBe(INDEX_ROBOTS);
    }
    expect(jamila.canonical).toBe("https://www.j-communities.com/projects/jamila");
    expect(jura.canonical).toBe("https://www.j-communities.com/projects/jura-sokhna");
  });
});

describe("project legacy redirects", () => {
  it("maps jamila-north-coast to canonical jamila URL", () => {
    expect(resolveProjectRedirect("/projects/jamila-north-coast")).toBe("/projects/jamila");
    expect(resolveProjectRedirect("/projects/jamila")).toBeNull();
  });

  it("maps jura to canonical jura-sokhna URL", () => {
    expect(resolveProjectRedirect("/projects/jura")).toBe("/projects/jura-sokhna");
  });
});

describe("verified social profiles", () => {
  it("lists only real footer URLs for Organization sameAs", () => {
    expect(getVerifiedSameAs()).toEqual(VERIFIED_SOCIAL);
    expect(getVerifiedSameAs().every((url) => Object.values(SITE.social).includes(url))).toBe(true);
  });
});

describe("SSR HTML body in #root", () => {
  it("wraps SSR fallback in noscript on public marketing routes", async () => {
    const newsArticlePrisma = {
      newsArticle: {
        findFirst: async () => ({
          slug: "sample-press",
          title: "Coastal milestone announcement",
          excerpt: "Update from Jamila North Coast.",
          coverImageUrl: "/assets/projects/jamila/gallery-6.webp",
          published: true,
          publishedAt: new Date("2026-06-01T12:00:00.000Z"),
          updatedAt: new Date("2026-06-02T12:00:00.000Z"),
        }),
      },
    };
    for (const [path, deps] of [
      ["/", {}],
      ["/news", {}],
      ["/projects/jamila", {}],
      ["/projects/jura-sokhna", {}],
      ["/news/sample-press", { prisma: newsArticlePrisma }],
    ]) {
      const html = await renderRouteHtml(path, deps);
      expectNoscriptWrappedRoot(html);
      const body = ssrContentInsideNoscript(html);
      expect(body).toContain("<main id=\"main-content\">");
      expect(body.toLowerCase()).not.toContain("new jersey");
    }
  });

  it("injects semantic h1 and internal links on marketing routes", async () => {
    const home = await renderRouteHtml("/");
    expect(home).toContain("<title>J Communities | Real Estate Developments in Egypt</title>");
    expectNoscriptWrappedRoot(home);
    const homeBody = ssrContentInsideNoscript(home);
    expect(homeBody).toContain("<h1>");
    expect(homeBody).toContain("CREATING LIVING EXPERIENCES");
    expect(homeBody).toContain('href="/projects/jamila"');
    expect(homeBody).toContain('href="/projects/jura-sokhna"');
    expect(homeBody.match(/<a\b[^>]*\baria-label=/i)).toBeNull();
    const homeImgs = parseImgTags(homeBody);
    expect(homeImgs.some((img) => img.src === "/og-image.jpg" && img.alt)).toBe(true);
    expect(
      homeImgs.some(
        (img) => img.src === "/assets/projects/jamila/gallery-new/render-33.webp" && img.alt,
      ),
    ).toBe(true);

    const jamila = await renderRouteHtml("/projects/jamila");
    expect(jamila).toContain(
      "<title>Jamila North Coast — Official Developer | J Communities</title>",
    );
    const jamilaBody = ssrContentInsideNoscript(jamila);
    expect(jamilaBody).toContain("<h1>");
    expect(jamilaBody).toContain("Where Beauty Finds Its Destination");
    expect(jamilaBody).toContain("Jamila North Coast");
    expect(parseImgTags(jamilaBody)).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          src: "/assets/projects/jamila/gallery-new/render-33.webp",
          alt: "Jamila North Coast",
        }),
      ]),
    );

    const jura = await renderRouteHtml("/projects/jura-sokhna");
    expect(jura).toContain("<title>Jura Sokhna — Official Developer | J Communities</title>");
    const juraBody = ssrContentInsideNoscript(jura);
    expect(juraBody).toContain("LIVE WHERE THE SEA IS YOUR HORIZON");
    expect(parseImgTags(juraBody)).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          src: "/assets/projects/jura/gallery-exterior/exterior-08.webp",
          alt: "Jura Sokhna Red Sea",
        }),
      ]),
    );
  });

  it("includes cover image in news article SSR when prisma provides coverImageUrl", async () => {
    const prisma = {
      newsArticle: {
        findFirst: async () => ({
          slug: "sample-press",
          title: "Coastal milestone announcement",
          excerpt: "Update from Jamila North Coast.",
          coverImageUrl: "/assets/projects/jamila/gallery-6.webp",
          published: true,
          publishedAt: new Date("2026-06-01T12:00:00.000Z"),
          updatedAt: new Date("2026-06-02T12:00:00.000Z"),
        }),
      },
    };
    const html = await renderRouteHtml("/news/sample-press", { prisma });
    expectNoscriptWrappedRoot(html);
    const imgs = parseImgTags(ssrContentInsideNoscript(html));
    expect(imgs).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          src: "/assets/projects/jamila/gallery-6.webp",
          alt: "Coastal milestone announcement",
        }),
      ]),
    );
    expect(html.toLowerCase()).not.toContain("new jersey");
  });

  it("includes Organization sameAs on homepage and Residence JSON-LD on project pages", async () => {
    const home = await renderRouteHtml("/");
    const homeOrg = jsonLdBlocks(home).find((b) => b["@type"] === "Organization");
    expect(homeOrg?.sameAs).toEqual(VERIFIED_SOCIAL);

    const jamila = await renderRouteHtml("/projects/jamila");
    const jamilaBlocks = jsonLdBlocks(jamila);
    expect(jamilaBlocks.some((b) => b["@type"] === "Residence" && b.name === "Jamila North Coast")).toBe(
      true,
    );
    const residence = jamilaBlocks.find((b) => b["@type"] === "Residence");
    expect(residence?.developer?.name).toBe("J Communities");

    const jura = await renderRouteHtml("/projects/jura-sokhna");
    expect(jsonLdBlocks(jura).some((b) => b["@type"] === "Residence")).toBe(true);
  });

  it("never emits New Jersey in public SEO HTML output", async () => {
    for (const path of ["/", "/projects/jamila", "/projects/jura-sokhna", "/news"]) {
      const html = await renderRouteHtml(path);
      expect(html.toLowerCase(), path).not.toContain("new jersey");
    }
  });

  it("keeps 404 routes without SSR fallback in #root", async () => {
    for (const path of ["/not-found", "/totally-unknown"]) {
      const html = await renderRouteHtml(path);
      expectNoindex404Html(html);
      expect(rootInnerHtml(html).trim()).toBe("");
    }
  });

  it("keeps admin routes without SSR fallback in #root", async () => {
    const html = await renderRouteHtml("/admin/news");
    expect(rootInnerHtml(html).trim()).toBe("");
    expect(html).toContain('name="robots" content="noindex, nofollow"');
  });
});

describe("trimMetaDescription", () => {
  it("strips HTML and limits length", () => {
    const long = `<p>${"word ".repeat(40)}</p>`;
    const out = trimMetaDescription(long, 140, 155);
    expect(out.length).toBeLessThanOrEqual(156);
    expect(out).not.toContain("<p>");
  });
});

describe("robots.txt", () => {
  it("includes disallow rules and sitemap", () => {
    const txt = buildRobotsTxt("https://www.j-communities.com");
    expect(txt).toContain("Disallow: /admin");
    expect(txt).toContain("Disallow: /api/");
    expect(txt).not.toMatch(/Disallow:\s*\/downloads/i);
    expect(txt).toContain("Sitemap: https://www.j-communities.com/sitemap.xml");
  });

  it("allows major search and AI crawlers sitewide but blocks admin and api", () => {
    const txt = buildRobotsTxt("https://www.j-communities.com");
    for (const bot of [
      "Googlebot",
      "Google-Extended",
      "Bingbot",
      "Applebot",
      "OAI-SearchBot",
      "GPTBot",
      "PerplexityBot",
      "ClaudeBot",
    ]) {
      expect(txt).toContain(`User-agent: ${bot}`);
    }
    expect(txt.match(/Allow: \//g)?.length).toBeGreaterThanOrEqual(8);
  });
});

describe("llms.txt", () => {
  it("lists leadership, projects, and contact facts without broken project URLs", () => {
    const txt = buildLlmsTxt("https://www.j-communities.com");
    expect(txt).toContain("Eng. Girgis Youssef");
    expect(txt).toContain("/projects/jamila");
    expect(txt).toContain("Green Avenue (New Administrative Capital, Egypt)");
    expect(txt).toContain("Genesis Tower (New Administrative Capital, Egypt)");
    expect(txt).not.toContain("/projects/green-avenue");
    expect(txt).not.toContain("/projects/genesis-tower");
    expect(txt).toContain("16107");
    expect(txt).toContain("Concord Plaza Mall");
  });
});

describe("sitemap.xml", () => {
  it("lists only live canonical static marketing URLs without prisma", async () => {
    const xml = await buildSitemapXml({ origin: "https://www.j-communities.com" });
    expect(xml).toContain("<loc>https://www.j-communities.com/</loc>");
    expect(xml).toContain("/projects/jamila</loc>");
    expect(xml).toContain("/projects/jura-sokhna</loc>");
    expect(xml).toContain("/news</loc>");
    expect(xml).not.toContain("/projects/green-avenue");
    expect(xml).not.toContain("/projects/genesis-tower");
    expect(xml).not.toContain("/projects/jamila-north-coast");
  });

  it("includes Google image sitemap namespace and project images", async () => {
    const xml = await buildSitemapXml({ origin: "https://www.j-communities.com" });
    expect(xml).toContain('xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"');
    expect(xml).toContain("<image:image>");
    expect(xml).toContain("<image:loc>");
    expect(xml).toContain("https://www.j-communities.com/og-image.jpg");
    expect(xml).toContain("/assets/projects/jamila/gallery-new/render-33.webp");
    expect(xml).toContain("/assets/projects/jura/gallery-exterior/exterior-08.webp");
    expect(xml).toContain("/assets/projects/jura/gallery-20.webp");
    expect(xml).toContain("/assets/projects/jamila/gallery-6.webp");
    parseSitemapXml(xml);
  });

  it("includes news article images when prisma provides cover URLs", async () => {
    const xml = await buildSitemapXml({
      origin: "https://www.j-communities.com",
      prisma: {
        newsArticle: {
          findMany: async () => [
            {
              slug: "sample-press",
              updatedAt: new Date("2026-06-01T12:00:00.000Z"),
              title: `Sample "Press" & Release`,
              coverImageUrl: "/assets/news/sample.webp",
            },
            {
              slug: "no-cover",
              updatedAt: new Date("2026-06-02T12:00:00.000Z"),
              title: "No cover story",
              coverImageUrl: null,
            },
          ],
        },
      },
    });
    expect(xml).toContain("/news/sample-press</loc>");
    expect(xml).toContain("https://www.j-communities.com/assets/news/sample.webp");
    expect(xml).toContain("Sample &quot;Press&quot; &amp; Release");
    const noCoverBlock = xml.split("<url>").find((block) => block.includes("/news/no-cover</loc>"));
    expect(noCoverBlock).toBeDefined();
    expect(noCoverBlock).not.toContain("<image:image>");
    parseSitemapXml(xml);
  });
});

describe("built index.html SSR hook", () => {
  beforeAll(() => {
    const dist = path.join(__dirname, "..", "client", "dist", "index.html");
    if (!fs.existsSync(dist)) {
      throw new Error("Run npm run build before server SEO tests that read dist");
    }
  });

  it("can inject into production index.html", async () => {
    const dist = path.join(__dirname, "..", "client", "dist", "index.html");
    const template = loadHtmlTemplate(path.join(__dirname, "..", "client", "dist"));
    const meta = await resolveRouteMeta("/");
    const html = injectSeoIntoHtml(template, meta);
    expect(html).toContain("og-image.jpg");
    expect(html).toContain("max-image-preview:large");
    expect(rootInnerHtml(html)).toContain("<main id=\"main-content\">");
  });
});