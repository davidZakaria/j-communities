import { useState, type CSSProperties } from "react";
import {
  applyEditorialImageCss,
  applyPhotoGrainOverlay,
  imageObjectPosition,
  imageObjectPositionNarrow,
  lookFeelImageFallback,
  lookFeelImages,
} from "../config/lookFeel";

type Key = keyof typeof lookFeelImages;

const EAGER_KEYS = new Set<Key>(["hero", "pillarsSky", "intro", "lifestyle", "silhouette"]);
const NO_EDITORIAL = new Set<Key>(["hero", "pillarsSky", "lifestyle", "silhouette", "intro"]);
const NO_GRAIN = new Set<Key>(["pillarsSky", "lifestyle"]);

interface LookFeelPhotoProps {
  which: Key;
  alt: string;
  extraClass?: string;
}

function photoDims(which: Key): { w: number; h: number } {
  if (which === "hero" || which === "lifestyle") return { w: 1920, h: which === "lifestyle" ? 648 : 1080 };
  if (which === "pillarsSky") return { w: 1920, h: 920 };
  if (which === "intro") return { w: 1504, h: 1135 };
  return { w: 960, h: 1000 };
}

export function LookFeelPhoto(props: LookFeelPhotoProps) {
  const { which, alt, extraClass = "" } = props;
  const primary = lookFeelImages[which];
  const [src, setSrc] = useState(primary);
  const useGrain = applyPhotoGrainOverlay && !NO_GRAIN.has(which);
  const wrap = useGrain
    ? "j-photo-grain pointer-events-none absolute inset-0 overflow-hidden"
    : "pointer-events-none absolute inset-0 overflow-hidden";
  const editorial =
    applyEditorialImageCss && !NO_EDITORIAL.has(which)
      ? "j-img-editorial"
      : which === "hero"
        ? "j-img-hero-deck"
        : which === "lifestyle"
          ? "j-img-lifestyle-deck"
          : "";
  const { w, h } = photoDims(which);
  const narrowPos = imageObjectPositionNarrow[which];
  const focusVars: CSSProperties | undefined = narrowPos
    ? ({
        ["--lf-img-object-desktop"]: imageObjectPosition[which],
        ["--lf-img-object-narrow"]: narrowPos,
      } as CSSProperties)
    : undefined;

  return (
    <div
      className={`${wrap} ${narrowPos ? "lf-photo-responsive-focus" : ""}`.trim()}
      style={focusVars}
    >
      <img
        src={src}
        alt={alt}
        className={`lf-photo-img absolute inset-0 h-full w-full max-w-none object-cover object-center ${editorial} ${extraClass}`.trim()}
        style={narrowPos ? undefined : { objectPosition: imageObjectPosition[which] }}
        loading={EAGER_KEYS.has(which) ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={which === "hero" ? "high" : undefined}
        width={w}
        height={h}
        onError={() => {
          setSrc((curr) => (curr === lookFeelImageFallback ? curr : lookFeelImageFallback));
        }}
      />
    </div>
  );
}