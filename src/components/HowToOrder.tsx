import HeartDivider from "@/components/HeartDivider";
import { ORDER_STEPS } from "@/data/landing";
import { buildSelectedItemsWhatsAppUrl } from "@/lib/whatsapp";

export default function HowToOrder() {
  return (
    <section
      id="como-encomendar"
      className="bg-surface-blush py-20 text-ink-cocoa sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-gold/40 bg-surface-card px-3.5 py-1 text-xs font-semibold text-berry">
            Simples e rápido
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-ink-cocoa sm:text-4xl lg:text-[2.75rem]">
            Como funciona a encomenda
          </h2>
          <HeartDivider className="mt-4" />
          <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
            Do primeiro contato até a entrega, tudo é combinado com carinho e transparência pelo WhatsApp.
          </p>
        </div>

        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {ORDER_STEPS.map((step) => (
            <li
              key={step.number}
              className="relative flex flex-col rounded-3xl border border-gold/30 bg-surface-card p-6 shadow-card"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-gold/40 bg-surface-cream font-display text-base font-semibold text-gold">
                {step.number}
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-ink-cocoa">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {step.description}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-10 text-center">
          <a
            href={buildSelectedItemsWhatsAppUrl([])}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center rounded-full bg-berry px-7 text-sm font-semibold text-white shadow-cta transition-colors hover:bg-berry-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry focus-visible:ring-offset-2 focus-visible:ring-offset-surface-blush"
          >
            Consultar disponibilidade no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
