import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { BackHeader } from '../../components/BackHeader';
import { Button } from '../../components/Button';
import { FoodImage } from '../../components/FoodImage';
import { Screen } from '../../components/Screen';
import { findRecipe, getIngredient } from '../../data/catalogue';
import { recipeCostCents } from '../../domain/plan';
import { formatMoney } from '../../i18n';
import { useMealBudget } from '../../state/MealBudgetContext';
import { colors, shared } from '../../theme';

export default function RecipeScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { plan, language, t } = useMealBudget();
  const recipe = findRecipe(id);

  if (!recipe) {
    return (
      <Screen bottomInset>
        <BackHeader title={t.recipe.title} />
        <Text style={shared.title}>{t.recipe.notFound}</Text>
        <Button label={t.recipe.goToPlan} onPress={() => router.replace('/')} />
      </Screen>
    );
  }

  const name = recipe.name[language];
  const cost = formatMoney(recipeCostCents(recipe, plan.people), language);

  return (
    <Screen bottomInset>
      <BackHeader title={t.recipe.title} />
      <FoodImage source={recipe.image} label={name} style={styles.photo} />
      <Text accessibilityRole="header" style={shared.title}>
        {name}
      </Text>

      <View style={shared.row}>
        <Ionicons name="time-outline" size={18} color={colors.brown} />
        <Text style={shared.muted}>{recipe.minutes} min</Text>
        <Ionicons name="people-outline" size={18} color={colors.brown} />
        <Text style={shared.muted}>{t.common.people(plan.people)}</Text>
      </View>

      <View style={shared.notice}>
        <Text style={shared.heading}>{t.recipe.cost(cost)}</Text>
        <Text style={shared.muted}>{t.recipe.costNote}</Text>
      </View>

      <View style={styles.section}>
        <Text accessibilityRole="header" style={shared.heading}>
          {t.recipe.ingredients}
        </Text>
        {recipe.ingredients.map((item) => {
          const ingredient = getIngredient(item.id);
          return (
            <View key={item.id} style={shared.between}>
              <Text style={[shared.text, shared.fill]}>{ingredient.name[language]}</Text>
              <Text style={shared.muted}>
                {item.quantity * plan.people} {ingredient.unit}
              </Text>
            </View>
          );
        })}
      </View>

      <View style={styles.section}>
        <Text accessibilityRole="header" style={shared.heading}>
          {t.recipe.steps}
        </Text>
        {recipe.steps.map((step, index) => (
          <View key={index} style={styles.step}>
            <View style={styles.stepBadge}>
              <Text style={styles.stepNumber}>{index + 1}</Text>
            </View>
            <Text style={[shared.text, shared.fill]}>{step[language]}</Text>
          </View>
        ))}
      </View>

      <View style={shared.notice}>
        <Text style={shared.muted}>{t.recipe.allergyWarning}</Text>
      </View>
      <Button label={t.recipe.viewShopping} onPress={() => router.navigate('/shopping')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  photo: { width: '100%', height: 240, borderRadius: 26 },
  section: { gap: 16 },
  step: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  stepBadge: {
    width: 30,
    height: 30,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.sage,
  },
  stepNumber: { fontWeight: '700', color: colors.brown },
});
