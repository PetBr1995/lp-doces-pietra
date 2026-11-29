"use client";

import { useState } from "react";
import HeartDivider from "@/components/HeartDivider";
import { FAQ_ITEMS } from "@/data/landing";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="duvidas"
      className="bg-surface-blush py-20 text-ink-cocoa sm:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <span className="inline-flex items-center rounded-full border border-gold/40 bg-surface-card px-3.5 py-1 text-xs font-semibold text-berry">
            Tire suas dúvidas
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-ink-cocoa sm:text-4xl">
            Perguntas frequentes
          </h2>
          <HeartDivider className="mt-4" />
          <p className="mt-3 text-sm text-ink-muted sm:text-base">
            Tudo o que você precisa saber sobre prazos, quantidades e entregas antes de pedir.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;

            return (
              <div
                key={item.question}
                className={`rounded-2xl border bg-surface-card shadow-sm transition-colors duration-300 ${
                  isOpen ? "border-berry/40" : "border-gold/30 hover:border-gold/55"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggle(index)}
                  className="flex w-full items-center justify-between gap-4 rounded-2xl p-5 text-left font-display text-base font-semibold text-ink-cocoa focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry"
                >
                  <span>{item.question}</span>
                  <span
                    aria-hidden
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full bg-surface-blush text-berry transition-transform duration-300 ease-out ${
                      isOpen ? "rotate-45 bg-berry text-white" : ""
                    }`}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>

                <div
                  id={panelId}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 pr-12 text-sm leading-relaxed text-ink-muted">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
