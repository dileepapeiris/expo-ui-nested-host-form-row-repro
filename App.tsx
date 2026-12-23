import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text as RNText, View } from 'react-native';

const TEA = '#1F5C3F';
const CREAM = '#F5EEDC';

export default function App() {
  return (
    <View style={styles.screen}>
      <View style={styles.hills}>
        <View style={[styles.hill, styles.hillBack]} />
        <View style={[styles.hill, styles.hillFront]} />
      </View>
      <View style={styles.header}>
        <View style={styles.emblem}>
          <View style={[styles.leaf, styles.leafLeft]} />
          <View style={[styles.leaf, styles.leafRight]} />
          <View style={styles.bud} />
        </View>
        <RNText style={styles.kicker}>CEYLON HILL COUNTRY</RNText>
        <RNText style={styles.title}>Tea Estate Log</RNText>
        <RNText style={styles.subtitle}>Uva · Nuwara Eliya · Dimbula</RNText>
      </View>

      <View style={styles.card}>
        <RNText style={styles.cardTitle}>Factory switches</RNText>
        <RNText style={styles.cardBody}>
          Open the log at half height, then tap Grow sheet. Watch the second switch as the last section slides into
          view.
        </RNText>
      </View>
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: TEA },
  hills: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 320, overflow: 'hidden' },
  hill: { position: 'absolute', width: 640, height: 640, borderRadius: 320 },
  hillBack: { left: -260, top: 40, backgroundColor: '#2A6B4A' },
  hillFront: { right: -300, top: 120, backgroundColor: '#327A55' },
  header: { alignItems: 'center', paddingTop: 96, paddingHorizontal: 24 },
  emblem: { width: 72, height: 72, marginBottom: 16, alignItems: 'center', justifyContent: 'flex-end' },
  leaf: {
    position: 'absolute',
    bottom: 6,
    width: 30,
    height: 58,
    borderTopLeftRadius: 30,
    borderBottomRightRadius: 30,
    backgroundColor: '#8CC084',
  },
  leafLeft: { left: 8, transform: [{ rotate: '-28deg' }] },
  leafRight: { right: 8, transform: [{ rotate: '28deg' }, { scaleX: -1 }] },
  bud: { width: 14, height: 30, borderRadius: 7, backgroundColor: '#C8E6A0', marginBottom: 34 },
  kicker: { color: '#E4C590', fontSize: 12, fontWeight: '700', letterSpacing: 3 },
  title: { color: CREAM, fontSize: 34, fontWeight: '800', marginTop: 6 },
  subtitle: { color: '#BFD8C4', fontSize: 15, marginTop: 6 },
  card: {
    marginHorizontal: 24,
    marginTop: 28,
    padding: 18,
    borderRadius: 18,
    backgroundColor: 'rgba(245, 238, 220, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(228, 197, 144, 0.45)',
  },
  cardTitle: { color: '#E4C590', fontSize: 16, fontWeight: '700' },
  cardBody: { color: CREAM, fontSize: 15, lineHeight: 21, marginTop: 6 },
});
