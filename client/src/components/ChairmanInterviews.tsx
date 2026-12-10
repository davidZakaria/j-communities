import { chairmanInterviews, chairmanWebsiteUrl } from "../config/interviews";
import { LF_TYPE } from "../config/lookFeel";
import { GrowSection } from "./GrowSection";

function InterviewCard({ interview }: { interview: (typeof chairmanInterviews)[number] }) {
  if (interview.platform === "youtube" && interview.youtubeId) {
    return (
      <article className="flex h-full min-w-0 flex-col overflow-hidden border border-j-charcoal/10 bg-j-offwhite">
        <div className="relative aspect-video w-full bg-j-charcoal">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${interview.youtubeId}`}
            title={interview.title}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <p className="flex-1 p-4 font-serif text-[14px] leading-relaxed tracking-[0.02em] text-j-charcoal sm:p-5">
          {interview.title}
        </p>
      </article>
    );
  }

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden border border-j-charcoal/10 bg-j-offwhite">
      <a
        href={interview.url}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block aspect-video overflow-hidden bg-j-charcoal/5"
      >
        <img
          src={interview.thumbnail}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute inset-0 flex items-center justify-center bg-j-black/35 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-j-offwhite">
          Watch on {interview.platform === "instagram" ? "Instagram" : "Facebook"} ↗
        </span>
      </a>
      <p className="flex-1 p-4 font-serif text-[14px] leading-relaxed tracking-[0.02em] text-j-charcoal sm:p-5">
        {interview.title}
      </p>
    </article>
  );
}

export function ChairmanInterviews() {
  return (
    <section
      id="chairman-interviews"
      className="w-full scroll-mt-4 border-t border-j-charcoal/10 bg-j-offwhite px-5 py-11 text-j-charcoal sm:px-8 sm:py-12 md:px-10 lg:px-16 lg:py-16 xl:px-20"
    >
      <GrowSection>
        <div className="mb-10 max-w-[720px]">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-jamila-lemon" aria-hidden />
            <p className={`text-jamila-blue ${LF_TYPE.projectsKicker}`}>Leadership</p>
          </div>
          <h2 className={`text-j-charcoal ${LF_TYPE.projectsTitle}`}>Chairman &amp; CEO Interviews</h2>
          <p className={`mt-4 max-w-[640px] ${LF_TYPE.projectsLead}`}>
            Conversations with Eng. Girgis Youssef on J Communities&apos; vision, projects, and the future of coastal living in Egypt.
          </p>
        </div>
      </GrowSection>

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {chairmanInterviews.map((interview) => (
          <li key={interview.id} className="min-w-0">
            <InterviewCard interview={interview} />
          </li>
        ))}
      </ul>

      <div className="mt-10 flex justify-center sm:justify-start">
        <a
          href={chairmanWebsiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] items-center border border-j-charcoal px-8 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-j-charcoal no-underline transition-colors hover:bg-j-charcoal hover:text-j-offwhite"
        >
          Visit Chairman&apos;s Website ↗
        </a>
      </div>
    </section>
  );
}