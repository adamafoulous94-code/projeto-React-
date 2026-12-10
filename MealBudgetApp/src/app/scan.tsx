import Ionicons from '@expo/vector-icons/Ionicons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { AppState, Linking, Platform, Text, TextInput, View } from 'react-native';
import { BackHeader, Button, colors, Screen, styles } from '../components/ui';
import { useMealBudget } from '../state/MealBudgetContext';

export default function ScanScreen() {
  const { state, shopping, markPurchased, copy } = useMealBudget();
  const [permission, requestPermission] = useCameraPermissions();
  const [code, setCode] = useState('');
  const [manual, setManual] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [cameraError, setCameraError] = useState(false);
  const [active, setActive] = useState(AppState.currentState === 'active');
  const locked = useRef(false);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', status => setActive(status === 'active'));
    return () => subscription.remove();
  }, []);

  function acceptCode(value: string) {
    if (locked.current) return;
    const normalized = value.trim();
    if (!/^\d{8,14}$/.test(normalized)) { setError(copy('Escreve um código de barras com 8 a 14 algarismos.', 'Enter a barcode with 8 to 14 digits.')); return; }
    locked.current = true;
    setError('');
    setCode(normalized);
    const known = shopping.find(item => item.id === state.barcodes[normalized]);
    if (known) {
      markPurchased(known.id);
      setMessage(`${known.name[state.language]} — ${copy('assinalado na lista.', 'checked off your list.')}`);
    }
  }

  function reset() { locked.current = false; setCode(''); setMessage(''); setManual(''); setError(''); }

  return <Screen bottom>
    <BackHeader title={copy('Ler um produto', 'Scan an item')} />
    <Text style={styles.title}>{copy('Do cesto\npara a lista.', 'From your basket\nto your list.')}</Text>
    {!code && <>
      {Platform.OS !== 'web' && permission?.granted && active && !cameraError ? <View style={{ height: 250, overflow: 'hidden', borderRadius: 24 }}>
        <CameraView style={{ flex: 1 }} facing="back" barcodeScannerSettings={{ barcodeTypes: ['ean13', 'ean8', 'upc_a', 'upc_e', 'code128'] }}
          onBarcodeScanned={result => acceptCode(result.data)} onMountError={() => setCameraError(true)} />
      </View> : <View style={[styles.notice, { alignItems: 'center', paddingVertical: 28, gap: 16 }]}>
        <Ionicons name="scan-outline" size={48} color={colors.brown} />
        <Text style={[styles.muted, { textAlign: 'center' }]}>{Platform.OS === 'web'
          ? copy('A leitura pela câmara está disponível na app Android/iOS. Aqui podes introduzir o código.', 'Camera scanning is available in the Android/iOS app. You can enter the code here.')
          : cameraError ? copy('Não foi possível abrir a câmara. Podes introduzir o código abaixo.', 'Could not open the camera. You can enter the code below.')
            : copy('A câmara só é usada para ler o código de barras. Não guardamos fotografias.', 'The camera is only used to read barcodes. We do not save photos.')}</Text>
        {Platform.OS !== 'web' && !permission?.granted && <Button label={permission?.canAskAgain === false ? copy('Abrir definições do telemóvel', 'Open phone settings') : copy('Permitir câmara', 'Allow camera')}
          onPress={() => { setError(''); void (permission?.canAskAgain === false ? Linking.openSettings() : requestPermission()).catch(() => setError(copy('Não foi possível pedir acesso à câmara. Usa o código manual.', 'Could not request camera access. Enter the code manually.'))); }} />}
      </View>}
      <Text style={styles.muted}>{copy('Aponta para um código de barras ou escreve-o abaixo.', 'Point at a barcode or type it below.')}</Text>
      <TextInput accessibilityLabel={copy('Código de barras', 'Barcode')} placeholder={copy('Código de barras', 'Barcode')} placeholderTextColor={colors.muted} value={manual} onChangeText={setManual} maxLength={14} keyboardType="number-pad" style={styles.input} />
      {error !== '' && <Text accessibilityRole="alert" style={styles.error}>{error}</Text>}
      <Button label={copy('Usar este código', 'Use this code')} onPress={() => acceptCode(manual)} />
    </>}
    {code !== '' && <>
      <View style={styles.notice}><Text style={styles.eyebrow}>{copy('CÓDIGO LIDO', 'BARCODE READ')}</Text><Text selectable style={styles.heading}>{code}</Text></View>
      {message ? <View style={{ gap: 20 }}><Text accessibilityLiveRegion="polite" style={styles.heading}>{message}</Text><Button label={copy('Ler outro produto', 'Scan another item')} onPress={reset} /><Button label={copy('Voltar às compras', 'Back to shopping')} onPress={() => router.canGoBack() ? router.back() : router.replace('/shopping')} secondary /></View>
        : <View style={{ gap: 14 }}>
          <Text style={styles.heading}>{copy('Qual produto é este?', 'Which item is this?')}</Text>
          <Text style={styles.muted}>{copy('Ainda não conhecemos este código. Escolhe o produto para guardar a associação neste telemóvel e assinalá-lo na lista.', 'We do not know this code yet. Choose the item to save the link on this phone and check it off your list.')}</Text>
          {shopping.map(item => <Button key={item.id} label={item.name[state.language]} secondary onPress={() => { markPurchased(item.id, code); setMessage(`${item.name[state.language]} — ${copy('assinalado na lista.', 'checked off your list.')}`); }} />)}
          <Button label={copy('Cancelar leitura', 'Cancel scan')} onPress={reset} />
        </View>}
    </>}
  </Screen>;
}
