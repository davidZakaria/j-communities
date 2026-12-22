import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createApp } from "./app.js";
import { buildRobotsTxt } from "./seo/sitemap.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, "..", "client", "dist");

/** @param {import("express").Express} app */
function serve(app) {
  return new Promise((resolve, reject) => {
    const server = app.listen(0, "127.0.0.1", (err) => (err ? reject(err) : resolve(server)));
  });
}

/** @param {import("http").Server} server */
async function get(server, urlPath) {
  const { port } = server.address();
  return fetch(`http://127.0.0.1:${port}${urlPath}`);
}

describe("static asset headers", () => {
  /** @type {import("http").Server | null} */
  let server = null;

  beforeAll(async () => {
    const pdf = path.join(distDir, "downloads", "j-communities-company-profile.pdf");
    if (!fs.existsSync(pdf)) {
      throw new Error("Run npm run build before server/app.test.js (missing dist downloads)");
    }
    server = await serve(createApp());
  });

  afterAll(() => {
    return new Promise((resolve, reject) => {
      if (!server) return resolve();
      server.close((err) => (err ? reject(err) : resolve()));
    });
  });

  it("serves download PDFs with X-Robots-Tag noindex and HTTP 200", async () => {
    const res = await get(server, "/downloads/j-communities-company-profile.pdf");
    expect(res.status).toBe(200);
    expect(res.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    const buf = await res.arrayBuffer();
    expect(buf.byteLength).toBeGreaterThan(1000);
  });

  it("serves public images with Cross-Origin-Resource-Policy cross-origin", async () => {
    const cases = [
      "/og-image.jpg",
      "/assets/projects/jamila/gallery-new/render-33.webp",
      "/assets/projects/jura/gallery-exterior/exterior-08.webp",
      "/favicon.ico",
    ];
    for (const urlPath of cases) {
      const res = await get(server, urlPath);
      expect(res.status, urlPath).toBe(200);
      expect(res.headers.get("cross-origin-resource-policy"), urlPath).toBe("cross-origin");
    }
  });

  it("does not disallow /downloads/ in robots.txt", () => {
    const txt = buildRobotsTxt("https://www.j-communities.com");
    expect(txt).not.toMatch(/Disallow:\s*\/downloads/i);
  });
});