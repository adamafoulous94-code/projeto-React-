import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BudgetCard } from '../../components/BudgetCard';
import { colors, FoodImage, Screen, StorageNotice, styles } from '../../components/ui';
import { Language, Recipe } from '../../data/catalogue';
import { mealsForDay, money, recipeCostCents, weekDates, weekLabel } from '../../domain/plan';
import { useMealBudget } from '../../state/MealBudgetContext';

const WEEKDAYS_PT = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];
const WEEKDAYS_EN = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

function formatFullDate(date: Date, language: Language) {
  const locale = language === 'pt' ? 'pt-PT' : 'en-GB';
  return new Intl.DateTimeFormat(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(date);
}

export default function HomeScreen() {
  const { state, copy } = useMealBudget();
  const [selectedDay, setSelectedDay] = useState(0);

  const dates = weekDates();
  const weekdays = state.language === 'pt' ? WEEKDAYS_PT : WEEKDAYS_EN;
  const dayMeals = mealsForDay(selectedDay, state.plan.mealsPerDay);

  const peopleLabel =
    state.plan.people === 1
      ? copy('1 pessoa', '1 person')
      : copy(`${state.plan.people} pessoas`, `${state.plan.people} people`);

  const mealsLabel =
    state.plan.mealsPerDay === 1
      ? copy('1 refeição/dia', '1 meal/day')
      : copy(`${state.plan.mealsPerDay} refeições/dia`, `${state.plan.mealsPerDay} meals/day`);

  function handleOpenRecipe(recipe: Recipe) {
    router.push({ pathname: '/recipe/[id]', params: { id: recipe.id } });
  }

  return (
    <Screen compact>
      <View style={{ gap: 14 }}>
        <Text style={styles.eyebrow}>
          {copy('MENOS CONTAS. MAIS SABOR.', 'LESS SPENDING. MORE FLAVOUR.')}
        </Text>

        <View style={styles.between}>
          <Text style={[styles.title, { flex: 1 }]}>
            {copy('A tua semana,\nbem servida.', 'Your week,\nwell served.')}
          </Text>

          <Pressable
            onPress={() => router.push('/plan')}
            style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
          >
            <Ionicons name="pencil-outline" size={24} color={colors.brown} />
          </Pressable>
        </View>
      </View>

      <BudgetCard />

      <View style={{ gap: 16 }}>
        <View style={{ gap: 3 }}>
          <Text style={styles.heading}>{weekLabel(dates, state.language)}</Text>
          <Text style={styles.muted}>
            {peopleLabel} · {mealsLabel}
          </Text>
        </View>

        <View style={local.days}>
          {dates.map((date, index) => {
            const isSelected = selectedDay === index;

            return (
              <Pressable
                key={date.toISOString()}
                accessibilityLabel={formatFullDate(date, state.language)}
                onPress={() => setSelectedDay(index)}
                style={({ pressed }) => [
                  local.day,
                  isSelected && local.selected,
                  pressed && styles.pressed,
                ]}
              >
                <Text style={[local.weekday, isSelected && { color: colors.lime }]}>
                  {weekdays[index]}
                </Text>
                <Text style={[local.date, isSelected && { color: colors.paper }]}>
                  {date.getDate()}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={{ gap: 14 }}>
        {dayMeals.map((recipe, index) => {
          const mealType =
            index === 0 ? copy('ALMOÇO', 'LUNCH') : copy('JANTAR', 'DINNER');
          const costPerPerson = money(recipeCostCents(recipe), state.language);

          return (
            <Pressable
              key={`${selectedDay}-${recipe.id}`}
              onPress={() => handleOpenRecipe(recipe)}
              style={({ pressed }) => [local.recipe, pressed && styles.pressed]}
            >
              <FoodImage
                source={recipe.image}
                label={recipe.name[state.language]}
                style={local.image}
              />

              <View style={{ flex: 1, gap: 7, paddingVertical: 5 }}>
                <Text style={styles.eyebrow}>{mealType}</Text>
                <Text style={local.recipeTitle}>{recipe.name[state.language]}</Text>
                <Text style={local.recipeMeta}>
                  {recipe.minutes} min · {costPerPerson}
                  {copy('/pessoa', '/person')}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </View>

      <View style={{ marginTop: 'auto', gap: 8 }}>
        <StorageNotice />
        <Text style={[styles.muted, { fontSize: 12 }]}>
          {copy(
            'Plano de exemplo. Receitas, fotos e preços ilustrativos.',
            'Sample plan. Illustrative recipes, photos and prices.'
          )}
        </Text>
      </View>
    </Screen>
  );
}

const local = StyleSheet.create({
  days: {
    flexDirection: 'row',
    gap: 6,
  },
  day: {
    flex: 1,
    minHeight: 64,
    borderRadius: 17,
    backgroundColor: colors.paper,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingVertical: 9,
  },
  selected: {
    backgroundColor: colors.brown,
  },
  weekday: {
    fontSize: 10,
    color: colors.muted,
  },
  date: {
    fontSize: 19,
    fontWeight: '700',
    color: colors.ink,
  },
  recipe: {
    flexDirection: 'row',
    padding: 8,
    gap: 14,
    backgroundColor: colors.paper,
    borderRadius: 21,
    alignItems: 'center',
  },
  image: {
    width: 86,
    height: 92,
    borderRadius: 15,
  },
  recipeTitle: {
    fontSize: 17,
    fontWeight: '600',
    lineHeight: 23,
    color: colors.ink,
  },
  recipeMeta: {
    fontSize: 11,
    lineHeight: 17,
    color: colors.muted,
  },
});