/**
 * Max upward parallax (px) before the hero photo bottom clears the section clip.
 * Matches `HeroExperienceShell` layer sizing: `h-[118%]` with `-top-[9%]` → 9% bleed past bottom.
 */
export function heroParallaxMaxShiftPx(sectionHeightPx: number): number {
  if (sectionHeightPx <= 0) return 0;
  return Math.floor(sectionHeightPx * 0.09);
}