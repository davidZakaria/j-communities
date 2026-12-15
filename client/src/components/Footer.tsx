import { Link } from "react-router-dom";
import { COMPANY_CONTACT } from "../config/contactAddresses";
import { COPY } from "../content/siteCopy";
import { LF, LF_TYPE } from "../config/lookFeel";
import { GrowSection } from "./GrowSection";
import { Logo } from "./Logo";

export function Footer() {
  const { wordmarkPadT } = LF.footer;
  const { footer: f } = COPY;

  return (
    <footer
      id="footer-contact"
      className="w-full border-t border-j-charcoal/10 bg-j-footer px-6 py-12 text-j-charcoal sm:px-8 md:px-12 lg:px-16 xl:pb-12 xl:pl-20 xl:pr-20 xl:pt-[4.5rem]"
    >
      <div className="j-footer-main-grid mb-10 grid w-full min-w-0 grid-cols-1 gap-10 lg:mb-12 lg:grid-cols-12 lg:gap-12">
        <div className="min-w-0 lg:col-span-4">
          <GrowSection className="min-w-0">
            <p className={`${LF_TYPE.footerJourney} j-footer-headline-mobile`}>{f.journey}</p>
          </GrowSection>
        </div>
        <div className="j-footer-cols-grid grid min-w-0 gap-10 lg:col-span-8">
          <GrowSection className="min-w-0">
            <div className="min-w-0">
              <h3 className={`mb-5 text-j-slate ${LF_TYPE.footerColTitle}`}>{f.quickLinks}</h3>
              <ul className={`space-y-3 ${LF_TYPE.footerLink}`}>
                {f.quickItems.map((item) => (
                  <li key={item.label}>
                    <Link to={item.to} className="border-b border-transparent hover:border-j-charcoal">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </GrowSection>
          <GrowSection className="min-w-0">
            <div className="min-w-0">
              <h3 className={`mb-5 text-j-slate ${LF_TYPE.footerColTitle}`}>{f.social}</h3>
              <ul className={`space-y-3 ${LF_TYPE.footerLink}`}>
                {f.socialItems.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="border-b border-transparent hover:border-j-charcoal"
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </GrowSection>
          <GrowSection className="min-w-0">
            <div className="min-w-0">
              <h3 className={`mb-5 text-j-slate ${LF_TYPE.footerColTitle}`}>{f.contact}</h3>
              <div className={`min-w-0 space-y-4 break-words ${LF_TYPE.footerLink}`}>
                <a
                  href={`mailto:${COMPANY_CONTACT.email}`}
                  className="inline-block max-w-full break-words border-b border-transparent hover:border-j-charcoal"
                >
                  {COMPANY_CONTACT.email.toUpperCase()}
                </a>
                <ul className="space-y-2">
                  {COMPANY_CONTACT.phones.map((phone) => (
                    <li key={phone}>
                      <a href={`tel:${phone.replace(/\s/g, "")}`} className="border-b border-transparent hover:border-j-charcoal">
                        {phone}
                      </a>
                    </li>
                  ))}
                </ul>
                <ul className="space-y-4 pt-2">
                  {COMPANY_CONTACT.locations.map((loc) => (
                    <li key={loc.label}>
                      <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-j-slate">{loc.label}</p>
                      <p className="mt-1 break-words normal-case tracking-[0.06em]">{loc.line}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </GrowSection>
        </div>
      </div>

      <div className="w-full leading-none" style={{ paddingTop: wordmarkPadT }}>
        <GrowSection className="j-footer-wordmark-grow">
          <Logo variant="dark" heightClass={LF_TYPE.footerWordmarkLogo} />
        </GrowSection>
      </div>

      <div
        className={`mt-6 flex w-full flex-col items-center justify-between gap-4 border-t border-j-charcoal/15 pb-[max(1.5rem,env(safe-area-inset-bottom,0px))] pt-6 sm:flex-row ${LF_TYPE.footerLegal}`}
      >
        <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <a href="#" className="border-b border-transparent hover:border-j-slate">
            {f.terms}
          </a>
          <span aria-hidden className="text-j-slate/60">
            ·
          </span>
          <a href="#" className="border-b border-transparent hover:border-j-slate">
            {f.privacy}
          </a>
        </p>
        <p className="text-center sm:text-right">{f.copyright}</p>
      </div>
    </footer>
  );
}