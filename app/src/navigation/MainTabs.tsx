import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import HomeScreen from '../screens/HomeScreen';
import MyMachinesScreen from '../screens/MyMachinesScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { colors, fonts } from '../theme';
import { TabParamList } from '../types';

const Tab = createBottomTabNavigator<TabParamList>();
type IconName = React.ComponentProps<typeof MaterialCommunityIcons>['name'];
const icon = (name: IconName) => ({ color, size }: { color: string; size: number }) => <MaterialCommunityIcons name={name} color={color} size={size + 2} />;

// Barra inferior: Minhas máquinas (esquerda), Início (centro) e Perfil (direita).
export default function MainTabs() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: colors.ink, height: 72, paddingTop: 8, borderTopWidth: 0 },
        tabBarActiveTintColor: colors.soap,
        tabBarInactiveTintColor: colors.tabInactive,
        tabBarLabelStyle: { fontFamily: fonts.semi, fontSize: 12, paddingBottom: 8 },
      }}
    >
      <Tab.Screen name="MyMachines" component={MyMachinesScreen} options={{ title: 'Minhas máquinas', tabBarIcon: icon('washing-machine') }} />
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Início', tabBarIcon: icon('home-variant') }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Perfil', tabBarIcon: icon('account-circle') }} />
    </Tab.Navigator>
  );
}
