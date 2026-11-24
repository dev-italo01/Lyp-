import React, { useRef, useState } from 'react';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import PagerView, { type PagerViewRef } from '@expo/ui/community/pager-view';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import HomeScreen from '../screens/HomeScreen';
import MyMachinesScreen from '../screens/MyMachinesScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { colors, fonts } from '../theme';
import { PagerGestureProvider } from './PagerGestureContext';

const tabs = [
  { title: 'Minhas máquinas', icon: 'washing-machine' as const },
  { title: 'Início', icon: 'home-variant' as const },
  { title: 'Perfil', icon: 'account-circle' as const },
];

export default function MainTabs() {
  const pager = useRef<PagerViewRef>(null);
  const [selected, setSelected] = useState(1);
  const [pagingEnabled, setPagingEnabled] = useState(true);
  const insets = useSafeAreaInsets();

  const selectTab = (index: number) => {
    setSelected(index);
    pager.current?.setPage(index);
  };

  return (
    <View style={s.screen}>
      <PagerGestureProvider value={setPagingEnabled}>
        <PagerView
          ref={pager}
          style={s.pager}
          initialPage={1}
          offscreenPageLimit={1}
          scrollEnabled={pagingEnabled}
          onPageSelected={(event) => setSelected(event.nativeEvent.position)}
        >
          <View key="my-machines" style={s.page}><MyMachinesScreen /></View>
          <View key="home" style={s.page}><HomeScreen /></View>
          <View key="profile" style={s.page}><ProfileScreen /></View>
        </PagerView>
      </PagerGestureProvider>

      <View style={[s.tabBar, { paddingBottom: Math.max(insets.bottom, 8) }]}>
        {tabs.map((tab, index) => {
          const active = selected === index;
          return (
            <Pressable
              key={tab.title}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              accessibilityLabel={tab.title}
              onPress={() => selectTab(index)}
              style={s.tab}
            >
              <View style={[s.iconWrap, active && s.iconWrapActive]}>
                <MaterialCommunityIcons name={tab.icon} color={active ? colors.ink : colors.tabInactive} size={22} />
              </View>
              <Text style={[s.tabLabel, active && s.tabLabelActive]}>{tab.title}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.enamel },
  pager: { flex: 1 },
  page: { flex: 1, backgroundColor: colors.enamel },
  tabBar: { minHeight: 70, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', backgroundColor: colors.ink, paddingTop: 7, paddingHorizontal: 8 },
  tab: { flex: 1, minHeight: 52, alignItems: 'center', justifyContent: 'center', gap: 2 },
  iconWrap: { width: 42, height: 28, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  iconWrapActive: { backgroundColor: colors.soap },
  tabLabel: { fontFamily: fonts.semi, fontSize: 11, color: colors.tabInactive },
  tabLabelActive: { color: colors.white },
});
