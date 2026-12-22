import { StyleSheet } from 'react-native';

export const colors = {
  background: '#F7F8F2',
  paper: '#FFFFFF',
  ink: '#171A14',
  muted: '#6E746B',
  brown: '#432D03',
  sage: '#E8EFE3',
  lime: '#D5E8AA',
  border: '#E5E8DF',
  danger: '#A23A26',
};

// Estilos partilhados por vários ecrãs. O que só é usado num sítio fica nesse ficheiro.
export const shared = StyleSheet.create({
  title: { fontSize: 32, lineHeight: 40, fontWeight: '700', letterSpacing: -1, color: colors.ink },
  heading: { fontSize: 20, lineHeight: 27, fontWeight: '700', color: colors.ink },
  text: { fontSize: 16, lineHeight: 24, color: colors.ink },
  muted: { fontSize: 14, lineHeight: 21, color: colors.muted },
  small: { fontSize: 12, lineHeight: 18, color: colors.muted },
  eyebrow: {
    fontSize: 10,
    lineHeight: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
    color: colors.brown,
  },
  error: { fontSize: 14, lineHeight: 21, color: colors.danger },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  between: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  card: { padding: 20, borderRadius: 22, backgroundColor: colors.paper, gap: 14 },
  notice: { padding: 16, borderRadius: 16, backgroundColor: colors.sage, gap: 8 },
  input: {
    minHeight: 54,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 15,
    backgroundColor: colors.paper,
    fontSize: 18,
    color: colors.ink,
  },
  fill: { flex: 1 },
  pressed: { opacity: 0.72 },
});
