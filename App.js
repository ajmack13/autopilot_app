import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import DashboardScreen from './src/screens/DashboardScreen';
import SubscriptionsScreen from './src/screens/SubscriptionsScreen';
import CardsScreen from './src/screens/CardsScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import { AppBootstrap } from './src/hooks';
import { withProvider } from './src/hooks';

const Tab = createBottomTabNavigator();

function RootTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: { backgroundColor: '#0B0F14', borderTopColor: '#1E2933' },
        tabBarActiveTintColor: '#7BD389',
        tabBarInactiveTintColor: '#8AA2B2',
        tabBarIcon: ({ color, size }) => {
          const map = {
            Dashboard: 'speedometer',
            Subscriptions: 'repeat',
            Cards: 'card',
            Settings: 'settings'
          };
          return <Ionicons name={map[route.name]} color={color} size={size} />;
        }
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Subscriptions" component={SubscriptionsScreen} />
      <Tab.Screen name="Cards" component={CardsScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

function AppInner() {
  AppBootstrap.useWarmup();
  return (
    <SafeAreaProvider>
      <NavigationContainer theme={{
        ...DefaultTheme,
        colors: { ...DefaultTheme.colors, background: '#0B0F14', card: '#0B0F14', text: '#E8EEF5', border: '#1E2933' }
      }}>
        <RootTabs />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default withProvider(AppInner);
