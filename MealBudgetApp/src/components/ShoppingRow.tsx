import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ShoppingItem } from '../domain/plan';
import { formatMoney } from '../i18n';
import { useMealBudget } from '../state/MealBudgetContext';
import { colors, shared } from '../theme';

type Props = {
  item: ShoppingItem;
  checked: boolean;
  onToggle: () => void;
};

export function ShoppingRow({ item, checked, onToggle }: Props) {
  const { language, t } = useMealBudget();
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityLabel={item.name[language]}
      accessibilityState={{ checked }}
      aria-checked={checked}
      onPress={onToggle}
      style={({ pressed }) => [styles.row, pressed && shared.pressed]}
    >
      <Ionicons
        name={checked ? 'checkmark-circle' : 'ellipse-outline'}
        size={25}
        color={checked ? colors.brown : colors.muted}
      />
      <View style={styles.info}>
        <Text style={[shared.text, checked && styles.checkedName]}>{item.name[language]}</Text>
        <Text style={shared.small}>
          {item.packs} × {item.packSize} {item.unit} ·{' '}
          {t.shopping.needed(`${item.quantity} ${item.unit}`)}
        </Text>
      </View>
      <Text style={[shared.text, styles.price]}>{formatMoney(item.totalCents, language)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 22,
    gap: 12,
    backgroundColor: colors.paper,
  },
  info: { flex: 1, gap: 4 },
  checkedName: { textDecorationLine: 'line-through', color: colors.muted },
  price: { fontWeight: '600' },
});
