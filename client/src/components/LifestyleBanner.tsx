import { COPY } from "../content/siteCopy";
import { LF, LF_TYPE } from "../config/lookFeel";
import { GrowSection } from "./GrowSection";
import { LookFeelPhoto } from "./LookFeelPhoto";

export function LifestyleBanner() {
  const { copyPadLeft, copyPadRight } = LF.lifestyle;
  const padL = `clamp(1.25rem, 4.2vw, ${copyPadLeft}px)`;
  const padR = `clamp(1rem, 4.5vw, ${copyPadRight}px)`;
  const padT = "clamp(1.25rem, 3.5vw, 3.5rem)";

  return (
    <section
      id="lifestyle"
      className="relative w-full min-h-[40svh] bg-j-black xl:h-[648px] xl:min-h-0"
    >
      <LookFeelPhoto which="lifestyle" alt="J Communities — lifestyle" />
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-black/25 via-black/5 to-black/20"
        aria-hidden
      />
      <div className="relative flex min-h-[40svh] w-full xl:min-h-0 xl:h-full">
        <div
          className="mt-auto flex max-w-[min(720px,92%)] flex-col pb-[clamp(1.25rem,3vw,3.5rem)] xl:mt-0 xl:pb-0"
          style={{
            paddingLeft: padL,
            paddingTop: "clamp(1.25rem, 3.5vw, 3.5rem)",
          }}
        >
          <GrowSection>
            <h2 className={`${LF_TYPE.lifestyleBanner} max-xl:[text-shadow:0_2px_14px_rgba(0,0,0,0.75)]`}>
              {COPY.lifestyle.headline}
            </h2>
          </GrowSection>
        </div>
        <div
          className="absolute right-0 top-0 z-10 hidden flex-col items-end gap-2 text-right text-white xl:flex"
          style={{ paddingRight: padR, paddingTop: padT }}
        >
          {COPY.lifestyle.labelsRight.map((label) => (
            <span key={label} className={LF_TYPE.lifestyleVertical}>
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}