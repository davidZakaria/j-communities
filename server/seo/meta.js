import fs from "fs";
import path from "path";
import {
  INDEX_ROBOTS,
  NEWS_INDEX,
  PROJECT_CARD_IMAGES,
  PROJECT_SEO,
  SITE,
  absoluteUrl,
} from "./constants.js";
import { OFFICIAL_PROJECTS, PORTFOLIO_SECTION_PATH } from "./officialProjects.js";
import { escapeHtmlAttr, safeJsonLd } from "./escape.js";
import { LIVE_PROJECT_SLUGS, normalizePathname } from "./routes.js";
import { buildSsrBody } from "./ssrBody.js";
import { getVerifiedSameAs } from "./social.js";

const NOT_FOUND_TITLE = "Page Not Found | J Communities";

let cachedTemplate = null;

export function loadHtmlTemplate(distDir) {
  if (cachedTemplate) return cachedTemplate;
  const file = path.join(distDir, "index.html");
  cachedTemplate = fs.readFileSync(file, "utf8");
  return cachedTemplate;
}

export function clearHtmlTemplateCache() {
  cachedTemplate = null;
}

export function stripHtml(text) {
  return String(text)
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function trimMetaDescription(text, min = 135, max = 155) {
  const clean = stripHtml(text);
  if (clean.length <= max) return clean;
  const slice = clean.slice(0, max);
  const lastSpace = slice.lastIndexOf(" ");
  const trimmed = lastSpace > min ? slice.slice(0, lastSpace) : slice;
  return `${trimmed.replace(/[,;:\s]+$/, "")}…`;
}

function organizationJsonLd(origin) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: origin,
    logo: absoluteUrl(origin, SITE.logoPath),
    image: [
      absoluteUrl(origin, SITE.ogImagePath),
      absoluteUrl(origin, PROJECT_CARD_IMAGES["jura-sokhna"]),
      absoluteUrl(origin, PROJECT_CARD_IMAGES.jamila),
    ],
    telephone: SITE.telephone,
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: SITE.hotline,
        contactType: "customer service",
        areaServed: "EG",
      },
      {
        "@type": "ContactPoint",
        telephone: SITE.telephone,
        contactType: "customer service",
        areaServed: "EG",
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.streetAddress,
      addressLocality: SITE.address.addressLocality,
      addressCountry: SITE.address.addressCountry,
    },
    sameAs: getVerifiedSameAs(),
    founder: {
      "@type": "Person",
      name: SITE.chairman.name,
      jobTitle: SITE.chairman.jobTitle,
    },
    member: {
      "@type": "Person",
      name: SITE.chairman.name,
      jobTitle: SITE.chairman.jobTitle,
    },
  };
}

function projectsItemListJsonLd(origin) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "J Communities Projects",
    itemListElement: OFFICIAL_PROJECTS.map((project, index) => {
      const item = {
        "@type": "ListItem",
        position: index + 1,
        name: project.name,
        url: absoluteUrl(origin, project.path ?? PORTFOLIO_SECTION_PATH),
      };
      if (project.path === "/projects/jamila") {
        item.image = absoluteUrl(origin, PROJECT_CARD_IMAGES.jamila);
      } else if (project.path === "/projects/jura-sokhna") {
        item.image = absoluteUrl(origin, PROJECT_CARD_IMAGES["jura-sokhna"]);
      }
      return item;
    }),
  };
}

function notFoundMeta(origin, pathname) {
  return {
    title: NOT_FOUND_TITLE,
    description: SITE.description,
    canonical: absoluteUrl(origin, pathname),
    robots: "noindex, nofollow",
    ogType: "website",
    ogImage: absoluteUrl(origin, SITE.ogImagePath),
    ogImageWidth: "1200",
    ogImageHeight: "630",
    ogImageAlt: SITE.ogImageAlt,
    jsonLd: [],
    statusCode: 404,
  };
}

function websiteJsonLd(origin) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    alternateName: SITE.websiteAlternateNames,
    url: absoluteUrl(origin, "/"),
    publisher: { "@type": "Organization", name: SITE.name },
  };
}

function breadcrumbJsonLd(origin, items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(origin, item.path),
    })),
  };
}

