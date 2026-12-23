import heroPaoImg from '../assets/images/hero_pao_da_vila_1797990424292.jpg';
import paoFrancesImg from '../assets/images/bread_pao_frances_1797990423711.jpg';
import paoFrancesAltImg from '../assets/images/bread_pao_frances_alt.jpg';
import paoIntegralImg from '../assets/images/bread_pao_integral_1797990424090.jpg';
import paoMultigraosImg from '../assets/images/bread_multigraos.jpg';
import paoDeLeiteImg from '../assets/images/bread_pao_de_leite.jpg';
import paoDeQueijoImg from '../assets/images/savory_pao_de_queijo_1797990423808.jpg';
import paoDeQueijoAltImg from '../assets/images/savory_pao_queijo_alt.jpg';
import coxinhaImg from '../assets/images/savory_coxinha_1797990426819.jpg';
import coxinhaCatupiryImg from '../assets/images/savory_coxinha_catupiry.jpg';
import empadaImg from '../assets/images/savory_empada.jpg';
import boloChocolateImg from '../assets/images/sweet_chocolate_cake_1797990425959.jpg';
import boloChocolateAltImg from '../assets/images/sweet_bolo_choc_alt.jpg';
import boloMilhoImg from '../assets/images/sweet_bolo_de_milho.jpg';
import brigadeirosImg from '../assets/images/sweet_brigadeiros.jpg';

export type CategoryId = 'todos' | 'paes' | 'salgados' | 'doces' | 'ofertas';

export interface Product {
  id: string;
  name: string;
  category: Exclude<CategoryId, 'todos' | 'ofertas'>;
  price: number;
  originalPrice?: number;
  unit: string;
  description: string;
  image: string;
  featuredOffer?: boolean;
  offerTag?: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
}

/**
 * CONFIGURAÇÃO EDITÁVEL DA PADARIA
 * Altere telefone, WhatsApp, endereço, horários, taxa de entrega e redes sociais aqui.
 */
export const STORE_CONFIG = {
  name: 'Pão da Vila',
  subtitle: 'PADARIA & CAFETERIA',
  motto: 'Pão da Vila — Tradição, qualidade e carinho em cada detalhe!',
  addressLine1: 'Rua da Alegria, 123',
  addressLine2: 'Vila da Saúde',
  cityState: 'São Paulo - SP',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Rua+da+Alegria+123+Vila+da+Saude',
  // Substitua pelo número real com DDI + DDD (ex.: '5511999999999'), apenas números.
  whatsappNumber: 'CONFIGURE_SEU_WHATSAPP',
  phoneDisplay: '(XX) XXXXX-XXXX',
  deliveryFee: 6.0,
  hours: {
    weekdayOpen: 6, // Segunda a Sábado
    weekdayClose: 19,
    weekdayLabel: 'Segunda a Sábado',
    weekdayText: '6h às 19h',
    sundayOpen: 6, // Domingo
    sundayClose: 12,
    sundayLabel: 'Domingo',
    sundayText: '6h às 12h',
  },
  social: {
    instagramUrl: 'https://instagram.com/',
    facebookUrl: 'https://facebook.com/',
  },
};

export const HERO_IMAGE = heroPaoImg;
export const HIGHLIGHT_BASKET_IMAGE = paoDeQueijoImg;

export const CATEGORY_FILTERS: { id: CategoryId; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'paes', label: 'Pães' },
  { id: 'salgados', label: 'Salgados' },
  { id: 'doces', label: 'Bolos e Doces' },
  { id: 'ofertas', label: 'Ofertas' },
];

