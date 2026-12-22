import Ionicons from '@expo/vector-icons/Ionicons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { ReactNode, useEffect, useState } from 'react';
import { AppState, Linking, Platform, StyleSheet, Text, View } from 'react-native';
import { useMealBudget } from '../state/MealBudgetContext';
import { colors, shared } from '../theme';
import { Button } from './Button';

export function BarcodeCamera({ onScan }: { onScan: (code: string) => void }) {
  const { t } = useMealBudget();
  const [permission, requestPermission] = useCameraPermissions();
  const [cameraFailed, setCameraFailed] = useState(false);
  const [permissionFailed, setPermissionFailed] = useState(false);
  const isAppActive = useIsAppActive();

  if (Platform.OS === 'web') return <CameraNotice text={t.scan.webOnly} />;
  if (cameraFailed) return <CameraNotice text={t.scan.cameraFailed} />;

  if (!permission?.granted) {
    // Depois de recusar de vez, o sistema já não mostra o pedido: só dá para mudar nas definições.
    const mustOpenSettings = permission?.canAskAgain === false;

    const askForCamera = async () => {
      setPermissionFailed(false);
      try {
        await (mustOpenSettings ? Linking.openSettings() : requestPermission());
      } catch {
        setPermissionFailed(true);
      }
    };

    return (
      <CameraNotice text={permissionFailed ? t.scan.permissionFailed : t.scan.cameraPrivacy}>
        <Button
          label={mustOpenSettings ? t.scan.openSettings : t.scan.allowCamera}
          onPress={askForCamera}
        />
      </CameraNotice>
    );
  }

  return (
    <View style={styles.camera}>
      {isAppActive && (
        <CameraView
          style={shared.fill}
          facing="back"
          barcodeScannerSettings={{ barcodeTypes: ['ean13', 'ean8', 'upc_a', 'upc_e', 'code128'] }}
          onBarcodeScanned={({ data }) => onScan(data)}
          onMountError={() => setCameraFailed(true)}
        />
      )}
    </View>
  );
}

function CameraNotice({ text, children }: { text: string; children?: ReactNode }) {
  return (
    <View style={[shared.notice, styles.notice]}>
      <Ionicons name="scan-outline" size={48} color={colors.brown} />
      <Text style={[shared.muted, styles.noticeText]}>{text}</Text>
      {children}
    </View>
  );
}

// Desliga a câmara quando a app vai para segundo plano.
function useIsAppActive() {
  const [isActive, setIsActive] = useState(AppState.currentState === 'active');
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (status) =>
      setIsActive(status === 'active'),
    );
    return () => subscription.remove();
  }, []);
  return isActive;
}

const styles = StyleSheet.create({
  camera: { height: 250, borderRadius: 24, overflow: 'hidden', backgroundColor: colors.sage },
  notice: { alignItems: 'center', paddingVertical: 28, gap: 16 },
  noticeText: { textAlign: 'center' },
});
