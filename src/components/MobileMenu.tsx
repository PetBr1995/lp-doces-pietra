"use client";

import { useEffect, useRef, useState } from "react";
import NavLink, { leftLinks, rightLinks } from "@/components/NavLink";
import { buildSelectedItemsWhatsAppUrl } from "@/lib/whatsapp";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        aria-expanded={open}
        aria-controls="menu-mobile"
        onClick={() => setOpen((v) => !v)}
        className="grid h-11 w-11 place-items-center rounded-full border border-gold/40 bg-surface-card text-ink-cocoa transition-colors hover:bg-surface-blush focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
          {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>

      {open && (
        <div
          aria-hidden
          onClick={close}
          className="fixed inset-0 -z-10 bg-surface-cocoa-deep/45 backdrop-blur-[2px]"
        />
      )}

      <div
        className={`absolute inset-x-0 top-full mt-2 grid transition-all duration-300 ${
          open ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <nav
            id="menu-mobile"
            aria-label="Menu principal"
            inert={!open}
            className="flex flex-col gap-1 rounded-3xl border border-gold/35 bg-surface-cream/98 p-3 shadow-2xl backdrop-blur-md"
          >
            {[...leftLinks, ...rightLinks].map((l) => (
              <NavLink key={l.label} {...l} onClick={close} />
            ))}
            <div className="mt-2 border-t border-gold/25 pt-2">
              <a
                href={buildSelectedItemsWhatsAppUrl([])}
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
                className="flex min-h-11 items-center justify-center rounded-full bg-berry px-5 text-sm font-semibold text-white shadow-cta transition-colors hover:bg-berry-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry"
              >
                Pedir orçamento no WhatsApp
              </a>
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
}
