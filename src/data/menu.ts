export type CategoryId =
  | 'pratos-tradicionais'
  | 'especial-da-casa'
  | 'especiais-da-semana'
  | 'cervejas'
  | 'refrigerantes'
  | 'aguas-e-sucos';

export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  badge?: string;
  days?: string;
}

export interface DrinkItem {
  id: string;
  name: string;
  detail?: string;
  price: number;
}

export interface MenuCategory {
  id: CategoryId;
  label: string;
  type: 'dishes' | 'drinks';
  sectionTitle: string;
  description: string;
  image: string;
  items: Dish[] | DrinkItem[];
}

const restaurant = {
  name: 'LM Bar Lanchonete',
  slogan: 'Junte-se a nós nesse novo sabor.',
  demoNotice: 'Versão demonstrativa do cardápio — valores e itens sujeitos a alteração.',
  thanksMessage: 'Obrigado pela preferência!',
};

const pratosTradicionais: Dish[] = [
  {
    id: 'costela',
    name: 'Costela',
    description: 'Carne cozida com batata, arroz, feijão e salada.',
    price: 25,
    image:
      'https://images.pexels.com/photos/37095600/pexels-photo-37095600.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'picadinho',
    name: 'Picadinho',
    description: 'Carne cozida com batata, arroz, feijão e salada.',
    price: 25,
    image:
      'https://images.pexels.com/photos/30766446/pexels-photo-30766446.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'bife-contrafile',
    name: 'Bife de contrafilé',
    description: 'Arroz, feijão, batata frita e salada.',
    price: 25,
    image:
      'https://images.pexels.com/photos/15661093/pexels-photo-15661093.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'file-de-frango',
    name: 'Filé de frango',
    description: 'Arroz, feijão, batata frita e salada.',
    price: 25,
    image:
      'https://images.pexels.com/photos/34487536/pexels-photo-34487536.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'calabresa',
    name: 'Calabresa',
    description: 'Arroz, feijão, batata frita e salada.',
    price: 25,
    image:
      'https://images.pexels.com/photos/5860681/pexels-photo-5860681.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'carne-assada',
    name: 'Carne assada',
    description: 'Arroz, feijão, batata frita e salada.',
    price: 25,
    image:
      'https://images.pexels.com/photos/37575747/pexels-photo-37575747.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'figado',
    name: 'Fígado',
    description: 'Fígado bovino na chapa com cebola dourada.',
    price: 25,
    image:
      'https://images.pexels.com/photos/28902895/pexels-photo-28902895.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'strogonoff',
    name: 'Strogonoff',
    description: 'Arroz e batata frita ou batata palha.',
    price: 25,
    image:
      'https://images.pexels.com/photos/29935503/pexels-photo-29935503.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

const especialDaCasa: Dish[] = [
  {
    id: 'contrafile-especial',
    name: 'Contrafilé Especial da Casa',
    description:
      'Contrafilé acompanhado de arroz, feijão, batata frita, ovo e farofa.',
    price: 25,
    badge: 'Especial da Casa',
    image:
      'https://images.pexels.com/photos/34130182/pexels-photo-34130182.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

const especiaisDaSemana: Dish[] = [
  {
    id: 'galinha-caipira',
    name: 'Galinha Caipira com Pirão',
    description: 'Galinha caipira ao molho especial da casa, com pirão.',
    price: 25,
    badge: 'Segunda-feira',
    days: 'Disponível toda segunda-feira',
    image:
      'https://images.pexels.com/photos/35156472/pexels-photo-35156472.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'rabada',
    name: 'Rabada',
    description: 'Rabada com arroz, feijão, agrião e farofa.',
    price: 25,
    badge: 'Terça-feira',
    days: 'Disponível toda terça-feira',
    image:
      'https://images.pexels.com/photos/27556981/pexels-photo-27556981.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'feijoada',
    name: 'Feijoada',
    description: 'Feijoada completa servida com os acompanhamentos da casa.',
    price: 25,
    badge: 'Quarta e Sábado',
    days: 'Disponível quarta-feira e sábado',
    image:
      'https://images.pexels.com/photos/34195321/pexels-photo-34195321.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

const cervejas: DrinkItem[] = [
  { id: 'original', name: 'Original', price: 10 },
  { id: 'skol', name: 'Skol', price: 9 },
  { id: 'brahma', name: 'Brahma', price: 9 },
];

const refrigerantes: DrinkItem[] = [
  { id: 'coca-zero', name: 'Coca-Cola Zero', detail: 'Lata', price: 4 },
  { id: 'coca-lata', name: 'Coca-Cola', detail: 'Lata', price: 4 },
  { id: 'coca-ks', name: 'Coca-Cola KS', detail: 'Lata', price: 4 },
  { id: 'coca-600', name: 'Coca-Cola', detail: '600 ml', price: 6 },
  { id: 'coca-2l', name: 'Coca-Cola', detail: '2 litros', price: 4 },
  { id: 'guarana', name: 'Guaraná', detail: 'Lata', price: 4 },
  { id: 'soda', name: 'Soda Limonada', detail: 'Lata', price: 4 },
  { id: 'fanta', name: 'Fanta Uva ou Laranja', detail: 'Lata', price: 4 },
];

const aguasSucos: DrinkItem[] = [
  { id: 'agua-cristal', name: 'Água mineral Cristal', detail: '1,5 litro', price: 5 },
  { id: 'agua-500-sg', name: 'Água mineral', detail: '500 ml, sem gás', price: 3 },
  { id: 'agua-500-cg', name: 'Água mineral', detail: '500 ml, com gás', price: 3.5 },
  { id: 'suco-su-fresh', name: 'Suco Su Fresh', detail: 'Lata', price: 5 },
];

export const categories: MenuCategory[] = [
  {
    id: 'pratos-tradicionais',
    label: 'Pratos Tradicionais',
    type: 'dishes',
    sectionTitle: 'Pratos Tradicionais',
    description: 'Comida caseira servida com capricho, como manda a tradição.',
    image: pratosTradicionais[0].image,
    items: pratosTradicionais,
  },
  {
    id: 'especial-da-casa',
    label: 'Especial da Casa',
    type: 'dishes',
    sectionTitle: 'Especial da Casa',
    description: 'O prato que conquistou a clientela e virou a cara da casa.',
    image: especialDaCasa[0].image,
    items: especialDaCasa,
  },
  {
    id: 'especiais-da-semana',
    label: 'Especiais da Semana',
    type: 'dishes',
    sectionTitle: 'Especiais da Semana',
    description: 'Sabores que aparecem em dias certos da semana. Fique de olho!',
    image: especiaisDaSemana[1].image,
    items: especiaisDaSemana,
  },
  {
    id: 'cervejas',
    label: 'Cervejas',
    type: 'drinks',
    sectionTitle: 'Cervejas',
    description: 'Sempre geladinhas para acompanhar seu prato.',
    image:
      'https://images.pexels.com/photos/15991209/pexels-photo-15991209.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    items: cervejas,
  },
  {
    id: 'refrigerantes',
    label: 'Refrigerantes',
    type: 'drinks',
    sectionTitle: 'Refrigerantes',
    description: 'Opções geladas para toda a família.',
    image:
      'https://images.pexels.com/photos/5860659/pexels-photo-5860659.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    items: refrigerantes,
  },
  {
    id: 'aguas-e-sucos',
    label: 'Águas e Sucos',
    type: 'drinks',
    sectionTitle: 'Águas e Sucos',
    description: 'Para refrescar do começo ao fim da refeição.',
    image:
      'https://images.pexels.com/photos/30900665/pexels-photo-30900665.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    items: aguasSucos,
  },
];

export const heroImage =
  'https://images.pexels.com/photos/19071470/pexels-photo-19071470.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

export const formatPrice = (value: number): string =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export default restaurant;
