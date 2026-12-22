import { StyleSheet, Text, View } from 'react-native';
import { formatMoney } from '../i18n';
import { useMealBudget } from '../state/MealBudgetContext';
import { colors } from '../theme';

export function BudgetCard() {
  const { plan, totalCents, language, t } = useMealBudget();
  const remaining = plan.budgetCents - totalCents;
  const isOver = remaining < 0;
  const percentUsed = Math.min(100, (totalCents / plan.budgetCents) * 100);
  const difference = formatMoney(Math.abs(remaining), language);

  return (
    <View style={styles.card}>
      <Text style={styles.label}>{t.budget.label}</Text>
      <View style={styles.amounts}>
        <Text style={styles.total}>{formatMoney(totalCents, language)}</Text>
        <Text style={styles.limit}>{t.budget.limit(formatMoney(plan.budgetCents, language))}</Text>
      </View>
      <View
        accessibilityRole="progressbar"
        accessibilityLabel={t.budget.used}
        accessibilityValue={{ min: 0, max: 100, now: Math.round(percentUsed) }}
        style={styles.track}
      >
        <View style={[styles.bar, isOver && styles.barOver, { width: `${percentUsed}%` }]} />
      </View>
      <Text accessibilityLiveRegion="polite" style={styles.caption}>
        {isOver ? t.budget.over(difference) : t.budget.under(difference)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 20, borderRadius: 23, gap: 8, backgroundColor: colors.brown },
  label: { fontSize: 10, fontWeight: '700', letterSpacing: 0.25, color: colors.lime },
  amounts: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline', gap: 12 },
  total: {
    fontSize: 38,
    lineHeight: 46,
    fontWeight: '600',
    letterSpacing: -1,
    color: '#FFFDF5',
  },
  limit: { fontSize: 13, color: '#E5DDC8' },
  track: {
    height: 6,
    marginTop: 1,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#71603B',
  },
  bar: { height: 6, borderRadius: 8, backgroundColor: colors.lime },
  barOver: { backgroundColor: '#F3B399' },
  caption: { fontSize: 12, lineHeight: 18, color: '#F7F3E9' },
});
