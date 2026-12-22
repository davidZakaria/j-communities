/** Live on-site project detail slugs (`client/src/data/projects.ts`). */
export const LIVE_PROJECT_SLUGS = ["jamila", "jura-sokhna"];

/** Legacy paths that should 301 to the canonical project URL. */
export const PROJECT_PATH_REDIRECTS = {
  "jamila-north-coast": "/projects/jamila",
  jura: "/projects/jura-sokhna",
};

export function normalizePathname(pathname) {
  if (!pathname || pathname === "") return "/";
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }
  return pathname;
}

export function resolveProjectRedirect(pathname) {
  const normalized = normalizePathname(pathname);
  const match = normalized.match(/^\/projects\/([^/]+)$/);
  if (!match) return null;
  const target = PROJECT_PATH_REDIRECTS[match[1]];
  if (!target) return null;
  return target;
}

export function isLiveProjectPath(pathname) {
  const normalized = normalizePathname(pathname);
  const match = normalized.match(/^\/projects\/([^/]+)$/);
  if (!match) return false;
  return LIVE_PROJECT_SLUGS.includes(match[1]);
}