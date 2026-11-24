import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { DemoNotice, LinkText, PrimaryButton, StatusPill } from '../components/ui';
import { useDemoState } from '../state/DemoState';
import { colors, fonts } from '../theme';
import { Machine } from '../types';

function MachineCard({ machine, kind, onAction }: { machine: Machine; kind: 'reservation' | 'use'; onAction: () => void }) {
  const isReservation = kind === 'reservation';
  return (
    <View style={s.card}>
      <View style={s.cardHeader}>
        <View style={{ flex: 1, gap: 3 }}>
          <Text style={s.machineName}>{machine.label}</Text>
          <Text style={s.cardType}>{isReservation ? 'Reserva' : 'Uso presencial'}</Text>
        </View>
        <StatusPill status={machine.status} />
      </View>
      <Text style={s.cardCopy}>{isReservation ? 'A reserva real terá prazo; o contador não está ativo nesta versão.' : 'O tempo do ciclo será informado pelos sensores quando integrados.'}</Text>
      <PrimaryButton small title={isReservation ? 'Simular início do uso' : 'Encerrar uso (demo)'} onPress={onAction} />
    </View>
  );
}

export default function MyMachinesScreen() {
  const { machines, reservationMachineId, inUseMachineIds, cancelReservation, startReservedUse, finishUse } = useDemoState();
  const insets = useSafeAreaInsets();
  const reservation = machines.find((machine) => machine.id === reservationMachineId);
  const inUse = machines.filter((machine) => inUseMachineIds.includes(machine.id));

  return (
    <ScrollView style={s.screen} contentContainerStyle={[s.content, { paddingTop: insets.top + 10, paddingBottom: Math.max(insets.bottom, 18) + 10 }]}>
      <View style={s.header}>
        <Text style={s.title}>Minhas máquinas</Text>
        <Text style={s.subtitle}>Sua reserva e seus usos atuais.</Text>
        <DemoNotice compact />
      </View>

      <View style={s.sectionHeading}>
        <Text style={s.sectionTitle}>Reserva</Text>
        <Text style={s.count}>{reservation ? '1' : '0'} / 1</Text>
      </View>
      {reservation ? (
        <>
          <MachineCard machine={reservation} kind="reservation" onAction={startReservedUse} />
          <LinkText title="Cancelar reserva" onPress={cancelReservation} />
        </>
      ) : (
        <View style={s.emptyCard}><Text style={s.emptyText}>Sem reserva. Escolha uma máquina livre em Início.</Text></View>
      )}

      <View style={[s.sectionHeading, { marginTop: 6 }]}>
        <Text style={s.sectionTitle}>Em uso</Text>
        <Text style={s.count}>{inUse.length}</Text>
      </View>
      {inUse.length ? inUse.map((machine) => (
        <MachineCard key={machine.id} machine={machine} kind="use" onAction={() => finishUse(machine)} />
      )) : (
        <View style={s.emptyCard}><Text style={s.emptyText}>Nenhuma máquina em uso neste cenário.</Text></View>
      )}
      <Text style={s.footnote}>Uma reserva por vez; várias máquinas podem ficar em uso presencialmente.</Text>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.enamel },
  content: { paddingHorizontal: 20, paddingTop: 22, paddingBottom: 28, gap: 10 },
  header: { alignItems: 'flex-start', marginBottom: 8, gap: 4 },
  title: { fontFamily: fonts.bold, fontSize: 27, letterSpacing: -0.4, color: colors.ink },
  subtitle: { fontFamily: fonts.body, fontSize: 13, color: colors.muted, marginTop: 3 },
  sectionHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 },
  sectionTitle: { fontFamily: fonts.bold, fontSize: 18, color: colors.ink },
  count: { fontFamily: fonts.semi, fontSize: 12, color: colors.muted, backgroundColor: colors.tile, paddingHorizontal: 9, paddingVertical: 4, borderRadius: 10 },
  card: { backgroundColor: colors.white, borderRadius: 18, borderWidth: 1, borderColor: colors.grout, padding: 14, gap: 9 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  machineName: { fontFamily: fonts.bold, fontSize: 18, color: colors.ink },
  cardType: { fontFamily: fonts.semi, fontSize: 12, color: colors.muted },
  cardCopy: { fontFamily: fonts.body, fontSize: 12, lineHeight: 17, color: colors.inkSoft },
  emptyCard: { padding: 14, borderRadius: 16, backgroundColor: colors.tile },
  emptyText: { fontFamily: fonts.body, fontSize: 13, lineHeight: 19, color: colors.inkSoft },
  footnote: { fontFamily: fonts.body, fontSize: 12, lineHeight: 17, color: colors.muted, marginTop: 4 },
});
