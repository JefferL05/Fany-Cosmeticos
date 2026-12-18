// Modo vitrine (decisão de 18/12/2026): o site apresenta os produtos que
// serão comercializados, mas ainda NÃO vende. Sem botão de comprar, sem
// carrinho e sem checkout acessível enquanto SHOWCASE_MODE for true.
//
// Para reabrir as vendas (ex.: depois da retomada prevista para 05/01/2027),
// basta trocar para false — catálogo, carrinho e checkout voltam como estavam.
// Nada foi apagado: a flag só oculta/desativa o fluxo de compra na interface.
export const SHOWCASE_MODE = true;

// Conta ainda não criada (verificação de 18/12/2026: nenhum perfil encontrado
// em @fanycosmeticos2026; @fany.cosmeticos é de outra pessoa). Placeholder até
// Jefferson criar a conta no app e confirmar o @ definitivo.
export const INSTAGRAM_HANDLE = "@fanycosmeticos2026";
export const INSTAGRAM_URL = "https://www.instagram.com/fanycosmeticos2026";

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
    image: "https://static-sg.zacdn.com/p/beauty-of-joseon-5492-3883714-1.jpg",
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
];
