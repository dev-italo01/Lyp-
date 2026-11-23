import React, { useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Field, LinkText, PrimaryButton, AuthLayout } from '../components/ui';
import { RootStackParamList } from '../types';

export default function LoginScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'Login'>) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  return (
    <AuthLayout title="Roupa limpa, sem fila." subtitle="Reserve, abra e acompanhe sua lavagem pelo celular.">
      <Field label="E-mail" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
      <Field label="Senha" value={password} onChangeText={setPassword} secureTextEntry />
      {/* Fase 1: entra direto. Na Fase 2 valida no servidor. */}
      <PrimaryButton title="Entrar" onPress={() => navigation.replace('Main')} />
      <LinkText title="Esqueci minha senha" onPress={() => navigation.navigate('ForgotPassword')} />
      <LinkText title="Ainda não tem conta? Cadastre-se" onPress={() => navigation.navigate('SignUp')} />
    </AuthLayout>
  );
}
