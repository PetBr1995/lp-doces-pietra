# Doces da Pietra

Landing page de uma confeitaria artesanal de Manaus (AM). O visitante escolhe os doces no cardápio e envia o pedido de orçamento pronto pelo WhatsApp.

> Landing page for a homemade bakery in Manaus, Brazil: visitors pick items from the menu and send a ready-made quote request on WhatsApp.

🌐 **Demo ao vivo / Live demo:** [https://lp-doces-pietra.netlify.app/](https://lp-doces-pietra.netlify.app/)


![Doces da Pietra Preview](lp-doces-pietra-preview.png)


## Funcionalidades

- Cardápio com categorias (Natal, bolos, sobremesas e salgados), preços e sabores
- Seleção de vários itens, que viram uma mensagem já preenchida no WhatsApp
- SEO local: metadados, Open Graph, sitemap, robots e dados estruturados `Bakery` (schema.org)
- Manifest web e cabeçalhos de cache para os arquivos de cursor

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4

## Como rodar

```bash
npm install
npm run dev
```

Abra <http://localhost:3000>.

Para definir o domínio usado nos metadados e no sitemap, use a variável `NEXT_PUBLIC_SITE_URL`.

## Organização

| Caminho | Conteúdo |
| --- | --- |
| `src/app` | Página, layout, sitemap, robots e imagem de compartilhamento |
| `src/components` | Seções e componentes da interface |
| `src/data` | Cardápio e textos da página |
| `src/lib` | Dados do negócio e montagem do link do WhatsApp |
| `docs/knowledge` | Design system |
