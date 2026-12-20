/** Self-hosted project art under `public/assets/projects/`. */

import galleryManifest from "./galleryManifest.json";

const JURA = "/assets/projects/jura";
const JAMILA = "/assets/projects/jamila";
const DL = "/downloads";

function galleryAlt(prefix: string, path: string) {
  const file = path.split("/").pop() ?? "";
  return `Jura Sokhna Red Sea — ${prefix} ${file.replace(/\.\w+$/, "").replace(/-/g, " ")}`;
}

function jamilaAlt(path: string) {
  const file = path.split("/").pop() ?? "";
  return `Jamila North Coast — ${file.replace(/\.\w+$/, "").replace(/-/g, " ")}`;
}

/** Jura gallery — existing construction renders plus new interior / exterior sets. */
const juraLegacyGallery = [
  { src: `${JURA}/gallery-1.webp`, alt: "Jura Sokhna Red Sea — construction render 1" },
  { src: `${JURA}/gallery-2.webp`, alt: "Jura Sokhna Red Sea — construction render 2" },
  { src: `${JURA}/gallery-3.webp`, alt: "Jura Sokhna Red Sea — construction render 3" },
  { src: `${JURA}/gallery-4.webp`, alt: "Jura Sokhna Red Sea — construction render 4" },
  { src: `${JURA}/gallery-5.webp`, alt: "Jura Sokhna Red Sea — construction render 5" },
  { src: `${JURA}/gallery-6.webp`, alt: "Jura Sokhna Red Sea — construction render 6" },
  { src: `${JURA}/gallery-7.webp`, alt: "Jura Sokhna Red Sea — construction render 7" },
  { src: `${JURA}/gallery-8.webp`, alt: "Jura Sokhna Red Sea — construction render 8" },
  { src: `${JURA}/gallery-9.webp`, alt: "Jura Sokhna Red Sea — construction render 9" },
  { src: `${JURA}/gallery-10.webp`, alt: "Jura Sokhna Red Sea — construction render 10" },
  { src: `${JURA}/gallery-11.webp`, alt: "Jura Sokhna Red Sea — construction render 11" },
  { src: `${JURA}/gallery-12.webp`, alt: "Jura Sokhna Red Sea — construction render 12" },
  { src: `${JURA}/gallery-13.webp`, alt: "Jura Sokhna Red Sea — construction render 13" },
  { src: `${JURA}/gallery-14.webp`, alt: "Jura Sokhna Red Sea — construction render 14" },
  { src: `${JURA}/gallery-15.webp`, alt: "Jura Sokhna Red Sea — site progress render" },
  { src: `${JURA}/gallery-16.webp`, alt: "Jura Sokhna Red Sea — development render" },
  { src: `${JURA}/gallery-17.webp`, alt: "Jura Sokhna Red Sea — coastal construction render" },
  { src: `${JURA}/gallery-18.webp`, alt: "Jura Sokhna Red Sea — aerial construction view" },
  { src: `${JURA}/gallery-19.webp`, alt: "Jura Sokhna Red Sea — building render — cam 04" },
  { src: `${JURA}/gallery-20.webp`, alt: "Jura Sokhna Red Sea — building render — cam 05" },
  { src: `${JURA}/gallery-21.webp`, alt: "Jura Sokhna Red Sea — building render — cam 07" },
] as const;

const juraInteriorGallery = (galleryManifest.jura?.interior ?? []).map((src) => ({
  src,
  alt: galleryAlt("interior render", src),
}));

const juraExteriorGallery = (galleryManifest.jura?.exterior ?? []).map((src) => ({
  src,
  alt: galleryAlt("exterior render", src),
}));

/** Exterior set first (client deck), then remaining renders. */
const juraAllGallery = [...juraExteriorGallery, ...juraLegacyGallery, ...juraInteriorGallery];

export const juraGalleryGroups = [
  { label: "All", images: juraAllGallery },
  { label: "Exterior", images: juraExteriorGallery },
  { label: "Interior", images: juraInteriorGallery },
  { label: "Earlier", images: [...juraLegacyGallery] },
] as const;

export const juraGalleryImages = juraAllGallery;

