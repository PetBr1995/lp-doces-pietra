import Image from "next/image";

export default function Logo({
  className = "h-12 w-12",
  decorative = false,
  priority = false,
}: {
  className?: string;
  decorative?: boolean;
  priority?: boolean;
}) {
  return (
    <span
      className={`relative inline-block overflow-hidden rounded-full bg-surface-cream ring-2 ring-gold/80 shadow-gold ${className}`}
    >
      <Image
        src="/logo-doces-da-pietra.jpg"
        alt={decorative ? "" : "Doces da Pietra — Sabor em cada detalhe!"}
        aria-hidden={decorative || undefined}
        fill
        sizes="(min-width: 1024px) 180px, 128px"
        priority={priority}
        className="object-cover"
      />
    </span>
  );
}
