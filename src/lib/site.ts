// Dados centrais do negócio: usados em metadados, sitemap, Open Graph e dados estruturados (Google).
export const site = {
  name: "Doces da Pietra",
  slogan: "Sabor em cada detalhe!",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.docesdapietra.com.br", // PREENCHER: domínio final
  title: "Doces da Pietra | Bolos caseiros, pudim, empadão e Natal em Manaus",
  description:
    "Delícias caseiras feitas com amor em Manaus - AM: bolos caseiros a partir de R$ 35, pudim, empadão de frango, panetone trufado e rabanadas. Encomende pelo WhatsApp!",
  keywords: [
    "doces da pietra",
    "bolos caseiros manaus",
    "pudim manaus",
    "empadão de frango manaus",
    "panetone trufado manaus",
    "rabanadas manaus",
    "encomenda de doces manaus",
    "confeitaria artesanal amazonas",
  ],
  locale: "pt_BR",
  themeColor: "#fff7ef",
  phone: "+55 92 98151-9333",
  instagram: "https://www.instagram.com/pietra.edelicias",
  instagramHandle: "@pietra.edelicias",
  address: {
    city: "Manaus",
    state: "AM",
    country: "BR",
  },
} as const;
