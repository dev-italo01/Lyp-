import React, { useState } from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthLayout, Field, LinkText, PrimaryButton } from '../components/ui';
import { colors, fonts } from '../theme';
import { RootStackParamList } from '../types';

export default function SignUpScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'SignUp'>) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [offers, setOffers] = useState(false); // consentimento de ofertas (LGPD): começa desmarcado
  return (
    <AuthLayout title="Criar conta" subtitle="Leva menos de um minuto.">
      <Field label="Nome" value={name} onChangeText={setName} />
      <Field label="E-mail" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
      <Field label="Telefone" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
      <Field label="Senha" value={password} onChangeText={setPassword} secureTextEntry />
      <View style={s.consent}>
        <Switch value={offers} onValueChange={setOffers} trackColor={{ true: colors.turquoise }} accessibilityLabel="Aceito receber ofertas e promoções" />
        <Text style={s.consentText}>Aceito receber ofertas e promoções por e-mail e telefone.</Text>
      </View>
      {/* Fase 1: entra direto. Na Fase 2 cria a conta no servidor e guarda o consentimento. */}
      <PrimaryButton title="Criar conta" onPress={() => navigation.replace('Main')} />
      <LinkText title="Já tem conta? Entrar" onPress={() => navigation.navigate('Login')} />
    </AuthLayout>
  );
}

const s = StyleSheet.create({
  consent: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  consentText: { flex: 1, fontFamily: fonts.body, fontSize: 14, color: colors.muted, lineHeight: 20 },
});
