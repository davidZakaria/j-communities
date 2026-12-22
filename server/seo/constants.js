/** Shared SEO constants (mirrors client/src/config/site.ts). */
export function getSiteOrigin() {
  const raw = (process.env.SITE_ORIGIN || process.env.VITE_SITE_ORIGIN || "https://www.j-communities.com")
    .trim()
    .replace(/\/$/, "");
  return raw || "https://www.j-communities.com";
}

export const SITE = {
  get origin() {
    return getSiteOrigin();
  },
  name: "J Communities",
  websiteAlternateNames: ["J Communities Developments", "j-communities.com"],
  homeTitle: "J Communities | Real Estate Developments in Egypt",
  brandSuffix: "J Communities",
  description:
    "J Communities is a forward-thinking real estate developer in Egypt creating vibrant, sustainable destinations — from Jamila North Coast to Jura Sokhna and New Capital.",
  ogImagePath: "/og-image.jpg",
  ogImageAlt: "J Communities — Building more than homes. Creating living experiences.",
  logoPath: "/assets/brand/j-tile.webp",
  hotline: "16107",
  telephone: "+20 103 003 0111",
  email: "info@j-communities.com",
  headOffice:
    "Concord Plaza Mall, 2nd Floor, Office 204, South 90th Street, 5th Settlement, New Cairo, Egypt",
  branchOffices: [
    { label: "Alexandria Branch", line: "Kafr Abdo, Saint Jeanie Square, Alexandria, Egypt" },
    { label: "Sheikh Zayed", line: "The Portal Project, Administrative Unit A-2-02, Sheikh Zayed, Giza, Egypt" },
  ],
  chairman: {
    name: "Eng. Girgis Youssef",
    jobTitle: "Chairman & CEO",
  },
  address: {
    streetAddress: "Concord Plaza Mall, 2nd Floor, Office 204, South 90th Street, 5th Settlement",
    addressLocality: "New Cairo",
    addressCountry: "Egypt",
  },
  social: {
    facebook: "https://www.facebook.com/jcommunitiesofficial/",
    instagram: "https://www.instagram.com/jcommunities_/",
    linkedin: "https://www.linkedin.com/company/jcommunities/",
    youtube: "https://www.youtube.com/@jcommunities",
  },
};

/** Indexable HTML routes — enables large image previews in Google Search. */
export const INDEX_ROBOTS = "index, follow, max-image-preview:large";

export const PROJECT_CARD_IMAGES = {
  "jura-sokhna": "/assets/projects/jura/gallery-exterior/exterior-08.webp",
  jamila: "/assets/projects/jamila/gallery-new/render-33.webp",
};

export const NEWS_INDEX = {
  title: "News & Press | J Communities",
  description:
    "Press coverage and social updates on our projects, initiatives, and community milestones across Egypt, including Jamila North Coast, Jura Sokhna, and New Capital.",
};

/** @type {Record<string, { title: string; description: string; ogImage?: string; breadcrumbName: string }>} */
export const PROJECT_SEO = {
  jamila: {
    breadcrumbName: "Jamila North Coast",
    title: "Jamila North Coast — Official Developer | J Communities",
    residenceName: "Jamila North Coast",
    description:
      "Official J Communities developer page for Jamila North Coast — a Mediterranean seaside destination where natural beauty, exceptional amenities, and refined living come together.",
    locationLabel: "North Coast, Egypt",
    addressLocality: "North Coast",
    ogImage: PROJECT_CARD_IMAGES.jamila,
  },
  "jura-sokhna": {
    breadcrumbName: "Jura Sokhna",
    title: "Jura Sokhna — Official Developer | J Communities",
    residenceName: "Jura Sokhna",
    alternateNames: ["Jura Sokhna Red Sea"],
    description:
      "Official J Communities developer page for Jura Sokhna — an exceptional Red Sea beachfront destination in Ain Sokhna with a stunning sandy beach, fully finished furnished units, hotel-serviced apartments, and direct sea views.",
    locationLabel: "Ain Sokhna, Egypt",
    addressLocality: "Ain Sokhna",
    ogImage: PROJECT_CARD_IMAGES["jura-sokhna"],
  },
};

/** Image sitemap entries keyed by pathname (no origin). */
export const SITEMAP_PAGE_IMAGES = {
  "/": [
    { path: "/og-image.jpg", title: "J Communities — Real Estate Developments in Egypt" },
    { path: PROJECT_CARD_IMAGES["jura-sokhna"], title: "Jura Sokhna Red Sea — Ain Sokhna, Egypt" },
    { path: PROJECT_CARD_IMAGES.jamila, title: "Jamila North Coast — North Coast, Egypt" },
  ],
  "/projects/jura-sokhna": [
    { path: PROJECT_CARD_IMAGES["jura-sokhna"], title: "Jura Sokhna Red Sea — beachfront render" },
    { path: "/assets/projects/jura/gallery-exterior/exterior-06.webp", title: "Jura Sokhna Red Sea — exterior render" },
    { path: "/assets/projects/jura/gallery-exterior/exterior-15.webp", title: "Jura Sokhna Red Sea — coastal exterior" },
    { path: "/assets/projects/jura/gallery-20.webp", title: "Jura Sokhna Red Sea — building render" },
  ],
  "/projects/jamila": [
    { path: PROJECT_CARD_IMAGES.jamila, title: "Jamila North Coast — Mediterranean beachfront" },
    { path: "/assets/projects/jamila/hero.webp", title: "Jamila North Coast — hero render" },
    { path: "/assets/projects/jamila/gallery-new/render-31.webp", title: "Jamila North Coast — seaside render" },
    { path: "/assets/projects/jamila/gallery-6.webp", title: "Jamila North Coast — development render" },
  ],
};

/** Indexable marketing URLs with no DB-backed lastmod. */
export const SITEMAP_STATIC_PATHS = ["/", "/projects/jamila", "/projects/jura-sokhna", "/news"];

export function absoluteUrl(origin, pathOrUrl) {
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) return pathOrUrl;
  const path = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${origin}${path}`;
}