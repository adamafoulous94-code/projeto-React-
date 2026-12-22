import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import { ComponentProps } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useMealBudget } from '../../state/MealBudgetContext';
import { colors } from '../../theme';

export default function TabsLayout() {
  const { t } = useMealBudget();
  const { bottom } = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.brown,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: [styles.bar, { height: 76 + bottom, paddingBottom: 8 + bottom }],
        tabBarItemStyle: styles.item,
        tabBarLabelStyle: styles.label,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: t.tabs.home,
          tabBarIcon: ({ focused }) => <TabIcon name="home-outline" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="shopping"
        options={{
          title: t.tabs.shopping,
          tabBarIcon: ({ focused }) => <TabIcon name="bag-outline" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: t.tabs.settings,
          tabBarIcon: ({ focused }) => <TabIcon name="settings-outline" focused={focused} />,
        }}
      />
    </Tabs>
  );
}

type TabIconProps = {
  name: ComponentProps<typeof Ionicons>['name'];
  focused: boolean;
};

function TabIcon({ name, focused }: TabIconProps) {
  return (
    <View style={[styles.icon, focused && styles.focusedIcon]}>
      <Ionicons name={name} size={23} color={focused ? colors.brown : colors.muted} />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { paddingTop: 8, borderTopWidth: 0, elevation: 0, backgroundColor: colors.paper },
  item: { paddingBottom: 4 },
  label: { fontSize: 11, marginTop: 5 },
  icon: {
    width: 48,
    height: 30,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  focusedIcon: { backgroundColor: colors.sage },
});
