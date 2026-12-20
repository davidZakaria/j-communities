import { Link } from "react-router-dom";
import { COPY } from "../content/siteCopy";
import { LF, LF_TYPE } from "../config/lookFeel";
import { AnimatedMobileMenu } from "./AnimatedMobileMenu";
import { GrowSection } from "./GrowSection";
import { HeroExperienceShell } from "./HeroExperienceShell";
import { Logo } from "./Logo";
import { LookFeelPhoto } from "./LookFeelPhoto";
import { CtaArrow } from "./CtaArrow";

const heroNavClass = `${LF_TYPE.heroNav} text-j-slate`;
const heroLinkHover = "border-b border-transparent pb-px transition-colors hover:border-j-slate/70";

function HeroNavLinks({
  linkClassName,
  layoutClassName,
}: {
  linkClassName: string;
  layoutClassName: string;
}) {
  return (
    <nav className={layoutClassName} aria-label="Primary">
      {COPY.hero.nav.map((item) => (
        <Link key={item.label} to={item.to} className={`${linkClassName} ${heroLinkHover}`}>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

export function Hero() {
  const { pad } = LF.hero;
  const heroInset = `max(calc(clamp(16px, 3.8vw, ${pad.l}px) + 0.75rem), env(safe-area-inset-left, 0px))`;
  const heroInsetHeader = `max(clamp(16px, 3.8vw, ${pad.l}px), env(safe-area-inset-left, 0px))`;

  return (
    <HeroExperienceShell
      scene="home"
      className="min-h-[100svh] bg-j-offwhite xl:h-[100svh] xl:min-h-[700px] xl:max-h-[1080px]"
      enableScene3D={false}
      poster={<LookFeelPhoto which="hero" alt="J Communities — hero" />}
      overlay={
        <div className="pointer-events-none absolute inset-0 z-[1]" aria-hidden>
          <div className="absolute inset-y-0 left-0 w-[min(48%,520px)] bg-gradient-to-br from-j-offwhite/18 via-transparent to-transparent xl:hidden" />
        </div>
      }
    >
      <div
        className="relative flex min-h-[100svh] flex-col xl:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      >
        <header className="relative z-30 shrink-0 px-4 pt-[max(0.75rem,env(safe-area-inset-top,0px))] sm:px-6 sm:pt-[max(1rem,env(safe-area-inset-top,0px))]">
          <div className="flex items-center justify-between gap-3">
            <Link
              to="/"
              className="min-w-0 shrink-0 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-j-slate/50"
            >
              <Logo variant="dark" heightClass={LF_TYPE.heroHeaderLogo} />
            </Link>
            <AnimatedMobileMenu
              className="md:hidden"
              variant="project"
              triggerClassName="!text-j-charcoal"
              usePortal
              ariaLabel="Primary"
              items={COPY.hero.nav.map((item) => ({ label: item.label, to: item.to }))}
            />
            <HeroNavLinks
              linkClassName={`shrink-0 whitespace-nowrap py-2 ${heroNavClass}`}
              layoutClassName="relative z-40 j-hero-nav-scroll hidden min-w-0 flex-1 flex-nowrap justify-end gap-x-5 overflow-x-auto overflow-y-visible overscroll-x-contain pb-1 pt-0.5 [-ms-overflow-style:none] [scrollbar-width:none] md:flex md:gap-x-6 [&::-webkit-scrollbar]:hidden"
            />
          </div>
        </header>

        <div className="flex min-h-0 flex-1 flex-col justify-center px-5 py-12 sm:px-6 sm:py-14">
          <p className={`mx-auto max-w-[38ch] text-balance text-center sm:max-w-[44ch] ${LF_TYPE.heroCenter}`}>
            {COPY.hero.center}
          </p>
        </div>

        <div className="relative shrink-0 px-5 pb-[max(1.5rem,env(safe-area-inset-bottom,0px))] pt-2 sm:px-6">
          <div
            className="j-hero-mobile-headline-mist pointer-events-none absolute inset-x-0 bottom-0 top-[38%]"
            aria-hidden
          />
          <div className="relative z-10 space-y-7">
            <div className="space-y-2.5 border-t border-j-charcoal/20 pt-7">
              {COPY.hero.labelsLeft.map((line) => (
                <p key={line} className={`${LF_TYPE.heroLabels} text-j-charcoal`}>
                  {line}
                </p>
              ))}
            </div>
            <Link
              to="/#projects"
              className={`inline-flex min-h-[44px] items-center gap-2 border-b border-j-charcoal/45 pb-1 ${LF_TYPE.heroCta} text-j-charcoal`}
            >
              {COPY.hero.ctaExplore}
              <CtaArrow />
            </Link>
            <h1
              className={`j-hero-headline-block j-hero-headline-readability whitespace-pre-line text-balance ${LF_TYPE.heroHeadline} !text-j-charcoal`}
            >
              {COPY.hero.headline}
            </h1>
          </div>
        </div>
      </div>

      <div className="pointer-events-auto absolute inset-0 z-10 hidden xl:block">
        <header
          className="pointer-events-auto absolute left-0 right-0 top-0 z-30 flex items-center justify-between gap-6"
          style={{
            paddingTop: `max(clamp(12px, 2.2vw, ${pad.t}px), env(safe-area-inset-top, 0px))`,
            paddingLeft: heroInsetHeader,
            paddingRight: `max(clamp(16px, 3vw, ${pad.r}px), env(safe-area-inset-right, 0px))`,
          }}
        >
          <Link
            to="/"
            className="min-w-0 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-j-slate/50"
          >
            <Logo variant="dark" heightClass={LF_TYPE.heroHeaderLogo} />
          </Link>
          <HeroNavLinks
            linkClassName={`${heroNavClass} py-px`}
            layoutClassName="relative z-40 flex min-w-0 flex-1 flex-wrap justify-end gap-x-8 gap-y-2"
          />
        </header>

        <div
          className="absolute left-0 z-10 max-w-[min(240px,38vw)] space-y-3 text-j-slate"
          style={{
            top: `max(calc(clamp(12px, 2.2vw, ${pad.t}px) + clamp(4.75rem, 7vw, 6.25rem)), env(safe-area-inset-top, 0px))`,
            paddingLeft: heroInset,
          }}
        >
          <GrowSection>
            {COPY.hero.labelsLeft.map((line) => (
              <p key={line} className={LF_TYPE.heroLabels}>
                {line}
              </p>
            ))}
          </GrowSection>
        </div>

        <div
          className="absolute left-0 z-10 max-w-[min(34ch,44vw)] text-left"
          style={{
            top: `max(calc(clamp(12px, 2.2vw, ${pad.t}px) + clamp(10.5rem, 16vw, 13.5rem)), env(safe-area-inset-top, 0px))`,
            paddingLeft: heroInset,
          }}
        >
          <Link
            to="/#projects"
            className={`inline-flex items-center gap-2 border-b border-j-slate/45 pb-px ${LF_TYPE.heroCta}`}
          >
            {COPY.hero.ctaExplore}
            <CtaArrow />
          </Link>
        </div>

        <div
          className="absolute z-10 text-left"
          style={{
            left: heroInset,
            right: "56%",
            top: "45%",
            transform: "translateY(-50%)",
            paddingRight: "0.75rem",
          }}
        >
          <GrowSection>
            <p className={`${LF_TYPE.heroCenter} !text-left`}>{COPY.hero.center}</p>
          </GrowSection>
        </div>

        <div
          className="absolute bottom-0 left-0 z-10 max-w-[min(620px,92%)] md:max-w-[min(620px,92vw)]"
          style={{
            paddingBottom: `max(clamp(12px, 2.8vh, ${pad.b}px), env(safe-area-inset-bottom, 0px))`,
            paddingLeft: heroInset,
            paddingRight: `max(clamp(16px, 3vw, ${pad.r}px), env(safe-area-inset-right, 0px))`,
          }}
        >
          <div className="j-hero-headline-block relative">
            <h1
              className={`j-hero-headline-readability whitespace-pre-line ${LF_TYPE.heroHeadline} !text-j-charcoal`}
            >
              {COPY.hero.headline}
            </h1>
          </div>
        </div>
      </div>
    </HeroExperienceShell>
  );
}