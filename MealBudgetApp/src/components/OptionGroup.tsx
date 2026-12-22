import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, shared } from '../theme';

type Props<T> = {
  label: string;
  options: { value: T; label: string }[];
  selected: T;
  onSelect: (value: T) => void;
};

export function OptionGroup<T extends string | number>({
  label,
  options,
  selected,
  onSelect,
}: Props<T>) {
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={label} style={shared.row}>
      {options.map((option) => {
        const isSelected = option.value === selected;
        return (
          <Pressable
            key={option.value}
            accessibilityRole="radio"
            accessibilityState={{ checked: isSelected }}
            aria-checked={isSelected}
            onPress={() => onSelect(option.value)}
            style={({ pressed }) => [
              styles.option,
              isSelected && styles.selected,
              pressed && shared.pressed,
            ]}
          >
            <Text style={[styles.label, isSelected && styles.selectedLabel]}>{option.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  option: {
    flex: 1,
    minHeight: 52,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.sage,
  },
  selected: { backgroundColor: colors.brown },
  label: { fontSize: 16, fontWeight: '600', textAlign: 'center', color: colors.brown },
  selectedLabel: { color: colors.paper },
});
