import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, PropsWithChildren, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { ingredients, Language } from '../data/catalogue';
import { defaultPlan, PlanSettings, shoppingForPlan, validPlan, weekDates } from '../domain/plan';

const STORAGE_KEY = 'mealbudget:demo:v1';
type SavedState = {
  plan: PlanSettings;
  language: Language;
  checked: string[];
  barcodes: Record<string, string>;
  week: string;
};
const Context = createContext<{
  state: SavedState;
  ready: boolean;
  storageError: boolean;
  copy: (pt: string, en: string) => string;
  shopping: ReturnType<typeof shoppingForPlan>;
  totalCents: number;
  setLanguage: (language: Language) => void;
  setPlan: (plan: PlanSettings) => void;
  toggleItem: (id: string) => void;
  clearChecked: () => void;
  markPurchased: (id: string, barcode?: string) => void;
} | null>(null);

export function MealBudgetProvider({ children }: PropsWithChildren) {
  const week = weekDates()[0].toDateString();
  const [state, setState] = useState<SavedState>({ plan: defaultPlan, language: 'pt', checked: [], barcodes: {}, week });
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const pendingWrite = useRef(Promise.resolve());

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(STORAGE_KEY).then(raw => {
      if (!raw || !active) return;
      const saved = JSON.parse(raw);
      if (!validPlan(saved.plan) || !['pt', 'en'].includes(saved.language)) throw new Error('Invalid saved plan');
      const ids = new Set(ingredients.map(item => item.id));
      const barcodes: Record<string, string> = {};
      if (saved.barcodes && typeof saved.barcodes === 'object') {
        for (const [code, id] of Object.entries(saved.barcodes)) {
          if (/^\d{8,14}$/.test(code) && typeof id === 'string' && ids.has(id)) barcodes[code] = id;
        }
      }
      setState({ plan: saved.plan, language: saved.language, week, barcodes,
        checked: saved.week === week && Array.isArray(saved.checked) ? saved.checked.filter((id: unknown) => typeof id === 'string' && ids.has(id)) : [],
      });
    }).catch(() => { if (active) setStorageError(true); }).finally(() => { if (active) setReady(true); });
    return () => { active = false; };
  }, [week]);

  useEffect(() => {
    if (!ready) return;
    // Serialize writes so fast taps cannot leave an older state in storage.
    pendingWrite.current = pendingWrite.current.then(() => AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)))
      .then(() => setStorageError(false)).catch(() => setStorageError(true));
  }, [ready, state]);

  const shopping = useMemo(() => shoppingForPlan(state.plan), [state.plan]);
  const totalCents = shopping.reduce((sum, item) => sum + item.totalCents, 0);

  return <Context.Provider value={{ state, ready, storageError, shopping, totalCents,
    copy: (pt, en) => state.language === 'pt' ? pt : en,
    setLanguage: language => setState(current => ({ ...current, language })),
    setPlan: plan => {
      if (!validPlan(plan)) return;
      setState(current => ({ ...current, plan, checked: current.plan.people === plan.people && current.plan.mealsPerDay === plan.mealsPerDay ? current.checked : [] }));
    },
    toggleItem: id => setState(current => ({ ...current, checked: current.checked.includes(id) ? current.checked.filter(item => item !== id) : [...current.checked, id] })),
    clearChecked: () => setState(current => ({ ...current, checked: [] })),
    markPurchased: (id, barcode) => setState(current => ({ ...current,
      checked: current.checked.includes(id) ? current.checked : [...current.checked, id],
      barcodes: barcode ? { ...current.barcodes, [barcode]: id } : current.barcodes,
    })),
  }}>{children}</Context.Provider>;
}

export function useMealBudget() {
  const context = useContext(Context);
  if (!context) throw new Error('MealBudgetProvider is missing');
  return context;
}