export const PRODUCTS: Product[] = [
  // NOSSOS PÃES
  {
    id: 'pao-frances',
    name: 'Pão Francês',
    category: 'paes',
    price: 0.95,
    unit: 'unidade',
    description:
      'Assado de hora em hora: casca dourada e crocante por fora, miolo macio e quentinho por dentro.',
    image: paoFrancesImg,
  },
  {
    id: 'pao-integral',
    name: 'Pão Integral',
    category: 'paes',
    price: 12.9,
    unit: 'unidade (400g)',
    description:
      'Receita leve e nutritiva com farinha integral selecionada, aveia, linhaça e sementes tostadas.',
    image: paoIntegralImg,
  },
  {
    id: 'pao-de-leite',
    name: 'Pão de Leite',
    category: 'paes',
    price: 9.5,
    unit: 'pacote c/ 6 un.',
    description:
      'Fofinho, levemente adocicado e com aroma de manteiga fresca. Perfeito para o café da manhã.',
    image: paoDeLeiteImg,
  },
  {
    id: 'pao-multigraos',
    name: 'Pão Multigrãos',
    category: 'paes',
    price: 14.5,
    unit: 'unidade (420g)',
    description:
      'Blend artesanal de 7 grãos tostados com fermentação lenta e casca aromática.',
    image: paoMultigraosImg,
  },
  {
    id: 'kit-pao-frances',
    name: 'Cesta 10 Pães',
    category: 'paes',
    price: 8.5,
    originalPrice: 9.5,
    unit: '10 unidades',
    description:
      'Dez pães franceses saídos do forno para reunir a família no café da manhã ou da tarde.',
    image: paoFrancesAltImg,
    featuredOffer: true,
    offerTag: 'Mais pedido',
  },

  // SALGADOS DELICIOSOS
  {
    id: 'pao-de-queijo',
    name: 'Pão de Queijo',
    category: 'salgados',
    price: 14.9,
    originalPrice: 18.5,
    unit: 'porção c/ 8 un.',
    description:
      'Tradicional receita mineira com queijo curado da fazenda, casquinha dourada e interior elástico.',
    image: paoDeQueijoImg,
    featuredOffer: true,
    offerTag: 'Oferta da semana',
  },
  {
    id: 'coxinha',
    name: 'Coxinha',
    category: 'salgados',
    price: 7.9,
    unit: 'unidade',
    description:
      'Massa leve e cremosa empanada na medida certa, com recheio bem temperado de frango desfiado.',
    image: coxinhaImg,
  },
  {
    id: 'empada',
    name: 'Empada',
    category: 'salgados',
    price: 8.5,
    unit: 'unidade',
    description:
      'Massa podre amanteigada que derrete na boca, recheada com frango cremoso e azeitona.',
    image: empadaImg,
  },
  {
    id: 'coxinha-catupiry',
    name: 'Coxinha c/ Requeijão',
    category: 'salgados',
    price: 9.2,
    originalPrice: 10.9,
    unit: 'unidade',
    description:
      'Nossa coxinha crocante com uma camada generosa de requeijão cremoso bem quentinho.',
    image: coxinhaCatupiryImg,
    featuredOffer: true,
    offerTag: 'Especial',
  },
  {
    id: 'mini-pao-queijo',
    name: 'Mini Pão de Queijo',
    category: 'salgados',
    price: 21.9,
    originalPrice: 25.9,
    unit: 'bandeja c/ 20 un.',
    description:
      'Ideal para lanches em família, reuniões ou receber visitas com cheirinho de pão fresco.',
    image: paoDeQueijoAltImg,
    featuredOffer: true,
    offerTag: 'Para compartilhar',
  },

  // BOLOS E DOCES
  {
    id: 'bolo-chocolate',
    name: 'Bolo de Chocolate',
    category: 'doces',
    price: 11.9,
    unit: 'fatia generosa',
    description:
      'Massa úmida de cacau 50% coberta com calda brilhante de chocolate meio amargo e granulado.',
    image: boloChocolateImg,
  },
  {
    id: 'bolo-de-milho',
    name: 'Bolo de Milho',
    category: 'doces',
    price: 24.9,
    originalPrice: 31.0,
    unit: 'bolo inteiro',
    description:
      'Fofinho, cremoso e douradinho como bolo de fazenda, feito com milho fresco e toque de manteiga.',
    image: boloMilhoImg,
    featuredOffer: true,
    offerTag: 'Oferta da semana',
  },
  {
    id: 'doces-especiais',
    name: 'Doces Especiais',
    category: 'doces',
    price: 16.0,
    unit: 'caixa c/ 4 un.',
    description:
      'Brigadeiros artesanais enrolados à mão com chocolate nobre e confeitos selecionados.',
    image: brigadeirosImg,
  },
  {
    id: 'bolo-chocolate-inteiro',
    name: 'Bolo Caseiro Choc.',
    category: 'doces',
    price: 36.9,
    originalPrice: 42.9,
    unit: 'bolo inteiro',
    description:
      'Bolo caseiro de chocolate com cobertura farta de ganache brilhante. Serve até 10 pessoas.',
    image: boloChocolateAltImg,
    featuredOffer: true,
    offerTag: 'Combo família',
  },
];

export const WEEKLY_OFFERS: Product[] = PRODUCTS.filter((p) => p.featuredOffer);

export const SAMPLE_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Mariana Souza',
    rating: 5,
    text: 'O pão francês sai sempre quentinho e crocante. Meu café da manhã não começa sem passar na Pão da Vila!',
    date: 'Cliente há 2 anos',
  },
  {
    id: 'rev-2',
    author: 'Carlos Henrique',
    rating: 5,
    text: 'O pão de queijo e o bolo de milho são imbatíveis. Atendimento carinhoso e pedido rápido pelo WhatsApp.',
    date: 'Cliente frequente',
  },
  {
    id: 'rev-3',
    author: 'Fernanda Lima',
    rating: 5,
    text: 'A empada desmancha na boca e o bolo de chocolate tem sabor caseiro de verdade. Recomendo de olhos fechados!',
    date: 'Avaliação recente',
  },
];
