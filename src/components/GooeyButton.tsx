import Link from "next/link";
import { useId } from "react";

type GooeyButtonProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
};

export default function GooeyButton({ href, children, className = "", external = false }: GooeyButtonProps) {
  const filterId = `goo-${useId().replace(/:/g, "")}`;

  const content = (
    <>
      <svg className="absolute h-0 w-0" aria-hidden>
        <filter id={filterId}>
          <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
          <feColorMatrix in="blur" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10" />
        </filter>
      </svg>
      <span aria-hidden className="absolute inset-0 flex" style={{ filter: `url(#${filterId})` }}>
        <span className="flex-1 rounded-full bg-berry transition-colors group-hover:bg-berry-hover" />
        <span className="ml-0.5 w-11 rounded-full bg-berry transition-colors group-hover:bg-berry-hover" />
      </span>
      <span className="relative flex h-11 items-center px-7 font-semibold">{children}</span>
      <span className="relative ml-0.5 grid h-11 w-11 place-items-center">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-transform group-hover:rotate-45"
          aria-hidden
        >
          <path d="M7 17 17 7M8 7h9v9" />
        </svg>
      </span>
    </>
  );

  const baseClass = `group relative inline-flex text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry focus-visible:ring-offset-2 focus-visible:ring-offset-surface-cream rounded-full ${className}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={baseClass}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={baseClass}>
      {content}
    </Link>
  );
}
