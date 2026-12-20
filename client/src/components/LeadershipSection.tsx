import { GrowSection } from "./GrowSection";
import { LF_TYPE } from "../config/lookFeel";

const CHAIRMAN_WEBSITE = "https://girgisyoussef.com";
const PORTRAIT_SRC = "/assets/leadership/girgis-youssef.webp";

function LeadershipPortrait({ className, tall }: { className?: string; tall?: boolean }) {
  const frameHeight = tall
    ? "min-h-[clamp(440px,50vh,600px)] lg:h-full"
    : "h-[clamp(400px,52vh,560px)]";

  return (
    <div
      className={`j-leadership-portrait-shell ${tall ? "lg:ml-auto lg:h-full" : "mx-auto max-w-[min(100%,420px)]"} ${className ?? ""}`}
    >
      <div
        className={`j-leadership-portrait-frame relative w-full overflow-hidden bg-[#e3e6eb] ${frameHeight}`}
      >
        <img
          src={PORTRAIT_SRC}
          alt="Eng. Girgis Youssef, Chairman and CEO of J Communities"
          className="absolute bottom-0 right-0 top-16 block h-auto w-full max-w-none object-contain object-right-bottom grayscale lg:top-12"
          loading="eager"
          width={766}
          height={874}
        />
      </div>
    </div>
  );
}

export function LeadershipSection() {
  return (
    <section
      id="leadership"
      className="w-full overflow-hidden scroll-mt-4 border-t border-j-charcoal/10 bg-j-offwhite px-5 py-11 text-j-charcoal sm:px-8 sm:py-12 md:px-10 lg:px-16 lg:py-16 xl:px-20"
    >
      <GrowSection>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 lg:items-stretch">
          <div className="lg:col-span-5">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-10 bg-j-charcoal/25" aria-hidden />
              <p className={`text-j-slate ${LF_TYPE.projectsKicker}`}>Leadership</p>
            </div>
            <h2 className="font-serif text-[clamp(1.75rem,2.8vw,2.5rem)] font-normal leading-[1.22] tracking-[0.12em] text-j-slate">
              Guided by Vision. Driven by Leadership.
            </h2>
            <LeadershipPortrait className="mt-8 lg:hidden" />
            <p className="mt-6 font-serif text-[15px] font-normal tracking-[0.04em] text-j-slate">
              Eng. Girgis Youssef
            </p>
            <p className="mt-1 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-j-slate">
              Chairman &amp; CEO, J Communities
            </p>
            <p className={`mt-6 max-w-[52ch] ${LF_TYPE.projectsLead}`}>
              At J Communities, our journey is shaped by visionary leadership, a commitment to excellence, and a
              forward-thinking approach to real estate development.
            </p>
            <p className={`mt-4 max-w-[52ch] ${LF_TYPE.projectsLead}`}>
              Under the leadership of Eng. Girgis Youssef, the company continues to transform ambitious visions into
              distinguished destinations, building lasting value for generations to come.
            </p>
            <a
              href={CHAIRMAN_WEBSITE}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-[48px] items-center border border-j-charcoal px-8 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-j-charcoal no-underline transition-colors hover:bg-j-charcoal hover:text-j-offwhite"
            >
              Visit the Chairman&apos;s Website ↗
            </a>
          </div>
          <div className="hidden min-h-[520px] lg:col-span-7 lg:block">
            <LeadershipPortrait className="h-full min-h-[520px] w-full max-w-[min(100%,480px)] lg:ml-auto" tall />
          </div>
        </div>
      </GrowSection>
    </section>
  );
}