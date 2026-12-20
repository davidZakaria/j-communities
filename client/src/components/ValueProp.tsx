import { COPY } from "../content/siteCopy";
import { LF, LF_TYPE } from "../config/lookFeel";
import { GrowSection } from "./GrowSection";
import { LookFeelPhoto } from "./LookFeelPhoto";
import { CtaArrow } from "./CtaArrow";

export function ValueProp() {
  const { heightPx, pad } = LF.value;
  const points = COPY.value.points;

  return (
    <section
      id="why-j-communities"
      className="grid w-full grid-cols-1 overflow-hidden bg-white lg:h-[var(--value-h)] lg:grid-cols-2"
      style={{ ['--value-h' as string]: `${heightPx}px` }}
    >
      <div
        className="relative z-10 flex flex-col justify-between bg-white py-10 text-j-charcoal sm:py-12 lg:h-full lg:py-0"
        style={{
          padding: `clamp(1.5rem, 4vw, ${pad.t}px) clamp(1.25rem, 4vw, ${pad.r}px) clamp(1.5rem, 4vw, ${pad.b}px) clamp(1.25rem, 4vw, ${pad.l}px)`,
        }}
      >
        <GrowSection>
          <h2 className={`${LF_TYPE.valueHeading}`}>{COPY.value.listTitle}</h2>
        </GrowSection>
        <GrowSection>
          <ul className="j-grow-in-stagger max-w-[480px] space-y-0">
            {points.map((item) => (
              <GrowSection key={item.num}>
                <li className="flex gap-7 border-t border-j-charcoal/15 py-7 first:border-t-0 first:pt-0">
                  <span className={`w-10 shrink-0 pt-1 ${LF_TYPE.valueNum}`}>{item.num}</span>
                  <div>
                    <h3 className={`mb-2 ${LF_TYPE.valueItemTitle}`}>{item.title}</h3>
                    <p className={`${LF_TYPE.valueItemBody}`}>{item.body}</p>
                  </div>
                </li>
              </GrowSection>
            ))}
          </ul>
        </GrowSection>
      </div>
      <div className="relative min-h-[min(560px,85vw)] bg-[#eceae6] lg:min-h-0 lg:h-full">
        <LookFeelPhoto which="silhouette" alt="J Communities — why us" objectFit="contain" extraClass="j-img-silhouette-deck" />
        <div
          className="absolute left-0 top-[46%] z-10 max-w-[min(360px,74%)] -translate-y-1/2 px-4 sm:max-w-[min(400px,68%)] sm:px-6 lg:max-w-[min(420px,42%)] lg:px-8 xl:pl-10"
          style={{
            paddingLeft: `clamp(1.25rem, 4vw, ${pad.l}px)`,
          }}
        >
          <GrowSection>
            <p className={`text-left !text-j-black ${LF_TYPE.valuePhotoLead}`}>{COPY.value.photoLead}</p>
            <a
              href={COPY.value.photoCtaHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-8 inline-flex items-center gap-2 border-b border-j-charcoal/45 pb-px text-left !text-j-black ${LF_TYPE.valuePhotoCta}`}
            >
              {COPY.value.photoCta}
              <CtaArrow />
            </a>
          </GrowSection>
        </div>
      </div>
    </section>
  );
}
