export default function HeartDivider({
  tone = "light",
  className = "",
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const lineClass = tone === "dark" ? "from-transparent via-gold-light/60 to-gold-light/80" : "from-transparent via-gold/50 to-gold/80";
  const lineClassRight = tone === "dark" ? "from-gold-light/80 via-gold-light/60 to-transparent" : "from-gold/80 via-gold/50 to-transparent";
  const heartClass = tone === "dark" ? "text-rose-soft" : "text-berry";

  return (
    <div aria-hidden className={`mx-auto flex items-center justify-center gap-3 ${className}`}>
      <span className={`h-px w-14 bg-gradient-to-r ${lineClass}`} />
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className={heartClass}>
        <path d="M12 21.35 10.55 20.03C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35Z" />
      </svg>
      <span className={`h-px w-14 bg-gradient-to-r ${lineClassRight}`} />
    </div>
  );
}
