import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { Button, colors, Screen, StorageNotice, styles } from '../../components/ui';
import { Language } from '../../data/catalogue';
import { money } from '../../domain/plan';
import { useMealBudget } from '../../state/MealBudgetContext';

export default function SettingsScreen() {
  const { state, setLanguage, copy } = useMealBudget();
  return <Screen>
    <Text style={styles.eyebrow}>{copy('À TUA MANEIRA.', 'MAKE IT YOURS.')}</Text>
    <Text accessibilityRole="header" style={styles.title}>{copy('Os teus planos.\nAs tuas escolhas.', 'Your plans.\nYour choices.')}</Text>
    <View style={styles.card}>
      <Text style={styles.heading}>{copy('Idioma', 'Language')}</Text>
      <View style={styles.row}>
        {(['pt', 'en'] as Language[]).map(language => <Pressable key={language} accessibilityRole="radio"
          accessibilityState={{ checked: state.language === language }} aria-checked={state.language === language} onPress={() => setLanguage(language)}
          style={({ pressed }) => [styles.button, { flex: 1, backgroundColor: state.language === language ? colors.brown : colors.sage }, pressed && styles.pressed]}>
          <Text style={[styles.buttonText, { color: state.language === language ? colors.paper : colors.brown }]}>{language === 'pt' ? 'Português' : 'English'}</Text>
        </Pressable>)}
      </View>
    </View>
    <View style={styles.card}>
      <Text style={styles.heading}>{copy('Plano semanal', 'Weekly plan')}</Text>
      <Text style={styles.muted}>{money(state.plan.budgetCents, state.language)} · {state.plan.people} {copy(state.plan.people === 1 ? 'pessoa' : 'pessoas', state.plan.people === 1 ? 'person' : 'people')} · {state.plan.mealsPerDay} {copy(state.plan.mealsPerDay === 1 ? 'refeição/dia' : 'refeições/dia', state.plan.mealsPerDay === 1 ? 'meal/day' : 'meals/day')}</Text>
      <Button label={copy('Editar plano', 'Edit plan')} onPress={() => router.push('/plan')} secondary />
    </View>
    <View style={styles.notice}>
      <Text style={styles.heading}>{copy('Um primeiro passo.', 'A first step.')}</Text>
      <Text style={styles.muted}>{copy('Esta versão usa um plano de exemplo. As preferências, alergias, contas e preços de supermercados ainda não estão ligados.', 'This version uses a sample plan. Preferences, allergies, accounts and supermarket prices are not connected yet.')}</Text>
    </View>
    <StorageNotice />
    <Text style={[styles.muted, { marginTop: 'auto' }]}>MealBudget · 0.1</Text>
  </Screen>;
}
