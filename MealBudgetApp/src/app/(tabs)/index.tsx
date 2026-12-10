import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BudgetCard } from '../../components/BudgetCard';
import { colors, FoodImage, Screen, StorageNotice, styles } from '../../components/ui';
import { mealsForDay, money, recipeCostCents, weekDates, weekLabel } from '../../domain/plan';
import { useMealBudget } from '../../state/MealBudgetContext';

export default function HomeScreen() {
  const { state, copy } = useMealBudget();
  const [selectedDay, setSelectedDay] = useState(0);
  const dates = weekDates();
  const weekdays = copy('S,T,Q,Q,S,S,D', 'M,T,W,T,F,S,S').split(',');
  return <Screen compact>
    <View style={{ gap: 14 }}>
      <Text style={styles.eyebrow}>{copy('MENOS CONTAS. MAIS SABOR.', 'LESS SPENDING. MORE FLAVOUR.')}</Text>
      <View style={styles.between}>
        <Text accessibilityRole="header" style={[styles.title, { flex: 1 }]}>{copy('A tua semana,\nbem servida.', 'Your week,\nwell served.')}</Text>
        <Pressable accessibilityRole="button" accessibilityLabel={copy('Editar plano semanal', 'Edit weekly plan')}
          onPress={() => router.push('/plan')} style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}>
          <Ionicons name="pencil-outline" size={24} color={colors.brown} />
        </Pressable>
      </View>
    </View>
    <BudgetCard />
    <View style={{ gap: 16 }}>
      <View style={{ gap: 3 }}>
        <Text accessibilityRole="header" style={styles.heading}>{weekLabel(dates, state.language)}</Text>
        <Text style={styles.muted}>{state.plan.people} {copy(state.plan.people === 1 ? 'pessoa' : 'pessoas', state.plan.people === 1 ? 'person' : 'people')} · {state.plan.mealsPerDay} {copy(state.plan.mealsPerDay === 1 ? 'refeição/dia' : 'refeições/dia', state.plan.mealsPerDay === 1 ? 'meal/day' : 'meals/day')}</Text>
      </View>
      <View style={local.days}>
        {dates.map((date, index) => <Pressable key={date.toISOString()} accessibilityRole="button"
          accessibilityLabel={new Intl.DateTimeFormat(state.language === 'pt' ? 'pt-PT' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' }).format(date)}
          accessibilityState={{ selected: selectedDay === index }} aria-selected={selectedDay === index} onPress={() => setSelectedDay(index)}
          style={({ pressed }) => [local.day, selectedDay === index && local.selected, pressed && styles.pressed]}>
          <Text style={[local.weekday, selectedDay === index && { color: colors.lime }]}>{weekdays[index]}</Text>
          <Text style={[local.date, selectedDay === index && { color: colors.paper }]}>{date.getDate()}</Text>
        </Pressable>)}
      </View>
    </View>
    <View accessibilityLiveRegion="polite" style={{ gap: 14 }}>
      {mealsForDay(selectedDay, state.plan.mealsPerDay).map((recipe, index) => <Pressable key={`${selectedDay}-${recipe.id}`}
        accessibilityRole="button" accessibilityLabel={`${copy(index === 0 ? 'Almoço' : 'Jantar', index === 0 ? 'Lunch' : 'Dinner')}: ${recipe.name[state.language]}`}
        onPress={() => router.push({ pathname: '/recipe/[id]', params: { id: recipe.id } })}
        style={({ pressed }) => [local.recipe, pressed && styles.pressed]}>
        <FoodImage source={recipe.image} label={recipe.name[state.language]} style={local.image} />
        <View style={{ flex: 1, gap: 7, paddingVertical: 5 }}>
          <Text style={styles.eyebrow}>{copy(index === 0 ? 'ALMOÇO' : 'JANTAR', index === 0 ? 'LUNCH' : 'DINNER')}</Text>
          <Text style={local.recipeTitle}>{recipe.name[state.language]}</Text>
          <Text style={local.recipeMeta}>{recipe.minutes} min · {money(recipeCostCents(recipe), state.language)}{copy('/pessoa', '/person')}</Text>
        </View>
      </Pressable>)}
    </View>
    <View style={{ marginTop: 'auto', gap: 8 }}>
      <StorageNotice />
      <Text style={[styles.muted, { fontSize: 12 }]}>{copy('Plano de exemplo. Receitas, fotos e preços ilustrativos.', 'Sample plan. Illustrative recipes, photos and prices.')}</Text>
    </View>
  </Screen>;
}

const local = StyleSheet.create({
  days: { flexDirection: 'row', gap: 6 },
  day: { flex: 1, minHeight: 64, borderRadius: 17, backgroundColor: colors.paper, alignItems: 'center', justifyContent: 'center', gap: 7, paddingVertical: 9 },
  selected: { backgroundColor: colors.brown },
  weekday: { fontSize: 10, color: colors.muted },
  date: { fontSize: 19, fontWeight: '700', color: colors.ink },
  recipe: { flexDirection: 'row', padding: 8, gap: 14, backgroundColor: colors.paper, borderRadius: 21, alignItems: 'center' },
  image: { width: 86, height: 92, borderRadius: 15 },
  recipeTitle: { fontSize: 17, fontWeight: '600', lineHeight: 23, color: colors.ink },
  recipeMeta: { fontSize: 11, lineHeight: 17, color: colors.muted },
});
