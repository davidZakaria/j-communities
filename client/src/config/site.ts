/**
 * Public site defaults. Set VITE_SITE_ORIGIN in .env (e.g. https://www.yourdomain.com)
 * so Open Graph and canonical URLs resolve correctly in production.
 */
const raw = import.meta.env.VITE_SITE_ORIGIN as string | undefined;
export const siteOrigin = (raw?.replace(/\/$/, "") || "https://www.j-communities.com").trim();

export const site = {
  origin: siteOrigin,
  name: "J Communities",
  websiteAlternateNames: ["J Communities Developments", "j-communities.com"] as const,
  /** Homepage & fallback document title */
  homeTitle: "J Communities | Real Estate Developments in Egypt",
  /** Suffix for inner pages: `${pageTitle} | ${brandSuffix}` */
  brandSuffix: "J Communities",
  defaultTitle: "J Communities | Real Estate Developments in Egypt",
  description:
    "J Communities is a forward-thinking real estate developer in Egypt creating vibrant, sustainable destinations — from Jamila North Coast to Jura Sokhna and New Capital.",
  newsIndexTitle: "News & Press | J Communities",
  newsIndexDescription:
    "Press coverage and social updates on our projects, initiatives, and community milestones across Egypt, including Jamila North Coast, Jura Sokhna, and New Capital.",
  hotline: "16107",
  telephone: "+20 103 003 0111",
  headOffice:
    "Concord Plaza Mall, 2nd Floor, Office 204, South 90th Street, 5th Settlement, New Cairo, Egypt",
  /** Swap for your live company profiles when ready. */
  social: {
    facebook: "https://www.facebook.com/jcommunitiesofficial/",
    instagram: "https://www.instagram.com/jcommunities_/",
    linkedin: "https://www.linkedin.com/company/jcommunities/",
    youtube: "https://www.youtube.com/@jcommunities",
  },
  /** Canonical Open Graph image (JPEG for scraper compatibility). */
  ogImagePath: "/og-image.jpg",
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: "J Communities — Building more than homes. Creating living experiences.",
  logoPath: "/assets/brand/j-tile.webp",
} as const;

export function absoluteUrl(pathOrUrl: string): string {
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) return pathOrUrl;
  const path = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${siteOrigin}${path}`;
}

export function pageTitle(segment: string): string {
  return `${segment} | ${site.brandSuffix}`;
}