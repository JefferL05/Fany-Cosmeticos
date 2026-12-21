// Modo vitrine (decisão de 18/12/2026): o site apresenta os produtos que
// serão comercializados, mas ainda NÃO vende. Sem botão de comprar, sem
// carrinho e sem checkout acessível enquanto SHOWCASE_MODE for true.
//
// Para reabrir as vendas (ex.: depois da retomada prevista para 05/01/2027),
// basta trocar para false — catálogo, carrinho e checkout voltam como estavam.
// Nada foi apagado: a flag só oculta/desativa o fluxo de compra na interface.
export const SHOWCASE_MODE = true;

// Rebranding para Veluna aprovado em 20/12/2026. Jefferson troca o usuário
// no app do Instagram; até lá, o link pode ficar temporariamente sem resolver.
export const INSTAGRAM_HANDLE = "@velunacosmeticos";
export const INSTAGRAM_URL = "https://www.instagram.com/velunacosmeticos";

export type ShowcaseProduct = {
  id: string;
  brand: string;
  name: string;
  size: string;
  /** Preço de referência previsto — ainda não é preço de venda. */
  referencePrice: number;
  tagline: string;
  description: string;
  /** Classe de cor já existente em globals.css (.product-visual.<color>). */
  color: "cream" | "rose" | "berry";
  /** Foto pública do produto. */
  image: string;
};

export const showcaseProducts: ShowcaseProduct[] = [
  {
    id: "boj-relief-sun",
    brand: "Beauty of Joseon",
    name: "Relief Sun: Rice + Niacinamide",
    size: "50 ml",
    referencePrice: 179,
    tagline: "O protetor solar coreano mais comentado do momento",
    description:
      "Protetor solar facial de textura leve, pensado para o uso diário e para fechar a rotina da manhã sem pesar na pele.",
    color: "cream",
    image: "https://ie.beautyofjoseon.com/cdn/shop/files/09_0805_Relief_sun_EU_UK_f73e0d53-3f10-4939-b886-734f50e4d51c.jpg?v=1787222768&width=2200",
  },
  {
    id: "cosrx-snail-96",
    brand: "COSRX",
    name: "Advanced Snail 96 Mucin Power Essence",
    size: "100 ml",
    referencePrice: 189,
    tagline: "A essência de mucina de caracol que virou clássico da beleza coreana",
    description:
      "Essência de textura gel, usada depois da limpeza e antes do hidratante, para uma rotina de hidratação em camadas.",
    color: "rose",
    image: "https://m.media-amazon.com/images/I/61q0I3BZW7L.jpg",
  },
  {
    id: "romand-juicy-tint",
    brand: "Rom&nd",
    name: "Juicy Lasting Tint",
    size: "Tint labial",
    referencePrice: 99,
    tagline: "Cor de lábio com brilho suculento, queridinho das coreanas",
    description:
      "Tint labial de acabamento brilhante e cor construível, para aquele efeito de lábio saudável sem esforço.",
    color: "berry",
    image: "https://n.nordstrommedia.com/it/e4a066d0-d16c-4033-b87d-d779e8a7e7b3.jpeg",
  },
  {
    id: "skin1004-centella-ampoule",
    brand: "SKIN1004",
    name: "Madagascar Centella Ampoule",
    size: "55 ml",
    referencePrice: 119,
    tagline: "Ampola leve de centella para a rotina de todos os dias",
    description:
      "Textura aquosa e de absorção rápida, pensada para entrar depois do tônico e antes do hidratante.",
    color: "cream",
    image: "/produtos/skin1004-centella-ampoule.svg",
  },
  {
    id: "cosrx-low-ph-cleanser",
    brand: "COSRX",
    name: "Low pH Good Morning Gel Cleanser",
    size: "150 ml",
    referencePrice: 109,
    tagline: "Limpeza em gel para começar e terminar o dia",
    description:
      "Gel de limpeza de uso diário, o primeiro passo da rotina coreana antes do tônico e da essência.",
    color: "rose",
    image: "/produtos/cosrx-low-ph-cleanser.svg",
  },
  {
    id: "boj-glow-serum",
    brand: "Beauty of Joseon",
    name: "Glow Serum: Propolis + Niacinamide",
    size: "30 ml",
    referencePrice: 179,
    tagline: "Sérum de própolis para um viço bonito e natural",
    description:
      "Sérum concentrado da mesma marca do protetor solar, para a etapa de tratamento da rotina.",
    color: "cream",
    image: "/produtos/beauty-of-joseon-glow-serum.svg",
  },
  {
    id: "anua-heartleaf-77-toner",
    brand: "Anua",
    name: "Heartleaf 77% Soothing Toner",
    size: "250 ml",
    referencePrice: 139,
    tagline: "O tônico de heartleaf que virou febre na Coreia",
    description:
      "Tônico aquoso de grande volume, usado logo depois da limpeza para preparar a pele para os próximos passos.",
    color: "rose",
    image: "/produtos/anua-heartleaf-77-toner.svg",
  },
  {
    id: "tirtir-mask-fit-red-cushion",
    brand: "TIRTIR",
    name: "Mask Fit Red Cushion",
    size: "18 g",
    referencePrice: 189,
    tagline: "A base cushion coreana de cobertura bonita e pele viçosa",
    description:
      "Base em cushion de aplicação prática. O tom será escolhido no lançamento, com ajuda para acertar a sua cor.",
    color: "berry",
    image: "/produtos/tirtir-mask-fit-red-cushion.svg",
  },
  {
    id: "anua-cleansing-oil",
    brand: "Anua",
    name: "Heartleaf Pore Control Cleansing Oil",
    size: "200 ml",
    referencePrice: 159,
    tagline: "Óleo de limpeza para tirar maquiagem e protetor sem esforço",
    description:
      "Primeiro passo da limpeza dupla à noite, antes do gel de limpeza, para uma pele limpa e confortável.",
    color: "cream",
    image: "/produtos/anua-cleansing-oil.svg",
  },
  {
    id: "cosrx-acne-patch",
    brand: "COSRX",
    name: "Acne Pimple Master Patch",
    size: "24 unidades",
    referencePrice: 39,
    tagline: "Adesivos discretos para aqueles dias de espinha inesperada",
    description:
      "Pequeno essencial para ter na nécessaire e completar a rotina de cuidados com a pele.",
    color: "rose",
    image: "/produtos/cosrx-acne-patch.svg",
  },
];

