import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, shared } from '../theme';

type Props = {
  label: string;
  onPress: () => void;
  secondary?: boolean;
};

export function Button({ label, onPress, secondary = false }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        secondary && styles.secondary,
        pressed && shared.pressed,
      ]}
    >
      <Text style={[styles.label, secondary && styles.secondaryLabel]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 52,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.brown,
  },
  secondary: { backgroundColor: colors.sage },
  label: { fontSize: 16, fontWeight: '600', textAlign: 'center', color: colors.paper },
  secondaryLabel: { color: colors.brown },
});
