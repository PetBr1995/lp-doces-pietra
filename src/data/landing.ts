export type HighlightItem = {
  title: string;
  description: string;
};

export type StepItem = {
  number: string;
  title: string;
  description: string;
};

export type TestimonialItem = {
  id: string;
  author: string;
  occasion: string;
  quote: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export const ABOUT_HIGHLIGHTS: HighlightItem[] = [
  {
    title: "Receitas caseiras",
    description:
      "Bolos, pudim, empadão e doces natalinos com aquele sabor de casa, preparados com muito carinho.",
  },
  {
    title: "Ingredientes de qualidade",
    description:
      "Cada receita é feita com ingredientes selecionados para garantir massa leve, recheio cremoso e sabor de verdade.",
  },
  {
    title: "Feito artesanalmente",
    description:
      "Produção artesanal sob encomenda, para que o seu pedido chegue fresquinho e com acabamento caprichado.",
  },
];

export const ORDER_STEPS: StepItem[] = [
  {
    number: "01",
    title: "Escolha seus favoritos",
    description:
      "Veja o cardápio, escolha o produto, o tamanho ou o sabor e adicione ao seu pedido.",
  },
  {
    number: "02",
    title: "Chame no WhatsApp",
    description:
      "Envie a lista pelo WhatsApp para confirmar valores, data de retirada ou entrega e disponibilidade.",
  },
  {
    number: "03",
    title: "Confirme com 50% de sinal",
    description:
      "O pedido é efetivado com 50% de sinal. O restante é combinado direto com a Pietra, e você recebe tudo fresquinho.",
  },
];

// Depoimentos de exemplo: substituir por avaliações reais (com permissão das clientes).
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "dep-1",
    author: "[Nome da Cliente 1]",
    occasion: "Ceia de Natal · Manaus - AM",
    quote:
      "Placeholder de depoimento real: o empadão chegou lindo, com recheio cremoso, e foi o prato mais elogiado da nossa ceia.",
  },
  {
    id: "dep-2",
    author: "[Nome da Cliente 2]",
    occasion: "Encomenda de bolos · Manaus - AM",
    quote:
      "Placeholder de depoimento real: bolo fofinho, com gosto de casa de vó. Atendimento atencioso no WhatsApp e entrega no horário combinado.",
  },
  {
    id: "dep-3",
    author: "[Nome da Cliente 3]",
    occasion: "Presente de Natal · Manaus - AM",
    quote:
      "Placeholder de depoimento real: o panetone trufado foi um sucesso! Todo mundo pediu o contato da Pietra.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Até quando posso encomendar para o Natal?",
    answer:
      "Nossa agenda de Natal está aberta até o dia 21 de dezembro. Para garantir a sua data, chame no WhatsApp e consulte a disponibilidade.",
  },
  {
    question: "Como funciona o sinal para confirmar o pedido?",
    answer:
      "Para efetivar a confirmação do pedido, solicitamos 50% de sinal. O valor restante é combinado diretamente pelo WhatsApp. No empadão de frango (R$ 90,00), por exemplo, o sinal é de R$ 45,00.",
  },
  {
    question: "Quais são os sabores do panetone trufado?",
    answer:
      "Temos os tamanhos Médio (R$ 79,90) e Grande (R$ 89,90). Os sabores especiais são Nutella, Doce de Leite, Leite Ninho e Maracujá com Chocolate, com acréscimo de R$ 7,00 em qualquer um deles.",
  },
  {
    question: "Como são vendidas as rabanadas?",
    answer:
      "Você pode pedir por unidade (R$ 6,00), 10 unidades (R$ 56,00) ou 20 unidades (R$ 110,00), todas com coberturas cremosas.",
  },
  {
    question: "Quais sabores de bolo caseiro vocês têm e quanto custam?",
    answer:
      "Temos Chocolate, Cenoura, Milho, Queijo, Bolo MMs, Bolo Festa e Formigueiro, a partir de R$ 35,00. Se quiser o bolo com cobertura, há um acréscimo de R$ 10,00.",
  },
  {
    question: "Vocês fazem entrega ou apenas retirada?",
    answer:
      "Placeholder: atendemos em Manaus - AM. Informe seu bairro no WhatsApp para combinarmos retirada ou entrega e calcularmos a taxa, se houver.",
  },
  {
    question: "Há opções para restrições alimentares ou alergênicos?",
    answer:
      "Placeholder: avise no WhatsApp se houver alergia a leite, glúten, amendoim ou castanhas para verificarmos as opções seguras disponíveis.",
  },
];
