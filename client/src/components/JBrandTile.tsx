/** Dark slate square mark with serif J and ™ — matches Look & Feel deck (slide 2). */
export function JBrandTile({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative flex aspect-square items-center justify-center bg-j-slate shadow-[0_12px_40px_rgba(0,0,0,0.18)] ${className}`.trim()}
      aria-hidden
    >
      <span className="font-serif text-[clamp(2.75rem,5vw,4.25rem)] font-normal leading-none tracking-tight text-white">
        J
      </span>
      <span className="absolute right-[14%] top-[14%] font-sans text-[0.5rem] font-medium leading-none tracking-normal text-white/90 sm:text-[0.5625rem]">
        ™
      </span>
    </div>
  );
}