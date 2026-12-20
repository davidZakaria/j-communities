const J_MARK_SRC = "/assets/brand/j-mark-white.webp";

/** Dark slate square with brand J mark and ™ — matches Look & Feel deck (slide 2). */
export function JBrandTile({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <div className="relative flex aspect-square w-full items-center justify-center bg-j-slate shadow-[0_12px_40px_rgba(0,0,0,0.18)]">
        <img
          src={J_MARK_SRC}
          alt=""
          aria-hidden
          width={288}
          height={288}
          className="h-[64%] w-[64%] object-contain object-center"
          decoding="async"
        />
        <span className="absolute left-full top-0 ml-1 font-sans text-[0.5rem] font-medium leading-none tracking-normal text-j-slate sm:text-[0.5625rem]">
          ™
        </span>
      </div>
    </div>
  );
}