export const juraImages = {
  card: `${JURA}/gallery-exterior/exterior-08.webp`,
  hero: `${JURA}/ci-extract-21.jpeg`,
  galala: `${JURA}/ci-extract-20.jpeg`,
  masterplan: `${JURA}/masterplan.webp`,
  location: `${JURA}/ci-extract-19.jpeg`,
  gallery: juraGalleryImages.map((item) => item.src),
  tour360Video: `${JURA}/tour-360.mp4`,
  tour360Poster: `${JURA}/tour-360-poster.webp`,
  constructionVideo: `${JURA}/construction-oct-2026.mp4`,
  constructionPoster: `${JURA}/construction-oct-2026-poster.webp`,
} as const;

const jamilaLegacyGallery = [
  { src: `${JAMILA}/gallery-1.webp`, alt: "Jamila North Coast — zone render" },
  { src: `${JAMILA}/gallery-2.webp`, alt: "Jamila North Coast — building close-up" },
  { src: `${JAMILA}/gallery-3.webp`, alt: "Jamila North Coast — zone render" },
  { src: `${JAMILA}/gallery-4.webp`, alt: "Jamila North Coast — construction render" },
  { src: `${JAMILA}/gallery-6.webp`, alt: "Jamila North Coast — development render" },
  { src: `${JAMILA}/gallery-5.webp`, alt: "Jamila North Coast — amenity render" },
  { src: `${JAMILA}/gallery-7.webp`, alt: "Jamila North Coast — plaza render" },
  { src: `${JAMILA}/gallery-8.webp`, alt: "Jamila North Coast — outdoor gym render" },
  { src: `${JAMILA}/gallery-9.webp`, alt: "Jamila North Coast — lagoon render" },
] as const;

const jamilaNewRenders = (galleryManifest.jamila?.galleryNew ?? []).map((src) => ({
  src,
  alt: jamilaAlt(src),
}));

const jamilaAllGallery = [...jamilaNewRenders, ...jamilaLegacyGallery];

export const jamilaGalleryGroups = [
  { label: "All", images: jamilaAllGallery },
  { label: "Latest renders", images: jamilaNewRenders },
  { label: "Earlier", images: [...jamilaLegacyGallery] },
] as const;

export const jamilaBuildingBrochures: Record<string, string> = {
  H: "/downloads/jamila-building-h-brochure.pdf",
  I: "/downloads/jamila-building-i-brochure.pdf",
  J: "/downloads/jamila-building-j-brochure.pdf",
  K: "/downloads/jamila-building-k-brochure.pdf",
  L: "/downloads/jamila-building-l-brochure.pdf",
};

export const jamilaGalleryImages = [...jamilaLegacyGallery, ...jamilaNewRenders];

export const jamilaConstructionPhotos = (
  (galleryManifest as { jamila?: { constructionPhotos?: string[] } }).jamila?.constructionPhotos ?? []
).map((src, i) => ({
  src,
  alt: `Jamila North Coast — October 2026 construction photo ${i + 1}`,
}));

export const jamilaImages = {
  card: `${JAMILA}/gallery-new/render-33.webp`,
  hero: `${JAMILA}/hero.webp`,
  heroAlt: `${JAMILA}/gallery-9.webp`,
  masterplan: `${JAMILA}/masterplan.webp`,
  location: `${JAMILA}/location.webp`,
  gallery: jamilaGalleryImages.map((item) => item.src),
  tour360Video: `${JAMILA}/tour-360.mp4`,
  tour360Poster: `${JAMILA}/tour-360-poster.webp`,
  constructionVideo: `${JAMILA}/construction-oct-2026.mp4`,
  constructionPoster: `${JAMILA}/construction-oct-2026-poster.webp`,
} as const;

export const companyProfilePdf = `${DL}/j-communities-company-profile.pdf`;
export const juraBrochure = `${DL}/jura-brochure.pdf`;
export const jamilaBrochure = `${DL}/jamila-brochure.pdf`;

export const brandAssets = {
  jcLogoDark: "/brand/logo-black.png",
  jcLogoLight: "/brand/logo-white.png",
  juraLogoOnDark: "/brand/jura/logo-on-dark.png",
} as const;