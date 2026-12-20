import { companyProfilePdf, jamilaBrochure, jamilaImages, juraBrochure, juraImages } from "../config/projectAssets";

export { companyProfilePdf };

export type ProjectCategory = "coastal" | "residential" | "mixed-use";
export type ProjectThemeId = "jura" | "jamila";

export interface Project {
  slug: string;
  name: string;
  category: ProjectCategory;
  /** Tags shown on the homepage portfolio card (defaults to category label). */
  cardTags?: string[];
  location?: string;
  summary: string;
  themeId: ProjectThemeId;
  tour3dUrl: string;
  cardImage: string;
  /** Accessible description for the homepage portfolio card image. */
  cardAlt: string;
  heroImage: string;
  brochureUrl?: string;
  contactEmail?: string;
  /** If set, the portfolio card opens this URL in a new tab instead of the on-site detail view. */
  externalUrl?: string;
}

export const projects: Project[] = [
  {
    slug: "jura-sokhna",
    name: "Jura Sokhna Red Sea",
    category: "coastal",
    cardTags: ["Coastal", "Construction"],
    location: "Ain Sokhna, Egypt",
    summary:
      "An exceptional beachfront destination on the Red Sea, featuring a stunning sandy beach, fully finished and furnished units, premium hotel-serviced apartments, and direct sea views from every unit, all designed to deliver an elevated coastal living experience.",
    themeId: "jura",
    tour3dUrl: "https://logica-itech.com/JURA/index.htm",
    cardImage: juraImages.card,
    cardAlt: "Jura Sokhna Red Sea — beachfront resort in Ain Sokhna, Egypt",
    heroImage: juraImages.hero,
    brochureUrl: juraBrochure,
    contactEmail: "info@j-communities.com",
  },
  {
    slug: "jamila",
    name: "Jamila North Coast",
    category: "coastal",
    cardTags: ["Coastal", "Construction"],
    location: "North Coast, Egypt",
    summary:
      "Set along the Mediterranean coast, Jamila North Coast is a remarkable seaside destination where natural beauty, exceptional amenities, and refined living come together, creating a place where beauty finds its destination.",
    themeId: "jamila",
    tour3dUrl: "https://njdegypt.com/jamila360/HQ",
    cardImage: jamilaImages.card,
    cardAlt: "Jamila North Coast — Mediterranean beachfront residences in North Coast, Egypt",
    heroImage: jamilaImages.hero,
    brochureUrl: jamilaBrochure,
    contactEmail: "info@j-communities.com",
  },
];

export const categoryLabels: Record<
  ProjectCategory,
  { num: string; title: string; blurb: string }
> = {
  residential: {
    num: "01",
    title: "Residential Communities",
    blurb: "Neighborhoods designed for everyday life and lasting connection.",
  },
  coastal: {
    num: "02",
    title: "Coastal Developments",
    blurb: "Seaside living shaped by light, air, and the rhythm of the water.",
  },
  "mixed-use": {
    num: "03",
    title: "Mixed-Use Destinations",
    blurb: "Where residence, work, and culture meet in one vibrant address.",
  },
};

export function projectsByCategory(cat: ProjectCategory): Project[] {
  return projects.filter((p) => p.category === cat);
}

export function getProjectBySlug(slug: string | undefined): Project | undefined {
  if (!slug) return undefined;
  return projects.find((p) => p.slug === slug);
}
