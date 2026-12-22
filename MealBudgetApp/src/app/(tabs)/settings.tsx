import Constants from 'expo-constants';
import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from '../../components/Button';
import { OptionGroup } from '../../components/OptionGroup';
import { Screen } from '../../components/Screen';
import { StorageNotice } from '../../components/StorageNotice';
import { formatMoney, Language } from '../../i18n';
import { useMealBudget } from '../../state/MealBudgetContext';
import { shared } from '../../theme';

const languages: { value: Language; label: string }[] = [
  { value: 'pt', label: 'Português' },
  { value: 'en', label: 'English' },
];

export default function SettingsScreen() {
  const { plan, language, setLanguage, t } = useMealBudget();

  return (
    <Screen>
      <Text accessibilityRole="header" style={shared.title}>
        {t.settings.title}
      </Text>

      <View style={shared.card}>
        <Text style={shared.heading}>{t.settings.language}</Text>
        <OptionGroup
          label={t.settings.language}
          options={languages}
          selected={language}
          onSelect={setLanguage}
        />
      </View>

      <View style={shared.card}>
        <Text style={shared.heading}>{t.settings.weeklyPlan}</Text>
        <Text style={shared.muted}>
          {formatMoney(plan.budgetCents, language)} · {t.common.people(plan.people)} ·{' '}
          {t.common.mealsPerDay(plan.mealsPerDay)}
        </Text>
        <Button label={t.settings.editPlan} onPress={() => router.push('/plan')} secondary />
      </View>

      <View style={shared.notice}>
        <Text style={shared.heading}>{t.settings.demoTitle}</Text>
        <Text style={shared.muted}>{t.settings.demoText}</Text>
      </View>

      <StorageNotice />
      <Text style={[shared.muted, styles.version]}>
        MealBudget · {Constants.expoConfig?.version}
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  version: { marginTop: 'auto' },
});
