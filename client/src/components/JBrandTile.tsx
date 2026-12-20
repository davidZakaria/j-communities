/** Dark slate square mark with serif J and ™ — matches Look & Feel deck (slide 2). */
export function JBrandTile({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <div className="relative flex aspect-square w-full items-center justify-center bg-j-slate shadow-[0_12px_40px_rgba(0,0,0,0.18)]">
        <span className="font-serif text-[clamp(2.75rem,5vw,4.25rem)] font-normal leading-none tracking-tight text-white">
          J
        </span>
        <span className="absolute left-full top-0 ml-1 font-sans text-[0.5rem] font-medium leading-none tracking-normal text-j-slate sm:text-[0.5625rem]">
          ™
        </span>
      </div>
    </div>
  );
}