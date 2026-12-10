import { StyleSheet, Text, View } from 'react-native';
import { money } from '../domain/plan';
import { useMealBudget } from '../state/MealBudgetContext';
import { colors, styles } from './ui';

export function BudgetCard() {
  const { state, totalCents, copy } = useMealBudget();
  const remaining = state.plan.budgetCents - totalCents;
  const over = remaining < 0;
  return <View style={local.card}>
    <Text style={local.label}>{copy('COMPRA SEMANAL ESTIMADA', 'ESTIMATED WEEKLY SHOP')}</Text>
    <View style={[styles.row, { alignItems: 'baseline', flexWrap: 'wrap', gap: 12 }]}>
      <Text style={local.amount}>{money(totalCents, state.language)}</Text>
      <Text style={local.limit}>{copy('de', 'of')} {money(state.plan.budgetCents, state.language)}</Text>
    </View>
    <View accessibilityRole="progressbar" accessibilityLabel={copy('Orçamento utilizado', 'Budget used')}
      accessibilityValue={{ min: 0, max: 100, now: Math.min(100, Math.round(totalCents / state.plan.budgetCents * 100)) }} style={local.track}>
      <View style={[local.fill, { width: `${Math.min(100, totalCents / state.plan.budgetCents * 100)}%`, backgroundColor: over ? '#F3B399' : colors.lime }]} />
    </View>
    <Text accessibilityLiveRegion="polite" style={local.caption}>
      {money(Math.abs(remaining), state.language)} {over ? copy('acima do teu orçamento', 'over your budget') : copy('abaixo do teu orçamento', 'under your budget')}
    </Text>
  </View>;
}

const local = StyleSheet.create({
  card: { backgroundColor: colors.brown, borderRadius: 23, padding: 20, gap: 8 },
  label: { fontSize: 10, fontWeight: '700', color: colors.lime, letterSpacing: 0.25 },
  amount: { fontSize: 38, fontWeight: '600', letterSpacing: -1, color: '#FFFDF5', lineHeight: 46 },
  limit: { fontSize: 13, color: '#E5DDC8' },
  track: { height: 6, backgroundColor: '#71603B', borderRadius: 8, overflow: 'hidden', marginTop: 1 },
  fill: { height: 6, borderRadius: 8 },
  caption: { fontSize: 12, lineHeight: 18, color: '#F7F3E9' },
});
