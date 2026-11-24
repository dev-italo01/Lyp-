import React, { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { DemoNotice, LinkText } from '../components/ui';
import { colors, fonts } from '../theme';
import { RootStackParamList } from '../types';

export default function ProfileScreen() {
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [offers, setOffers] = useState(false);
  const insets = useSafeAreaInsets();
  // Dados simulados na Fase 1. Na Fase 2 vêm da conta do usuário.
  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.enamel }} contentContainerStyle={[s.content, { paddingTop: insets.top + 10, paddingBottom: Math.max(insets.bottom, 18) + 10 }]}>
      <View style={s.header}>
        <View>
          <Text style={s.pageTitle}>Perfil</Text>
          <Text style={s.email}>Conta de demonstração</Text>
        </View>
        <DemoNotice compact />
      </View>
      <View style={s.identity}>
        <View style={s.avatar}><Text style={s.initial}>L</Text></View>
        <View style={{ flex: 1, gap: 3 }}>
          <Text style={s.name}>Cliente LyP</Text>
          <Text style={s.email}>Dados pessoais ainda não conectados</Text>
        </View>
      </View>
      <View style={s.card}>
        <View style={s.cardHeading}>
          <Text style={s.cardTitle}>Faltas</Text>
          <Text style={s.lcd}>0</Text>
        </View>
        <Text style={s.cardText}>Regras de faltas e bloqueios serão ligadas ao servidor.</Text>
      </View>
      <View style={[s.card, { flexDirection: 'row', alignItems: 'center', gap: 12 }]}>
        <View style={{ flex: 1, gap: 3 }}>
          <Text style={[s.cardTitle, { color: colors.ink }]}>Ofertas e novidades</Text>
          <Text style={s.cardText}>Preferência salva apenas nesta sessão.</Text>
        </View>
        <Switch value={offers} onValueChange={setOffers} trackColor={{ true: colors.turquoise }} accessibilityLabel="Receber ofertas e promoções" />
      </View>
      <LinkText title="Sair" onPress={() => nav.reset({ index: 0, routes: [{ name: 'Login' }] })} />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  content: { padding: 20, paddingTop: 22, gap: 14, alignItems: 'stretch' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 5 },
  pageTitle: { fontFamily: fonts.bold, fontSize: 27, color: colors.ink },
  identity: { flexDirection: 'row', alignItems: 'center', gap: 13, paddingVertical: 8 },
  avatar: { width: 68, height: 68, borderRadius: 34, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: colors.turquoise },
  initial: { fontFamily: fonts.bold, fontSize: 30, color: colors.white },
  name: { fontFamily: fonts.bold, fontSize: 19, color: colors.ink },
  email: { fontFamily: fonts.body, fontSize: 13, color: colors.muted, marginTop: 2 },
  card: { backgroundColor: colors.white, borderRadius: 18, borderWidth: 1, borderColor: colors.grout, padding: 15, gap: 8 },
  cardHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  cardTitle: { fontFamily: fonts.semi, fontSize: 14, color: colors.muted },
  lcd: { fontFamily: fonts.lcd, fontSize: 26, color: colors.ink },
  cardText: { fontFamily: fonts.body, fontSize: 13, color: colors.muted, lineHeight: 18 },
});
