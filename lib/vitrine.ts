// Modo vitrine (decisão de 18/12/2026): o site apresenta os produtos que
// serão comercializados, mas ainda NÃO vende. Sem botão de comprar, sem
// carrinho e sem checkout acessível enquanto SHOWCASE_MODE for true.
//
// Para reabrir as vendas (ex.: depois da retomada prevista para 05/01/2027),
// basta trocar para false. Nada foi apagado: a flag só oculta o fluxo de compra.
import { showcaseNewProducts } from "./vitrine-novos.ts";

export const SHOWCASE_MODE = true;

// Rebranding para Veluna aprovado em 20/12/2026.
export const INSTAGRAM_HANDLE = "@velunacosmeticos";
export const INSTAGRAM_URL = "https://www.instagram.com/velunacosmeticos";

export type ShowcaseProduct = {
  id: string;
  brand: string;
  name: string;
  size: string;
  /** Preço de referência previsto; null quando ainda será confirmado. */
  referencePrice: number | null;
  tagline: string;
  description: string;
  color: "cream" | "rose" | "berry";
  image: string;
  category?: "cabelos";
  /** Catálogo dentro da marca, para não ficar tudo junto. */
  group?: string;
  sourceUrl?: string;
};

export const catalogGroups = [
  "Limpeza",
  "Tônicos e essências",
  "Séruns e ampolas",
  "Cremes e hidratantes",
  "Protetor solar",
  "Máscaras e pads",
  "Cabelos",
] as const;

