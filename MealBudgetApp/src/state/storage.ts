import AsyncStorage from '@react-native-async-storage/async-storage';
import { ingredients } from '../data/catalogue';
import { isValidBarcode } from '../domain/barcode';
import { defaultPlan, isValidPlan, PlanSettings } from '../domain/plan';
import { weekKey } from '../domain/week';
import type { Language } from '../i18n';

const STORAGE_KEY = 'mealbudget:demo:v1';

export type AppState = {
  plan: PlanSettings;
  language: Language;
  /** Ids dos ingredientes já assinalados na lista desta semana. */
  checked: string[];
  /** Código de barras -> id do ingrediente. */
  barcodes: Record<string, string>;
  week: string;
};

export function initialState(): AppState {
  return { plan: defaultPlan, language: 'pt', checked: [], barcodes: {}, week: weekKey() };
}

// Valida campo a campo: se um estiver estragado, os outros não se perdem.
export function parseSavedState(raw: string | null): AppState {
  const state = initialState();
  let saved;
  try {
    saved = JSON.parse(raw ?? 'null');
  } catch {
    return state;
  }
  if (!saved || typeof saved !== 'object') return state;

  const isKnownIngredient = (id: unknown) => ingredients.some((item) => item.id === id);

  if (isValidPlan(saved.plan)) state.plan = saved.plan;
  if (saved.language === 'pt' || saved.language === 'en') state.language = saved.language;
  if (saved.week === state.week && Array.isArray(saved.checked)) {
    state.checked = saved.checked.filter(isKnownIngredient);
  }
  if (saved.barcodes && typeof saved.barcodes === 'object') {
    for (const [code, id] of Object.entries(saved.barcodes)) {
      if (isValidBarcode(code) && isKnownIngredient(id)) state.barcodes[code] = id as string;
    }
  }
  return state;
}

export async function loadState() {
  return parseSavedState(await AsyncStorage.getItem(STORAGE_KEY));
}

export async function saveState(state: AppState) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
