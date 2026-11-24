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
    <AuthLayout title="Criar conta" subtitle="O cadastro real será conectado em uma etapa futura.">
      <Field label="Nome" value={name} onChangeText={setName} />
      <Field label="E-mail" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
      <Field label="Telefone" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
      <Field label="Senha" value={password} onChangeText={setPassword} secureTextEntry />
      <View style={s.consent}>
        <Switch value={offers} onValueChange={setOffers} trackColor={{ true: colors.turquoise }} accessibilityLabel="Aceito receber ofertas e promoções" />
        <Text style={s.consentText}>Aceito receber ofertas e promoções por e-mail e telefone.</Text>
      </View>
      {/* Entrada no cenário demonstrativo; os dados não são enviados ou salvos. */}
      <PrimaryButton title="Continuar demonstração" onPress={() => navigation.replace('Main')} />
      <LinkText title="Já tem conta? Entrar" onPress={() => navigation.navigate('Login')} />
    </AuthLayout>
  );
}

const s = StyleSheet.create({
  consent: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  consentText: { flex: 1, fontFamily: fonts.body, fontSize: 14, color: colors.muted, lineHeight: 20 },
});