// Aba Cabelos (pedido de 20/12/2026): capilares coreanos reais conferidos
// na StyleKorean em 20/12/2026, preços previstos na mesma lógica da vitrine.
// Estrutura inspirada em páginas de produto capilar, textos originais Veluna.
export const hairProducts: ShowcaseProduct[] = [
  {
    id: "elizavecca-cer100-shampoo",
    brand: "Elizavecca",
    name: "CER-100 Collagen Coating Hair Muscle Tornado Shampoo",
    size: "500 ml",
    referencePrice: 149,
    tagline: "Shampoo coreano de colágeno para a lavagem de todos os dias",
    description:
      "Limpeza com sensação refrescante e cuidado com os fios no mesmo passo. Frasco grande, pensado para render na rotina da família.",
    color: "cream",
    image: "/produtos/elizavecca-cer100-shampoo.svg",
  },
  {
    id: "elizavecca-cer100-essence",
    brand: "Elizavecca",
    name: "CER-100 Collagen Coating Hair Muscle Essence",
    size: "150 ml",
    referencePrice: 119,
    tagline: "Essência sem enxágue para maciez e brilho depois do banho",
    description:
      "Poucas gotas no comprimento e nas pontas para deixar o fio mais alinhado e fácil de pentear, sem pesar.",
    color: "rose",
    image: "/produtos/elizavecca-cer100-essence.svg",
  },
  {
    id: "elizavecca-cer100-curl-cream",
    brand: "Elizavecca",
    name: "CER-100 Collagen Coating Hair Muscle Curl Cream",
    size: "120 ml",
    referencePrice: 99,
    tagline: "Creme para definir cachos com leveza",
    description:
      "Finalizador para quem usa o cabelo cacheado ou ondulado e quer definição com toque macio no dia a dia.",
    color: "berry",
    image: "/produtos/elizavecca-cer100-curl-cream.svg",
  },
  {
    id: "elizavecca-cer100-essence-oil",
    brand: "Elizavecca",
    name: "Hair Muscle Essence Oil",
    size: "100 ml",
    referencePrice: 109,
    tagline: "Óleo finalizador para pontas secas e frizz",
    description:
      "Óleo leve para selar as pontas depois da escova ou no cabelo seco, com brilho sem sensação oleosa.",
    color: "cream",
    image: "/produtos/elizavecca-cer100-essence-oil.svg",
  },
];

