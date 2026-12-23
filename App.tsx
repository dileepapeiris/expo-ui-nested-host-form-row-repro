import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text as RNText, View } from 'react-native';

const TEA = '#1F5C3F';
const CREAM = '#F5EEDC';

export default function App() {
  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <RNText style={styles.kicker}>CEYLON HILL COUNTRY</RNText>
        <RNText style={styles.title}>Tea Estate Log</RNText>
        <RNText style={styles.subtitle}>Uva · Nuwara Eliya · Dimbula</RNText>
      </View>

      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: TEA },
  header: { alignItems: 'center', paddingTop: 96, paddingHorizontal: 24 },
  kicker: { color: '#E4C590', fontSize: 12, fontWeight: '700', letterSpacing: 3 },
  title: { color: CREAM, fontSize: 34, fontWeight: '800', marginTop: 6 },
  subtitle: { color: '#BFD8C4', fontSize: 15, marginTop: 6 },
});
