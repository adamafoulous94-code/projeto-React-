const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');

// Transpile only the pure domain modules; no React Native runtime is required.
const cache = new Map();
function loadDomain(file) {
  const filename = path.resolve(__dirname, '../src', `${file}.ts`);
  if (cache.has(filename)) return cache.get(filename);
  const exports = {};
  const code = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  vm.runInNewContext(code, { exports, require: name => name.endsWith('.jpg') ? { uri: name } : loadDomain(path.relative(path.resolve(__dirname, '../src'), path.resolve(path.dirname(filename), name))), Intl, Date }, { filename });
  cache.set(filename, exports);
  return exports;
}
const { defaultPlan, shoppingForPlan, recipeCostCents, validPlan, weekDates, mealsForDay } = loadDomain('domain/plan');
const { recipes } = loadDomain('data/catalogue');
const total = settings => shoppingForPlan(settings).reduce((sum, item) => sum + item.totalCents, 0);

test('default weekly basket costs €72.40 in whole packages', () => {
  assert.equal(total(defaultPlan), 7240);
});

test('shared ingredients are aggregated before rounding to packages', () => {
  const basket = shoppingForPlan(defaultPlan);
  const chickpeas = basket.filter(item => item.id === 'chickpeas');
  assert.equal(chickpeas.length, 1);
  assert.equal(chickpeas[0].quantity, 1980);
  assert.equal(chickpeas[0].packs, 5);
  assert.equal(chickpeas[0].totalCents, 745);
});

test('a partially used bottle is charged as one whole bottle', () => {
  const oil = shoppingForPlan(defaultPlan).find(item => item.id === 'oil');
  assert.equal(oil.quantity, 280);
  assert.equal(oil.packs, 1);
  assert.equal(oil.totalCents, 749);
});

test('one person uses half the ingredients but not necessarily half the shopping cost', () => {
  const single = { ...defaultPlan, people: 1 };
  assert.equal(shoppingForPlan(single).find(item => item.id === 'chicken').quantity, 600);
  assert.ok(total(single) > total(defaultPlan) / 2);
  assert.ok(total(single) < total(defaultPlan));
});

test('lunch-only plan removes dinner ingredients and lowers the cost', () => {
  const lunchOnly = { ...defaultPlan, mealsPerDay: 1 };
  assert.equal(shoppingForPlan(lunchOnly).some(item => item.id === 'pasta'), false);
  assert.equal(mealsForDay(1, 1).length, 1);
  assert.ok(total(lunchOnly) < total(defaultPlan));
});

test('recipe portion costs are rounded after scaling the quantities', () => {
  assert.equal(recipeCostCents(recipes[0]), 279);
  assert.equal(recipeCostCents(recipes[0], 2), 557);
});

test('invalid saved settings cannot enter the application', () => {
  for (const value of [null, {}, { ...defaultPlan, people: 0 }, { ...defaultPlan, people: 1.5 }, { ...defaultPlan, budgetCents: NaN }, { ...defaultPlan, budgetCents: 0 }, { ...defaultPlan, budgetCents: 1.1 }, { ...defaultPlan, mealsPerDay: 3 }]) {
    assert.equal(validPlan(value), false);
  }
  assert.equal(validPlan(defaultPlan), true);
});

test('week dates handle Sunday and year boundaries', () => {
  const dates = weekDates(new Date(2027, 0, 3, 12));
  assert.equal(dates[0].getDay(), 1);
  assert.equal(dates[0].getFullYear(), 2026);
  assert.equal(dates[0].getMonth(), 11);
  assert.equal(dates[0].getDate(), 28);
  assert.equal(dates[6].getDate(), 3);
});
