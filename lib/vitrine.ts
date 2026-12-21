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
