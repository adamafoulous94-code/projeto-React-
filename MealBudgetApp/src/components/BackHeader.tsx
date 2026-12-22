import { Href, router } from 'expo-router';
import { Text, View } from 'react-native';
import { useMealBudget } from '../state/MealBudgetContext';
import { shared } from '../theme';
import { IconButton } from './IconButton';

// Na web dá para abrir um ecrã diretamente pelo URL e aí não há para onde voltar.
export function goBack(fallback: Href = '/') {
  if (router.canGoBack()) router.back();
  else router.replace(fallback);
}

export function BackHeader({ title }: { title: string }) {
  const { t } = useMealBudget();
  return (
    <View style={shared.row}>
      <IconButton icon="chevron-back" label={t.common.goBack} onPress={() => goBack()} />
      <Text accessibilityRole="header" style={[shared.heading, shared.fill]}>
        {title}
      </Text>
    </View>
  );
}
