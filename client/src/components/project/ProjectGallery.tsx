import { useEffect, useMemo, useState } from "react";
import { ScrollReveal } from "../../features/motion/ScrollReveal";
import { ImageCarousel } from "../ImageCarousel";
import type { ProjectGallerySection } from "../../content/projects/types";

function resolveImages(section: ProjectGallerySection) {
  if (section.groups?.length) return section.groups;
  const images = section.images ?? [];
  return [{ label: "All", images }];
}

export function ProjectGallery({ section }: { section: ProjectGallerySection }) {
  const groups = useMemo(() => resolveImages(section), [section]);
  const [activeLabel, setActiveLabel] = useState(groups[0]?.label ?? "All");
  const activeGroup = groups.find((g) => g.label === activeLabel) ?? groups[0];
  const images = activeGroup?.images ?? [];
  const useCarousel = section.layout !== "grid";

  useEffect(() => {
    setActiveLabel(groups[0]?.label ?? "All");
  }, [groups]);

  return (
    <section id={section.id} className="project-surface px-5 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <h2 className="project-heading mb-8 text-center text-[clamp(1.4rem,3vw,2rem)] font-medium uppercase tracking-[0.06em]">
            {section.title}
          </h2>
        </ScrollReveal>

        {groups.length > 1 ? (
          <div className="mb-6 flex flex-wrap justify-center gap-2">
            {groups.map((group) => (
              <button
                key={group.label}
                type="button"
                onClick={() => setActiveLabel(group.label)}
                className={`project-body-font border px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                  group.label === activeLabel
                    ? "border-[var(--project-accent)] bg-[var(--project-accent)] text-[var(--project-surface)]"
                    : "border-[var(--project-border)] text-[var(--project-muted)] hover:border-[var(--project-accent)]"
                }`}
              >
                {group.label}
                <span className="ml-1 opacity-70">({group.images.length})</span>
              </button>
            ))}
          </div>
        ) : null}

        <ScrollReveal>
          {useCarousel ? (
            <ImageCarousel images={images} label={`${section.title} — ${activeLabel}`} />
          ) : (
            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
              {images.map((img, i) => (
                <li key={`${img.src}-${i}`}>
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-contain"
                  />
                </li>
              ))}
            </ul>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}