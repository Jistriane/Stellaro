import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { ArrowLeftRight, History, LayoutDashboard, MessageCircle } from 'lucide-react-native';
import Dashboard from '../screens/Dashboard';
import Trade from '../screens/Trade';
import HistoryScreen from '../screens/History';
import Support from '../screens/Support';
import { theme } from '../lib/theme';
import { useMobileI18n } from '../lib/use-mobile-i18n';

const Tab = createBottomTabNavigator();

export default function RootNavigator() {
  const { t } = useMobileI18n();
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.colors.bg2,
          borderTopWidth: 1,
          borderTopColor: theme.colors.rule,
          paddingBottom: 8,
          height: 60,
        },
        tabBarActiveTintColor: theme.colors.gold,
        tabBarInactiveTintColor: theme.colors.inkDim,
        tabBarLabelStyle: {
          fontFamily: theme.fonts.mono,
          fontSize: 10,
          letterSpacing: 1.2,
          textTransform: 'uppercase',
        },
      }}
    >
      <Tab.Screen 
        name="Início" 
        component={Dashboard} 
        options={{
          title: t('nav.home'),
          tabBarIcon: ({ size }) => <LayoutDashboard size={size} />
        }}
      />
      <Tab.Screen 
        name="Trade" 
        component={Trade} 
        options={{
          title: t('nav.trade'),
          tabBarIcon: ({ size }) => <ArrowLeftRight size={size} />
        }}
      />
      <Tab.Screen 
        name="Histórico" 
        component={HistoryScreen} 
        options={{
          title: t('nav.history'),
          tabBarIcon: ({ size }) => <History size={size} />
        }}
      />
      <Tab.Screen 
        name="Suporte" 
        component={Support} 
        options={{
          title: t('nav.support'),
          tabBarIcon: ({ size }) => <MessageCircle size={size} />
        }}
      />
    </Tab.Navigator>
  );
}
