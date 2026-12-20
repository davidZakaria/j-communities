import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { describe, expect, it, beforeAll } from "vitest";
import { buildLlmsTxt } from "./seo/llms.js";
import { buildRobotsTxt, buildSitemapXml } from "./seo/sitemap.js";
import { escapeHtmlAttr, safeJsonLd } from "./seo/escape.js";
import { injectSeoIntoHtml, resolveRouteMeta, trimMetaDescription } from "./seo/meta.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const fixtureHtml = `<!DOCTYPE html><html><head>
<title>Old</title>
<meta name="description" content="old" />
<meta property="og:title" content="old" />
<script type="application/ld+json">{"@type":"Organization"}</script>
</head><body></body></html>`;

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
      title: `Jamila North Coast | J Communities`,
      description: "Coastal destination on the Mediterranean.",
      canonical: "https://www.j-communities.com/projects/jamila",
      robots: "index, follow",
      ogType: "website",
      ogImage: "https://www.j-communities.com/og-image.jpg",
      ogImageWidth: "1200",
      ogImageHeight: "630",
      ogImageAlt: "Jamila",
      jsonLd: [{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [] }],
    });
    expect(html).toContain("<title>Jamila North Coast | J Communities</title>");
    expect(html).toContain('rel="canonical" href="https://www.j-communities.com/projects/jamila"');
    expect(html).toContain('name="robots" content="index, follow"');
    expect(html).toContain('id="jsonld-ssr-0"');
    expect(html).not.toContain('{"@type":"Organization"}');
  });

  it("escapes malicious description content", () => {
    const html = injectSeoIntoHtml(fixtureHtml, {
      title: "Test",
      description: `"><img onerror=alert(1) x="`,
      canonical: "https://www.j-communities.com/",
      robots: "index, follow",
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
  });

  it("returns homepage organization JSON-LD", async () => {
    const meta = await resolveRouteMeta("/");
    expect(meta.title).toContain("Real Estate Developments in Egypt");
    expect(meta.jsonLd.some((b) => b["@type"] === "Organization")).toBe(true);
    expect(meta.jsonLd.some((b) => b["@type"] === "WebSite")).toBe(true);
    expect(meta.jsonLd.some((b) => b["@type"] === "ItemList")).toBe(true);
    const org = meta.jsonLd.find((b) => b["@type"] === "Organization");
    expect(org?.founder?.name).toBe("Eng. Girgis Youssef");
    expect(org?.member?.jobTitle).toBe("Chairman & CEO");
    const list = meta.jsonLd.find((b) => b["@type"] === "ItemList");
    expect(list?.itemListElement?.length).toBe(4);
  });

  it("returns project metadata for jamila", async () => {
    const meta = await resolveRouteMeta("/projects/jamila");
    expect(meta.title).toBe("Jamila North Coast | J Communities");
    expect(meta.ogImage).toContain("/assets/projects/jamila/hero.webp");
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
    expect(txt).toContain("Sitemap: https://www.j-communities.com/sitemap.xml");
  });

  it("allows AI crawlers sitewide but blocks admin and api", () => {
    const txt = buildRobotsTxt("https://www.j-communities.com");
    for (const bot of ["OAI-SearchBot", "GPTBot", "PerplexityBot", "ClaudeBot"]) {
      expect(txt).toContain(`User-agent: ${bot}`);
    }
    expect(txt.match(/Allow: \//g)?.length).toBeGreaterThanOrEqual(4);
  });
});

describe("llms.txt", () => {
  it("lists leadership, projects, and contact facts", () => {
    const txt = buildLlmsTxt("https://www.j-communities.com");
    expect(txt).toContain("Eng. Girgis Youssef");
    expect(txt).toContain("/projects/jamila");
    expect(txt).toContain("/projects/green-avenue");
    expect(txt).toContain("16107");
    expect(txt).toContain("Concord Plaza Mall");
  });
});

describe("sitemap.xml", () => {
  it("lists static marketing URLs without prisma", async () => {
    const xml = await buildSitemapXml({ origin: "https://www.j-communities.com" });
    expect(xml).toContain("<loc>https://www.j-communities.com/</loc>");
    expect(xml).toContain("/projects/jamila</loc>");
    expect(xml).toContain("/projects/jura-sokhna</loc>");
    expect(xml).toContain("/news</loc>");
  });
});

describe("built index.html SSR hook", () => {
  beforeAll(() => {
    const dist = path.join(__dirname, "..", "client", "dist", "index.html");
    if (!fs.existsSync(dist)) {
      throw new Error("Run npm run build before server SEO tests that read dist");
    }
  });

  it("can inject into production index.html", () => {
    const dist = path.join(__dirname, "..", "client", "dist", "index.html");
    const template = fs.readFileSync(dist, "utf8");
    const html = injectSeoIntoHtml(template, {
      title: "J Communities | Real Estate Developments in Egypt",
      description: "Egypt developer",
      canonical: "https://www.j-communities.com/",
      robots: "index, follow",
      ogType: "website",
      ogImage: "https://www.j-communities.com/og-image.jpg",
      ogImageWidth: "1200",
      ogImageHeight: "630",
      jsonLd: [],
    });
    expect(html).toContain("og-image.jpg");
  });
});