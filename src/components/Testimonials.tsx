import HeartDivider from "@/components/HeartDivider";
import { TESTIMONIALS } from "@/data/landing";

export default function Testimonials() {
  return (
    <section
      id="avaliacoes"
      className="bg-surface-cream py-20 text-ink-cocoa sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-gold/40 bg-surface-blush px-3.5 py-1 text-xs font-semibold text-berry">
            Quem já encomendou
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-ink-cocoa sm:text-4xl lg:text-[2.75rem]">
            Festas que ficaram ainda mais doces
          </h2>
          <HeartDivider className="mt-4" />
          <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
            Espaço pronto para depoimentos reais de clientes (WhatsApp, Instagram ou Google) e fotos de mesas entregues.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between rounded-3xl border border-gold/30 bg-surface-card p-6 shadow-card"
            >
              <div>
                <div className="flex gap-1 text-gold" aria-label="Avaliação 5 de 5 estrelas">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                      <path d="M12 2.5 14.9 8.4l6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.5Z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-ink-cocoa/90">
                  “{item.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-6 border-t border-gold/25 pt-4">
                <p className="font-display text-sm font-semibold text-ink-cocoa">{item.author}</p>
                <p className="text-xs text-ink-muted">{item.occasion}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
