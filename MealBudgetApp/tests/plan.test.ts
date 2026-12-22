import { getRecipe, recipes, weeklyPlan } from '../src/data/catalogue';
import {
  buildShoppingList,
  defaultPlan,
  isValidPlan,
  mealsForDay,
  parseBudget,
  recipeCostCents,
  sumCents,
} from '../src/domain/plan';

const findItem = (id: string, settings = defaultPlan) =>
  buildShoppingList(settings).find((item) => item.id === id);
const totalFor = (settings: typeof defaultPlan) => sumCents(buildShoppingList(settings));

describe('lista de compras', () => {
  test('o plano por defeito custa 72,40 €', () => {
    expect(totalFor(defaultPlan)).toBe(7240);
  });

  test('soma o mesmo ingrediente de várias receitas antes de arredondar', () => {
    expect(findItem('chickpeas')).toMatchObject({ quantity: 1980, packs: 5, totalCents: 745 });
  });

  test('cobra a garrafa inteira mesmo que só se use parte', () => {
    expect(findItem('oil')).toMatchObject({ quantity: 280, packs: 1, totalCents: 749 });
  });

  test('para uma pessoa a quantidade é metade, mas o custo não', () => {
    const onePerson = { ...defaultPlan, people: 1 };
    expect(findItem('chicken', onePerson)?.quantity).toBe(600);
    expect(totalFor(onePerson)).toBeGreaterThan(totalFor(defaultPlan) / 2);
    expect(totalFor(onePerson)).toBeLessThan(totalFor(defaultPlan));
  });

  test('só com almoços, os ingredientes do jantar saem da lista', () => {
    const lunchOnly = { ...defaultPlan, mealsPerDay: 1 as const };
    expect(findItem('pasta', lunchOnly)).toBeUndefined();
    expect(mealsForDay(1, 1).map((meal) => meal.type)).toEqual(['lunch']);
    expect(totalFor(lunchOnly)).toBeLessThan(totalFor(defaultPlan));
  });
});

test('o custo da receita só é arredondado depois de multiplicar pelas pessoas', () => {
  const recipe = getRecipe('chicken-rice');
  expect(recipeCostCents(recipe)).toBe(279);
  expect(recipeCostCents(recipe, 2)).toBe(557);
});

test('o catálogo não refere receitas nem ingredientes que não existem', () => {
  expect(weeklyPlan).toHaveLength(7);
  weeklyPlan.forEach((_, day) => expect(mealsForDay(day, 2)).toHaveLength(2));
  recipes.forEach((recipe) => expect(recipeCostCents(recipe)).toBeGreaterThan(0));
});

test.each([
  ['80', 8000],
  ['80,5', 8050],
  [' 80.50 ', 8050],
  ['0,01', 1],
  ['10000', 1000000],
])('aceita o orçamento "%s"', (input, cents) => {
  expect(parseBudget(input)).toBe(cents);
});

test.each(['', '0', '-5', '1,234', '10000,01', 'abc', '1e3'])(
  'recusa o orçamento "%s"',
  (input) => {
    expect(parseBudget(input)).toBeNull();
  },
);

test('valida as definições do plano', () => {
  expect(isValidPlan(defaultPlan)).toBe(true);
  expect(isValidPlan(null)).toBe(false);
  expect(isValidPlan({})).toBe(false);
  expect(isValidPlan({ ...defaultPlan, people: 0 })).toBe(false);
  expect(isValidPlan({ ...defaultPlan, people: 1.5 })).toBe(false);
  expect(isValidPlan({ ...defaultPlan, budgetCents: NaN })).toBe(false);
  expect(isValidPlan({ ...defaultPlan, budgetCents: 0 })).toBe(false);
  expect(isValidPlan({ ...defaultPlan, budgetCents: 1.1 })).toBe(false);
  expect(isValidPlan({ ...defaultPlan, mealsPerDay: 3 })).toBe(false);
});