// Catálogo reformulado em 20/12/2026 por decisão de Jefferson: só três
// marcas, Dr. Althea, Anua e Medicube. Produtos reais conferidos na
// StyleKorean nessa data, preços previstos na lógica conservadora da
// vitrine. As abas são por marca, mais a aba Cabelos com a linha capilar
// Rosemary PDRN da Medicube, conferida na StyleKorean em 21/12/2026:
// shampoo US$ 26,90, condicionador US$ 26,90, sérum capilar US$ 21,00,
// máscara US$ 31,90 e óleo US$ 23,90. Por decisão de Jefferson em
// 21/12/2026, os capilares ficam sem preço na vitrine até a confirmação
// no lançamento.
const baseShowcaseProducts: ShowcaseProduct[] = [
  {
    id: "anua-heartleaf-77-toner",
    brand: "Anua",
    name: "Heartleaf 77% Soothing Toner",
    size: "250 ml",
    referencePrice: 139,
    tagline: "O tônico de heartleaf que virou febre na Coreia",
    description: "Tônico aquoso de grande volume, usado logo depois da limpeza para preparar a pele para os próximos passos.",
    color: "rose",
    image: "/produtos/anua-heartleaf-77-toner.svg",
  },
  {
    id: "anua-cleansing-oil",
    brand: "Anua",
    name: "Heartleaf Pore Control Cleansing Oil",
    size: "200 ml",
    referencePrice: 159,
    tagline: "Óleo de limpeza para tirar maquiagem e protetor sem esforço",
    description: "Primeiro passo da limpeza dupla à noite, antes da espuma de limpeza, para uma pele limpa e confortável.",
    color: "cream",
    image: "/produtos/anua-cleansing-oil.svg",
  },
  {
    id: "anua-niacinamide-txa-serum",
    brand: "Anua",
    name: "Niacinamide 10% + TXA 4% Dark Spot Correcting Serum",
    size: "30 ml",
    referencePrice: 149,
    tagline: "Sérum de niacinamida para uma pele mais uniforme",
    description: "Sérum concentrado da etapa de tratamento, pensado para quem busca um tom de pele mais uniforme com constância.",
    color: "berry",
    image: "/produtos/anua-niacinamide-txa-serum.svg",
  },
  {
    id: "anua-heartleaf-cleansing-foam",
    brand: "Anua",
    name: "Heartleaf Quercetinol Pore Deep Cleansing Foam",
    size: "150 ml",
    referencePrice: 99,
    tagline: "Espuma de limpeza para fechar a limpeza dupla",
    description: "Segundo passo da limpeza à noite e limpeza da manhã, em espuma macia de uso diário.",
    color: "cream",
    image: "/produtos/anua-heartleaf-cleansing-foam.svg",
  },
  {
    id: "anua-heartleaf-70-cream",
    brand: "Anua",
    name: "Heartleaf 70% Intense Calming Cream",
    size: "50 ml",
    referencePrice: 169,
    tagline: "Creme de heartleaf para fechar a rotina com conforto",
    description: "Hidratante facial para o último passo do skincare, com sensação de conforto para a pele do dia a dia.",
    color: "rose",
    image: "/produtos/anua-heartleaf-70-cream.svg",
  },
  {
    id: "dr-althea-345-relief-cream",
    brand: "Dr. Althea",
    name: "345 Relief Cream",
    size: "50 ml",
    referencePrice: 175,
    tagline: "O creme coreano queridinho das peles mistas e oleosas",
    description: "Creme facial leve para hidratar sem pesar, um dos mais comentados da Dr. Althea no mundo todo.",
    color: "cream",
    image: "/produtos/dr-althea-345-relief-cream.svg",
  },
  {
    id: "dr-althea-147-barrier-cream",
    brand: "Dr. Althea",
    name: "147 Barrier Cream",
    size: "50 ml",
    referencePrice: 175,
    tagline: "Creme de barreira para peles normais a secas",
    description: "Irmão do 345, pensado para quem pede uma hidratação mais presente e sensação de pele protegida.",
    color: "rose",
    image: "/produtos/dr-althea-147-barrier-cream.svg",
  },
  {
    id: "dr-althea-345-cream-mist",
    brand: "Dr. Althea",
    name: "345 Relief Cream Mist",
    size: "100 ml",
    referencePrice: 119,
    tagline: "Bruma em creme para refrescar e hidratar ao longo do dia",
    description: "Spray leve para usar depois da limpeza, antes da maquiagem ou para retocar o conforto da pele.",
    color: "cream",
    image: "/produtos/dr-althea-345-cream-mist.svg",
  },
  {
    id: "dr-althea-cleansing-balm",
    brand: "Dr. Althea",
    name: "Pure Grinding Cleansing Balm",
    size: "50 ml",
    referencePrice: 119,
    tagline: "Balm de limpeza que derrete maquiagem e protetor",
    description: "Primeiro passo da limpeza dupla em formato balm, com aplicador giratório que dosa o produto sem bagunça.",
    color: "berry",
    image: "/produtos/dr-althea-cleansing-balm.svg",
  },
  {
    id: "dr-althea-retinol-serum",
    brand: "Dr. Althea",
    name: "0.1% Gentle Retinol Serum",
    size: "30 ml",
    referencePrice: 133,
    tagline: "Retinol suave para começar com calma",
    description: "Sérum noturno de retinol em concentração baixa, pensado para quem quer começar esse cuidado aos poucos.",
    color: "rose",
    image: "/produtos/dr-althea-retinol-serum.svg",
  },
  {
    id: "medicube-zero-pore-pad",
    brand: "Medicube",
    name: "Zero Pore Pad 2.0",
    size: "70 pads",
    referencePrice: 199,
    tagline: "Discos de cuidado diário para uma pele mais lisinha",
    description: "Pads prontos para usar depois da limpeza, um passo prático que a Coreia adora na rotina.",
    color: "cream",
    image: "/produtos/medicube-zero-pore-pad.svg",
  },
  {
    id: "medicube-collagen-night-mask",
    brand: "Medicube",
    name: "Collagen Night Wrapping Mask",
    size: "75 ml",
    referencePrice: 189,
    tagline: "A máscara noturna viral que forma um filme na pele",
    description: "Máscara para dormir: aplica à noite, ela forma um filme e sai pela manhã, um ritual coreano famoso.",
    color: "berry",
    image: "/produtos/medicube-collagen-night-mask.svg",
  },
  {
    id: "medicube-deep-vita-c-cream",
    brand: "Medicube",
    name: "Deep Vita C Capsule Cream",
    size: "55 g",
    referencePrice: 219,
    tagline: "Creme em cápsulas de vitamina C, lindo de ver e de usar",
    description: "Creme com cápsulas visíveis na fórmula, para hidratação e viço na etapa final da rotina.",
    color: "cream",
    image: "/produtos/medicube-deep-vita-c-cream.svg",
  },
  {
    id: "medicube-pdrn-pink-serum",
    brand: "Medicube",
    name: "Collagen PDRN Pink Peptide Serum",
    size: "30 ml",
    referencePrice: 199,
    tagline: "Sérum rosa de PDRN, o ingrediente do momento na Coreia",
    description: "Sérum da etapa de tratamento com a linha rosa da Medicube, para hidratação e aparência cuidada.",
    color: "rose",
    image: "/produtos/medicube-pdrn-pink-serum.svg",
  },
  {
    id: "medicube-collagen-jelly-cream",
    brand: "Medicube",
    name: "Collagen Jelly Cream",
    size: "110 ml",
    referencePrice: 179,
    tagline: "Creme em gel de colágeno em pote generoso",
    description: "Hidratante em gel para fechar a rotina, em tamanho grande para render por muito tempo.",
    color: "berry",
    image: "/produtos/medicube-collagen-jelly-cream.svg",
  },
  {
    id: "medicube-rosemary-pdrn-shampoo",
    brand: "Medicube",
    name: "Rosemary PDRN Cooling Thickening Shampoo",
    size: "400 ml",
    referencePrice: null,
    tagline: "Shampoo refrescante de alecrim para o cuidado diário do couro cabeludo",
    description: "Limpeza diária com sensação refrescante e frasco grande, o primeiro passo da linha capilar da Medicube.",
    color: "rose",
    image: "/produtos/medicube-rosemary-pdrn-shampoo.svg",
    category: "cabelos",
  },
  {
    id: "medicube-rosemary-pdrn-conditioner",
    brand: "Medicube",
    name: "Rosemary PDRN Hair & Scalp Conditioner",
    size: "250 ml",
    referencePrice: null,
    tagline: "Condicionador da mesma linha para maciez depois da lavagem",
    description: "Segundo passo da rotina capilar, para desembaraçar e deixar os fios mais macios ao toque.",
    color: "cream",
    image: "/produtos/medicube-rosemary-pdrn-conditioner.svg",
    category: "cabelos",
  },
  {
    id: "medicube-rosemary-pdrn-scalp-serum",
    brand: "Medicube",
    name: "Rosemary PDRN Scalp Serum",
    size: "20 ml",
    referencePrice: null,
    tagline: "Sérum concentrado para o cuidado do couro cabeludo",
    description: "Aplicador preciso para usar direto no couro cabeludo, como etapa de cuidado depois da lavagem.",
    color: "berry",
    image: "/produtos/medicube-rosemary-pdrn-scalp-serum.svg",
    category: "cabelos",
  },
  {
    id: "medicube-rosemary-pdrn-hair-mask",
    brand: "Medicube",
    name: "Rosemary PDRN Damage Care Hair Mask",
    size: "200 ml",
    referencePrice: null,
    tagline: "Máscara capilar para os dias de cuidado mais profundo",
    description: "Tratamento semanal para fios que pedem mais maciez e aparência cuidada depois de química ou calor.",
    color: "rose",
    image: "/produtos/medicube-rosemary-pdrn-hair-mask.svg",
    category: "cabelos",
  },
  {
    id: "medicube-rosemary-pdrn-hair-oil",
    brand: "Medicube",
    name: "Rosemary PDRN Silk Hair Oil",
    size: "100 ml",
    referencePrice: null,
    tagline: "Óleo finalizador para brilho e toque sedoso",
    description: "Finalização leve para as pontas, com brilho e sensação de fios alinhados sem pesar.",
    color: "cream",
    image: "/produtos/medicube-rosemary-pdrn-hair-oil.svg",
    category: "cabelos",
  },
];

