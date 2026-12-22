import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { MealBudgetProvider, useMealBudget } from '../state/MealBudgetContext';
import { colors } from '../theme';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <MealBudgetProvider>
        <StatusBar style="dark" />
        <Navigation />
      </MealBudgetProvider>
    </SafeAreaProvider>
  );
}

function Navigation() {
  const { ready } = useMealBudget();
  if (!ready) return <LoadingScreen />;

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="plan" options={{ presentation: 'modal' }} />
      <Stack.Screen name="recipe/[id]" />
      <Stack.Screen name="scan" />
    </Stack>
  );
}

function LoadingScreen() {
  return (
    <View style={styles.loading}>
      <Text style={styles.logo}>MealBudget</Text>
      <ActivityIndicator color={colors.brown} />
    </View>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    backgroundColor: colors.background,
  },
  logo: { fontSize: 32, fontWeight: '700', color: colors.brown },
});
