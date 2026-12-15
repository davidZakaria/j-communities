import { chairmanInterviews } from "../config/interviews";
import { LF_TYPE } from "../config/lookFeel";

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

export function InterviewsRow() {
  return (
    <div className="mt-14 border-t border-j-charcoal/10 pt-12">
      <h3 className={`mb-8 text-j-charcoal ${LF_TYPE.projectsTitle}`}>Interviews</h3>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {chairmanInterviews.map((interview) => (
          <li key={interview.id} className="min-w-0">
            <InterviewCard interview={interview} />
          </li>
        ))}
      </ul>
    </div>
  );
}