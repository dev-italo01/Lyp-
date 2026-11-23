import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MachineView } from '../components/MachineView';
import { Wordmark } from '../components/ui';
import { machines } from '../data/machines';
import { colors, fonts } from '../theme';
import { Machine, MachineKind, RootStackParamList } from '../types';

// Azulejo da parede: fileiras com juntas deslocadas.
function Tiles() {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {Array.from({ length: 14 }).map((_, r) => (
        <View key={r} style={{ flexDirection: 'row', height: 38, marginLeft: r % 2 ? -32 : 0, borderBottomWidth: 1, borderColor: colors.grout }}>
          {Array.from({ length: 8 }).map((_, c) => <View key={c} style={{ width: 64, borderRightWidth: 1, borderColor: colors.grout }} />)}
        </View>
      ))}
    </View>
  );
}

function Row({ title, kind, onOpen, onReserve }: { title: string; kind: MachineKind; onOpen: (m: Machine) => void; onReserve: (m: Machine) => void }) {
  return (
    <View>
      <View style={s.plaque}><Text style={s.plaqueText}>{title}</Text></View>
      {/* Arrastar para os lados: cada fileira rola na horizontal. */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.row}>
        {machines.filter((m) => m.kind === kind).map((m) => <MachineView key={m.id} machine={m} onOpen={onOpen} onReserve={onReserve} />)}
      </ScrollView>
    </View>
  );
}

export default function HomeScreen() {
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const insets = useSafeAreaInsets();
  const open = (m: Machine) => nav.navigate('MachineDetail', { machineId: m.id });
  // Fase 1: a reserva é simulada. Na Fase 2 vai ao servidor.
  const reserve = (m: Machine) => Alert.alert('Reserva simulada', `${m.label} reservada por 15 minutos.`);
  return (
    // Arrastar para cima e para baixo: a tela rola na vertical.
    <ScrollView style={{ flex: 1, backgroundColor: colors.floor }}>
      <View style={{ backgroundColor: colors.tile, overflow: 'hidden', paddingBottom: 20 }}>
        <Tiles />
        <View style={{ paddingTop: insets.top + 12, paddingHorizontal: 20, paddingBottom: 16, gap: 6 }}>
          <Wordmark size={32} color={colors.ink} />
          <Text style={s.sub}>Você está na lavanderia. Toque numa máquina livre para reservar.</Text>
        </View>
        <Row title="Secadoras" kind="dryer" onOpen={open} onReserve={reserve} />
      </View>
      <View style={s.skirting} />
      <View style={{ paddingTop: 18, paddingBottom: 28 }}>
        <Row title="Lavadoras" kind="washer" onOpen={open} onReserve={reserve} />
        <Text style={s.hint}>Arraste para os lados, para cima ou para baixo para ver todas as máquinas.</Text>
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  sub: { fontFamily: fonts.body, fontSize: 15, color: colors.inkSoft },
  plaque: { marginHorizontal: 20, marginBottom: 12, alignSelf: 'flex-start', backgroundColor: colors.ink, borderRadius: 8, paddingHorizontal: 14, paddingVertical: 6 },
  plaqueText: { fontFamily: fonts.bold, fontSize: 14, color: colors.white },
  row: { paddingHorizontal: 20, gap: 12 },
  skirting: { height: 8, backgroundColor: colors.rimDark },
  hint: { fontFamily: fonts.body, fontSize: 13, color: colors.inkSoft, textAlign: 'center', paddingHorizontal: 20, paddingTop: 16 },
});
