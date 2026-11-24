import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { colors, fonts } from '../theme';
import { MachineStatus } from '../types';
import { statusMeta } from './status';

export function Field({ label, ...props }: { label: string } & TextInputProps) {
  return (
    <View style={{ gap: 6 }}>
      <Text style={s.label}>{label}</Text>
      <TextInput style={s.input} placeholderTextColor={colors.muted} accessibilityLabel={label} {...props} />
    </View>
  );
}

// Botão com "profundidade", como botão de painel de máquina.
export function PrimaryButton({ title, onPress, small }: { title: string; onPress: () => void; small?: boolean }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" style={({ pressed }) => [s.btnShell, small && { borderRadius: 10 }, pressed && { transform: [{ translateY: 3 }], borderBottomWidth: 1 }]}>
      <View style={[s.btn, small && { minHeight: 40, paddingHorizontal: 20 }]}>
        <Text style={[s.btnText, small && { fontSize: 14 }]}>{title}</Text>
      </View>
    </Pressable>
  );
}

export function LinkText({ title, onPress, light }: { title: string; onPress: () => void; light?: boolean }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="link" style={{ minHeight: 44, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontFamily: fonts.semi, fontSize: 15, color: light ? colors.white : colors.inkSoft }}>{title}</Text>
    </Pressable>
  );
}

export function StatusPill({ status }: { status: MachineStatus }) {
  const m = statusMeta[status];
  return (
    <View style={[s.pill, { backgroundColor: m.color }]}>
      <Text style={{ fontFamily: fonts.semi, fontSize: 13, color: m.text }}>{m.label}</Text>
    </View>
  );
}

export function DemoNotice({ compact = false }: { compact?: boolean }) {
  return (
    <View style={[s.demoNotice, compact && s.demoNoticeCompact]} accessibilityRole="text">
      <Text style={s.demoTitle}>MODO DEMONSTRAÇÃO</Text>
      {!compact && <Text style={s.demoCopy}>Dados simulados. Não há conexão com máquinas, sensores ou trancas.</Text>}
    </View>
  );
}

export function Wordmark({ size = 36, color = colors.white }: { size?: number; color?: string }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-end' }}>
      <Text style={{ fontFamily: fonts.bold, fontSize: size, color, letterSpacing: -1 }}>LyP</Text>
      <View style={{ width: size * 0.22, height: size * 0.22, borderRadius: size, backgroundColor: colors.turquoise, marginLeft: 3, marginBottom: size * 0.2 }} />
    </View>
  );
}

const bubbles = [
  { l: 24, t: 40, d: 54 }, { l: 300, t: 70, d: 36 }, { l: 250, t: 150, d: 70 }, { l: 60, t: 170, d: 28 }, { l: 160, t: 30, d: 22 },
];

// Telas de entrada: topo azul-tinta com bolhas e folha clara com o formulário.
export function AuthLayout({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <View style={{ flex: 1, backgroundColor: colors.ink }}>
      <View style={s.hero}>
        {bubbles.map((b, i) => (
          <View key={i} style={{ position: 'absolute', left: b.l, top: b.t, width: b.d, height: b.d, borderRadius: b.d, borderWidth: 2, borderColor: colors.turquoise, opacity: 0.45 }} />
        ))}
        <Wordmark size={44} />
        <Text style={s.heroTitle}>{title}</Text>
        <Text style={s.heroSub}>{subtitle}</Text>
      </View>
      <ScrollView style={s.sheet} contentContainerStyle={{ padding: 24, gap: 16 }} keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  label: { fontFamily: fonts.semi, fontSize: 14, color: colors.ink },
  input: { minHeight: 52, borderWidth: 2, borderColor: colors.grout, borderRadius: 14, paddingHorizontal: 14, fontSize: 16, fontFamily: fonts.body, color: colors.ink, backgroundColor: colors.white },
  btnShell: { borderRadius: 14, backgroundColor: colors.soapDeep, borderBottomWidth: 4, borderBottomColor: colors.soapDeep },
  btn: { minHeight: 52, borderRadius: 14, backgroundColor: colors.soap, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 },
  btnText: { fontFamily: fonts.bold, fontSize: 17, color: colors.ink },
  pill: { alignSelf: 'flex-start', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 5 },
  hero: { height: 280, paddingHorizontal: 24, paddingTop: 84, gap: 6 },
  heroTitle: { fontFamily: fonts.bold, fontSize: 26, color: colors.white, marginTop: 18 },
  heroSub: { fontFamily: fonts.body, fontSize: 15, color: '#B9D3E4' },
  sheet: { flex: 1, backgroundColor: colors.enamel, borderTopLeftRadius: 32, borderTopRightRadius: 32, marginTop: -28 },
  demoNotice: { backgroundColor: '#FFF4CE', borderColor: '#E6C45A', borderWidth: 1, borderRadius: 12, padding: 12, gap: 3 },
  demoNoticeCompact: { alignSelf: 'flex-start', paddingVertical: 7, paddingHorizontal: 10 },
  demoTitle: { fontFamily: fonts.bold, fontSize: 11, letterSpacing: 0.6, color: colors.ink },
  demoCopy: { fontFamily: fonts.body, fontSize: 12, lineHeight: 17, color: colors.inkSoft },
});
