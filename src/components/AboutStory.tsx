import { ABOUT_HIGHLIGHTS } from "@/data/landing";

export default function AboutStory() {
  return (
    <section
      id="sobre"
      className="relative overflow-hidden bg-surface-cocoa py-20 text-ink-on-dark sm:py-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 88% 18%, rgba(201, 146, 74, 0.16), transparent 70%)",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        {/* Placeholder estruturado para foto da confeiteira / bastidores */}
        <div className="lg:col-span-5">
          <div className="rounded-[2.25rem] border border-gold-light/35 bg-surface-cocoa-soft/90 p-4 shadow-2xl">
            <div className="flex aspect-[4/4.2] flex-col items-center justify-center rounded-[1.5rem] border border-dashed border-gold-light/40 bg-surface-cocoa-deep/60 p-6 text-center">
              <span className="rounded-full border border-gold-light/35 bg-gold/15 px-3.5 py-1 text-xs font-semibold text-gold-light">
                Bastidores & História
              </span>
              <p className="mt-4 font-display text-lg font-semibold text-ink-on-dark">
                Foto da Pietra ou produção artesanal
              </p>
              <p className="mt-2 max-w-[26ch] text-xs leading-relaxed text-ink-on-dark-muted">
                Mostrar quem prepara os doces e o capricho na finalização gera proximidade e confiança em encomendas locais.
              </p>
            </div>
          </div>
        </div>

        {/* Texto e Diferenciais */}
        <div className="lg:col-span-7">
          <span className="inline-flex items-center rounded-full border border-gold-light/35 bg-white/[0.06] px-3.5 py-1 text-xs font-semibold text-gold-light">
            Sobre a Doces da Pietra
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-ink-on-dark sm:text-4xl lg:text-[2.75rem]">
            Sabor em cada detalhe, do preparo artesanal à entrega
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-on-dark-muted sm:text-base">
            Placeholder de história: conte em poucas linhas como nasceu a Doces da Pietra, o cuidado com cada receita feita sob encomenda e o carinho em transformar comemorações em memórias doces.
          </p>

          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {ABOUT_HIGHLIGHTS.map((item, idx) => (
              <li
                key={item.title}
                className="rounded-2xl border border-gold-light/20 bg-surface-cocoa-soft/75 p-5"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gold text-xs font-bold text-surface-cocoa-deep">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-display text-base font-semibold text-ink-on-dark">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-on-dark-muted">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
