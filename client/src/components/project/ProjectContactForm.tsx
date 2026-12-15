import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { readLeadHoneypots, submitProjectLead, MAX_LEAD_NAME } from "../../config/submitProjectLead";
import { DEFAULT_COUNTRY_ISO } from "../../config/countryDialCodes";
import { LeadPhoneField } from "./LeadPhoneField";
import { isTurnstileEnabled, TURNSTILE_ACTIONS } from "../../config/turnstile";
import { LeadFormHoneypots } from "./LeadFormHoneypots";
import { LeadTurnstile, type LeadTurnstileHandle } from "./LeadTurnstile";
import type { ProjectThemeId } from "../../data/projects";
import { COMPANY_CONTACT } from "../../config/contactAddresses";
import type { ProjectContactSection } from "../../content/projects/types";

type SubmitState = "idle" | "submitting" | "success" | "error";

const MIN_SUBMIT_MS = 2500;

interface ProjectContactFormProps {
  section: ProjectContactSection;
  projectName: string;
  projectSlug: string;
  themeId: ProjectThemeId;
}

export function ProjectContactForm({ section, projectName, projectSlug, themeId }: ProjectContactFormProps) {
  const formReadyAtRef = useRef(Date.now());
  const turnstileRef = useRef<LeadTurnstileHandle>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const handleTurnstileToken = useCallback((token: string | null) => setTurnstileToken(token), []);
  const [canSubmit, setCanSubmit] = useState(false);
  const [countryIso, setCountryIso] = useState(DEFAULT_COUNTRY_ISO);
  const [state, setState] = useState<SubmitState>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    formReadyAtRef.current = Date.now();
    setCanSubmit(false);
    const timer = window.setTimeout(() => setCanSubmit(true), MIN_SUBMIT_MS);
    return () => window.clearTimeout(timer);
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!canSubmit) return;
    if (isTurnstileEnabled && !turnstileToken) {
      setErrorMessage("Please complete the security check.");
      return;
    }

    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get("name") ?? "");
    const phone = String(fd.get("phone") ?? "");
    const countryCode = String(fd.get("countryCode") ?? countryIso);
    const message = String(fd.get("message") ?? "");

    setState("submitting");
    setErrorMessage(null);

    try {
      await submitProjectLead({
        name,
        phone,
        countryCode,
        message,
        projectName,
        projectSlug,
        themeId,
        source: "contact",
        formReadyAt: formReadyAtRef.current,
        honeypots: readLeadHoneypots(form),
        turnstileToken,
      });
      form.reset();
      turnstileRef.current?.reset();
      setState("success");
    } catch (err) {
      setState("error");
      turnstileRef.current?.reset();
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong. Please try again or email us.");
    }
  }

  return (
    <section id={section.id} className="project-surface border-t border-[var(--project-border)] px-5 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-xl">
        <h2 className="project-heading text-center text-[clamp(1.4rem,3vw,2rem)] font-medium uppercase tracking-[0.06em]">
          {section.title}
        </h2>
        {section.subtitle ? (
          <p className="project-body-font project-text-muted mt-3 text-center text-sm">{section.subtitle}</p>
        ) : null}

        {state === "success" ? (
          <p className="project-body-font mt-10 text-center text-sm text-[var(--project-text)]" role="status">
            Thank you — your inquiry was sent. We will be in touch shortly.
          </p>
        ) : (
          <form className="relative mt-10 space-y-5" onSubmit={handleSubmit} noValidate>
            <LeadFormHoneypots />

            <div>
              <label htmlFor="contact-name" className="project-body-font project-text-muted mb-1.5 block text-[10px] uppercase tracking-[0.16em]">
                Your name
              </label>
              <input
                id="contact-name"
                name="name"
                required
                autoComplete="name"
                maxLength={MAX_LEAD_NAME}
                disabled={state === "submitting"}
                className="project-body-font w-full border border-[var(--project-border)] bg-[var(--project-bg)] px-4 py-3 text-sm text-[var(--project-text)] outline-none focus:border-[var(--project-accent)] disabled:opacity-60"
              />
              <p className="project-body-font project-text-muted mt-1.5 text-[10px] tracking-wide">
                Maximum {MAX_LEAD_NAME} characters.
              </p>
            </div>
            <LeadPhoneField
              id="contact-phone"
              countryIso={countryIso}
              onCountryChange={setCountryIso}
              disabled={state === "submitting"}
            />
            <div>
              <label htmlFor="contact-message" className="project-body-font project-text-muted mb-1.5 block text-[10px] uppercase tracking-[0.16em]">
                Your message (optional)
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                disabled={state === "submitting"}
                className="project-body-font w-full resize-y border border-[var(--project-border)] bg-[var(--project-bg)] px-4 py-3 text-sm text-[var(--project-text)] outline-none focus:border-[var(--project-accent)] disabled:opacity-60"
              />
            </div>
            <LeadTurnstile ref={turnstileRef} action={TURNSTILE_ACTIONS.contact} onTokenChange={handleTurnstileToken} />
            <button
              type="submit"
              disabled={state === "submitting" || !canSubmit || (isTurnstileEnabled && !turnstileToken)}
              className="project-btn-primary project-body-font w-full min-h-[48px] border text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors disabled:opacity-60"
            >
              {state === "submitting" ? "Sending…" : "Send inquiry"}
            </button>
          </form>
        )}

        {state === "error" && errorMessage ? (
          <p className="project-body-font mt-4 text-center text-xs text-red-700" role="alert">
            {errorMessage}
          </p>
        ) : null}

        <div className="project-body-font mt-8 space-y-4 border-t border-[var(--project-border)] pt-8 text-center text-[11px] uppercase tracking-[0.12em] text-[var(--project-muted)]">
          <p>
            <a href={`mailto:${section.email}`} className="text-[var(--project-accent)] hover:underline">
              {section.email}
            </a>
          </p>
          <ul className="space-y-1">
            {COMPANY_CONTACT.phones.map((phone) => (
              <li key={phone}>
                <a href={`tel:${phone.replace(/\s/g, "")}`} className="hover:text-[var(--project-text)]">
                  {phone}
                </a>
              </li>
            ))}
          </ul>
          <ul className="mx-auto max-w-md space-y-3 pt-2 normal-case">
            {COMPANY_CONTACT.locations.map((loc) => (
              <li key={loc.label}>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em]">{loc.label}</p>
                <p className="mt-1 text-[11px] leading-relaxed tracking-[0.04em]">{loc.line}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
