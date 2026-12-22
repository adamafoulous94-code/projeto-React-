import { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, View } from 'react-native';
import { BackHeader, goBack } from '../components/BackHeader';
import { Button } from '../components/Button';
import { IconButton } from '../components/IconButton';
import { OptionGroup } from '../components/OptionGroup';
import { Screen } from '../components/Screen';
import { buildShoppingList, MAX_PEOPLE, MealsPerDay, parseBudget, sumCents } from '../domain/plan';
import { formatMoney, Language } from '../i18n';
import { useMealBudget } from '../state/MealBudgetContext';
import { shared } from '../theme';

export default function PlanScreen() {
  const { plan, setPlan, language, t } = useMealBudget();
  const [budget, setBudget] = useState(() => budgetToText(plan.budgetCents, language));
  const [people, setPeople] = useState(plan.people);
  const [mealsPerDay, setMealsPerDay] = useState(plan.mealsPerDay);
  const [showError, setShowError] = useState(false);

  const estimate = sumCents(buildShoppingList({ people, mealsPerDay }));
  const listWillChange = people !== plan.people || mealsPerDay !== plan.mealsPerDay;

  const mealOptions: { value: MealsPerDay; label: string }[] = [
    { value: 1, label: t.plan.lunchOnly },
    { value: 2, label: t.plan.lunchAndDinner },
  ];

  function changeBudget(text: string) {
    setBudget(text);
    setShowError(false);
  }

  function save() {
    const budgetCents = parseBudget(budget);
    if (budgetCents === null) {
      setShowError(true);
      return;
    }
    setPlan({ budgetCents, people, mealsPerDay });
    goBack();
  }

  return (
    <KeyboardAvoidingView
      style={shared.fill}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Screen bottomInset>
        <BackHeader title={t.plan.title} />

        <View style={styles.field}>
          <Text style={shared.heading}>{t.plan.budget}</Text>
          <TextInput
            accessibilityLabel={t.plan.budgetLabel}
            value={budget}
            onChangeText={changeBudget}
            keyboardType="decimal-pad"
            maxLength={8}
            style={shared.input}
          />
          {showError && (
            <Text accessibilityRole="alert" style={shared.error}>
              {t.plan.budgetError}
            </Text>
          )}
        </View>

        <View style={[shared.card, shared.between]}>
          <Text style={shared.heading}>{t.plan.people}</Text>
          <View style={shared.row}>
            <IconButton
              icon="remove"
              label={t.plan.fewerPeople}
              disabled={people === 1}
              onPress={() => setPeople(people - 1)}
            />
            <Text accessibilityLiveRegion="polite" style={[shared.heading, styles.people]}>
              {people}
            </Text>
            <IconButton
              icon="add"
              label={t.plan.morePeople}
              disabled={people === MAX_PEOPLE}
              onPress={() => setPeople(people + 1)}
            />
          </View>
        </View>

        <View style={styles.field}>
          <Text style={shared.heading}>{t.plan.mealsPerDay}</Text>
          <OptionGroup
            label={t.plan.mealsPerDay}
            options={mealOptions}
            selected={mealsPerDay}
            onSelect={setMealsPerDay}
          />
        </View>

        <View style={shared.notice}>
          <Text style={shared.heading}>{t.plan.estimate(formatMoney(estimate, language))}</Text>
          <Text style={shared.muted}>{t.plan.estimateNote}</Text>
          {listWillChange && <Text style={shared.muted}>{t.plan.uncheckWarning}</Text>}
        </View>

        <Button label={t.plan.save} onPress={save} />
      </Screen>
    </KeyboardAvoidingView>
  );
}

function budgetToText(cents: number, language: Language) {
  const text = (cents / 100).toFixed(2);
  return language === 'pt' ? text.replace('.', ',') : text;
}

const styles = StyleSheet.create({
  field: { gap: 12 },
  people: { minWidth: 24, textAlign: 'center' },
});
