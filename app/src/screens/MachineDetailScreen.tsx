import React from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MachineView } from '../components/MachineView';
import { PrimaryButton, StatusPill } from '../components/ui';
import { machines } from '../data/machines';
import { colors, fonts } from '../theme';
import { RootStackParamList } from '../types';

export default function MachineDetailScreen({ navigation, route }: NativeStackScreenProps<RootStackParamList, 'MachineDetail'>) {
  const m = machines.find((x) => x.id === route.params.machineId);
  if (!m) return null;
  return (
    <View style={s.screen}>
      <Pressable onPress={() => navigation.goBack()} accessibilityRole="button" style={s.back}>
        <Text style={s.backText}>‹ Voltar</Text>
      </Pressable>
      <Text style={s.title}>{m.label}</Text>
      <View style={s.stage}>
        <View style={{ transform: [{ scale: 1.45 }] }}><MachineView machine={m} /></View>
      </View>
      <StatusPill status={m.status} />
      {m.status === 'free' && (
        <PrimaryButton title="Reservar" onPress={() => Alert.alert('Reserva simulada', `${m.label} reservada por 15 minutos.`)} />
      )}
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.tile, padding: 24, paddingTop: 64, gap: 16 },
  back: { minHeight: 44, justifyContent: 'center' },
  backText: { fontFamily: fonts.semi, fontSize: 16, color: colors.inkSoft },
  title: { fontFamily: fonts.bold, fontSize: 30, color: colors.ink },
  stage: { alignItems: 'center', justifyContent: 'center', height: 330, backgroundColor: colors.floor, borderRadius: 24 },
});
