import React, { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LinkText } from '../components/ui';
import { colors, fonts } from '../theme';
import { RootStackParamList } from '../types';

export default function ProfileScreen() {
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [offers, setOffers] = useState(false);
  // Dados simulados na Fase 1. Na Fase 2 vêm da conta do usuário.
  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.enamel }} contentContainerStyle={s.content}>
      <View style={s.avatar}><Text style={s.initial}>L</Text></View>
      <Text style={s.name}>Cliente LyP</Text>
      <Text style={s.email}>cliente@exemplo.com</Text>
      <View style={s.card}>
        <Text style={s.cardTitle}>Faltas</Text>
        <Text style={s.lcd}>0</Text>
        <Text style={s.cardText}>Reservas não usadas no prazo. Com 3 faltas em 7 dias, as reservas ficam bloqueadas por um tempo.</Text>
      </View>
      <View style={[s.card, { flexDirection: 'row', alignItems: 'center', gap: 12 }]}>
        <Text style={[s.cardText, { flex: 1, color: colors.ink }]}>Receber ofertas e promoções</Text>
        <Switch value={offers} onValueChange={setOffers} trackColor={{ true: colors.turquoise }} accessibilityLabel="Receber ofertas e promoções" />
      </View>
      <LinkText title="Sair" onPress={() => nav.reset({ index: 0, routes: [{ name: 'Login' }] })} />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  content: { padding: 24, paddingTop: 80, gap: 14, alignItems: 'stretch' },
  avatar: { alignSelf: 'center', width: 88, height: 88, borderRadius: 44, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center', borderWidth: 4, borderColor: colors.turquoise },
  initial: { fontFamily: fonts.bold, fontSize: 38, color: colors.white },
  name: { fontFamily: fonts.bold, fontSize: 24, color: colors.ink, textAlign: 'center' },
  email: { fontFamily: fonts.body, fontSize: 15, color: colors.muted, textAlign: 'center', marginBottom: 8 },
  card: { backgroundColor: colors.white, borderRadius: 20, borderWidth: 2, borderBottomWidth: 5, borderColor: colors.grout, padding: 16, gap: 6 },
  cardTitle: { fontFamily: fonts.semi, fontSize: 15, color: colors.muted },
  lcd: { fontFamily: fonts.lcd, fontSize: 40, color: colors.ink },
  cardText: { fontFamily: fonts.body, fontSize: 14, color: colors.muted, lineHeight: 20 },
});
