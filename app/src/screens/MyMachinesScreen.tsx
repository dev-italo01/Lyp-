import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { PrimaryButton, StatusPill } from '../components/ui';
import { machines, myMachineIds } from '../data/machines';
import { mmss, useCountdown } from '../hooks/useCountdown';
import { colors, fonts } from '../theme';
import { Machine } from '../types';

function Item({ m }: { m: Machine }) {
  const sec = useCountdown(m.remainingSeconds);
  return (
    <View style={s.card}>
      <View style={s.top}>
        <Text style={s.name}>{m.label}</Text>
        <StatusPill status={m.status} />
      </View>
      {m.status === 'in_use' && (
        <Text style={s.lcd}>{mmss(sec)} <Text style={s.phase}>{m.phase}</Text></Text>
      )}
      {m.status === 'reserved' && (
        // Fase 3: o botão só abre a tranca de verdade perto da máquina, por Bluetooth.
        <PrimaryButton title="Abrir máquina" onPress={() => Alert.alert('Em breve', 'A abertura pela tranca chega na Fase 3.')} />
      )}
    </View>
  );
}

export default function MyMachinesScreen() {
  const mine = machines.filter((m) => myMachineIds.includes(m.id));
  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.enamel }} contentContainerStyle={s.content}>
      <Text style={s.title}>Minhas máquinas</Text>
      {mine.length === 0 ? (
        <Text style={s.empty}>Você ainda não está usando nenhuma máquina. Reserve uma na tela Início.</Text>
      ) : (
        mine.map((m) => <Item key={m.id} m={m} />)
      )}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  content: { padding: 24, paddingTop: 72, gap: 16 },
  title: { fontFamily: fonts.bold, fontSize: 30, color: colors.ink },
  empty: { fontFamily: fonts.body, fontSize: 16, color: colors.muted },
  card: { backgroundColor: colors.white, borderRadius: 20, borderWidth: 2, borderColor: colors.grout, borderBottomWidth: 5, padding: 16, gap: 14 },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  name: { fontFamily: fonts.bold, fontSize: 20, color: colors.ink },
  lcd: { fontFamily: fonts.lcd, fontSize: 34, color: colors.ink },
  phase: { fontFamily: fonts.semi, fontSize: 16, color: colors.muted },
});