// 20 produtos originais + 100 novos aprovados em 01/01/2027.
export const showcaseProducts: ShowcaseProduct[] = [
  ...baseShowcaseProducts,
  ...showcaseNewProducts,
];

const baseGroups: Record<string, string> = {
  "anua-heartleaf-77-toner": "Tônicos e essências",
  "anua-cleansing-oil": "Limpeza",
  "anua-niacinamide-txa-serum": "Séruns e ampolas",
  "anua-heartleaf-cleansing-foam": "Limpeza",
  "anua-heartleaf-70-cream": "Cremes e hidratantes",
  "dr-althea-345-relief-cream": "Cremes e hidratantes",
  "dr-althea-147-barrier-cream": "Cremes e hidratantes",
  "dr-althea-345-cream-mist": "Tônicos e essências",
  "dr-althea-cleansing-balm": "Limpeza",
  "dr-althea-retinol-serum": "Séruns e ampolas",
  "medicube-zero-pore-pad": "Máscaras e pads",
  "medicube-collagen-night-mask": "Máscaras e pads",
  "medicube-deep-vita-c-cream": "Cremes e hidratantes",
  "medicube-pdrn-pink-serum": "Séruns e ampolas",
  "medicube-collagen-jelly-cream": "Cremes e hidratantes",
};

export function productGroup(product: ShowcaseProduct): string {
  if (product.category === "cabelos") return "Cabelos";
  return product.group ?? baseGroups[product.id] ?? "Cremes e hidratantes";
}

