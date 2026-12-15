import { prisma } from "../db.js";
import { getNewsSeedRecords } from "./newsSeedData.js";
import { NEWS_ENGLISH_MIGRATION_SLUGS } from "./newsEnglishSlugSet.js";

/**
 * Idempotent: updates only known seeded slugs to the current English catalog text.
 * Does not create rows and does not touch other articles.
 */
export async function applyNewsEnglishPatches() {
  const bySlug = new Map(getNewsSeedRecords().map((r) => [r.slug, r]));
  let updated = 0;
  let missing = 0;

  for (const slug of NEWS_ENGLISH_MIGRATION_SLUGS) {
    const record = bySlug.get(slug);
    if (!record) continue;
    const existing = await prisma.newsArticle.findUnique({ where: { slug } });
    if (!existing) {
      missing += 1;
      continue;
    }
    await prisma.newsArticle.update({
      where: { slug },
      data: {
        title: record.title,
        excerpt: record.excerpt,
        body: record.body,
        source: record.source,
        language: "en",
        linkOut: record.linkOut,
      },
    });
    updated += 1;
  }

  return { updated, missing, total: NEWS_ENGLISH_MIGRATION_SLUGS.size };
}