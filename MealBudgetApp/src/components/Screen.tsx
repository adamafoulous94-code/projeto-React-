import { PropsWithChildren } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';

type Props = PropsWithChildren<{
  /** Desligar quando o ecrã já tem a sua própria lista com scroll. */
  scroll?: boolean;
  /** Ecrãs dentro das tabs não precisam: a barra de baixo já trata desse espaço. */
  bottomInset?: boolean;
}>;

export function Screen({ children, scroll = true, bottomInset = false }: Props) {
  return (
    <SafeAreaView
      style={styles.screen}
      edges={bottomInset ? ['top', 'left', 'right', 'bottom'] : ['top', 'left', 'right']}
    >
      <View style={styles.frame}>
        {scroll ? (
          <ScrollView contentContainerStyle={screenContent} keyboardShouldPersistTaps="handled">
            {children}
          </ScrollView>
        ) : (
          children
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  frame: { flex: 1, width: '100%', maxWidth: 700, alignSelf: 'center' },
  content: { flexGrow: 1, padding: 24, paddingTop: 26, paddingBottom: 28, gap: 22 },
});

export const screenContent = styles.content;
