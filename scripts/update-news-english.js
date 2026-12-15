import "dotenv/config";
import { prisma } from "../server/db.js";
import { applyNewsEnglishPatches } from "../server/lib/applyNewsEnglish.js";

async function main() {
  const result = await applyNewsEnglishPatches();
  console.log(
    `News English migration: ${result.updated} updated, ${result.missing} missing in DB, ${result.total} slugs in catalog.`,
  );
}

main()
  .catch((err) => {
    console.error("News English update failed:", err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });