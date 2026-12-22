import {
  getIngredient,
  getRecipe,
  Ingredient,
  ingredients,
  Recipe,
  weeklyPlan,
} from '../data/catalogue';

export type MealsPerDay = 1 | 2;

export type PlanSettings = {
  budgetCents: number;
  people: number;
  mealsPerDay: MealsPerDay;
};

export type Meal = { type: 'lunch' | 'dinner'; recipe: Recipe };

export type ShoppingItem = Ingredient & {
  quantity: number;
  packs: number;
  totalCents: number;
};

export const MAX_PEOPLE = 12;
const MAX_BUDGET_CENTS = 10_000_00;

export const defaultPlan: PlanSettings = { budgetCents: 80_00, people: 2, mealsPerDay: 2 };

export function isValidPlan(value: unknown): value is PlanSettings {
  if (!value || typeof value !== 'object') return false;

  const { budgetCents, people, mealsPerDay } = value as PlanSettings;
  const validBudget =
    Number.isInteger(budgetCents) && budgetCents > 0 && budgetCents <= MAX_BUDGET_CENTS;
  const validPeople = Number.isInteger(people) && people >= 1 && people <= MAX_PEOPLE;

  return validBudget && validPeople && (mealsPerDay === 1 || mealsPerDay === 2);
}

// Converte o que o utilizador escreveu ("80", "80,5", "80.50") em cêntimos.
export function parseBudget(input: string) {
  const normalized = input.trim().replace(',', '.');
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) return null;

  const cents = Math.round(Number(normalized) * 100);
  return cents > 0 && cents <= MAX_BUDGET_CENTS ? cents : null;
}

export function mealsForDay(day: number, mealsPerDay: MealsPerDay): Meal[] {
  const { lunch, dinner } = weeklyPlan[day];
  const meals: Meal[] = [{ type: 'lunch', recipe: getRecipe(lunch) }];
  if (mealsPerDay === 2) meals.push({ type: 'dinner', recipe: getRecipe(dinner) });
  return meals;
}

export function buildShoppingList({
  people,
  mealsPerDay,
}: Pick<PlanSettings, 'people' | 'mealsPerDay'>): ShoppingItem[] {
  // Soma primeiro a semana toda e só depois arredonda, para não comprar embalagens a mais.
  const quantities = new Map<string, number>();
  weeklyPlan.forEach((_, day) => {
    for (const { recipe } of mealsForDay(day, mealsPerDay)) {
      for (const { id, quantity } of recipe.ingredients) {
        quantities.set(id, (quantities.get(id) ?? 0) + quantity * people);
      }
    }
  });

  return ingredients
    .filter((ingredient) => quantities.has(ingredient.id))
    .map((ingredient) => {
      const quantity = quantities.get(ingredient.id) ?? 0;
      const packs = Math.ceil(quantity / ingredient.packSize);
      return { ...ingredient, quantity, packs, totalCents: packs * ingredient.priceCents };
    });
}

export function sumCents(items: ShoppingItem[]) {
  return items.reduce((sum, item) => sum + item.totalCents, 0);
}

// Custo só do que a receita gasta, sem arredondar para embalagens inteiras.
export function recipeCostCents(recipe: Recipe, people = 1) {
  const costPerPerson = recipe.ingredients.reduce((sum, { id, quantity }) => {
    const { packSize, priceCents } = getIngredient(id);
    return sum + (quantity / packSize) * priceCents;
  }, 0);
  return Math.round(costPerPerson * people);
}
