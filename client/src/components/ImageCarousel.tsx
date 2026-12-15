import { useCallback, useEffect, useRef, useState } from "react";

export interface CarouselImage {
  src: string;
  alt: string;
}

interface ImageCarouselProps {
  images: CarouselImage[];
  className?: string;
  /** Accessible name for the carousel region */
  label?: string;
}

const SWIPE_THRESHOLD_PX = 48;

export function ImageCarousel({ images, className = "", label = "Image carousel" }: ImageCarouselProps) {
  const [index, setIndex] = useState(0);
  const count = images.length;
  const touchStartX = useRef<number | null>(null);

  const go = useCallback(
    (delta: number) => {
      if (count === 0) return;
      setIndex((i) => (i + delta + count) % count);
    },
    [count],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  if (count === 0) return null;

  const current = images[index]!;

  return (
    <div
      className={`relative ${className}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
    >
      <div
        className="relative flex min-h-[12rem] w-full items-center justify-center overflow-hidden rounded-sm border border-[var(--project-border)] bg-[var(--project-surface)] sm:min-h-[20rem] lg:min-h-[28rem]"
        onTouchStart={(e) => {
          touchStartX.current = e.changedTouches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          const start = touchStartX.current;
          touchStartX.current = null;
          if (start == null) return;
          const end = e.changedTouches[0]?.clientX ?? start;
          const dx = end - start;
          if (Math.abs(dx) < SWIPE_THRESHOLD_PX) return;
          go(dx > 0 ? -1 : 1);
        }}
      >
        <img
          key={current.src}
          src={current.src}
          alt={current.alt}
          loading="lazy"
          decoding="async"
          className="max-h-[70vh] w-full object-contain p-2 sm:p-4"
        />
        <button
          type="button"
          className="absolute left-2 top-1/2 z-10 hidden min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-sm border border-[var(--project-border)] bg-[var(--project-surface)]/90 text-2xl text-[var(--project-text)] backdrop-blur-sm transition-opacity hover:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--project-accent)] sm:flex"
          onClick={() => go(-1)}
          aria-label="Previous image"
        >
          ‹
        </button>
        <button
          type="button"
          className="absolute right-2 top-1/2 z-10 hidden min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-sm border border-[var(--project-border)] bg-[var(--project-surface)]/90 text-2xl text-[var(--project-text)] backdrop-blur-sm transition-opacity hover:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--project-accent)] sm:flex"
          onClick={() => go(1)}
          aria-label="Next image"
        >
          ›
        </button>
      </div>
      <p className="project-body-font project-text-muted mt-3 text-center text-[10px] font-semibold uppercase tracking-[0.16em]">
        <span className="sr-only">
          Image {index + 1} of {count}
        </span>
        {index + 1} / {count}
        <span className="hidden sm:inline"> — swipe on mobile</span>
      </p>
    </div>
  );
}