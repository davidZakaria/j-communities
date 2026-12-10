/**
 * Download news cover images and interview thumbnails for marketing update.
 */
import { mkdirSync, writeFileSync, readFileSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const media = JSON.parse(
  readFileSync("/home/ubuntu/.cursor/projects/workspace/uploads/media_e767.json", "utf8"),
);

const coverDir = path.join(root, "client/public/assets/news/covers");
const interviewDir = path.join(root, "client/public/assets/interviews");
mkdirSync(coverDir, { recursive: true });
mkdirSync(interviewDir, { recursive: true });

const slugByN = {
  1: "j-communities-jamila-phase2-propertyplus",
  2: "girgis-cityscape-awanmasr",
  3: "alamalmal-community-vision",
  4: "masrtimes-jamila-25pct",
  5: "5seyasa-regional-partnerships",
  6: "awanmasr-uae-delegation-jura",
  7: "masrtimes-egypt-economic-outlook",
  8: "onemsr-egypt-economic-outlook",
};

async function download(url, dest) {
  const res = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0 (compatible; JCommunitiesAssetBot/1.0)" },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  writeFileSync(dest, buf);
}

const manifest = JSON.parse(readFileSync(path.join(root, "server/lib/newsCoverManifest.json"), "utf8"));

for (const item of media.news) {
  const slug = slugByN[item.n];
  if (!slug || !item.og_image) continue;
  const ext = item.og_image.includes(".webp") ? "webp" : "jpg";
  const rel = `/assets/news/covers/${slug}.${ext}`;
  const dest = path.join(coverDir, `${slug}.${ext}`);
  try {
    await download(item.og_image, dest);
    manifest[slug] = rel;
    console.log("cover", slug);
  } catch (e) {
    console.error("cover fail", slug, e.message);
  }
}

for (const item of media.videos) {
  const url = item.thumbnail || item.og_image;
  if (!url) continue;
  const ext = url.includes(".webp") ? "webp" : "jpg";
  const dest = path.join(interviewDir, `interview-${String(item.n).padStart(2, "0")}.${ext}`);
  try {
    await download(url, dest);
    console.log("interview", item.n);
  } catch (e) {
    console.error("interview fail", item.n, e.message);
  }
}

writeFileSync(path.join(root, "server/lib/newsCoverManifest.json"), JSON.stringify(manifest, null, 2) + "\n");
console.log("done");