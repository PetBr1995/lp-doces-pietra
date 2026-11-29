import Link from "next/link";
import Logo from "@/components/Logo";
import MobileMenu from "@/components/MobileMenu";
import NavPill from "@/components/NavPill";
import { buildSelectedItemsWhatsAppUrl } from "@/lib/whatsapp";

function Brand() {
  return (
    <Link
      href="/"
      className="group relative -my-3 flex items-center gap-3 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry focus-visible:ring-offset-2 focus-visible:ring-offset-surface-cream lg:-my-6"
    >
      {/* Medalhão duplo dourado com destaque central */}
      <span className="inline-flex rounded-full bg-surface-cream p-1 shadow-[0_10px_26px_-8px_rgba(74,31,10,0.28)] ring-1 ring-gold/60 transition-transform duration-300 ease-out group-hover:scale-[1.04]">
        <Logo className="h-14 w-14 sm:h-16 sm:w-16 lg:h-[82px] lg:w-[82px]" decorative priority />
      </span>
      <span className="flex flex-col text-left lg:hidden">
        <span className="font-display text-base font-semibold leading-tight tracking-tight text-ink-cocoa">
          Doces da Pietra
        </span>
        <span className="text-[11px] italic text-ink-muted">Sabor em cada detalhe!</span>
      </span>
      <span className="sr-only">Doces da Pietra — Início</span>
    </Link>
  );
}

function HeaderCta() {
  return (
    <a
      href={buildSelectedItemsWhatsAppUrl([])}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-gold/45 bg-surface-cocoa px-4.5 text-xs font-semibold tracking-wide text-ink-on-dark shadow-sm transition-colors duration-200 ease-out hover:border-berry hover:bg-berry focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry focus-visible:ring-offset-2 focus-visible:ring-offset-surface-cream"
    >
      <span>Orçamento</span>
      <svg
        width="13"
        height="13"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M5 12h14M13 5l7 7-7 7" />
      </svg>
    </a>
  );
}

export default function Header() {
  return (
    <header className="animate-reveal fixed inset-x-0 top-0 z-50 mx-auto w-full max-w-6xl px-4 pt-4 sm:px-6 sm:pt-5">
      <NavPill logo={<Brand />} cta={<HeaderCta />} mobile={<MobileMenu />} />
    </header>
  );
}
