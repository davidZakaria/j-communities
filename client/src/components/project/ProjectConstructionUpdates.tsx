import { ScrollReveal } from "../../features/motion/ScrollReveal";
import type { ProjectConstructionSection } from "../../content/projects/types";

export function ProjectConstructionUpdates({ section }: { section: ProjectConstructionSection }) {
  return (
    <section id={section.id} className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
      <ScrollReveal>
        <ConstructionHeader section={section} />
      </ScrollReveal>

      {section.video ? (
        <ScrollReveal className="mt-8">
          <div className="overflow-hidden rounded-sm border border-[var(--project-border)] bg-[var(--project-surface)]">
            <video
              className="aspect-video w-full object-cover"
              controls
              playsInline
              preload="metadata"
              poster={section.video.poster}
              src={section.video.src}
            >
              <track kind="captions" />
            </video>
          </div>
        </ScrollReveal>
      ) : null}

      {section.photos && section.photos.length > 0 ? (
        <ul className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
          {section.photos.map((img, i) => (
            <li key={img.src}>
              <ScrollReveal staggerIndex={i % 6}>
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-sm object-cover"
                />
              </ScrollReveal>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

function ConstructionHeader({ section }: { section: ProjectConstructionSection }) {
  return (
    <div className="text-center">
      <p className="project-body-font project-text-muted text-[10px] font-semibold uppercase tracking-[0.2em]">
        {section.period}
      </p>
      <h2 className="project-heading mt-3 text-[clamp(1.4rem,3vw,2rem)] font-medium uppercase tracking-[0.06em]">
        {section.title}
      </h2>
    </div>
  );
}