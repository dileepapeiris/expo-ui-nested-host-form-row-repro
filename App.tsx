import {
  BottomSheet,
  Button,
  Form,
  Group,
  Host,
  HStack,
  RNHostView,
  Section,
  Spacer,
  Text,
  Toggle,
  VStack,
} from '@expo/ui/swift-ui';
import {
  background,
  buttonStyle,
  controlSize,
  font,
  foregroundStyle,
  labelsHidden,
  listRowBackground,
  presentationDetents,
  scrollContentBackground,
  tint,
  type PresentationDetent,
} from '@expo/ui/swift-ui/modifiers';
import { StatusBar } from 'expo-status-bar';
import { type ReactNode, useState } from 'react';
import { StyleSheet, Switch, Text as RNText, useWindowDimensions, View } from 'react-native';

const TEA = '#1F5C3F';
const LEAF = '#3E8E5E';
const CREAM = '#F5EEDC';
const CARD = '#FFFBF1';
const COPPER = '#B5651D';
const INK = '#2B2118';

const ESTATES = [
  'Pedro, Nuwara Eliya',
  'Labookellie, Ramboda',
  'Glenloch, Katukithula',
  'Dambatenne, Haputale',
  'Bogawantalawa, Dimbula',
  'Loolecondera, Deltota',
  'Kenmare, Agarapatana',
  'Uva Highlands, Passara',
];

export default function App() {
  const [open, setOpen] = useState(false);
  const [detent, setDetent] = useState<PresentationDetent>('medium');
  const { height } = useWindowDimensions();
  // Enough estates to keep the switches below the half-height sheet.
  const estates = ESTATES.slice(0, Math.max(4, Math.round((height - 400) / 70)));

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

      <Host matchContents style={styles.host}>
        <BottomSheet
          isPresented={open}
          onIsPresentedChange={setOpen}
          onDismiss={() => setDetent('medium')}
          anchor={
            <Button
              label="Open the estate log"
              onPress={() => setOpen(true)}
              modifiers={[buttonStyle('borderedProminent'), controlSize('large'), tint(COPPER)]}
            />
          }>
          <Group
            modifiers={[
              presentationDetents(['medium', 'large'], { selection: detent, onSelectionChange: setDetent }),
            ]}>
            <Form modifiers={[scrollContentBackground('hidden'), background(CREAM), tint(LEAF)]}>
              <Section title="Estates on the morning round">
                <Button
                  label="Grow sheet"
                  onPress={() => setDetent('large')}
                  modifiers={[listRowBackground(CARD), foregroundStyle(COPPER)]}
                />
                {estates.map((estate) => (
                  <Text key={estate} modifiers={[listRowBackground(CARD), foregroundStyle(INK)]}>
                    {estate}
                  </Text>
                ))}
              </Section>
              <Section title="Factory switches">
                <Row title="Withering fans" variant="Toggle, no nested Host">
                  <Toggle isOn modifiers={[labelsHidden()]} />
                </Row>
                <Row title="Rolling room" variant="Nested Host, matchContents">
                  <RNHostView matchContents>
                    <View>
                      <Host matchContents>
                        <Toggle isOn modifiers={[labelsHidden()]} />
                      </Host>
                    </View>
                  </RNHostView>
                </Row>
                <Row title="Drying oven" variant="Nested Host, fixed size">
                  <RNHostView matchContents>
                    <View>
                      <Host style={styles.toggle}>
                        <Toggle isOn modifiers={[labelsHidden()]} />
                      </Host>
                    </View>
                  </RNHostView>
                </Row>
                <Row title="Sorting belt" variant="React Native Switch">
                  <RNHostView matchContents>
                    <View>
                      <Switch value trackColor={{ true: LEAF }} />
                    </View>
                  </RNHostView>
                </Row>
              </Section>
            </Form>
          </Group>
        </BottomSheet>
      </Host>
      <StatusBar style="light" />
    </View>
  );
}

function Row({ title, variant, children }: { title: string; variant: string; children: ReactNode }) {
  return (
    <HStack modifiers={[listRowBackground(CARD)]}>
      <VStack alignment="leading" spacing={2}>
        <Text modifiers={[foregroundStyle(INK), font({ weight: 'semibold' })]}>{title}</Text>
        <Text modifiers={[foregroundStyle(TEA), font({ textStyle: 'caption' })]}>{variant}</Text>
      </VStack>
      <Spacer />
      {children}
    </HStack>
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
  host: { alignSelf: 'center', marginTop: 28 },
  toggle: { width: 61, height: 28 },
});
