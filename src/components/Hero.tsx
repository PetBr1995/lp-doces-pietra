import Link from "next/link";
import Logo from "@/components/Logo";
import { site } from "@/lib/site";
import { buildSelectedItemsWhatsAppUrl } from "@/lib/whatsapp";

const trustHighlights = [
  { label: "Receitas caseiras", detail: "Feito artesanalmente" },
  { label: "Bolos a partir de R$ 35", detail: "7 sabores caseiros" },
  { label: "Agenda de Natal", detail: "Aberta até 21 de dezembro" },
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-surface-cream pt-32 pb-16 sm:pt-36 sm:pb-24 lg:pt-42">
      {/* Halo suave rosé e creme inspirado no fundo do logo */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: [
            "radial-gradient(ellipse 55% 45% at 88% 18%, rgba(244, 166, 184, 0.42), transparent 70%)",
            "radial-gradient(ellipse 50% 45% at 10% 85%, rgba(244, 166, 184, 0.32), transparent 70%)",
            "radial-gradient(ellipse 40% 35% at 50% 0%, rgba(231, 197, 132, 0.22), transparent 70%)",
          ].join(","),
        }}
      />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Coluna de Proposta de Valor */}
        <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
          <span className="animate-reveal inline-flex items-center gap-2 rounded-full border border-gold/45 bg-surface-card/90 px-4 py-1.5 text-xs font-semibold tracking-wide text-ink-cocoa shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-berry" />
            {site.slogan} · Sob encomenda em {site.address.city} - {site.address.state}
          </span>

          <h1 className="animate-rise mt-6 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ink-cocoa sm:text-5xl lg:text-6xl">
            Delícias caseiras feitas com amor para{" "}
            <span className="italic text-berry">adoçar o seu dia</span>
          </h1>

          <p className="animate-reveal [animation-delay:180ms] mt-5 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
            Bolos caseiros, pudim, empadão de frango e a ceia de Natal com panetone trufado e rabanadas. Tudo feito artesanalmente, com ingredientes de qualidade e sob encomenda em Manaus.
          </p>

          <div className="animate-reveal [animation-delay:280ms] mt-8 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
            <a
              href={buildSelectedItemsWhatsAppUrl([])}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-berry px-7 text-sm font-semibold text-white shadow-cta transition-all hover:bg-berry-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry focus-visible:ring-offset-2 focus-visible:ring-offset-surface-cream"
            >
              <span>Pedir orçamento no WhatsApp</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>

            <Link
              href="#cardapio"
              className="inline-flex min-h-12 items-center rounded-full border border-ink-cocoa/25 bg-surface-card/85 px-6 text-sm font-semibold text-ink-cocoa transition-colors hover:border-berry hover:text-berry focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry focus-visible:ring-offset-2 focus-visible:ring-offset-surface-cream"
            >
              Ver cardápio
            </Link>
          </div>

          <p className="animate-reveal [animation-delay:340ms] mt-3 text-xs text-ink-muted">
            Orçamento sem compromisso · Atendimento personalizado no WhatsApp
          </p>

          {/* Faixa rápida de confiança */}
          <dl className="animate-reveal [animation-delay:420ms] mt-9 grid w-full max-w-xl grid-cols-1 gap-3 border-t border-gold/30 pt-6 sm:grid-cols-3">
            {trustHighlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-gold/30 bg-surface-card/85 px-4 py-3 text-left shadow-sm"
              >
                <dt className="font-display text-sm font-semibold text-ink-cocoa">{item.label}</dt>
                <dd className="mt-0.5 text-xs text-ink-muted">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Coluna Visual: Vitrine com aro duplo dourado + selo do logo oficial */}
        <div className="animate-reveal [animation-delay:220ms] relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <div className="relative rounded-[2.25rem] border border-gold/55 bg-surface-card p-3 shadow-gold">
            <div className="relative overflow-hidden rounded-[1.75rem] border border-gold/35 bg-gradient-to-br from-surface-blush via-surface-cream to-[#f9e7d2] p-6">
              <div className="flex aspect-[4/4.3] flex-col items-center justify-center rounded-[1.25rem] border border-dashed border-gold/55 bg-surface-card/70 p-6 text-center backdrop-blur-[2px]">
                <Logo className="h-28 w-28 sm:h-32 sm:w-32" priority />
                <p className="mt-5 font-display text-lg font-semibold text-ink-cocoa">
                  Foto principal dos seus doces
                </p>
                <p className="mt-1.5 max-w-[26ch] text-xs leading-relaxed text-ink-muted">
                  Espaço reservado para sua melhor foto real (empadão de frango, panetone trufado ou uma mesa com seus bolos caseiros).
                </p>
                <span className="mt-4 rounded-full border border-gold/40 bg-surface-cream px-3.5 py-1 text-[11px] font-semibold text-ink-cocoa">
                  Recomendado: 1000 × 1100 px
                </span>
              </div>

              {/* Barra inferior da vitrine */}
              <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-gold/30 bg-surface-card/95 px-4 py-3 shadow-sm">
                <div>
                  <p className="font-display text-sm font-semibold text-ink-cocoa">
                    Bolos, Pudim, Empadão & Natal
                  </p>
                  <p className="text-xs text-ink-muted">Feitos sob encomenda, com muito amor</p>
                </div>
                <span className="shrink-0 rounded-full bg-surface-blush px-3 py-1 text-xs font-semibold text-berry">
                  Caseiro
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
