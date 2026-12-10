import { ingredients, Language, Recipe, recipes, weeklyPlan } from '../data/catalogue';

export type PlanSettings = { budgetCents: number; people: number; mealsPerDay: 1 | 2 };
export type ShoppingItem = (typeof ingredients)[number] & { quantity: number; packs: number; totalCents: number };
export const defaultPlan: PlanSettings = { budgetCents: 8000, people: 2, mealsPerDay: 2 };

export function mealsForDay(day: number, mealsPerDay: number) {
  return weeklyPlan[day].slice(0, mealsPerDay).map(id => recipes.find(recipe => recipe.id === id)!);
}

export function shoppingForPlan(settings: PlanSettings): ShoppingItem[] {
  const quantities = new Map<string, number>();
  for (let day = 0; day < 7; day++) {
    for (const recipe of mealsForDay(day, settings.mealsPerDay)) {
      for (const ingredient of recipe.ingredients) {
        quantities.set(ingredient.id, (quantities.get(ingredient.id) ?? 0) + ingredient.quantity * settings.people);
      }
    }
  }
  return ingredients.filter(ingredient => quantities.has(ingredient.id)).map(ingredient => {
    const quantity = quantities.get(ingredient.id)!;
    const packs = Math.ceil(quantity / ingredient.packSize);
    return { ...ingredient, quantity, packs, totalCents: packs * ingredient.priceCents };
  });
}

export function recipeCostCents(recipe: Recipe, portions = 1) {
  return Math.round(recipe.ingredients.reduce((sum, item) => {
    const ingredient = ingredients.find(entry => entry.id === item.id)!;
    return sum + item.quantity / ingredient.packSize * ingredient.priceCents;
  }, 0) * portions);
}

export function money(cents: number, language: Language) {
  return new Intl.NumberFormat(language === 'pt' ? 'pt-PT' : 'en-IE', { style: 'currency', currency: 'EUR' }).format(cents / 100);
}

export function weekDates(now = new Date()) {
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  monday.setDate(monday.getDate() - (monday.getDay() + 6) % 7);
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);
    return date;
  });
}

export function weekLabel(dates: Date[], language: Language) {
  const locale = language === 'pt' ? 'pt-PT' : 'en-GB';
  const format = (date: Date) => `${date.getDate()} ${new Intl.DateTimeFormat(locale, { month: 'short' }).format(date)}`;
  return `${format(dates[0])} – ${format(dates[6])}`;
}

export function validPlan(value: unknown): value is PlanSettings {
  if (!value || typeof value !== 'object') return false;
  const plan = value as PlanSettings;
  return Number.isInteger(plan.budgetCents) && plan.budgetCents > 0 && plan.budgetCents <= 1000000
    && Number.isInteger(plan.people) && plan.people >= 1 && plan.people <= 12
    && (plan.mealsPerDay === 1 || plan.mealsPerDay === 2);
}
