import React, { useState } from 'react';
import { Text } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthLayout, Field, LinkText, PrimaryButton } from '../components/ui';
import { colors, fonts } from '../theme';
import { RootStackParamList } from '../types';

export default function ForgotPasswordScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'ForgotPassword'>) {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  return (
    <AuthLayout title="Recuperar senha" subtitle="Enviaremos o passo a passo para o seu e-mail.">
      <Field label="E-mail" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
      {/* Fase 1: só simula o envio. Na Fase 2 chama o servidor. */}
      <PrimaryButton title="Enviar" onPress={() => setSent(true)} />
      {sent && <Text style={{ fontFamily: fonts.body, fontSize: 14, color: colors.muted }}>Pronto. Se o e-mail estiver cadastrado, você receberá as instruções.</Text>}
      <LinkText title="Voltar ao login" onPress={() => navigation.navigate('Login')} />
    </AuthLayout>
  );
}
