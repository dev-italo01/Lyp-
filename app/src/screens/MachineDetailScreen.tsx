import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MachineView } from '../components/MachineView';
import { DemoNotice, LinkText, PrimaryButton, StatusPill } from '../components/ui';
import { useDemoState } from '../state/DemoState';
import { colors, fonts } from '../theme';
import { RootStackParamList } from '../types';

export default function MachineDetailScreen({ navigation, route }: NativeStackScreenProps<RootStackParamList, 'MachineDetail'>) {
  const { machines, reservationMachineId, inUseMachineIds, reserve, cancelReservation, startReservedUse, startWalkInUse, finishUse } = useDemoState();
  const insets = useSafeAreaInsets();
  const machine = machines.find((item) => item.id === route.params.machineId);
  if (!machine) return null;

  const isMyReservation = reservationMachineId === machine.id;
  const isMyUse = inUseMachineIds.includes(machine.id);
  const reservationExists = reservationMachineId !== null;

  return (
    <ScrollView style={s.screen} contentContainerStyle={{ paddingTop: insets.top + 6, paddingBottom: Math.max(insets.bottom, 20) + 20 }}>
      <View style={s.topLine}>
        <Pressable onPress={() => navigation.goBack()} accessibilityRole="button" style={s.back}>
          <Text style={s.backText}>‹ Voltar</Text>
        </Pressable>
        <DemoNotice compact />
      </View>
      <Text style={s.title}>{machine.label}</Text>
      <View style={s.stage}>
        <View style={{ transform: [{ scale: 1.3 }] }}><MachineView machine={machine} /></View>
      </View>
      <View style={s.statusLine}>
        <StatusPill status={machine.status} />
        <Text style={s.scenario}>Cenário de demonstração</Text>
      </View>

      {isMyReservation ? (
        <View style={s.actions}>
          <Text style={s.explanation}>A abertura real exige proximidade e integração com a tranca.</Text>
          <PrimaryButton small title="Simular início do uso" onPress={startReservedUse} />
          <LinkText title="Cancelar reserva" onPress={cancelReservation} />
        </View>
      ) : machine.status === 'free' ? (
        <View style={s.actions}>
          <PrimaryButton title="Reservar (demonstração)" onPress={() => reserve(machine)} />
          <PrimaryButton small title="Simular uso presencial" onPress={() => startWalkInUse(machine)} />
          <Text style={s.explanation}>{reservationExists ? 'Sua reserva atual continua ativa. Você pode usar outra máquina livre presencialmente.' : 'O uso presencial de várias máquinas é permitido neste cenário.'}</Text>
        </View>
      ) : isMyUse ? (
        <View style={s.actions}>
          <Text style={s.explanation}>O estado do ciclo não está ligado a sensores nesta demonstração.</Text>
          <PrimaryButton small title="Encerrar uso (demonstração)" onPress={() => finishUse(machine)} />
        </View>
      ) : (
        <View style={s.actions}>
          <Text style={s.explanation}>{machine.status === 'reserved' ? 'Esta máquina está reservada no cenário atual.' : machine.status === 'in_use' ? 'O ciclo está em andamento no cenário atual; não há leitura real de sensores.' : machine.status === 'out_of_service' ? 'Esta máquina está fora de serviço no cenário atual.' : 'Esta máquina está aguardando retirada no cenário atual.'}</Text>
          {machine.status === 'awaiting_pickup' && <LinkText title="Sobre a retirada" onPress={() => Alert.alert('Cenário de demonstração', 'A retirada real dependerá das regras definidas para a loja.')} />}
        </View>
      )}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.enamel },
  topLine: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 22, marginBottom: 6 },
  back: { minHeight: 44, justifyContent: 'center' },
  backText: { fontFamily: fonts.semi, fontSize: 15, color: colors.inkSoft },
  title: { fontFamily: fonts.bold, fontSize: 30, color: colors.ink, paddingHorizontal: 22, marginBottom: 14 },
  stage: { alignItems: 'center', justifyContent: 'center', height: 260, marginHorizontal: 18, backgroundColor: colors.tile, borderRadius: 26 },
  statusLine: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 22, marginTop: 16 },
  scenario: { fontFamily: fonts.body, fontSize: 12, color: colors.muted },
  actions: { paddingHorizontal: 22, paddingTop: 18, gap: 8 },
  explanation: { fontFamily: fonts.body, fontSize: 13, lineHeight: 19, color: colors.inkSoft },
});
