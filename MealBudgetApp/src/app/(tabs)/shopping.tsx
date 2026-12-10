import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { FlatList, Pressable, Text, View } from 'react-native';
import { Button, colors, Screen, StorageNotice, styles } from '../../components/ui';
import { PRICE_DATE } from '../../data/catalogue';
import { money } from '../../domain/plan';
import { useMealBudget } from '../../state/MealBudgetContext';

export default function ShoppingScreen() {
  const { state, shopping, totalCents, toggleItem, clearChecked, copy } = useMealBudget();
  const purchased = shopping.filter(item => state.checked.includes(item.id));
  const checkedCents = purchased.reduce((sum, item) => sum + item.totalCents, 0);
  return <Screen scroll={false}>
    <FlatList data={shopping} keyExtractor={item => item.id} contentContainerStyle={styles.content}
      ListHeaderComponent={<View style={{ gap: 20, marginBottom: 4 }}>
        <Text style={styles.eyebrow}>{copy('DO PLANO PARA O CESTO.', 'FROM YOUR PLAN TO YOUR BASKET.')}</Text>
        <Text accessibilityRole="header" style={styles.title}>{copy('Só o que\nfaz falta.', 'Just what\nyou need.')}</Text>
        <View style={styles.card}>
          <View style={styles.between}><Text style={styles.heading}>{copy('Lista da semana', 'This week’s list')}</Text><Text style={styles.heading}>{money(totalCents, state.language)}</Text></View>
          <Text accessibilityLiveRegion="polite" style={styles.muted}>{purchased.length}/{shopping.length} {copy('produtos no cesto', 'items in your basket')} · {money(checkedCents, state.language)}</Text>
          <Button label={copy('Ler código de barras', 'Scan a barcode')} onPress={() => router.push('/scan')} secondary />
        </View>
      </View>}
      renderItem={({ item }) => {
        const checked = state.checked.includes(item.id);
        return <Pressable accessibilityRole="checkbox" accessibilityState={{ checked }} aria-checked={checked} accessibilityLabel={item.name[state.language]}
          onPress={() => toggleItem(item.id)} style={({ pressed }) => [styles.card, styles.row, { padding: 16 }, pressed && styles.pressed]}>
          <Ionicons name={checked ? 'checkmark-circle' : 'ellipse-outline'} size={25} color={checked ? colors.brown : colors.muted} />
          <View style={{ flex: 1, gap: 4 }}>
            <Text style={[styles.text, checked && { textDecorationLine: 'line-through', color: colors.muted }]}>{item.name[state.language]}</Text>
            <Text style={[styles.muted, { fontSize: 12 }]}>{item.packs} × {item.packSize} {item.unit} · {copy('precisas de', 'you need')} {item.quantity} {item.unit}</Text>
          </View>
          <Text style={[styles.text, { fontWeight: '600' }]}>{money(item.totalCents, state.language)}</Text>
        </Pressable>;
      }}
      ListFooterComponent={<View style={{ gap: 16, marginTop: 8 }}>
        {purchased.length > 0 && <Button label={copy('Desmarcar produtos', 'Uncheck items')} onPress={clearChecked} secondary />}
        <Text style={styles.muted}>{copy('Estimativa para embalagens completas, sem descontar a despensa. Catálogo demonstrativo de ', 'Estimate for whole packages, without deducting pantry stock. Demo catalogue dated ')}{new Intl.DateTimeFormat(state.language === 'pt' ? 'pt-PT' : 'en-GB').format(new Date(`${PRICE_DATE}T12:00:00`))}.</Text>
        <StorageNotice />
      </View>} />
  </Screen>;
}
