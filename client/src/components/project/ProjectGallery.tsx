import { useCallback, useEffect, useMemo, useState } from "react";
import { ScrollReveal } from "../../features/motion/ScrollReveal";
import type { ProjectGallerySection } from "../../content/projects/types";

const GALLERY_INITIAL_COUNT = 12;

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
  const [showAll, setShowAll] = useState(false);
  const visibleImages = showAll ? images : images.slice(0, GALLERY_INITIAL_COUNT);
  const hasMore = images.length > GALLERY_INITIAL_COUNT;

  const [lightbox, setLightbox] = useState<number | null>(null);

  const close = useCallback(() => setLightbox(null), []);
  const prev = useCallback(() => {
    setLightbox((i) => (i === null ? null : (i - 1 + images.length) % images.length));
  }, [images.length]);
  const next = useCallback(() => {
    setLightbox((i) => (i === null ? null : (i + 1) % images.length));
  }, [images.length]);

  useEffect(() => {
    setLightbox(null);
    setShowAll(false);
  }, [activeLabel]);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, close, prev, next]);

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

        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
          {visibleImages.map((img, i) => (
            <li key={`${img.src}-${i}`}>
              <ScrollReveal staggerIndex={i % 6}>
                <button type="button" className="group block w-full overflow-hidden rounded-sm" onClick={() => setLightbox(i)}>
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>
              </ScrollReveal>
            </li>
          ))}
        </ul>

        {hasMore && !showAll ? (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="project-body-font border border-[var(--project-border)] px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--project-text)] transition-colors hover:border-[var(--project-accent)] hover:text-[var(--project-accent)]"
            >
              Show more ({images.length - GALLERY_INITIAL_COUNT} more)
            </button>
          </div>
        ) : null}
      </div>

      {lightbox !== null ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Image gallery"
          onClick={close}
        >
          <button type="button" className="absolute right-4 top-4 z-10 px-3 py-2 text-white/80 hover:text-white" onClick={close} aria-label="Close gallery">
            ✕
          </button>
          <button type="button" className="absolute left-4 top-1/2 z-10 -translate-y-1/2 px-3 py-2 text-2xl text-white/80 hover:text-white" onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous image">
            ‹
          </button>
          <img src={images[lightbox]?.src} alt={images[lightbox]?.alt ?? ""} className="max-h-[85vh] max-w-full object-contain" onClick={(e) => e.stopPropagation()} />
          <button type="button" className="absolute right-4 top-1/2 z-10 -translate-y-1/2 px-3 py-2 text-2xl text-white/80 hover:text-white" onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next image">
            ›
          </button>
        </div>
      ) : null}
    </section>
  );
}