export const showcaseBrands = ["Anua", "Dr. Althea", "Medicube"] as const;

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

const manualPresentations: Record<string, ProductPresentation> = {
  "anua-heartleaf-77-toner": {
    seals: ["Coreano original", "Anua", "Em breve na Veluna"],
    audience: "Para quem quer preparar a pele logo depois da limpeza, com um tônico aquoso de grande volume para uso diário.",
    benefits: ["Prepara a pele", "Textura aquosa", "Uso diário", "250 ml que rendem"],
    routineTitle: "Como entra na rotina",
    routine: ["Limpe a pele", "Aplique o tônico com as mãos ou algodão", "Pressione de leve", "Siga com essência ou sérum"],
    highlights: ["Heartleaf na fórmula", "250 ml de produto", "Febre do skincare coreano"],
    faq: [
      { question: "Tônico é obrigatório?", answer: "Não é obrigatório, mas na rotina coreana ele prepara a pele para receber melhor os próximos passos." },
      comingSoonFaq,
    ],
  },
  "anua-cleansing-oil": {
    seals: ["Coreano original", "Anua", "Em breve na Veluna"],
    audience: "Para quem usa maquiagem ou protetor solar e quer o primeiro passo da limpeza dupla à noite, sem esfregar a pele.",
    benefits: ["Remove maquiagem", "Remove protetor", "Sem esfregar", "Prepara a espuma de limpeza"],
    routineTitle: "Como entra na rotina",
    routine: ["Aplique o óleo na pele seca", "Massageie com calma", "Emulsione com um pouco de água", "Enxágue e siga com a espuma"],
    highlights: ["Heartleaf na fórmula", "200 ml de produto", "Primeiro passo da noite"],
    faq: [
      { question: "Precisa da espuma depois?", answer: "Na limpeza dupla, sim: o óleo tira maquiagem e protetor, e a espuma finaliza a limpeza da pele." },
      comingSoonFaq,
    ],
  },
  "anua-niacinamide-txa-serum": {
    seals: ["Coreano original", "Anua", "Em breve na Veluna"],
    audience: "Para quem quer um sérum de tratamento na rotina, buscando aparência mais uniforme e luminosa ao longo das semanas.",
    benefits: ["Tom mais uniforme", "Textura de sérum", "Etapa de tratamento", "Uso diário"],
    routineTitle: "Como entra na rotina",
    routine: ["Limpe a pele", "Aplique o tônico", "Use algumas gotas do sérum", "Finalize com hidratante e protetor de manhã"],
    highlights: ["Niacinamida e TXA na fórmula", "Frasco de 30 ml", "Anua original"],
    faq: [
      { question: "Usa de manhã ou à noite?", answer: "Pode entrar nos dois momentos. De manhã, finalize sempre com protetor solar." },
      comingSoonFaq,
    ],
  },
  "anua-heartleaf-cleansing-foam": {
    seals: ["Coreano original", "Anua", "Em breve na Veluna"],
    audience: "Para quem quer limpar o rosto de manhã e fechar a limpeza dupla à noite com uma espuma de uso diário.",
    benefits: ["Limpeza diária", "Espuma macia", "Fecha a limpeza dupla", "Frasco que rende"],
    routineTitle: "Como entra na rotina",
    routine: ["Molhe o rosto", "Faça espuma nas mãos", "Massageie com calma", "Enxágue e siga com o tônico"],
    highlights: ["Heartleaf na fórmula", "150 ml de produto", "Par do óleo de limpeza Anua"],
    faq: [
      { question: "Combina com o óleo da mesma marca?", answer: "Combina muito. O óleo tira maquiagem e protetor e a espuma finaliza, é a limpeza dupla completa." },
      comingSoonFaq,
    ],
  },
  "anua-heartleaf-70-cream": {
    seals: ["Coreano original", "Anua", "Em breve na Veluna"],
    audience: "Para quem quer fechar a rotina com um creme hidratante de sensação confortável, de manhã e à noite.",
    benefits: ["Hidratação diária", "Sensação de conforto", "Fecha a rotina", "Uso diário"],
    routineTitle: "Como entra na rotina",
    routine: ["Limpe e tonifique a pele", "Aplique o sérum se usar", "Espalhe o creme pelo rosto", "De manhã, finalize com protetor"],
    highlights: ["Heartleaf na fórmula", "Pote de 50 ml", "Anua original"],
    faq: [
      { question: "Usa antes do protetor?", answer: "Sim, o creme entra antes do protetor solar na rotina da manhã." },
      comingSoonFaq,
    ],
  },
  "dr-althea-345-relief-cream": {
    seals: ["Coreano original", "Dr. Althea", "Em breve na Veluna"],
    audience: "Para quem tem pele mista ou oleosa e quer hidratação leve no dia a dia, sem sensação pesada.",
    benefits: ["Hidratação leve", "Não pesa na pele", "Uso diário", "Queridinho coreano"],
    routineTitle: "Como entra na rotina",
    routine: ["Limpe a pele", "Aplique o tônico e o sérum", "Espalhe o creme pelo rosto", "De manhã, finalize com protetor"],
    highlights: ["Bisnaga prática de 50 ml", "Um dos mais avaliados da marca", "Dr. Althea original"],
    faq: [
      { question: "Serve para pele oleosa?", answer: "A proposta dele é justamente hidratar com leveza, por isso faz tanto sucesso com peles mistas e oleosas." },
      comingSoonFaq,
    ],
  },
  "dr-althea-147-barrier-cream": {
    seals: ["Coreano original", "Dr. Althea", "Em breve na Veluna"],
    audience: "Para quem tem pele normal a seca e quer um creme de hidratação mais presente para fechar a rotina.",
    benefits: ["Hidratação presente", "Sensação de proteção", "Fecha a rotina", "Uso diário"],
    routineTitle: "Como entra na rotina",
    routine: ["Limpe a pele", "Aplique o tônico e o sérum", "Espalhe o creme pelo rosto e pescoço", "De manhã, finalize com protetor"],
    highlights: ["Bisnaga prática de 50 ml", "Par do famoso 345", "Dr. Althea original"],
    faq: [
      { question: "Qual a diferença para o 345?", answer: "O 345 é mais leve, para peles mistas e oleosas. O 147 é mais presente, para peles normais a secas." },
      comingSoonFaq,
    ],
  },
  "dr-althea-345-cream-mist": {
    seals: ["Coreano original", "Dr. Althea", "Em breve na Veluna"],
    audience: "Para quem gosta de um passo rápido de hidratação em spray, em casa ou na bolsa.",
    benefits: ["Aplicação rápida", "Sensação refrescante", "Antes da maquiagem", "Cabe na bolsa"],
    routineTitle: "Como entra na rotina",
    routine: ["Feche os olhos", "Borrife a alguns centímetros do rosto", "Pressione de leve com as mãos", "Siga a rotina ou retoque quando quiser"],
    highlights: ["Spray de 100 ml", "Mesma linha do creme 345", "Dr. Althea original"],
    faq: [
      { question: "Usa por cima da maquiagem?", answer: "Pode usar para refrescar, borrifando de longe e sem esfregar, para não mover a maquiagem." },
      comingSoonFaq,
    ],
  },
  "dr-althea-cleansing-balm": {
    seals: ["Coreano original", "Dr. Althea", "Em breve na Veluna"],
    audience: "Para quem usa maquiagem ou protetor e prefere o formato balm no primeiro passo da limpeza da noite.",
    benefits: ["Derrete a maquiagem", "Remove o protetor", "Aplicador que dosa", "Sem bagunça"],
    routineTitle: "Como entra na rotina",
    routine: ["Gire para sair o produto", "Massageie na pele seca", "Emulsione com um pouco de água", "Enxágue e siga com a espuma"],
    highlights: ["Pote de 50 ml", "Aplicador giratório prático", "Dr. Althea original"],
    faq: [
      { question: "Balm ou óleo de limpeza?", answer: "Os dois fazem o mesmo papel. O balm é sólido e viaja bem na mala, o óleo é líquido e rende muito." },
      comingSoonFaq,
    ],
  },
  "dr-althea-retinol-serum": {
    seals: ["Coreano original", "Dr. Althea", "Em breve na Veluna"],
    audience: "Para quem quer incluir retinol na rotina da noite começando devagar, com concentração suave.",
    benefits: ["Concentração suave", "Uso noturno", "Começo com calma", "Etapa de tratamento"],
    routineTitle: "Como entra na rotina",
    routine: ["Limpe a pele à noite", "Seque bem o rosto", "Aplique poucas gotas", "Finalize com hidratante"],
    highlights: ["Retinol 0,1% na fórmula", "Frasco de 30 ml", "Dr. Althea original"],
    faq: [
      { question: "Posso usar todo dia?", answer: "Comece poucas noites por semana e aumente aos poucos, observando a sua pele. De manhã, protetor solar sempre." },
      comingSoonFaq,
    ],
  },
  "medicube-zero-pore-pad": {
    seals: ["Coreano original", "Medicube", "Em breve na Veluna"],
    audience: "Para quem quer um passo prático depois da limpeza, com discos prontos e sem complicação.",
    benefits: ["Prático de usar", "Pele mais lisinha", "70 discos no pote", "Rotina simples"],
    routineTitle: "Como entra na rotina",
    routine: ["Limpe a pele", "Passe o disco com calma pelo rosto", "Evite a região dos olhos", "Siga com sérum e hidratante"],
    highlights: ["Pote com 70 pads", "Um dos clássicos da Medicube", "Medicube original"],
    faq: [
      { question: "Usa de manhã ou à noite?", answer: "Pode usar nos dois momentos. Comece uma vez ao dia e observe como a sua pele responde." },
      comingSoonFaq,
    ],
  },
  "medicube-collagen-night-mask": {
    seals: ["Coreano original", "Medicube", "Em breve na Veluna"],
    audience: "Para quem quer um ritual noturno diferente, com máscara para dormir e acordar com a pele macia ao toque.",
    benefits: ["Ritual noturno", "Filme que sai de manhã", "Pele macia ao toque", "Famosa na Coreia"],
    routineTitle: "Como entra na rotina",
    routine: ["Faça sua rotina da noite", "Aplique uma camada uniforme", "Espere secar antes de deitar", "Retire pela manhã e lave o rosto"],
    highlights: ["Bisnaga de 75 ml", "A mais avaliada da marca", "Medicube original"],
    faq: [
      { question: "Usa toda noite?", answer: "A proposta é algumas noites por semana, como um cuidado extra dentro da rotina." },
      comingSoonFaq,
    ],
  },
  "medicube-deep-vita-c-cream": {
    seals: ["Coreano original", "Medicube", "Em breve na Veluna"],
    audience: "Para quem quer um creme diferente, com cápsulas de vitamina C e sensação de viço no dia a dia.",
    benefits: ["Cápsulas visíveis", "Viço na pele", "Hidratação diária", "Fecha a rotina"],
    routineTitle: "Como entra na rotina",
    routine: ["Limpe e tonifique a pele", "Aplique o sérum se usar", "Espalhe o creme estourando as cápsulas", "De manhã, finalize com protetor"],
    highlights: ["Pote de 55 g", "Vitamina C na fórmula", "Medicube original"],
    faq: [
      { question: "As cápsulas somem na pele?", answer: "Sim, elas se desfazem ao espalhar o creme, é parte da experiência do produto." },
      comingSoonFaq,
    ],
  },
  "medicube-pdrn-pink-serum": {
    seals: ["Coreano original", "Medicube", "Em breve na Veluna"],
    audience: "Para quem quer um sérum de tratamento com os ingredientes que a Coreia mais comenta agora.",
    benefits: ["Etapa de tratamento", "Textura de sérum", "Linha rosa Medicube", "Uso diário"],
    routineTitle: "Como entra na rotina",
    routine: ["Limpe a pele", "Aplique o tônico", "Use algumas gotas do sérum", "Finalize com hidratante"],
    highlights: ["PDRN e peptídeos na fórmula", "Frasco de 30 ml", "Medicube original"],
    faq: [
      { question: "Combina com outros séruns?", answer: "Combine com calma, um tratamento por vez, para a pele se acostumar e você perceber o que funciona." },
      comingSoonFaq,
    ],
  },
  "medicube-collagen-jelly-cream": {
    seals: ["Coreano original", "Medicube", "Em breve na Veluna"],
    audience: "Para quem gosta de hidratante em gel e quer um pote grande que rende na rotina de todos os dias.",
    benefits: ["Textura em gel", "Pote generoso", "Hidratação diária", "Fecha a rotina"],
    routineTitle: "Como entra na rotina",
    routine: ["Limpe e tonifique a pele", "Aplique o sérum se usar", "Espalhe o gel pelo rosto", "De manhã, finalize com protetor"],
    highlights: ["110 ml de produto", "Colágeno na fórmula", "Medicube original"],
    faq: [
      { question: "Gel combina com pele oleosa?", answer: "Textura em gel costuma agradar quem não gosta de creme pesado. Use uma camada fina e ajuste." },
      comingSoonFaq,
    ],
  },

  "medicube-rosemary-pdrn-shampoo": {
    seals: ["Coreano original", "Medicube", "Linha capilar", "Em breve na Veluna"],
    audience: "Para quem busca limpeza diária com sensação refrescante e um frasco grande que rende para a família.",
    benefits: ["Sensação refrescante", "Limpeza diária", "Frasco de 400 ml", "Alecrim e PDRN na fórmula"],
    routineTitle: "Como entra na rotina",
    routine: ["Molhe bem os cabelos", "Massageie o couro cabeludo com calma", "Deixe a espuma agir por instantes", "Enxágue e siga com o condicionador"],
    highlights: ["400 ml de produto", "Linha Rosemary PDRN", "Medicube original"],
    faq: [
      { question: "Pode usar todo dia?", answer: "A proposta é de uso diário. Ajuste a frequência ao seu tipo de cabelo e observe como os fios respondem." },
      comingSoonFaq,
    ],
  },
  "medicube-rosemary-pdrn-conditioner": {
    seals: ["Coreano original", "Medicube", "Linha capilar", "Em breve na Veluna"],
    audience: "Para quem quer maciez e desembaraço logo depois do shampoo, na mesma linha de cuidado.",
    benefits: ["Maciez ao toque", "Ajuda a desembaraçar", "Par do shampoo", "Uso diário"],
    routineTitle: "Como entra na rotina",
    routine: ["Lave com o shampoo", "Retire o excesso de água", "Aplique no comprimento e nas pontas", "Deixe agir alguns minutos e enxágue"],
    highlights: ["250 ml de produto", "Linha Rosemary PDRN", "Medicube original"],
    faq: [
      { question: "Passa na raiz?", answer: "Concentre no comprimento e nas pontas. No couro cabeludo, quem cuida é o shampoo e o sérum da linha." },
      comingSoonFaq,
    ],
  },
  "medicube-rosemary-pdrn-scalp-serum": {
    seals: ["Coreano original", "Medicube", "Linha capilar", "Em breve na Veluna"],
    audience: "Para quem quer uma etapa de cuidado direto no couro cabeludo, com aplicador preciso e sem desperdício.",
    benefits: ["Aplicador preciso", "Cuidado do couro cabeludo", "Textura leve", "Depois da lavagem"],
    routineTitle: "Como entra na rotina",
    routine: ["Lave e seque com a toalha", "Separe os cabelos em partes", "Aplique direto no couro cabeludo", "Massageie de leve com as pontas dos dedos"],
    highlights: ["Frasco de 20 ml", "Linha Rosemary PDRN", "Medicube original"],
    faq: [
      { question: "Enxágua depois?", answer: "Não, ele fica no couro cabeludo como etapa de cuidado. Siga as orientações do rótulo quando o produto chegar." },
      comingSoonFaq,
    ],
  },
  "medicube-rosemary-pdrn-hair-mask": {
    seals: ["Coreano original", "Medicube", "Linha capilar", "Em breve na Veluna"],
    audience: "Para quem faz química, usa calor com frequência ou sente os fios pedindo um cuidado semanal mais profundo.",
    benefits: ["Cuidado semanal", "Maciez intensa", "Fios mais alinhados", "Momento de ritual"],
    routineTitle: "Como entra na rotina",
    routine: ["Lave com o shampoo", "Retire o excesso de água", "Aplique a máscara no comprimento", "Deixe agir e enxágue bem"],
    highlights: ["200 ml de produto", "Linha Rosemary PDRN", "Medicube original"],
    faq: [
      { question: "Usa quantas vezes por semana?", answer: "Uma ou duas vezes por semana costuma bastar. Nos outros dias, shampoo e condicionador dão conta." },
      comingSoonFaq,
    ],
  },
  "medicube-rosemary-pdrn-hair-oil": {
    seals: ["Coreano original", "Medicube", "Linha capilar", "Em breve na Veluna"],
    audience: "Para quem quer finalizar com brilho e toque sedoso, controlando o frizz das pontas sem pesar.",
    benefits: ["Brilho nas pontas", "Toque sedoso", "Finalização leve", "Poucas gotas rendem"],
    routineTitle: "Como entra na rotina",
    routine: ["Seque ou deixe os fios úmidos", "Aqueça poucas gotas nas mãos", "Aplique do meio para as pontas", "Evite a raiz para não pesar"],
    highlights: ["100 ml de produto", "Linha Rosemary PDRN", "Medicube original"],
    faq: [
      { question: "Serve para cabelo fino?", answer: "Serve, com poucas gotas e só nas pontas. Comece com menos e ajuste ao seu cabelo." },
      comingSoonFaq,
    ],
  },
};

