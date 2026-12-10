import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../../components/ui';
import { useMealBudget } from '../../state/MealBudgetContext';

export default function TabsLayout() {
  const { copy } = useMealBudget();
  const insets = useSafeAreaInsets();
  return <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: colors.brown, tabBarInactiveTintColor: colors.muted,
    tabBarStyle: { backgroundColor: colors.paper, borderTopWidth: 0, elevation: 0, height: 76 + insets.bottom, paddingTop: 8, paddingBottom: 8 + insets.bottom },
    tabBarLabelStyle: { fontSize: 11, marginTop: 5 }, tabBarItemStyle: { paddingBottom: 4 },
  }}>
    <Tabs.Screen name="index" options={{ title: copy('Início', 'Home'), tabBarIcon: ({ focused }) => <TabIcon name="home-outline" focused={focused} /> }} />
    <Tabs.Screen name="shopping" options={{ title: copy('Compras', 'Shopping'), tabBarIcon: ({ focused }) => <TabIcon name="bag-outline" focused={focused} /> }} />
    <Tabs.Screen name="settings" options={{ title: copy('Definições', 'Settings'), tabBarIcon: ({ focused }) => <TabIcon name="settings-outline" focused={focused} /> }} />
  </Tabs>;
}

function TabIcon({ name, focused }: { name: React.ComponentProps<typeof Ionicons>['name']; focused: boolean }) {
  return <View style={{ width: 48, height: 30, borderRadius: 18, backgroundColor: focused ? colors.sage : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
    <Ionicons name={name} size={23} color={focused ? colors.brown : colors.muted} />
  </View>;
}
