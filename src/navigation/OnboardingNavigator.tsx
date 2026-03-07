import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import type { OnboardingStackParams } from './types';

import WelcomeScreen from '@features/auth/screens/WelcomeScreen';
import OTPLoginScreen from '@features/auth/screens/OTPLoginScreen';
import ProfileSetupScreen from '@features/profile/screens/ProfileSetupScreen';
import EmergencyCardScreen from '@features/profile/screens/EmergencyCardScreen';
import TrustedContactsScreen from '@features/profile/screens/TrustedContactsScreen';
import PrivacySettingsScreen from '@features/profile/screens/PrivacySettingsScreen';
import QRCardScreen from '@features/qr/screens/QRCardScreen';

const Stack = createNativeStackNavigator<OnboardingStackParams>();

const OnboardingNavigator: React.FC = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Welcome" component={WelcomeScreen} />
    <Stack.Screen name="OTPLogin" component={OTPLoginScreen} />
    <Stack.Screen name="ProfileSetup" component={ProfileSetupScreen} />
    <Stack.Screen name="EmergencyCard" component={EmergencyCardScreen} />
    <Stack.Screen name="TrustedContacts" component={TrustedContactsScreen} />
    <Stack.Screen name="PrivacySettings" component={PrivacySettingsScreen} />
    <Stack.Screen name="QRCard" component={QRCardScreen} />
  </Stack.Navigator>
);

export default OnboardingNavigator;
