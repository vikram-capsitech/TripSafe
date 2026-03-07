import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useAppSelector } from '@store/hooks';
import type { RootStackParams } from './types';

import OnboardingNavigator from './OnboardingNavigator';
import AppNavigator from './AppNavigator';

const Root = createNativeStackNavigator<RootStackParams>();

const RootNavigator: React.FC = () => {
  const isAuthenticated = useAppSelector(state => state.auth.isAuthenticated);

  return (
    <Root.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
      {isAuthenticated ? (
        <Root.Screen name="App" component={AppNavigator} />
      ) : (
        <Root.Screen name="Onboarding" component={OnboardingNavigator} />
      )}
    </Root.Navigator>
  );
};

export default RootNavigator;
