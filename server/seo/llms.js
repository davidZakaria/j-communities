import { OFFICIAL_PROJECTS } from "./officialProjects.js";
import { SITE, absoluteUrl } from "./constants.js";

/** Plain-text llms.txt for AI search crawlers — verified site facts only. */
export function buildLlmsTxt(origin = SITE.origin) {
  const lines = [
    "# J Communities",
    "",
    "> J Communities (Egyptian real estate development group; evolution of New Jersey Developments) creates coastal and urban destinations across Egypt.",
    "",
    "## Leadership",
    `- ${SITE.chairman.jobTitle}: ${SITE.chairman.name}`,
    "",
    "## Projects",
  ];

  for (const project of OFFICIAL_PROJECTS) {
    if (project.path) {
      lines.push(`- ${project.name} (${project.location}): ${absoluteUrl(origin, project.path)}`);
    } else {
      lines.push(`- ${project.name} (${project.location})`);
    }
  }

  lines.push(
    "",
    "## Contact",
    `- Hotline: ${SITE.hotline}`,
    `- Phone: ${SITE.telephone}`,
    `- Email: ${SITE.email}`,
    `- Head Office: ${SITE.headOffice}`,
  );

  for (const branch of SITE.branchOffices) {
    lines.push(`- ${branch.label}: ${branch.line}`);
  }

  lines.push(
    "",
    "## News",
    `- ${absoluteUrl(origin, "/news")}`,
    "",
    "## Social",
    `- Facebook: ${SITE.social.facebook}`,
    `- Instagram: ${SITE.social.instagram}`,
    `- LinkedIn: ${SITE.social.linkedin}`,
    `- YouTube: ${SITE.social.youtube}`,
    "",
  );

  return lines.join("\n");
}