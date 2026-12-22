import { SITE } from "./constants.js";

/** Official profile URLs already used on the public site (footer / site config). */
export function getVerifiedSameAs() {
  return Object.values(SITE.social).filter(
    (url) => typeof url === "string" && url.startsWith("http") && !url.includes("#"),
  );
}