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
  /** Default `cover`. Use `contain` for silhouette / full-figure comps. */
  objectFit?: "cover" | "contain";
}

function photoDims(which: Key): { w: number; h: number } {
  if (which === "hero" || which === "lifestyle") return { w: 1920, h: which === "lifestyle" ? 648 : 1080 };
  if (which === "pillarsSky") return { w: 1920, h: 920 };
  if (which === "intro") return { w: 1306, h: 1130 };
  return { w: 960, h: 1000 };
}

export function LookFeelPhoto(props: LookFeelPhotoProps) {
  const { which, alt, extraClass = "", objectFit = "cover" } = props;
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
  const narrowPos = objectFit === "cover" ? imageObjectPositionNarrow[which] : undefined;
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
        className={`lf-photo-img absolute inset-0 h-full w-full max-w-none object-center ${objectFit === "contain" ? "object-contain" : "object-cover"} ${editorial} ${extraClass}`.trim()}
        style={
          objectFit === "contain"
            ? { objectPosition: "center center" }
            : narrowPos
              ? undefined
              : { objectPosition: imageObjectPosition[which] }
        }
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