import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { PropsWithChildren, useState } from 'react';
import { Image, ImageSourcePropType, Pressable, ScrollView, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useMealBudget } from '../state/MealBudgetContext';

export const colors = { background: '#F7F8F2', paper: '#FFFFFF', ink: '#171A14', muted: '#6E746B', brown: '#432D03', sage: '#E8EFE3', lime: '#D5E8AA', border: '#E5E8DF', danger: '#A23A26' };
export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  frame: { flex: 1, width: '100%', maxWidth: 700, alignSelf: 'center' },
  content: { padding: 24, paddingTop: 26, paddingBottom: 28, gap: 24, flexGrow: 1 },
  title: { fontSize: 32, lineHeight: 40, fontWeight: '700', letterSpacing: -1, color: colors.ink },
  heading: { fontSize: 20, fontWeight: '700', color: colors.ink, lineHeight: 27 },
  text: { fontSize: 16, lineHeight: 24, color: colors.ink },
  muted: { fontSize: 14, lineHeight: 21, color: colors.muted },
  eyebrow: { fontSize: 10, lineHeight: 16, fontWeight: '700', letterSpacing: 0.3, color: colors.brown },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  between: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  card: { padding: 20, borderRadius: 22, backgroundColor: colors.paper, gap: 14 },
  iconButton: { width: 44, height: 44, borderRadius: 15, backgroundColor: colors.sage, alignItems: 'center', justifyContent: 'center' },
  button: { minHeight: 52, borderRadius: 17, backgroundColor: colors.brown, paddingHorizontal: 20, paddingVertical: 14, alignItems: 'center', justifyContent: 'center' },
  buttonText: { fontSize: 16, fontWeight: '600', color: colors.paper, textAlign: 'center' },
  input: { backgroundColor: colors.paper, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 16, paddingVertical: 14, borderRadius: 15, fontSize: 18, color: colors.ink, minHeight: 54 },
  notice: { backgroundColor: colors.sage, borderRadius: 16, padding: 16, gap: 8 },
  error: { color: colors.danger, fontSize: 14, lineHeight: 21 },
  pressed: { opacity: 0.72 },
});

export function Screen({ children, scroll = true, bottom = false, compact = false }: PropsWithChildren<{ scroll?: boolean; bottom?: boolean; compact?: boolean }>) {
  return <SafeAreaView style={styles.screen} edges={bottom ? ['top', 'left', 'right', 'bottom'] : ['top', 'left', 'right']}>
    <View style={styles.frame}>
      {scroll ? <ScrollView contentContainerStyle={[styles.content, compact && { gap: 20 }]} keyboardShouldPersistTaps="handled">{children}</ScrollView> : children}
    </View>
  </SafeAreaView>;
}

export function Button({ label, onPress, disabled = false, secondary = false }: { label: string; onPress: () => void; disabled?: boolean; secondary?: boolean }) {
  return <Pressable accessibilityRole="button" disabled={disabled} onPress={onPress}
    style={({ pressed }) => [styles.button, secondary && { backgroundColor: colors.sage }, (disabled || pressed) && styles.pressed]}>
    <Text style={[styles.buttonText, secondary && { color: colors.brown }]}>{label}</Text>
  </Pressable>;
}

export function BackHeader({ title }: { title: string }) {
  const { copy } = useMealBudget();
  return <View style={styles.row}>
    <Pressable accessibilityRole="button" accessibilityLabel={copy('Voltar', 'Go back')} style={styles.iconButton}
      onPress={() => router.canGoBack() ? router.back() : router.replace('/')}>
      <Ionicons name="chevron-back" size={24} color={colors.brown} />
    </Pressable>
    <Text style={[styles.heading, { flex: 1 }]}>{title}</Text>
  </View>;
}

export function FoodImage({ source, label, style }: { source: ImageSourcePropType; label: string; style: ViewStyle }) {
  const [failed, setFailed] = useState(false);
  return <View style={[{ backgroundColor: colors.sage, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' }, style]}>
    {failed ? <Ionicons name="restaurant-outline" size={32} color={colors.brown} />
      : <Image source={source} accessibilityLabel={label} resizeMode="cover" style={{ width: '100%', height: '100%' }} onError={() => setFailed(true)} />}
  </View>;
}

export function StorageNotice() {
  const { storageError, copy } = useMealBudget();
  return storageError ? <Text accessibilityRole="alert" style={styles.error}>{copy('Não foi possível guardar os dados neste dispositivo. As alterações podem perder-se ao fechar a app.', 'Could not save data on this device. Changes may be lost when you close the app.')}</Text> : null;
}
