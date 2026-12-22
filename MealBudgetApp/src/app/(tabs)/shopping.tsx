import { router } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Button } from '../../components/Button';
import { Screen, screenContent } from '../../components/Screen';
import { ShoppingRow } from '../../components/ShoppingRow';
import { StorageNotice } from '../../components/StorageNotice';
import { PRICE_DATE } from '../../data/catalogue';
import { sumCents } from '../../domain/plan';
import { formatDate, formatMoney } from '../../i18n';
import { useMealBudget } from '../../state/MealBudgetContext';
import { shared } from '../../theme';

export default function ShoppingScreen() {
  const { shopping, totalCents, checked, toggleItem, uncheckAll, language, t } = useMealBudget();
  const inBasket = shopping.filter((item) => checked.includes(item.id));

  const header = (
    <View style={styles.header}>
      <Text accessibilityRole="header" style={shared.title}>
        {t.shopping.title}
      </Text>
      <View style={shared.card}>
        <View style={shared.between}>
          <Text style={shared.heading}>{t.shopping.weekTotal}</Text>
          <Text style={shared.heading}>{formatMoney(totalCents, language)}</Text>
        </View>
        <Text accessibilityLiveRegion="polite" style={shared.muted}>
          {t.shopping.progress(inBasket.length, shopping.length)} ·{' '}
          {formatMoney(sumCents(inBasket), language)}
        </Text>
        <Button label={t.shopping.scan} onPress={() => router.push('/scan')} secondary />
      </View>
    </View>
  );

  const footer = (
    <View style={styles.footer}>
      {inBasket.length > 0 && (
        <Button label={t.shopping.uncheckAll} onPress={uncheckAll} secondary />
      )}
      <Text style={shared.muted}>{t.shopping.priceNote(formatDate(PRICE_DATE, language))}</Text>
      <StorageNotice />
    </View>
  );

  return (
    <Screen scroll={false}>
      <FlatList
        data={shopping}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[screenContent, styles.list]}
        ListHeaderComponent={header}
        ListFooterComponent={footer}
        renderItem={({ item }) => (
          <ShoppingRow
            item={item}
            checked={checked.includes(item.id)}
            onToggle={() => toggleItem(item.id)}
          />
        )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { gap: 12 },
  header: { gap: 20, marginBottom: 8 },
  footer: { gap: 16, marginTop: 8 },
});
