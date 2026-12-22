import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Meal, recipeCostCents } from '../domain/plan';
import { formatMoney } from '../i18n';
import { useMealBudget } from '../state/MealBudgetContext';
import { colors, shared } from '../theme';
import { FoodImage } from './FoodImage';

export function MealCard({ type, recipe }: Meal) {
  const { language, t } = useMealBudget();
  const name = recipe.name[language];
  const cost = formatMoney(recipeCostCents(recipe), language);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${t.meals[type]}: ${name}`}
      onPress={() => router.push({ pathname: '/recipe/[id]', params: { id: recipe.id } })}
      style={({ pressed }) => [styles.card, pressed && shared.pressed]}
    >
      <FoodImage source={recipe.image} label={name} style={styles.image} />
      <View style={styles.info}>
        <Text style={[shared.eyebrow, styles.type]}>{t.meals[type]}</Text>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.details}>
          {recipe.minutes} min · {t.home.costPerPerson(cost)}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    borderRadius: 21,
    gap: 14,
    backgroundColor: colors.paper,
  },
  image: { width: 86, height: 92, borderRadius: 15 },
  info: { flex: 1, gap: 7, paddingVertical: 5 },
  type: { textTransform: 'uppercase' },
  name: { fontSize: 17, lineHeight: 23, fontWeight: '600', color: colors.ink },
  details: { fontSize: 11, lineHeight: 17, color: colors.muted },
});
