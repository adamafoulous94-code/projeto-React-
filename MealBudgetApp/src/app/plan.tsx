import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, Text, TextInput, View } from 'react-native';
import { BackHeader, Button, colors, Screen, styles } from '../components/ui';
import { money, shoppingForPlan } from '../domain/plan';
import { useMealBudget } from '../state/MealBudgetContext';

export default function PlanScreen() {
  const { state, setPlan, copy } = useMealBudget();
  const [budget, setBudget] = useState((state.plan.budgetCents / 100).toFixed(2).replace('.', state.language === 'pt' ? ',' : '.'));
  const [people, setPeople] = useState(state.plan.people);
  const [mealsPerDay, setMealsPerDay] = useState<1 | 2>(state.plan.mealsPerDay);
  const [error, setError] = useState(false);
  const total = shoppingForPlan({ ...state.plan, people, mealsPerDay }).reduce((sum, item) => sum + item.totalCents, 0);
  function save() {
    const normalized = budget.trim().replace(',', '.');
    const value = Number(normalized);
    if (!/^\d+(\.\d{1,2})?$/.test(normalized) || !Number.isFinite(value) || value <= 0 || value > 10000) { setError(true); return; }
    setPlan({ budgetCents: Math.round(value * 100), people, mealsPerDay });
    if (router.canGoBack()) router.back(); else router.replace('/');
  }
  return <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}><Screen bottom>
    <BackHeader title={copy('O teu plano', 'Your plan')} />
    <Text style={styles.title}>{copy('Uma semana\nà tua medida.', 'A week that\nworks for you.')}</Text>
    <View style={{ gap: 10 }}>
      <Text style={styles.heading}>{copy('Orçamento semanal (€)', 'Weekly budget (€)')}</Text>
      <TextInput accessibilityLabel={copy('Orçamento semanal em euros', 'Weekly budget in euros')} value={budget} onChangeText={value => { setBudget(value); setError(false); }} keyboardType="decimal-pad" maxLength={8} style={styles.input} />
      {error && <Text accessibilityRole="alert" style={styles.error}>{copy('Indica um valor entre 0,01 € e 10 000 €, com até duas casas decimais.', 'Enter an amount from €0.01 to €10,000, with up to two decimal places.')}</Text>}
    </View>
    <View style={[styles.card, styles.between]}>
      <Text style={styles.heading}>{copy('Pessoas', 'People')}</Text>
      <View style={styles.row}>
        <Pressable accessibilityRole="button" accessibilityLabel={copy('Menos uma pessoa', 'One fewer person')} accessibilityState={{ disabled: people === 1 }} disabled={people === 1} onPress={() => setPeople(value => value - 1)} style={[styles.iconButton, people === 1 && styles.pressed]}><Ionicons name="remove" size={22} color={colors.brown} /></Pressable>
        <Text accessibilityLiveRegion="polite" style={[styles.heading, { minWidth: 24, textAlign: 'center' }]}>{people}</Text>
        <Pressable accessibilityRole="button" accessibilityLabel={copy('Mais uma pessoa', 'One more person')} accessibilityState={{ disabled: people === 12 }} disabled={people === 12} onPress={() => setPeople(value => value + 1)} style={[styles.iconButton, people === 12 && styles.pressed]}><Ionicons name="add" size={22} color={colors.brown} /></Pressable>
      </View>
    </View>
    <View style={{ gap: 12 }}>
      <Text style={styles.heading}>{copy('Refeições por dia', 'Meals per day')}</Text>
      <View style={styles.row}>
        {([1, 2] as const).map(value => <Pressable key={value} accessibilityRole="radio" accessibilityState={{ checked: mealsPerDay === value }} aria-checked={mealsPerDay === value} onPress={() => setMealsPerDay(value)}
          style={[styles.button, { flex: 1, backgroundColor: mealsPerDay === value ? colors.brown : colors.sage }]}>
          <Text style={[styles.buttonText, { color: mealsPerDay === value ? colors.paper : colors.brown }]}>{value === 1 ? copy('Só almoço', 'Lunch only') : copy('Almoço e jantar', 'Lunch & dinner')}</Text>
        </Pressable>)}
      </View>
    </View>
    <View style={styles.notice}>
      <Text style={styles.heading}>{money(total, state.language)} {copy('de compra estimada', 'estimated shop')}</Text>
      <Text style={styles.muted}>{copy('Ajustamos as porções do plano de exemplo e as embalagens da lista. Alterar o orçamento ainda não escolhe novas receitas.', 'We adjust sample-plan portions and shopping packages. Changing the budget does not select new recipes yet.')}</Text>
      {(people !== state.plan.people || mealsPerDay !== state.plan.mealsPerDay) && <Text style={styles.muted}>{copy('A lista será recalculada e os produtos ficarão por assinalar.', 'The list will be recalculated and items will be unchecked.')}</Text>}
    </View>
    <Button label={copy('Guardar alterações', 'Save changes')} onPress={save} />
  </Screen></KeyboardAvoidingView>;
}
