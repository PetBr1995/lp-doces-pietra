"use client";

import { useMemo, useState } from "react";
import HeartDivider from "@/components/HeartDivider";
import { useOrderSelection } from "@/components/OrderProvider";
import { CATALOG_ITEMS, CATEGORIES, type SweetCategory } from "@/data/catalog";
import { buildSelectedItemsWhatsAppUrl, buildWhatsAppUrl } from "@/lib/whatsapp";

export function SweetCardSkeleton() {
  return (
    <div aria-hidden className="animate-pulse overflow-hidden rounded-3xl border border-gold/25 bg-surface-card p-4 shadow-card">
      <div className="aspect-[4/3] w-full rounded-2xl bg-[#f5e6d8]" />
      <div className="mt-4 h-5 w-3/4 rounded-full bg-[#f5e6d8]" />
      <div className="mt-2 h-3.5 w-full rounded-full bg-[#f9efe6]" />
      <div className="mt-1.5 h-3.5 w-5/6 rounded-full bg-[#f9efe6]" />
      <div className="mt-5 flex items-center justify-between">
        <div className="h-5 w-28 rounded-full bg-[#f5e6d8]" />
        <div className="h-10 w-28 rounded-full bg-[#f5e6d8]" />
      </div>
    </div>
  );
}

export default function Favorites() {
  const [activeCategory, setActiveCategory] = useState<"Todos" | SweetCategory>("Todos");
  const [query, setQuery] = useState("");
  const { selectedItems, toggleItem } = useOrderSelection();

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return CATALOG_ITEMS.filter((item) => {
      const matchesCategory = activeCategory === "Todos" || item.category === activeCategory;
      const matchesQuery =
        !normalized ||
        item.name.toLowerCase().includes(normalized) ||
        item.description.toLowerCase().includes(normalized) ||
        item.category.toLowerCase().includes(normalized);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  const resetFilters = () => {
    setActiveCategory("Todos");
    setQuery("");
  };

  return (
    <section
      id="cardapio"
      className="relative border-t border-gold/25 bg-surface-cream py-20 text-ink-cocoa sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Cabeçalho da seção */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-gold/40 bg-surface-blush px-3.5 py-1 text-xs font-semibold tracking-wide text-berry">
            Cardápio sob encomenda
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-ink-cocoa sm:text-4xl lg:text-[2.75rem]">
            Encontre seu favorito
          </h2>
          <HeartDivider className="mt-4" />
          <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
            Selecione o que você quer levar para a mesa e envie o pedido pelo WhatsApp. Valores e sabores conforme o nosso cardápio atual.
          </p>
        </div>

        {/* Controles: Filtros em pílula + busca local */}
        <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div
            role="tablist"
            aria-label="Filtrar doces por categoria"
            className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 sm:pb-0"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-11 shrink-0 rounded-full px-5 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry focus-visible:ring-offset-2 focus-visible:ring-offset-surface-cream ${
                    isSelected
                      ? "bg-berry text-white shadow-cta"
                      : "border border-gold/35 bg-surface-card text-ink-cocoa hover:border-berry/50 hover:text-berry"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-64">
            <label htmlFor="busca-cardapio" className="sr-only">
              Buscar doce no cardápio
            </label>
            <input
              id="busca-cardapio"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar sabor ou doce..."
              className="h-11 w-full rounded-full border border-gold/40 bg-surface-card pl-4 pr-10 text-sm text-ink-cocoa placeholder:text-ink-muted/70 focus:border-berry focus:outline-none focus:ring-2 focus:ring-berry/20"
            />
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              aria-hidden
              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-muted"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* Barra de resumo quando o usuário seleciona doces */}
        <div aria-live="polite" className="mt-5">
          {selectedItems.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gold/45 bg-surface-card px-4 py-3 text-sm shadow-sm">
              <p className="text-ink-cocoa">
                <strong className="font-semibold text-berry">
                  {selectedItems.length} {selectedItems.length === 1 ? "doce selecionado" : "doces selecionados"}
                </strong>{" "}
                para o seu orçamento.
              </p>
              <a
                href={buildSelectedItemsWhatsAppUrl(selectedItems)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center rounded-full bg-berry px-5 text-xs font-semibold text-white shadow-cta transition-colors hover:bg-berry-hover"
              >
                Enviar pedido no WhatsApp →
              </a>
            </div>
          )}
        </div>

        {/* Empty State */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-dashed border-gold/55 bg-surface-card/90 px-6 py-14 text-center shadow-card">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-surface-blush text-berry">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" strokeLinecap="round" />
              </svg>
            </div>
            <h3 className="mt-4 font-display text-xl font-semibold text-ink-cocoa">
              Nenhum doce encontrado
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-ink-muted">
              Não encontramos resultados para {query ? `"${query}"` : `a categoria ${activeCategory}`}. Você pode limpar os filtros ou pedir um sabor personalizado no WhatsApp.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={resetFilters}
                className="min-h-11 rounded-full bg-berry px-6 text-sm font-semibold text-white transition-colors hover:bg-berry-hover"
              >
                Limpar filtros
              </button>
              <a
                href={buildWhatsAppUrl("Olá, Doces da Pietra! Gostaria de pedir um sabor personalizado sob encomenda.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-full border border-gold/45 bg-surface-card px-5 text-sm font-medium text-ink-cocoa hover:border-berry hover:text-berry"
              >
                Pedir sabor sob medida
              </a>
            </div>
          </div>
        ) : (
          /* Estado Sucesso: Grid de Produtos */
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => {
              const isAdded = selectedItems.includes(item.name);
              const waUrl = buildWhatsAppUrl(
                `Olá, Doces da Pietra! Gostaria de um orçamento para: ${item.name}.`,
              );

              return (
                <article
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-3xl border border-gold/30 bg-surface-card p-4 shadow-card transition-transform duration-300 hover:-translate-y-1"
                >
                  {/* Placeholder estruturado da foto do produto */}
                  <div
                    className={`relative flex aspect-[4/3] flex-col items-center justify-center rounded-2xl border border-gold/25 bg-gradient-to-br ${item.accent} p-4 text-center`}
                  >
                    {item.badge && (
                      <span className="absolute left-3 top-3 rounded-full bg-surface-cocoa px-3 py-1 text-[11px] font-semibold text-gold-light shadow-sm">
                        {item.badge}
                      </span>
                    )}
                    <span className="rounded-full bg-surface-card/85 px-3 py-1 text-[11px] font-semibold text-ink-cocoa">
                      {item.category}
                    </span>
                    <p className="mt-2 max-w-[24ch] text-xs font-medium text-ink-muted">
                      {item.photoHint}
                    </p>
                  </div>

                  {/* Informações do produto */}
                  <div className="flex flex-1 flex-col px-1 pt-4">
                    <h3 className="font-display text-lg font-semibold text-ink-cocoa sm:text-xl">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                      {item.description}
                    </p>
                    {item.options && (
                      <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={`Sabores de ${item.name}`}>
                        {item.options.map((option) => (
                          <li
                            key={option}
                            className="rounded-full border border-gold/35 bg-surface-cream px-2.5 py-1 text-[11px] font-medium text-ink-cocoa"
                          >
                            {option}
                          </li>
                        ))}
                      </ul>
                    )}
                    <div className="flex-1" />

                    <div className="mt-4 border-t border-gold/25 pt-3">
                      <ul className="space-y-1">
                        {item.prices.map((price) => (
                          <li key={price} className="font-display text-sm font-semibold text-berry">
                            {price}
                          </li>
                        ))}
                      </ul>
                      {item.note && (
                        <p className="mt-1.5 text-xs text-ink-muted">{item.note}</p>
                      )}
                    </div>

                    {/* Ações: Selecionar para orçamento + Orçar direto */}
                    <div className="mt-4 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleItem(item.name)}
                        aria-pressed={isAdded}
                        className={`min-h-11 flex-1 rounded-full px-4 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry focus-visible:ring-offset-2 ${
                          isAdded
                            ? "bg-state-success text-white"
                            : "bg-berry text-white hover:bg-berry-hover"
                        }`}
                      >
                        {isAdded ? "Adicionado ✓" : "Adicionar ao orçamento"}
                      </button>

                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Orçar ${item.name} no WhatsApp`}
                        className="inline-flex min-h-11 items-center justify-center rounded-full border border-gold/45 bg-surface-cream px-3.5 text-xs font-semibold text-ink-cocoa transition-colors hover:border-berry hover:text-berry focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry"
                      >
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
