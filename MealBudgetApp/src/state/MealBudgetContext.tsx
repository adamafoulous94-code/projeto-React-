import {
  createContext,
  PropsWithChildren,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { AppState as DeviceState } from 'react-native';
import { buildShoppingList, PlanSettings, ShoppingItem, sumCents } from '../domain/plan';
import { weekKey } from '../domain/week';
import { Language, Strings, strings } from '../i18n';
import { AppState, initialState, loadState, saveState } from './storage';

type MealBudget = Omit<AppState, 'week'> & {
  ready: boolean;
  storageError: boolean;
  t: Strings;
  shopping: ShoppingItem[];
  totalCents: number;
  setLanguage: (language: Language) => void;
  setPlan: (plan: PlanSettings) => void;
  toggleItem: (id: string) => void;
  checkItem: (id: string) => void;
  uncheckAll: () => void;
  linkBarcode: (code: string, ingredientId: string) => void;
};

const MealBudgetContext = createContext<MealBudget | null>(null);

export function MealBudgetProvider({ children }: PropsWithChildren) {
  const [state, setState] = useState(initialState);
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const lastSave = useRef(Promise.resolve());

  useEffect(() => {
    loadState()
      .then(setState)
      .catch(() => setStorageError(true))
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (!ready) return;
    // Cada gravação espera pela anterior, senão dois toques rápidos podiam gravar fora de ordem.
    lastSave.current = lastSave.current
      .then(() => saveState(state))
      .then(() => setStorageError(false))
      .catch(() => setStorageError(true));
  }, [ready, state]);

  // A app pode ficar em segundo plano de uma semana para a outra.
  useEffect(() => {
    const subscription = DeviceState.addEventListener('change', (status) => {
      if (status !== 'active') return;
      const week = weekKey();
      setState((current) => (current.week === week ? current : { ...current, week, checked: [] }));
    });
    return () => subscription.remove();
  }, []);

  const { plan, language, checked, barcodes } = state;
  const shopping = useMemo(() => buildShoppingList(plan), [plan]);

  function setPlan(newPlan: PlanSettings) {
    setState((current) => {
      const sameQuantities =
        current.plan.people === newPlan.people && current.plan.mealsPerDay === newPlan.mealsPerDay;
      return { ...current, plan: newPlan, checked: sameQuantities ? current.checked : [] };
    });
  }

  function checkItem(id: string) {
    setState((current) =>
      current.checked.includes(id) ? current : { ...current, checked: [...current.checked, id] },
    );
  }

  function toggleItem(id: string) {
    setState((current) => ({
      ...current,
      checked: current.checked.includes(id)
        ? current.checked.filter((checkedId) => checkedId !== id)
        : [...current.checked, id],
    }));
  }

  function linkBarcode(code: string, ingredientId: string) {
    setState((current) => ({
      ...current,
      barcodes: { ...current.barcodes, [code]: ingredientId },
    }));
  }

  return (
    <MealBudgetContext.Provider
      value={{
        plan,
        language,
        checked,
        barcodes,
        ready,
        storageError,
        t: strings[language],
        shopping,
        totalCents: sumCents(shopping),
        setLanguage: (newLanguage) =>
          setState((current) => ({ ...current, language: newLanguage })),
        setPlan,
        toggleItem,
        checkItem,
        uncheckAll: () => setState((current) => ({ ...current, checked: [] })),
        linkBarcode,
      }}
    >
      {children}
    </MealBudgetContext.Provider>
  );
}

export function useMealBudget() {
  const context = useContext(MealBudgetContext);
  if (!context) throw new Error('useMealBudget tem de ser usado dentro do MealBudgetProvider');
  return context;
}
