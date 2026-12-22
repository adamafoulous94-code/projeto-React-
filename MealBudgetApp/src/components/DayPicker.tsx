import { Pressable, StyleSheet, Text, View } from 'react-native';
import { formatDate } from '../i18n';
import { useMealBudget } from '../state/MealBudgetContext';
import { colors, shared } from '../theme';

type Props = {
  dates: Date[];
  selected: number;
  onSelect: (day: number) => void;
};

export function DayPicker({ dates, selected, onSelect }: Props) {
  const { language, t } = useMealBudget();
  return (
    <View style={styles.days}>
      {dates.map((date, day) => {
        const isSelected = day === selected;
        return (
          <Pressable
            key={day}
            accessibilityRole="button"
            accessibilityLabel={formatDate(date, language, {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
            })}
            accessibilityState={{ selected: isSelected }}
            aria-selected={isSelected}
            onPress={() => onSelect(day)}
            style={({ pressed }) => [
              styles.day,
              isSelected && styles.selectedDay,
              pressed && shared.pressed,
            ]}
          >
            <Text style={[styles.weekday, isSelected && styles.selectedWeekday]}>
              {t.home.weekdayInitials[day]}
            </Text>
            <Text style={[styles.date, isSelected && styles.selectedDate]}>{date.getDate()}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  days: { flexDirection: 'row', gap: 6 },
  day: {
    flex: 1,
    minHeight: 64,
    paddingVertical: 9,
    borderRadius: 17,
    gap: 7,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.paper,
  },
  selectedDay: { backgroundColor: colors.brown },
  weekday: { fontSize: 10, color: colors.muted },
  selectedWeekday: { color: colors.lime },
  date: { fontSize: 19, fontWeight: '700', color: colors.ink },
  selectedDate: { color: colors.paper },
});
