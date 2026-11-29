export type SweetCategory = "Natal" | "Bolos" | "Sobremesas" | "Salgados";

export type SweetItem = {
  id: string;
  name: string;
  category: SweetCategory;
  description: string;
  /** Linhas de preço exibidas no card (ex.: "Médio · R$ 79,90"). */
  prices: string[];
  /** Observação curta abaixo dos preços (sinal, acréscimos, agenda). */
  note?: string;
  /** Sabores/opções exibidos como chips. */
  options?: string[];
  badge?: string;
  accent: string;
  photoHint: string;
};

export const CATEGORIES: readonly ("Todos" | SweetCategory)[] = [
  "Todos",
  "Natal",
  "Bolos",
  "Sobremesas",
  "Salgados",
] as const;

// Produtos e valores conforme as artes atuais da Doces da Pietra.
// Basta adicionar a foto real de cada item quando estiver disponível.
export const CATALOG_ITEMS: SweetItem[] = [
  {
    id: "panetone-trufado",
    name: "Panetone Trufado",
    category: "Natal",
    description:
      "Panetone trufado com sabores especiais para a ceia e para presentear. Agenda de Natal aberta até 21 de dezembro.",
    prices: ["Médio · R$ 79,90", "Grande · R$ 89,90"],
    note: "Sabores especiais: acréscimo de R$ 7,00",
    options: ["Nutella", "Doce de Leite", "Leite Ninho", "Maracujá com Chocolate"],
    badge: "Natal",
    accent: "from-[#f9e1d8] to-[#fdebf0]",
    photoHint: "Foto: panetone trufado fatiado (4:3)",
  },
  {
    id: "rabanadas",
    name: "Rabanadas",
    category: "Natal",
    description:
      "Doce tradição natalina: macias por dentro, crocantes por fora e finalizadas com coberturas cremosas.",
    prices: ["Unidade · R$ 6,00", "10 unidades · R$ 56,00", "20 unidades · R$ 110,00"],
    note: "Adoce seus melhores momentos!",
    badge: "Tradição",
    accent: "from-[#f5e3d3] to-[#fff2e6]",
    photoHint: "Foto: caixa de rabanadas com coberturas (4:3)",
  },
  {
    id: "empadao-frango",
    name: "Empadão de Frango",
    category: "Salgados",
    description:
      "Massa leve e saborosa, recheio cremoso de frango bem temperado e feito artesanalmente. Sabor caseiro, feito com muito amor.",
    prices: ["Forma de 2,5 litros · R$ 90,00"],
    note: "Sinal de 50% (R$ 45,00) para confirmar o pedido",
    badge: "Sabor caseiro",
    accent: "from-[#fce8dc] to-[#fde4ea]",
    photoHint: "Foto: empadão inteiro com fatia sendo servida (4:3)",
  },
  {
    id: "pudim",
    name: "Pudim",
    category: "Sobremesas",
    description:
      "Cremoso, saboroso e irresistível. Receita caseira, feita com ingredientes de qualidade e muito amor em cada pedaço.",
    prices: ["Forma média 20 cm × 6 cm · R$ 40,00"],
    accent: "from-[#fde7ee] to-[#fff5e8]",
    photoHint: "Foto: pudim com calda de caramelo (4:3)",
  },
  {
    id: "bolos-caseiros",
    name: "Bolos Caseiros",
    category: "Bolos",
    description:
      "Feitos com carinho para adoçar o seu dia, com ingredientes de qualidade e aquele sabor de bolo de casa.",
    prices: ["A partir de R$ 35,00"],
    note: "Com cobertura: + R$ 10,00",
    options: ["Chocolate", "Cenoura", "Milho", "Queijo", "Bolo MMs", "Bolo Festa", "Formigueiro"],
    badge: "A partir de R$ 35",
    accent: "from-[#faebd7] to-[#fde6ec]",
    photoHint: "Foto: bolo caseiro com cobertura (4:3)",
  },
];