function residenceJsonLd(origin, slug, projectSeo) {
  const path = `/projects/${slug}`;
  const image = absoluteUrl(origin, projectSeo.ogImage || SITE.ogImagePath);
  const placeName = projectSeo.locationLabel;
  const data = {
    "@context": "https://schema.org",
    "@type": "Residence",
    name: projectSeo.residenceName || projectSeo.breadcrumbName,
    description: projectSeo.description,
    url: absoluteUrl(origin, path),
    image,
    address: {
      "@type": "PostalAddress",
      addressLocality: projectSeo.addressLocality,
      addressCountry: "Egypt",
    },
    containedInPlace: {
      "@type": "Place",
      name: placeName,
      address: {
        "@type": "PostalAddress",
        addressLocality: projectSeo.addressLocality,
        addressCountry: "Egypt",
      },
    },
    developer: {
      "@type": "Organization",
      name: SITE.name,
      url: origin,
    },
    brand: {
      "@type": "Organization",
      name: SITE.name,
      url: origin,
    },
  };
  if (projectSeo.alternateNames?.length) {
    data.alternateName = projectSeo.alternateNames;
  }
  return data;
}

function newsArticleJsonLd(origin, article, description, imageUrl) {
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description,
    image: [imageUrl],
    datePublished: article.publishedAt.toISOString(),
    dateModified: article.updatedAt.toISOString(),
    author: { "@type": "Organization", name: SITE.name },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      logo: { "@type": "ImageObject", url: absoluteUrl(origin, SITE.logoPath) },
    },
    mainEntityOfPage: absoluteUrl(origin, `/news/${article.slug}`),
  };
}

/**
 * @param {string} pathname - Normalized path (no query)
 * @param {{ prisma?: import('@prisma/client').PrismaClient }} deps
 */
export async function resolveRouteMeta(pathname, deps = {}) {
  const origin = SITE.origin;
  const normalized = normalizePathname(pathname);

  if (normalized === "/admin" || normalized.startsWith("/admin/")) {
    return {
      title: `Admin | ${SITE.brandSuffix}`,
      description: SITE.description,
      canonical: absoluteUrl(origin, normalized),
      robots: "noindex, nofollow",
      ogType: "website",
      ogImage: absoluteUrl(origin, SITE.ogImagePath),
      ogImageWidth: "1200",
      ogImageHeight: "630",
      ogImageAlt: SITE.ogImageAlt,
      jsonLd: [],
    };
  }

  if (normalized === "/") {
    return {
      title: SITE.homeTitle,
      description: SITE.description,
      canonical: origin,
      robots: INDEX_ROBOTS,
      ogType: "website",
      ogImage: absoluteUrl(origin, SITE.ogImagePath),
      ogImageWidth: "1200",
      ogImageHeight: "630",
      ogImageAlt: SITE.ogImageAlt,
      jsonLd: [organizationJsonLd(origin), websiteJsonLd(origin), projectsItemListJsonLd(origin)],
      ssrBody: buildSsrBody("/"),
    };
  }

  if (normalized === "/news") {
    return {
      title: NEWS_INDEX.title,
      description: NEWS_INDEX.description,
      canonical: absoluteUrl(origin, "/news"),
      robots: INDEX_ROBOTS,
      ogType: "website",
      ogImage: absoluteUrl(origin, SITE.ogImagePath),
      ogImageWidth: "1200",
      ogImageHeight: "630",
      ogImageAlt: SITE.ogImageAlt,
      jsonLd: [
        breadcrumbJsonLd(origin, [
          { name: "Home", path: "/" },
          { name: "News & Press", path: "/news" },
        ]),
      ],
      ssrBody: buildSsrBody("/news"),
    };
  }

  const newsMatch = normalized.match(/^\/news\/([^/]+)$/);
  if (newsMatch) {
    if (!deps.prisma) {
      return notFoundMeta(origin, normalized);
    }
    const slug = newsMatch[1];
    const article = await deps.prisma.newsArticle.findFirst({
      where: { slug, published: true },
    });
    if (article) {
      const description = trimMetaDescription(article.excerpt, 140, 155);
      const cover = article.coverImageUrl?.trim() || "/assets/projects/jamila/hero.webp";
      const ogImage = absoluteUrl(origin, cover);
      return {
        title: `${article.title} | ${SITE.brandSuffix}`,
        description,
        canonical: absoluteUrl(origin, `/news/${slug}`),
        robots: INDEX_ROBOTS,
        ogType: "article",
        ogImage,
        ogImageAlt: article.title,
        jsonLd: [
          newsArticleJsonLd(origin, article, description, ogImage),
          breadcrumbJsonLd(origin, [
            { name: "Home", path: "/" },
            { name: "News & Press", path: "/news" },
            { name: article.title, path: `/news/${slug}` },
          ]),
        ],
        ssrBody: buildSsrBody(normalized, {
          title: article.title,
          excerpt: stripHtml(article.excerpt),
          slug,
          coverImageUrl: article.coverImageUrl?.trim() || undefined,
        }),
      };
    }
    return notFoundMeta(origin, normalized);
  }

  const projectMatch = normalized.match(/^\/projects\/([^/]+)$/);
  if (projectMatch) {
    const slug = projectMatch[1];
    if (!LIVE_PROJECT_SLUGS.includes(slug)) {
      return notFoundMeta(origin, normalized);
    }
    const project = PROJECT_SEO[slug];
    if (project) {
      const ogPath = project.ogImage || SITE.ogImagePath;
      return {
        title: project.title,
        description: project.description,
        canonical: absoluteUrl(origin, `/projects/${slug}`),
        robots: INDEX_ROBOTS,
        ogType: "website",
        ogImage: absoluteUrl(origin, ogPath),
        ogImageWidth: ogPath === SITE.ogImagePath ? "1200" : undefined,
        ogImageHeight: ogPath === SITE.ogImagePath ? "630" : undefined,
        ogImageAlt: project.breadcrumbName,
        jsonLd: [
          breadcrumbJsonLd(origin, [
            { name: "Home", path: "/" },
            { name: project.breadcrumbName, path: `/projects/${slug}` },
          ]),
          residenceJsonLd(origin, slug, project),
        ],
        ssrBody: buildSsrBody(normalized),
      };
    }
    return notFoundMeta(origin, normalized);
  }

  if (normalized === "/not-found") {
    return notFoundMeta(origin, normalized);
  }

  return notFoundMeta(origin, normalized);
}

