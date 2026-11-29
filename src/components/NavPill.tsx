"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { leftLinks, rightLinks, type NavItem } from "@/components/NavLink";

const allLinks = [...leftLinks, ...rightLinks];
const initialActive = allLinks.find((l) => l.active)?.href ?? allLinks[0].href;

export default function NavPill({
  logo,
  cta,
  mobile,
}: {
  logo: React.ReactNode;
  cta: React.ReactNode;
  mobile: React.ReactNode;
}) {
  const [active, setActive] = useState(initialActive);
  const [scrolled, setScrolled] = useState(false);

  // Acompanha a rolagem para atualizar a seção ativa e a elevação da barra
  useEffect(() => {
    const sections = allLinks
      .map((l) => l.href)
      .filter((h) => h.length > 1 && document.getElementById(h.slice(1)));

    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (!sections.length) return;
      const line = window.innerHeight * 0.38;
      let current = "#";
      for (const href of sections) {
        const el = document.getElementById(href.slice(1));
        if (el && el.getBoundingClientRect().top <= line) current = href;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const renderLink = (l: NavItem) => {
    const isActive = l.href === active;
    return (
      <Link
        key={l.label}
        href={l.href}
        onClick={() => setActive(l.href)}
        aria-current={isActive ? "page" : undefined}
        className={`group relative inline-flex h-9 items-center justify-center px-3.5 text-[13px] font-medium tracking-[0.02em] transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry focus-visible:rounded-md ${
          isActive
            ? "font-semibold text-berry"
            : "text-ink-cocoa/80 hover:text-berry"
        }`}
      >
        <span>{l.label}</span>
        {/* Linha dourada/framboesa delicada que expande suavemente a partir do centro */}
        <span
          aria-hidden
          className={`pointer-events-none absolute inset-x-3.5 bottom-1 h-[2px] origin-center rounded-full transition-transform duration-200 ease-out ${
            isActive
              ? "scale-x-100 bg-berry"
              : "scale-x-0 bg-gold group-hover:scale-x-100"
          }`}
        />
      </Link>
    );
  };

  return (
    <div
      className={`relative flex items-center justify-between gap-4 rounded-full px-4 py-2 transition-[background-color,box-shadow,border-color] duration-300 ease-out lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-6 lg:px-5 lg:py-2.5 ${
        scrolled
          ? "border border-gold/45 bg-surface-cream/95 shadow-[0_14px_38px_-14px_rgba(74,31,10,0.2)] ring-1 ring-inset ring-white/80 backdrop-blur-xl"
          : "border border-gold/30 bg-surface-cream/85 shadow-[0_10px_28px_-14px_rgba(74,31,10,0.12)] ring-1 ring-inset ring-white/70 backdrop-blur-lg"
      }`}
    >
      {/* Navegação Esquerda */}
      <nav aria-label="Principal" className="hidden items-center justify-end gap-1 lg:flex">
        {leftLinks.map(renderLink)}
      </nav>

      {/* Logo Central em Destaque */}
      <div className="relative z-20 flex items-center justify-center">{logo}</div>

      {/* Navegação Direita + CTA */}
      <div className="hidden items-center justify-between gap-2 lg:flex">
        <nav aria-label="Secundário" className="flex items-center gap-1">
          {rightLinks.map(renderLink)}
        </nav>
        {cta}
      </div>

      {/* Botão Menu Mobile */}
      {mobile}
    </div>
  );
}
