import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { colors } from '../components/ui';
import { MealBudgetProvider, useMealBudget } from '../state/MealBudgetContext';

function Navigation() {
  const { ready } = useMealBudget();
  if (!ready) return <View style={{ flex: 1, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center', gap: 16 }}>
    <Text style={{ color: colors.brown, fontSize: 32, fontWeight: '700' }}>MealBudget</Text>
    <ActivityIndicator color={colors.brown} />
  </View>;
  return <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
    <Stack.Screen name="(tabs)" />
    <Stack.Screen name="plan" options={{ presentation: 'modal' }} />
    <Stack.Screen name="recipe/[id]" />
    <Stack.Screen name="scan" />
  </Stack>;
}

export default function RootLayout() {
  return <SafeAreaProvider><MealBudgetProvider><StatusBar style="dark" /><Navigation /></MealBudgetProvider></SafeAreaProvider>;
}