function upsertMeta(html, attr, key, content) {
  const isProp = attr === "property";
  const pattern = isProp
    ? new RegExp(`<meta\\s+property="${key}"[^>]*>`, "i")
    : new RegExp(`<meta\\s+name="${key}"[^>]*>`, "i");
  const tag = isProp
    ? `<meta property="${key}" content="${escapeHtmlAttr(content)}" />`
    : `<meta name="${key}" content="${escapeHtmlAttr(content)}" />`;
  if (pattern.test(html)) return html.replace(pattern, tag);
  return html.replace("</head>", `    ${tag}\n  </head>`);
}

function upsertLink(html, rel, href) {
  const pattern = new RegExp(`<link\\s+rel="${rel}"[^>]*>`, "i");
  const tag = `<link rel="${rel}" href="${escapeHtmlAttr(href)}" />`;
  if (pattern.test(html)) return html.replace(pattern, tag);
  return html.replace("</head>", `    ${tag}\n  </head>`);
}

export function injectSeoIntoHtml(html, meta) {
  let out = html;
  out = out.replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtmlAttr(meta.title)}</title>`);
  out = upsertMeta(out, "name", "description", meta.description);
  out = upsertMeta(out, "name", "robots", meta.robots);
  out = upsertMeta(out, "property", "og:title", meta.title);
  out = upsertMeta(out, "property", "og:description", meta.description);
  out = upsertMeta(out, "property", "og:url", meta.canonical);
  out = upsertMeta(out, "property", "og:type", meta.ogType);
  out = upsertMeta(out, "property", "og:image", meta.ogImage);
  out = upsertMeta(out, "property", "og:site_name", SITE.name);
  if (meta.ogImageWidth) {
    out = upsertMeta(out, "property", "og:image:width", meta.ogImageWidth);
    out = upsertMeta(out, "property", "og:image:height", meta.ogImageHeight || "630");
  }
  if (meta.ogImageAlt) {
    out = upsertMeta(out, "property", "og:image:alt", meta.ogImageAlt);
  }
  out = upsertMeta(out, "name", "twitter:card", "summary_large_image");
  out = upsertMeta(out, "name", "twitter:title", meta.title);
  out = upsertMeta(out, "name", "twitter:description", meta.description);
  out = upsertMeta(out, "name", "twitter:image", meta.ogImage);
  out = upsertLink(out, "canonical", meta.canonical);

  out = out.replace(/<script[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi, "");
  const blocks = (meta.jsonLd || [])
    .map(
      (data, i) =>
        `    <script type="application/ld+json" id="jsonld-ssr-${i}">${safeJsonLd(data)}</script>`,
    )
    .join("\n");
  if (blocks) {
    out = out.replace("</head>", `${blocks}\n  </head>`);
  }

  if (meta.ssrBody) {
    out = out.replace(
      /<div id="root">\s*<\/div>/i,
      `<div id="root"><noscript>${meta.ssrBody}</noscript></div>`,
    );
  } else {
    out = out.replace(/<div id="root">[\s\S]*?<\/div>/i, "<div id=\"root\"></div>");
  }

  return out;
}