import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MachineView } from '../components/MachineView';
import { DemoNotice, Wordmark } from '../components/ui';
import { useDemoState } from '../state/DemoState';
import { colors, fonts } from '../theme';
import { Machine, MachineKind, RootStackParamList } from '../types';
import { usePagerGestureLock } from '../navigation/PagerGestureContext';

function Row({ title, kind, machines, onOpen }: { title: string; kind: MachineKind; machines: Machine[]; onOpen: (m: Machine) => void }) {
  const setPagingEnabled = usePagerGestureLock();
  const inSection = machines.filter((machine) => machine.kind === kind);
  const availableCount = inSection.filter((machine) => machine.status === 'free').length;

  return (
    <View style={s.machineSection}>
      <View style={s.sectionHeading}>
        <View>
          <Text style={s.sectionTitle}>{title}</Text>
          <Text style={s.sectionSub}>{inSection.length} máquinas • {availableCount} livres</Text>
        </View>
        <View style={s.sectionMark}><Text style={s.sectionMarkText}>{kind === 'dryer' ? 'SEC' : 'LAV'}</Text></View>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={s.row}
        onTouchStart={() => setPagingEnabled(false)}
        onTouchEnd={() => setPagingEnabled(true)}
        onTouchCancel={() => setPagingEnabled(true)}
      >
        {inSection.map((machine) => <MachineView key={machine.id} machine={machine} onOpen={onOpen} />)}
      </ScrollView>
    </View>
  );
}

function Stat({ value, label, color }: { value: number; label: string; color: string }) {
  return (
    <View style={s.stat}>
      <View style={[s.statDot, { backgroundColor: color }]} />
      <Text style={s.statValue}>{value}</Text>
      <Text style={s.statLabel}>{label}</Text>
    </View>
  );
}

export default function HomeScreen() {
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const insets = useSafeAreaInsets();
  const { machines } = useDemoState();
  const open = (machine: Machine) => nav.navigate('MachineDetail', { machineId: machine.id });
  const free = machines.filter((machine) => machine.status === 'free').length;
  const inUse = machines.filter((machine) => machine.status === 'in_use').length;
  const reserved = machines.filter((machine) => machine.status === 'reserved').length;

  return (
    <ScrollView style={s.screen} contentContainerStyle={{ paddingBottom: 24 }}>
      <View style={[s.header, { paddingTop: insets.top + 10 }]}>
        <View style={s.brandLine}>
          <Wordmark size={31} color={colors.ink} />
          <DemoNotice compact />
        </View>
        <Text style={s.greeting}>Sua lavanderia,{ '\n' }mais simples.</Text>
        <Text style={s.subtitle}>Toque em uma máquina para ver as opções. Deslize para mudar de tela.</Text>
      </View>

      <View style={s.stats}>
        <Stat value={free} label="livres" color={colors.free} />
        <Stat value={inUse} label="em uso" color={colors.inUse} />
        <Stat value={reserved} label="reservadas" color={colors.reserved} />
      </View>

      <Row title="Secadoras" kind="dryer" machines={machines} onOpen={open} />
      <Row title="Lavadoras" kind="washer" machines={machines} onOpen={open} />

      <View style={s.legend}>
        <Text style={s.legendTitle}>Como navegar</Text>
        <Text style={s.legendCopy}>Arraste as fileiras para ver as máquinas. Deslize no cabeçalho ou no espaço livre para trocar de tela.</Text>
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.enamel },
  header: { paddingHorizontal: 22, paddingBottom: 20, backgroundColor: colors.tile, borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
  brandLine: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 },
  greeting: { fontFamily: fonts.bold, fontSize: 31, lineHeight: 35, color: colors.ink, letterSpacing: -0.6 },
  subtitle: { fontFamily: fonts.body, fontSize: 14, lineHeight: 20, color: colors.inkSoft, marginTop: 8, maxWidth: 300 },
  stats: { flexDirection: 'row', marginHorizontal: 18, marginTop: 16, marginBottom: 8, padding: 12, backgroundColor: colors.white, borderRadius: 18, borderWidth: 1, borderColor: colors.grout },
  stat: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5 },
  statDot: { width: 8, height: 8, borderRadius: 4 },
  statValue: { fontFamily: fonts.bold, fontSize: 17, color: colors.ink },
  statLabel: { fontFamily: fonts.semi, fontSize: 11, color: colors.muted },
  machineSection: { marginTop: 18 },
  sectionHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginHorizontal: 22, marginBottom: 10 },
  sectionTitle: { fontFamily: fonts.bold, fontSize: 21, color: colors.ink },
  sectionSub: { fontFamily: fonts.body, fontSize: 12, color: colors.muted, marginTop: 1 },
  sectionMark: { width: 38, height: 32, alignItems: 'center', justifyContent: 'center', borderRadius: 11, backgroundColor: colors.tile },
  sectionMarkText: { fontFamily: fonts.bold, fontSize: 10, letterSpacing: 0.5, color: colors.inkSoft },
  row: { paddingHorizontal: 18, gap: 10 },
  legend: { marginTop: 22, marginHorizontal: 20, padding: 14, borderRadius: 16, backgroundColor: colors.tile },
  legendTitle: { fontFamily: fonts.semi, fontSize: 13, color: colors.ink },
  legendCopy: { fontFamily: fonts.body, fontSize: 12, lineHeight: 17, color: colors.inkSoft, marginTop: 3 },
});
