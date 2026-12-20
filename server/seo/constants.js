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

export const NEWS_INDEX = {
  title: "News & Press | J Communities",
  description:
    "Press coverage and social updates on our projects, initiatives, and community milestones across Egypt, including Jamila North Coast, Jura Sokhna, and New Capital.",
};

/** @type {Record<string, { title: string; description: string; ogImage?: string; breadcrumbName: string }>} */
export const PROJECT_SEO = {
  jamila: {
    breadcrumbName: "Jamila North Coast",
    title: "Jamila North Coast | J Communities",
    description:
      "Set along the Mediterranean coast, Jamila North Coast is a seaside destination where natural beauty, exceptional amenities, and refined living come together.",
    ogImage: "/assets/projects/jamila/hero.webp",
  },
  "jura-sokhna": {
    breadcrumbName: "Jura Sokhna",
    title: "Jura Sokhna | J Communities",
    description:
      "An exceptional Red Sea beachfront destination with a stunning sandy beach, fully finished furnished units, hotel-serviced apartments, and direct sea views.",
    ogImage: "/assets/projects/jura/hero.webp",
  },
  "jamila-north-coast": {
    breadcrumbName: "Jamila North Coast",
    title: "Jamila North Coast | J Communities",
    description:
      "Set along the Mediterranean coast, Jamila North Coast is a seaside destination where natural beauty, exceptional amenities, and refined living come together.",
    ogImage: "/assets/projects/jamila/hero.webp",
  },
};

export const SITEMAP_STATIC_PATHS = [
  "/",
  "/projects/jamila",
  "/projects/jamila-north-coast",
  "/projects/jura-sokhna",
  "/projects/green-avenue",
  "/projects/genesis-tower",
  "/news",
];

export function absoluteUrl(origin, pathOrUrl) {
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) return pathOrUrl;
  const path = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${origin}${path}`;
}