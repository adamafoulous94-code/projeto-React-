import type { ImageSourcePropType } from 'react-native';

import type { Language } from '../i18n';

type Localized = Record<Language, string>;

export type Ingredient = {
  id: string;
  name: Localized;
  unit: 'g' | 'ml';
  packSize: number;
  priceCents: number;
};
export type Recipe = {
  id: string;
  name: Localized;
  minutes: number;
  image: ImageSourcePropType;
  ingredients: { id: string; quantity: number }[];
  steps: Localized[];
};

// Preços de exemplo, por embalagem. Não vêm de nenhum supermercado.
export const PRICE_DATE = new Date(2026, 11, 10);
export const ingredients: Ingredient[] = [
  {
    id: 'chicken',
    name: { pt: 'Peito de frango', en: 'Chicken breast' },
    unit: 'g',
    packSize: 500,
    priceCents: 549,
  },
  { id: 'rice', name: { pt: 'Arroz', en: 'Rice' }, unit: 'g', packSize: 1000, priceCents: 217 },
  {
    id: 'broccoli',
    name: { pt: 'Brócolos', en: 'Broccoli' },
    unit: 'g',
    packSize: 500,
    priceCents: 249,
  },
  {
    id: 'tomato',
    name: { pt: 'Tomate', en: 'Tomatoes' },
    unit: 'g',
    packSize: 500,
    priceCents: 219,
  },
  {
    id: 'oil',
    name: { pt: 'Azeite', en: 'Olive oil' },
    unit: 'ml',
    packSize: 500,
    priceCents: 749,
  },
  { id: 'pasta', name: { pt: 'Massa', en: 'Pasta' }, unit: 'g', packSize: 500, priceCents: 149 },
  {
    id: 'chickpeas',
    name: { pt: 'Grão-de-bico cozido', en: 'Cooked chickpeas' },
    unit: 'g',
    packSize: 400,
    priceCents: 149,
  },
  {
    id: 'courgette',
    name: { pt: 'Curgete', en: 'Courgette' },
    unit: 'g',
    packSize: 500,
    priceCents: 299,
  },
];

export const recipes: Recipe[] = [
  {
    id: 'chicken-rice',
    name: { pt: 'Frango com arroz', en: 'Chicken with rice' },
    minutes: 25,
    image: require('../../assets/food/chicken.jpg'),
    ingredients: [
      { id: 'chicken', quantity: 150 },
      { id: 'rice', quantity: 75 },
      { id: 'broccoli', quantity: 100 },
      { id: 'tomato', quantity: 75 },
      { id: 'oil', quantity: 10 },
    ],
    steps: [
      {
        pt: 'Coze o arroz em água, seguindo o tempo indicado na embalagem.',
        en: 'Cook the rice in water, following the time on the package.',
      },
      {
        pt: 'Corta os brócolos e coze-os até ficarem tenros. Lava e corta o tomate.',
        en: 'Cut and cook the broccoli until tender. Wash and chop the tomatoes.',
      },
      {
        pt: 'Cozinha o frango numa frigideira com o azeite até estar completamente cozinhado no interior. Serve com o arroz e os legumes.',
        en: 'Cook the chicken in a pan with the olive oil until fully cooked through. Serve with the rice and vegetables.',
      },
    ],
  },
  {
    id: 'vegetable-pasta',
    name: { pt: 'Massa com legumes', en: 'Vegetable pasta' },
    minutes: 20,
    image: require('../../assets/food/pasta.jpg'),
    ingredients: [
      { id: 'pasta', quantity: 100 },
      { id: 'chickpeas', quantity: 60 },
      { id: 'tomato', quantity: 100 },
      { id: 'courgette', quantity: 100 },
      { id: 'oil', quantity: 10 },
    ],
    steps: [
      {
        pt: 'Coze a massa de acordo com as instruções da embalagem.',
        en: 'Cook the pasta according to the package instructions.',
      },
      {
        pt: 'Lava e corta a curgete e o tomate. Salteia-os numa frigideira com o azeite.',
        en: 'Wash and chop the courgette and tomatoes. Sauté in a pan with the olive oil.',
      },
      {
        pt: 'Junta o grão-de-bico cozido, aquece bem e envolve a massa escorrida.',
        en: 'Add the cooked chickpeas, heat through, then fold in the drained pasta.',
      },
    ],
  },
  {
    id: 'chickpea-rice',
    name: { pt: 'Arroz de grão e curgete', en: 'Chickpea & courgette rice' },
    minutes: 25,
    image: require('../../assets/food/chickpeas.jpg'),
    ingredients: [
      { id: 'chickpeas', quantity: 150 },
      { id: 'rice', quantity: 75 },
      { id: 'courgette', quantity: 100 },
      { id: 'tomato', quantity: 100 },
      { id: 'oil', quantity: 10 },
    ],
    steps: [
      {
        pt: 'Lava e corta os legumes. Salteia a curgete e o tomate no azeite.',
        en: 'Wash and chop the vegetables. Sauté the courgette and tomatoes in olive oil.',
      },
      {
        pt: 'Adiciona o arroz e água suficiente para a cozedura, seguindo as instruções da embalagem.',
        en: 'Add the rice and enough water to cook it, following the package instructions.',
      },
      {
        pt: 'Junta o grão-de-bico já cozido nos minutos finais e deixa aquecer antes de servir.',
        en: 'Add the cooked chickpeas in the final minutes and heat through before serving.',
      },
    ],
  },
  {
    id: 'vegetable-soup',
    name: { pt: 'Sopa de legumes e grão', en: 'Vegetable & chickpea soup' },
    minutes: 30,
    image: require('../../assets/food/soup.jpg'),
    ingredients: [
      { id: 'chickpeas', quantity: 100 },
      { id: 'broccoli', quantity: 150 },
      { id: 'courgette', quantity: 150 },
      { id: 'oil', quantity: 10 },
      { id: 'rice', quantity: 50 },
    ],
    steps: [
      {
        pt: 'Lava e corta os brócolos e a curgete. Coloca-os numa panela com água.',
        en: 'Wash and chop the broccoli and courgette. Place in a pot with water.',
      },
      {
        pt: 'Junta o arroz e deixa cozinhar até o arroz e os legumes ficarem tenros.',
        en: 'Add the rice and simmer until the rice and vegetables are tender.',
      },
      {
        pt: 'Adiciona o grão-de-bico cozido e o azeite. Aquece bem e serve.',
        en: 'Add the cooked chickpeas and olive oil. Heat through and serve.',
      },
    ],
  },
];

// Plano fixo de exemplo, de segunda a domingo.
export const weeklyPlan = [
  { lunch: 'chicken-rice', dinner: 'vegetable-pasta' },
  { lunch: 'chickpea-rice', dinner: 'vegetable-soup' },
  { lunch: 'chicken-rice', dinner: 'vegetable-pasta' },
  { lunch: 'chickpea-rice', dinner: 'vegetable-soup' },
  { lunch: 'chicken-rice', dinner: 'vegetable-pasta' },
  { lunch: 'chickpea-rice', dinner: 'vegetable-soup' },
  { lunch: 'chicken-rice', dinner: 'vegetable-pasta' },
];

export function getIngredient(id: string) {
  const ingredient = ingredients.find((item) => item.id === id);
  if (!ingredient) throw new Error(`Ingrediente desconhecido: ${id}`);
  return ingredient;
}

export function findRecipe(id: string) {
  return recipes.find((recipe) => recipe.id === id);
}

export function getRecipe(id: string) {
  const recipe = findRecipe(id);
  if (!recipe) throw new Error(`Receita desconhecida: ${id}`);
  return recipe;
}