// Apresentação completa ao tocar no produto (pedido de 20/12/2026): slides
// por scroll, benefícios, rotina e FAQ. Textos originais Veluna, sem
// travessão e sem promessa de resultado. Vale para skincare e cabelos.
export type ProductPresentation = {
  seals: string[];
  audience: string;
  benefits: string[];
  routineTitle: string;
  routine: string[];
  highlights: string[];
  faq: { question: string; answer: string }[];
};

const comingSoonFaq = {
  question: "Quando chega na Veluna?",
  answer:
    "Estamos preparando a loja com calma e este produto faz parte da primeira leva. Entre para a lista de espera no Instagram @velunacosmeticos e seja avisada no lançamento.",
};

export const presentations: Record<string, ProductPresentation> = {
  "boj-relief-sun": {
    seals: ["Coreano original", "Uso diário", "Textura leve"],
    audience:
      "Para quem quer fechar a rotina da manhã com protetor solar sem sensação pesada, inclusive antes da maquiagem.",
    benefits: ["Proteção diária", "Textura leve", "Acabamento confortável", "Boa base para maquiagem"],
    routineTitle: "Como entra na rotina",
    routine: ["Limpe e hidrate a pele", "Aplique como último passo da manhã", "Espalhe por rosto e pescoço", "Reaplique ao longo do dia se ficar ao sol"],
    highlights: ["Arroz e niacinamida na fórmula", "Frasco prático de 50 ml", "Da marca coreana Beauty of Joseon"],
    faq: [
      { question: "Usa de manhã ou à noite?", answer: "De manhã, como último passo do skincare. À noite, retire com a limpeza, como faz com a maquiagem." },
      comingSoonFaq,
    ],
  },
  "cosrx-snail-96": {
    seals: ["Coreano original", "Clássico coreano", "Hidratação em camadas"],
    audience:
      "Para quem gosta de rotina em camadas e quer uma essência de textura gel entre a limpeza e o hidratante.",
    benefits: ["Hidratação em camadas", "Textura gel leve", "Pele macia ao toque", "Rende bem"],
    routineTitle: "Como entra na rotina",
    routine: ["Limpe a pele", "Aplique a essência com as mãos", "Pressione de leve até absorver", "Finalize com hidratante"],
    highlights: ["Mucina de caracol na fórmula", "100 ml de produto", "Um dos clássicos da beleza coreana"],
    faq: [
      { question: "A textura é pegajosa?", answer: "Ela tem textura de gel e forma um filme leve na pele. Com pouca quantidade, a sensação fica confortável para a maioria das pessoas." },
      comingSoonFaq,
    ],
  },
  "romand-juicy-tint": {
    seals: ["Coreano original", "Brilho suculento", "Cor construível"],
    audience:
      "Para quem quer cor nos lábios com brilho e aparência saudável, sem precisar de uma maquiagem completa.",
    benefits: ["Cor com brilho", "Aplicação fácil", "Efeito lábio saudável", "Cabe em qualquer nécessaire"],
    routineTitle: "Como usar",
    routine: ["Aplique no centro dos lábios", "Espalhe com o aplicador ou o dedo", "Repita para intensificar a cor", "Retoque quando quiser"],
    highlights: ["Acabamento brilhante", "Cor que você dosa", "Queridinho da maquiagem coreana"],
    faq: [
      { question: "O tom já está definido?", answer: "Os tons da primeira leva serão confirmados no lançamento. Na lista de espera você recebe a novidade em primeira mão." },
      comingSoonFaq,
    ],
  },
  "skin1004-centella-ampoule": {
    seals: ["Coreano original", "Textura aquosa", "Absorção rápida"],
    audience:
      "Para quem quer um passo leve de cuidado diário, que entra na rotina sem pesar e combina com outros produtos.",
    benefits: ["Leveza na pele", "Absorção rápida", "Rotina simples", "Combina com tudo"],
    routineTitle: "Como entra na rotina",
    routine: ["Limpe a pele", "Use o tônico se tiver", "Aplique algumas gotas da ampola", "Finalize com hidratante"],
    highlights: ["Centella de Madagascar na fórmula", "Textura aquosa de 55 ml", "Conta gotas prático"],
    faq: [
      { question: "Pode usar todo dia?", answer: "Sim, a proposta é de uso diário, de manhã e à noite. Como todo cosmético, observe como a sua pele responde." },
      comingSoonFaq,
    ],
  },
  "cosrx-low-ph-cleanser": {
    seals: ["Coreano original", "Uso diário", "Gel de limpeza"],
    audience:
      "Para quem quer o primeiro passo da rotina coreana: limpar o rosto de manhã e à noite com um gel de uso diário.",
    benefits: ["Limpeza diária", "Sensação de frescor", "Prepara para o tônico", "Frasco que rende"],
    routineTitle: "Como entra na rotina",
    routine: ["Molhe o rosto", "Massageie o gel com as mãos", "Enxágue bem", "Siga com tônico e hidratante"],
    highlights: ["150 ml de produto", "Gel de limpeza facial", "Primeiro passo da rotina coreana"],
    faq: [
      { question: "Usa de manhã e à noite?", answer: "Sim. De manhã ele acorda a pele e à noite remove o dia, depois do óleo de limpeza se você usar maquiagem ou protetor." },
      comingSoonFaq,
    ],
  },
  "boj-glow-serum": {
    seals: ["Coreano original", "Própolis e niacinamida", "Etapa de tratamento"],
    audience:
      "Para quem quer um sérum concentrado na etapa de tratamento, buscando um viço bonito e natural no dia a dia.",
    benefits: ["Viço natural", "Textura de sérum", "Rotina de tratamento", "Mesma marca do protetor"],
    routineTitle: "Como entra na rotina",
    routine: ["Limpe a pele", "Aplique o tônico", "Use algumas gotas do sérum", "Finalize com hidratante"],
    highlights: ["Própolis e niacinamida na fórmula", "Frasco de 30 ml", "Beauty of Joseon original"],
    faq: [
      { question: "Combina com o protetor da mesma marca?", answer: "Combina. O sérum entra na etapa de tratamento e o protetor fecha a rotina da manhã." },
      comingSoonFaq,
    ],
  },
  "anua-heartleaf-77-toner": {
    seals: ["Coreano original", "Heartleaf 77%", "Frasco grande"],
    audience:
      "Para quem quer preparar a pele logo depois da limpeza, com um tônico aquoso de grande volume para uso diário.",
    benefits: ["Prepara a pele", "Textura aquosa", "Uso diário", "250 ml que rendem"],
    routineTitle: "Como entra na rotina",
    routine: ["Limpe a pele", "Aplique o tônico com as mãos ou algodão", "Pressione de leve", "Siga com essência ou sérum"],
    highlights: ["Heartleaf na fórmula", "250 ml de produto", "Febre do skincare coreano"],
    faq: [
      { question: "Tônico é obrigatório?", answer: "Não é obrigatório, mas na rotina coreana ele prepara a pele para receber melhor os próximos passos." },
      comingSoonFaq,
    ],
  },
  "tirtir-mask-fit-red-cushion": {
    seals: ["Coreano original", "Base cushion", "Pele viçosa"],
    audience:
      "Para quem quer cobertura bonita com aplicação prática, no formato cushion que a Coreia popularizou.",
    benefits: ["Cobertura bonita", "Aplicação prática", "Acabamento viçoso", "Retoque fácil"],
    routineTitle: "Como usar",
    routine: ["Prepare a pele com hidratante", "Pressione a esponja no cushion", "Aplique com batidinhas leves", "Construa a cobertura onde quiser"],
    highlights: ["Formato cushion de 18 g", "Esponja de aplicação inclusa", "O tom será escolhido no lançamento"],
    faq: [
      { question: "Como escolho meu tom?", answer: "No lançamento vamos ajudar você a acertar a cor antes de fechar o pedido, com calma e sem pressa." },
      comingSoonFaq,
    ],
  },
  "anua-cleansing-oil": {
    seals: ["Coreano original", "Limpeza dupla", "Tira maquiagem"],
    audience:
      "Para quem usa maquiagem ou protetor solar e quer o primeiro passo da limpeza dupla à noite, sem esfregar a pele.",
    benefits: ["Remove maquiagem", "Remove protetor", "Sem esfregar", "Prepara o gel de limpeza"],
    routineTitle: "Como entra na rotina",
    routine: ["Aplique o óleo na pele seca", "Massageie com calma", "Emulsione com um pouco de água", "Enxágue e siga com o gel"],
    highlights: ["Heartleaf na fórmula", "200 ml de produto", "Primeiro passo da noite"],
    faq: [
      { question: "Precisa do gel depois?", answer: "Na limpeza dupla, sim: o óleo tira maquiagem e protetor, e o gel finaliza a limpeza da pele." },
      comingSoonFaq,
    ],
  },
  "cosrx-acne-patch": {
    seals: ["Coreano original", "24 unidades", "Discreto"],
    audience:
      "Para ter na nécessaire naqueles dias de espinha inesperada, como um cuidado pontual e discreto.",
    benefits: ["Cuidado pontual", "Discreto na pele", "Fácil de usar", "Completa o pedido"],
    routineTitle: "Como usar",
    routine: ["Limpe e seque a região", "Cole o adesivo sobre a espinha", "Deixe agir por horas", "Retire e siga a rotina"],
    highlights: ["24 adesivos no pacote", "Pequeno e prático", "Essencial de nécessaire"],
    faq: [
      { question: "Pode usar com maquiagem?", answer: "Ele é discreto, mas o ideal é usar na pele limpa, de preferência à noite, para agir com calma." },
      comingSoonFaq,
    ],
  },
  "elizavecca-cer100-shampoo": {
    seals: ["Coreano original", "Uso diário", "Frasco grande"],
    audience:
      "Para quem quer uma lavagem diária com cuidado extra com os fios, em especial cabelos que pedem maciez e alinhamento.",
    benefits: ["Limpeza sem ressecar", "Maciez no toque", "Brilho natural", "Fios mais alinhados"],
    routineTitle: "Como usar",
    routine: ["Molhe bem o cabelo", "Massageie couro cabeludo e comprimento", "Enxágue com água morna", "Finalize com essência ou óleo"],
    highlights: ["Colágeno e queratina na fórmula", "Sensação refrescante", "500 ml para render"],
    faq: [
      { question: "Para quem é esse shampoo?", answer: "Para a lavagem de todos os dias, com cuidado extra com os fios. Como todo cosmético, o resultado varia de pessoa para pessoa." },
      comingSoonFaq,
    ],
  },
  "elizavecca-cer100-essence": {
    seals: ["Coreano original", "Sem enxágue", "Maciez e brilho"],
    audience:
      "Para quem quer finalizar o cabelo depois do banho com maciez e brilho, sem enxaguar e sem pesar.",
    benefits: ["Maciez imediata", "Brilho no fio", "Fácil de pentear", "Não pesa"],
    routineTitle: "Como usar",
    routine: ["Lave e tire o excesso de água", "Aplique poucas gotas no comprimento", "Concentre nas pontas", "Penteie e finalize como quiser"],
    highlights: ["Essência sem enxágue de 150 ml", "Mesma linha do shampoo", "Poucas gotas por uso"],
    faq: [
      { question: "Usa no cabelo molhado ou seco?", answer: "Dos dois jeitos. No molhado ajuda a pentear e no seco dá um toque final de maciez nas pontas." },
      comingSoonFaq,
    ],
  },
  "elizavecca-cer100-curl-cream": {
    seals: ["Coreano original", "Para cachos", "Definição leve"],
    audience:
      "Para quem usa o cabelo cacheado ou ondulado e quer definição com toque macio no dia a dia.",
    benefits: ["Definição leve", "Toque macio", "Cachos alinhados", "Uso diário"],
    routineTitle: "Como usar",
    routine: ["Lave e condicione", "Aplique o creme nos fios úmidos", "Amasse os cachos de baixo para cima", "Deixe secar naturalmente ou com difusor"],
    highlights: ["Creme finalizador de 120 ml", "Mesma linha CER-100", "Pensado para cachos e ondas"],
    faq: [
      { question: "Pesa no cabelo fino?", answer: "Use pouca quantidade e concentre no comprimento. Assim a definição vem sem pesar." },
      comingSoonFaq,
    ],
  },
  "elizavecca-cer100-essence-oil": {
    seals: ["Coreano original", "Óleo leve", "Pontas e frizz"],
    audience:
      "Para quem quer selar as pontas depois da escova ou no cabelo seco, com brilho e sem sensação oleosa.",
    benefits: ["Brilho nas pontas", "Menos frizz aparente", "Toque leve", "Finalização rápida"],
    routineTitle: "Como usar",
    routine: ["Coloque poucas gotas nas mãos", "Esfregue para aquecer", "Passe nas pontas e no comprimento", "Evite a raiz"],
    highlights: ["Óleo finalizador de 100 ml", "Mesma linha CER-100", "Poucas gotas por uso"],
    faq: [
      { question: "Deixa o cabelo oleoso?", answer: "Com poucas gotas só nas pontas, a proposta é brilho sem sensação oleosa. Comece com pouco e ajuste." },
      comingSoonFaq,
    ],
  },
};
