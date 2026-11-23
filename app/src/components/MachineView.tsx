import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Pressable, StyleSheet, Text, View } from 'react-native';
import { mmss, useCountdown } from '../hooks/useCountdown';
import { colors, fonts } from '../theme';
import { Machine } from '../types';
import { statusMeta } from './status';
import { PrimaryButton } from './ui';

type Props = { machine: Machine; onOpen?: (m: Machine) => void; onReserve?: (m: Machine) => void };

export function MachineView({ machine, onOpen, onReserve }: Props) {
  const sec = useCountdown(machine.remainingSeconds);
  const rot = useRef(new Animated.Value(0)).current;
  const meta = statusMeta[machine.status];
  const spinning = machine.status === 'in_use';
  const hasClothes = spinning || machine.status === 'awaiting_pickup';

  useEffect(() => {
    if (!spinning) return;
    const loop = Animated.loop(Animated.timing(rot, { toValue: 1, duration: 2200, easing: Easing.linear, useNativeDriver: true }));
    loop.start();
    return () => loop.stop();
  }, [spinning, rot]);
  const spin = rot.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
  const lcd = spinning ? mmss(sec) : meta.lcd;
  const below = spinning ? machine.phase : machine.note;

  return (
    <View style={s.wrap}>
      <Pressable onPress={() => onOpen?.(machine)} accessibilityRole="button" accessibilityLabel={`${machine.label}, ${meta.label}`} style={s.body}>
        <View style={s.panel}>
          <View style={s.dial} />
          <Text style={s.lcd}>{lcd}</Text>
          <View style={[s.led, { backgroundColor: meta.color }]} />
        </View>
        <View style={s.rim}>
          <View style={[s.glass, spinning && { backgroundColor: '#6FB5D0' }]}>
            {hasClothes && (
              <Animated.View style={[s.drum, spinning && { transform: [{ rotate: spin }] }]}>
                <View style={[s.blob, { left: 10, top: 24, width: 36, height: 36, backgroundColor: '#F2A65A' }]} />
                <View style={[s.blob, { left: 38, top: 40, width: 34, height: 34, backgroundColor: '#F4F0FA' }]} />
                <View style={[s.blob, { left: 28, top: 8, width: 24, height: 24, backgroundColor: '#E86F6F' }]} />
                {spinning && <View style={[s.blob, { left: 56, top: 14, width: 10, height: 10, backgroundColor: 'rgba(255,255,255,0.7)' }]} />}
              </Animated.View>
            )}
            <View style={s.shine} />
          </View>
        </View>
        <Text style={s.name}>{machine.label}</Text>
      </Pressable>
      <View style={s.shadow} />
      {machine.status === 'free' && onReserve ? (
        <PrimaryButton small title="Reservar" onPress={() => onReserve(machine)} />
      ) : below ? (
        <Text style={s.below}>{below}</Text>
      ) : null}
    </View>
  );
}

const s = StyleSheet.create({
  wrap: { width: 164, alignItems: 'center', gap: 4 },
  body: { width: 164, height: 200, backgroundColor: colors.enamel, borderWidth: 2, borderBottomWidth: 6, borderColor: '#B4C3CE', borderRadius: 18, padding: 10, alignItems: 'center', gap: 8 },
  panel: { alignSelf: 'stretch', height: 36, backgroundColor: colors.ink, borderRadius: 9, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, gap: 8 },
  dial: { width: 16, height: 16, borderRadius: 8, borderWidth: 3, borderColor: colors.rimDark },
  lcd: { flex: 1, fontFamily: fonts.lcd, fontSize: 18, color: colors.lcd },
  led: { width: 12, height: 12, borderRadius: 6 },
  rim: { width: 118, height: 118, borderRadius: 59, backgroundColor: colors.rim, borderWidth: 3, borderColor: colors.rimDark, alignItems: 'center', justifyContent: 'center' },
  glass: { width: 92, height: 92, borderRadius: 46, backgroundColor: colors.glass, overflow: 'hidden', borderWidth: 3, borderColor: '#5E7B8C' },
  drum: { width: 86, height: 86 },
  blob: { position: 'absolute', borderRadius: 40 },
  shine: { position: 'absolute', left: 12, top: 8, width: 26, height: 12, borderRadius: 8, backgroundColor: 'rgba(255,255,255,0.45)', transform: [{ rotate: '-30deg' }] },
  name: { fontFamily: fonts.semi, fontSize: 13, color: colors.inkSoft },
  shadow: { width: 132, height: 10, borderRadius: 6, backgroundColor: 'rgba(14,42,71,0.16)', marginTop: -2 },
  below: { fontFamily: fonts.semi, fontSize: 13, color: colors.inkSoft, minHeight: 40, textAlignVertical: 'center', lineHeight: 40 },
});
