import { COPY } from "../content/siteCopy";
import { LF, LF_TYPE } from "../config/lookFeel";
import { GrowSection } from "./GrowSection";
import { JBrandTile } from "./JBrandTile";
import { LookFeelPhoto } from "./LookFeelPhoto";
import { CtaArrow } from "./CtaArrow";

export function IntroSection() {
  const { pad } = LF.intro;
  const padX = `clamp(1rem, 4vw, ${pad.l}px)`;
  const padY = `clamp(${pad.t * 0.5}px, 4vw, ${pad.t}px)`;

  return (
    <section id="about-more" className="w-full bg-j-footer text-j-charcoal">
      <div className="grid w-full grid-cols-1 md:grid-cols-12 md:min-h-[662px]">
        <div
          className="col-span-12 flex flex-col border-b border-j-charcoal/10 md:col-span-6 md:border-b-0 md:border-r md:border-j-charcoal/10 lg:col-span-7"
          style={{
            padding: `${padY} ${padX} clamp(${pad.b * 0.5}px, 4vw, ${pad.b}px) ${padX}`,
          }}
        >
          <div className="space-y-1">
            {COPY.intro.craftedLines.map((line) => (
              <p key={line} className={LF_TYPE.introCraftedStack}>
                {line}
              </p>
            ))}
          </div>
          <GrowSection className="mt-10 md:mt-14">
            <p className={LF_TYPE.introBody}>{COPY.intro.body}</p>
            <a
              href="#intro-more"
              className={`mt-10 inline-flex items-center gap-2 border-b border-j-charcoal pb-px ${LF_TYPE.heroCta}`}
            >
              {COPY.intro.cta}
              <CtaArrow />
            </a>
          </GrowSection>
        </div>

        <div
          id="about-eye"
          className="relative col-span-12 w-full min-w-0 aspect-[4/3] overflow-visible bg-j-footer md:col-span-6 md:aspect-auto md:min-h-[662px] lg:col-span-5"
        >
          <article className="relative h-full w-full overflow-hidden md:absolute md:inset-0">
            <LookFeelPhoto which="intro" alt="J Communities — introduction" />
          </article>
          <JBrandTile className="absolute bottom-0 left-[clamp(1.25rem,4vw,2.75rem)] z-20 w-[clamp(5rem,11vw,7rem)] translate-y-[42%]" />
        </div>
      </div>

      <div
        id="intro-more"
        className="w-full scroll-mt-4 border-t border-j-charcoal/10 bg-j-footer"
        style={{
          padding: `clamp(${pad.b * 0.5}px, 4vw, ${pad.b}px) ${padX} clamp(${pad.t * 0.5}px, 4vw, ${pad.t}px) ${padX}`,
        }}
      >
        <div className="flex flex-col gap-8 lg:gap-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:flex-wrap sm:items-end sm:gap-x-10 lg:gap-x-14">
            {COPY.intro.microLabels.map((line) => (
              <p key={line} className={`max-w-[22ch] ${LF_TYPE.introMicro}`}>
                {line}
              </p>
            ))}
            <p className={LF_TYPE.introMicro}>{COPY.intro.microYear}</p>
          </div>
          <GrowSection>
            <h2 className={`max-w-[18ch] ${LF_TYPE.introHeadline}`}>{COPY.intro.headline}</h2>
          </GrowSection>
        </div>
      </div>
    </section>
  );
}