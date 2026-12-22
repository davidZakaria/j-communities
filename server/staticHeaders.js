import path from "path";

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".svg", ".ico"]);

const PDF_NOINDEX_ROBOTS = "noindex, nofollow";

/** @param {string} requestPath - Express req.path */
export function isDownloadRequest(requestPath) {
  return requestPath === "/downloads" || requestPath.startsWith("/downloads/");
}

/** @param {string} filePath - Absolute path on disk */
export function isDownloadAsset(filePath) {
  const normalized = filePath.replace(/\\/g, "/");
  return normalized.includes("/downloads/");
}

/**
 * @param {string} filePath - Absolute path on disk
 * @param {string} [requestPath] - Express req.path when serving a file
 */
export function isCrossOriginPublicImage(filePath, requestPath = "") {
  const normalized = filePath.replace(/\\/g, "/");
  const base = path.basename(filePath);
  const ext = path.extname(filePath).toLowerCase();

  if (normalized.includes("/assets/")) return true;
  if (base === "og-image.jpg" || base.startsWith("og-image.")) return true;
  if (base.startsWith("favicon")) return true;
  if (IMAGE_EXTENSIONS.has(ext)) return true;

  const req = requestPath || "";
  if (req.startsWith("/assets/")) return true;
  if (req === "/og-image.jpg" || /^\/og-image\./.test(req)) return true;
  if (req.startsWith("/favicon")) return true;

  return false;
}

/** @param {import("http").ServerResponse} res */
export function setDownloadNoindexHeaders(res) {
  res.setHeader("X-Robots-Tag", PDF_NOINDEX_ROBOTS);
}

/** @param {import("http").ServerResponse} res */
export function setCrossOriginImagePolicy(res) {
  res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
}

export { PDF_NOINDEX_ROBOTS };