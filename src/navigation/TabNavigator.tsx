import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, StyleSheet } from 'react-native';

import { useTheme } from '@shared/hooks/useTheme';
import type { TabParams } from './types';

import HomeScreen from '@features/trips/screens/HomeScreen';
import TripsScreen from '@features/trips/screens/TripsScreen';
import SafetyScreen from '@features/safety/screens/SafetyScreen';
import ExploreScreen from '@features/explore/screens/ExploreScreen';
import ProfileScreen from '@features/profile/screens/ProfileScreen';

const Tab = createBottomTabNavigator<TabParams>();

const tabIcon = (label: string) => ({ color }: { color: string }) => (
  <Text style={[styles.icon, { color }]}>
    {label === 'Home' ? '🏠' :
     label === 'Trips' ? '🗺️' :
     label === 'Safety' ? '🛡️' :
     label === 'Explore' ? '🔍' : '👤'}
  </Text>
);

const TabNavigator: React.FC = () => {
  const theme = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.colors.tabBar,
          borderTopColor: theme.colors.border,
          paddingBottom: 4,
          height: 60,
        },
        tabBarActiveTintColor: theme.colors.tabBarActive,
        tabBarInactiveTintColor: theme.colors.tabBarInactive,
        tabBarLabelStyle: styles.label,
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarIcon: tabIcon('Home') }} />
      <Tab.Screen name="Trips" component={TripsScreen} options={{ tabBarIcon: tabIcon('Trips') }} />
      <Tab.Screen name="Safety" component={SafetyScreen} options={{ tabBarIcon: tabIcon('Safety') }} />
      <Tab.Screen name="Explore" component={ExploreScreen} options={{ tabBarIcon: tabIcon('Explore') }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarIcon: tabIcon('Profile') }} />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  icon: { fontSize: 20 },
  label: { fontSize: 11, fontWeight: '500' },
});

export default TabNavigator;
