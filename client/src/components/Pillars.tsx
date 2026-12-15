import { Link } from "react-router-dom";
import { PILLAR_CATEGORIES, COPY } from "../content/siteCopy";
import { LF, LF_TYPE } from "../config/lookFeel";
import { GrowSection } from "./GrowSection";
import { CtaArrow } from "./CtaArrow";
import { LookFeelPhoto } from "./LookFeelPhoto";

export function Pillars() {
  const { heightPx, padX, padY } = LF.pillars;
  const padXClamped = `clamp(1.25rem, 3.5vw, ${padX}px)`;
  const padYClamped = `clamp(1rem, 2.5vw, ${padY}px)`;

  return (
    <section
      className="relative flex w-full min-h-0 flex-col text-white lg:min-h-[920px] lg:h-[var(--pillars-h)]"
      style={{ ['--pillars-h' as string]: `${heightPx}px` }}
    >
      <LookFeelPhoto which="pillarsSky" alt="" extraClass="j-img-pillars-sky" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-white/[0.12]" aria-hidden />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-white/10 via-white/5 to-black/10" aria-hidden />

      <div
        className="relative z-10 grid w-full shrink-0 grid-cols-1 border-b border-white/25 lg:grid-cols-3"
        style={{ paddingLeft: padXClamped, paddingRight: padXClamped, paddingTop: padYClamped, paddingBottom: padYClamped }}
      >
        {PILLAR_CATEGORIES.map((item, idx) => {
          const align =
            idx === 0
              ? "justify-start lg:justify-start"
              : idx === 1
                ? "justify-start lg:justify-center"
                : "justify-start lg:justify-end";
          return (
            <div
              key={item.label}
              className={`flex border-b border-white/20 py-3 last:border-b-0 lg:border-b-0 lg:py-0 ${align}`}
            >
              <Link
                to={item.to}
                className={`inline-flex min-h-[44px] items-center gap-2 py-2 text-white transition-opacity hover:opacity-85 lg:items-baseline lg:min-h-0 lg:py-0 ${LF_TYPE.pillarsCategory}`}
              >
                <span className="text-white/75">{item.num}.</span>
                <span className="font-semibold uppercase">{item.label}</span>
                <CtaArrow />
              </Link>
            </div>
          );
        })}
      </div>
      <div className="relative z-10 flex min-h-0 flex-1 flex-col items-center justify-center px-6 py-10 text-center sm:px-8 lg:px-14 lg:py-12">
        <GrowSection>
          <p className={`mx-auto max-w-[56ch] ${LF_TYPE.pillarsCenter}`}>{COPY.pillars.headline}</p>
          <Link
            to="/#projects"
            className={`mt-12 inline-flex items-center gap-2 border-b border-white/50 pb-px text-white hover:border-white ${LF_TYPE.pillarsCta}`}
          >
            {COPY.pillars.cta}
            <CtaArrow />
          </Link>
        </GrowSection>
      </div>
    </section>
  );
}