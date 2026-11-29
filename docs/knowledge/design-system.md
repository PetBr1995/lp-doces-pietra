# Design System — Doces da Pietra

Documento vivo de referência visual e de UX para a landing page **Doces da Pietra** (*"Sabor em cada detalhe!"*).

## 1. Direção Visual
- **Personalidade**: Confeitaria Artesanal Afetiva & Boutique — aconchegante, delicada e apetitosa, inspirada diretamente no logo oficial (bolo de chocolate com morango, creme baunilha, laço rosé e aro dourado).
- **Assinaturas visuais**:
  - **Light-first**: predominância de Creme Baunilha (`#FFF7EF`) e Rosé Suave (`#FDEBF0`), com blocos estratégicos em Chocolate Profundo (`#3D1A0B`) para ritmo e sofisticação.
  - **Molduras douradas finas** (`border-gold/40` e aro duplo sutil) no logo circular e na vitrine principal.
  - **Divisores delicados** com coração central (`── ♥ ──`).
  - **Formas orgânicas**: pílulas (`rounded-full`) em filtros/CTAs e cartões suaves (`rounded-3xl`) com sombras quentes em tom cacau.

---

## 2. Tokens de Cor (`@theme inline` em `src/app/globals.css`)

| Token | Hex / Valor | Uso Principal | Contraste / Nota |
|---|---|---|---|
| `--color-surface-cream` | `#fff7ef` | Fundo principal (Hero, Cardápio, Avaliações) | Luminoso e acolhedor |
| `--color-surface-blush` | `#fdebf0` | Seções alternadas (Como Pedir, FAQ) e badges | Rosé suave |
| `--color-surface-card` | `#ffffff` | Cards sobre fundo creme/rosé | Contraste limpo |
| `--color-surface-cocoa` | `#3d1a0b` | Seções de contraste (Sobre, Orçamento) | Chocolate profundo |
| `--color-surface-cocoa-deep` | `#2b1106` | Rodapé e base escura de cartões no chocolate | Profundidade |
| `--color-ink-cocoa` | `#4a1f0a` | Texto principal sobre creme/rosé/branco | > 11:1 |
| `--color-ink-muted` | `#7a5140` | Texto secundário sobre fundo claro | > 5.5:1 |
| `--color-ink-on-dark` | `#fff8f2` | Texto principal sobre chocolate | > 13:1 |
| `--color-ink-on-dark-muted` | `rgba(255, 248, 242, 0.78)` | Texto secundário sobre chocolate | Legível |
| `--color-berry` | `#c23b5a` | CTA primário e estado ativo (Rosa Morango) | ≥ 5.0:1 c/ branco |
| `--color-berry-hover` | `#a62c49` | Hover de CTAs primários (Framboesa) | Feedback imediato |
| `--color-rose-soft` | `#f4a6b8` | Detalhes suaves, halos e acentos rosé | Referência ao laço |
| `--color-gold` | `#c9924a` | Estrelas, divisores, números e bordas | Dourado champanhe |
| `--color-gold-light` | `#e7c584` | Acentos dourados sobre fundo chocolate | Brilho quente |
| `--color-state-success` | `#1f7a4c` | Feedback positivo / item selecionado | Semântico |
| `--color-state-error` | `#c62828` | Mensagens de erro e campos inválidos | Semântico |

---

## 3. Tipografia e Escala
- **Display (`--font-display`)**: `Playfair Display` (`500`, `600`, `700`, normal e *italic*) — títulos de seção, preços em destaque e citações.
- **Corpo / UI (`--font-sans`)**: `Plus Jakarta Sans` (`400`, `500`, `600`, `700`) — parágrafos, navegação, botões, labels e formulários.

| Elemento | Mobile | Tablet / Desktop |
|---|---|---|
| `H1` (Hero) | `text-4xl` (`36px`) | `sm:text-5xl` (`48px`) / `lg:text-6xl` (`60px`) |
| `H2` (Seções) | `text-3xl` (`30px`) | `sm:text-4xl` (`36px`) / `lg:text-[2.75rem]` (`44px`) |
| `H3` (Cards) | `text-lg` (`18px`) | `sm:text-xl` (`20px`) |
| `Body` | `text-sm` (`14px`) | `sm:text-base` (`16px`), `leading-relaxed` |

---

## 4. Ritmo de Seções (Alternância Visual)
Container padrão: `mx-auto max-w-6xl px-4 sm:px-6`. Espaçamento vertical: `py-16 sm:py-24`.

1. **Hero** — Creme Baunilha (`surface-cream`) com halo Rosé
2. **Cardápio (`#cardapio`)** — Creme Baunilha (`surface-cream`) + cards brancos c/ borda dourada
3. **Sobre (`#sobre`)** — Chocolate Profundo (`surface-cocoa`)
4. **Como Encomendar (`#como-encomendar`)** — Rosé Suave (`surface-blush`)
5. **Avaliações (`#avaliacoes`)** — Creme Baunilha (`surface-cream`)
6. **Dúvidas / FAQ (`#duvidas`)** — Rosé Suave (`surface-blush`)
7. **Orçamento WhatsApp (`#encomendas`)** — Chocolate Profundo (`surface-cocoa`)
8. **Footer (`#contato`)** — Cacau Escuro (`surface-cocoa-deep`)

---

## 5. Acessibilidade e Estados de Tela
- **Header fixo legível**: fundo creme translúcido (`bg-surface-cream/92 backdrop-blur-md border-gold/30`) com texto em `ink-cocoa`, mantendo alto contraste em toda a rolagem.
- **Alvos de toque**: mínimo `44×44px` (`h-11 min-w-11`) em todos os controles mobile.
- **Foco visível**: `focus-visible:ring-2 focus-visible:ring-berry` (ou `ring-gold-light` sobre fundo chocolate).
- **4 Estados de Tela**: Loading (`SweetCardSkeleton` / `aria-busy`), Empty State (`"Limpar filtros"` / orientação no formulário), Error State (validação inline + fallback direto para WhatsApp) e Sucesso (badge `"Adicionado ✓"` / confirmação com botão para WhatsApp).