const groupRoutine: Record<string, { audience: string; benefits: string[]; routine: string[]; faq: string }> = {
  Limpeza: {
    audience: "Para quem quer limpar a pele com calma no começo e no fim do dia, sem esfregar o rosto.",
    benefits: ["Limpeza diária", "Prepara a rotina", "Uso com calma", "Coreano original"],
    routine: ["Molhe o rosto", "Aplique com as mãos", "Massageie de leve", "Enxágue e siga com o tônico"],
    faq: "Use de manhã e à noite. À noite, se usar maquiagem ou protetor, ele pode ser o segundo passo da limpeza dupla.",
  },
  "Tônicos e essências": {
    audience: "Para quem quer preparar a pele logo depois da limpeza, com um passo aquoso e leve.",
    benefits: ["Prepara a pele", "Textura leve", "Uso diário", "Coreano original"],
    routine: ["Limpe a pele", "Aplique com as mãos ou algodão", "Pressione de leve", "Siga com sérum e hidratante"],
    faq: "Ele entra logo depois da limpeza e antes do sérum, de manhã e à noite.",
  },
  "Séruns e ampolas": {
    audience: "Para quem quer uma etapa de tratamento concentrada dentro da rotina, com poucas gotas por vez.",
    benefits: ["Etapa de tratamento", "Poucas gotas rendem", "Uso com constância", "Coreano original"],
    routine: ["Limpe e tonifique a pele", "Aplique poucas gotas", "Espalhe sem esfregar", "Finalize com hidratante"],
    faq: "Comece uma vez ao dia e observe a sua pele. De manhã, finalize sempre com protetor solar.",
  },
  "Cremes e hidratantes": {
    audience: "Para quem quer fechar a rotina com hidratação e sensação de conforto na pele.",
    benefits: ["Hidratação diária", "Sensação de conforto", "Fecha a rotina", "Coreano original"],
    routine: ["Limpe e tonifique a pele", "Aplique o sérum se usar", "Espalhe o creme pelo rosto", "De manhã, finalize com protetor"],
    faq: "Ele entra depois do sérum. De manhã, o protetor solar vai por cima dele.",
  },
  "Protetor solar": {
    audience: "Para quem quer proteger a pele todos os dias, como último passo da rotina da manhã.",
    benefits: ["Proteção diária", "Fecha a manhã", "Antes da maquiagem", "Coreano original"],
    routine: ["Faça a rotina da manhã", "Aplique como último passo", "Espalhe por todo o rosto", "Reaplique ao longo do dia"],
    faq: "Use todos os dias pela manhã e reaplique quando ficar muito tempo ao sol.",
  },
  "Máscaras e pads": {
    audience: "Para quem quer um cuidado extra em formato prático, sem complicar a rotina da semana.",
    benefits: ["Formato prático", "Cuidado extra", "Ritual coreano", "Coreano original"],
    routine: ["Limpe a pele", "Aplique como indica a embalagem", "Aguarde o tempo de uso", "Finalize com hidratante"],
    faq: "A proposta é usar algumas vezes por semana, como cuidado extra dentro da rotina.",
  },
  Cabelos: {
    audience: "Para quem quer cuidar dos cabelos com a linha capilar coreana da Veluna.",
    benefits: ["Cuidado capilar", "Rotina simples", "Uso com calma", "Coreano original"],
    routine: ["Siga a ordem da linha", "Aplique como indica a embalagem", "Massageie de leve", "Enxágue se o rótulo pedir"],
    faq: "Siga as orientações do rótulo quando o produto chegar e ajuste à resposta dos seus fios.",
  },
};

function generatedPresentation(product: ShowcaseProduct): ProductPresentation {
  const group = product.category === "cabelos" ? "Cabelos" : product.group ?? "Cremes e hidratantes";
  const data = groupRoutine[group] ?? groupRoutine["Cremes e hidratantes"];
  return {
    seals: ["Coreano original", product.brand, group, "Em breve na Veluna"],
    audience: data.audience,
    benefits: data.benefits,
    routineTitle: "Como entra na rotina",
    routine: data.routine,
    highlights: [`${product.name} ${product.size}`, `Catálogo ${group}`, `${product.brand} original`],
    faq: [
      { question: "Como usa?", answer: data.faq },
      comingSoonFaq,
    ],
  };
}

export const presentations: Record<string, ProductPresentation> = Object.fromEntries(
  showcaseProducts.map((product) => [
    product.id,
    manualPresentations[product.id] ?? generatedPresentation(product),
  ]),
);
