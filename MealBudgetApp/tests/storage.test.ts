import { defaultPlan } from '../src/domain/plan';
import { weekKey } from '../src/domain/week';
import { initialState, parseSavedState } from '../src/state/storage';

jest.mock('@react-native-async-storage/async-storage', () => ({}));

const saved = {
  plan: { budgetCents: 5000, people: 3, mealsPerDay: 1 },
  language: 'en',
  checked: ['rice'],
  barcodes: { '5601234567890': 'rice' },
  week: weekKey(),
};

test('recupera tudo o que foi guardado', () => {
  expect(parseSavedState(JSON.stringify(saved))).toEqual(saved);
});

test('começa do zero se não houver dados ou se estiverem ilegíveis', () => {
  expect(parseSavedState(null)).toEqual(initialState());
  expect(parseSavedState('{estragado')).toEqual(initialState());
});

test('numa semana nova só limpa os produtos assinalados', () => {
  const lastWeek = { ...saved, week: weekKey(new Date(2020, 0, 1)) };
  expect(parseSavedState(JSON.stringify(lastWeek))).toEqual({ ...saved, checked: [] });
});

test('um plano inválido não apaga o resto dos dados', () => {
  const broken = { ...saved, plan: { ...saved.plan, people: 0 } };
  expect(parseSavedState(JSON.stringify(broken))).toEqual({ ...saved, plan: defaultPlan });
});

test('ignora produtos e códigos de barras que não reconhece', () => {
  const state = parseSavedState(
    JSON.stringify({
      ...saved,
      checked: ['rice', 'pizza', 42],
      barcodes: { ...saved.barcodes, abc: 'rice', '12345678': 'pizza' },
    }),
  );
  expect(state.checked).toEqual(['rice']);
  expect(state.barcodes).toEqual(saved.barcodes);
});
