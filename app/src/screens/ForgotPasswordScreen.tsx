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
    <AuthLayout title="Recuperar senha" subtitle="A recuperação será ativada quando a autenticação estiver conectada.">
      <Field label="E-mail" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
      {/* Evita afirmar que uma mensagem real foi enviada. */}
      <PrimaryButton title="Ver demonstração" onPress={() => setSent(true)} />
      {sent && <Text style={{ fontFamily: fonts.body, fontSize: 14, color: colors.muted }}>Nenhum e-mail foi enviado. Este fluxo depende da integração de autenticação.</Text>}
      <LinkText title="Voltar ao login" onPress={() => navigation.navigate('Login')} />
    </AuthLayout>
  );
}
