import { Text } from 'react-native';
import { useMealBudget } from '../state/MealBudgetContext';
import { shared } from '../theme';

export function StorageNotice() {
  const { storageError, t } = useMealBudget();
  if (!storageError) return null;
  return (
    <Text accessibilityRole="alert" style={shared.error}>
      {t.common.storageError}
    </Text>
  );
}
