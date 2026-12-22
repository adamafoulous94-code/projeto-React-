import { useRef, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { BackHeader, goBack } from '../components/BackHeader';
import { BarcodeCamera } from '../components/BarcodeCamera';
import { Button } from '../components/Button';
import { Screen } from '../components/Screen';
import { getIngredient } from '../data/catalogue';
import { isValidBarcode } from '../domain/barcode';
import { useMealBudget } from '../state/MealBudgetContext';
import { colors, shared } from '../theme';

export default function ScanScreen() {
  const { t } = useMealBudget();
  const [code, setCode] = useState<string | null>(null);

  return (
    <Screen bottomInset>
      <BackHeader title={t.scan.title} />
      {code === null ? (
        <CodeInput onCode={setCode} />
      ) : (
        <ScanResult code={code} onReset={() => setCode(null)} />
      )}
    </Screen>
  );
}

function CodeInput({ onCode }: { onCode: (code: string) => void }) {
  const { barcodes, shopping, checkItem, t } = useMealBudget();
  const [typedCode, setTypedCode] = useState('');
  const [showError, setShowError] = useState(false);
  // A câmara dispara várias vezes por segundo; só interessa a primeira leitura válida.
  const alreadyRead = useRef(false);

  function readCode(value: string) {
    if (alreadyRead.current) return;
    const code = value.trim();
    if (!isValidBarcode(code)) {
      setShowError(true);
      return;
    }
    alreadyRead.current = true;

    const knownId = barcodes[code];
    if (shopping.some((item) => item.id === knownId)) checkItem(knownId);
    onCode(code);
  }

  return (
    <>
      <BarcodeCamera onScan={readCode} />
      <Text style={shared.muted}>{t.scan.instructions}</Text>
      <TextInput
        accessibilityLabel={t.scan.barcode}
        placeholder={t.scan.barcode}
        placeholderTextColor={colors.muted}
        value={typedCode}
        onChangeText={setTypedCode}
        maxLength={14}
        keyboardType="number-pad"
        style={shared.input}
      />
      {showError && (
        <Text accessibilityRole="alert" style={shared.error}>
          {t.scan.invalidCode}
        </Text>
      )}
      <Button label={t.scan.useCode} onPress={() => readCode(typedCode)} />
    </>
  );
}

function ScanResult({ code, onReset }: { code: string; onReset: () => void }) {
  const { barcodes, shopping, checkItem, linkBarcode, language, t } = useMealBudget();
  const productId: string | undefined = barcodes[code];

  function chooseProduct(id: string) {
    linkBarcode(code, id);
    checkItem(id);
  }

  function resultMessage(id: string) {
    const name = getIngredient(id).name[language];
    const isInList = shopping.some((item) => item.id === id);
    return isInList ? t.scan.checkedOff(name) : t.scan.notInList(name);
  }

  return (
    <>
      <View style={shared.notice}>
        <Text style={shared.eyebrow}>{t.scan.codeRead}</Text>
        <Text selectable style={shared.heading}>
          {code}
        </Text>
      </View>

      {productId ? (
        <View style={styles.actions}>
          <Text accessibilityLiveRegion="polite" style={shared.heading}>
            {resultMessage(productId)}
          </Text>
          <Button label={t.scan.scanAnother} onPress={onReset} />
          <Button label={t.scan.backToShopping} onPress={() => goBack('/shopping')} secondary />
        </View>
      ) : (
        <View style={styles.actions}>
          <Text style={shared.heading}>{t.scan.chooseProduct}</Text>
          <Text style={shared.muted}>{t.scan.chooseProductHint}</Text>
          {shopping.map((item) => (
            <Button
              key={item.id}
              label={item.name[language]}
              onPress={() => chooseProduct(item.id)}
              secondary
            />
          ))}
          <Button label={t.scan.cancel} onPress={onReset} />
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  actions: { gap: 14 },
});
