import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { BudgetCard } from '../../components/BudgetCard';
import { DayPicker } from '../../components/DayPicker';
import { IconButton } from '../../components/IconButton';
import { MealCard } from '../../components/MealCard';
import { Screen } from '../../components/Screen';
import { StorageNotice } from '../../components/StorageNotice';
import { mealsForDay } from '../../domain/plan';
import { weekDates, weekdayIndex } from '../../domain/week';
import { formatWeek } from '../../i18n';
import { useMealBudget } from '../../state/MealBudgetContext';
import { shared } from '../../theme';

export default function HomeScreen() {
  const { plan, language, t } = useMealBudget();
  const [selectedDay, setSelectedDay] = useState(() => weekdayIndex(new Date()));
  const dates = weekDates();

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={shared.eyebrow}>{t.home.tagline}</Text>
        <View style={shared.between}>
          <Text accessibilityRole="header" style={[shared.title, shared.fill]}>
            {t.home.title}
          </Text>
          <IconButton
            icon="pencil-outline"
            label={t.home.editPlan}
            onPress={() => router.push('/plan')}
          />
        </View>
      </View>

      <BudgetCard />

      <View style={styles.week}>
        <View>
          <Text accessibilityRole="header" style={shared.heading}>
            {formatWeek(dates, language)}
          </Text>
          <Text style={shared.muted}>
            {t.common.people(plan.people)} · {t.common.mealsPerDay(plan.mealsPerDay)}
          </Text>
        </View>
        <DayPicker dates={dates} selected={selectedDay} onSelect={setSelectedDay} />
      </View>

      <View accessibilityLiveRegion="polite" style={styles.meals}>
        {mealsForDay(selectedDay, plan.mealsPerDay).map((meal) => (
          <MealCard key={meal.type} {...meal} />
        ))}
      </View>

      <View style={styles.footer}>
        <StorageNotice />
        <Text style={shared.small}>{t.home.sampleNote}</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { gap: 14 },
  week: { gap: 16 },
  meals: { gap: 14 },
  footer: { marginTop: 'auto', gap: 8 },
});
