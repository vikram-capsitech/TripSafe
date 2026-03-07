import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import TabNavigator from './TabNavigator';
import type { AppStackParams } from './types';

import TripCreateScreen from '@features/trips/screens/TripCreateScreen';
import TripDetailsScreen from '@features/trips/screens/TripDetailsScreen';
import LiveMapScreen from '@features/trips/screens/LiveMapScreen';
import MembersScreen from '@features/trips/screens/MembersScreen';
import AnnouncementsScreen from '@features/trips/screens/AnnouncementsScreen';
import ExpensesScreen from '@features/expenses/screens/ExpensesScreen';
import PlanScreen from '@features/trips/screens/PlanScreen';
import SafetyTabScreen from '@features/trips/screens/SafetyTabScreen';
import ReportMissingScreen from '@features/safety/screens/ReportMissingScreen';
import FindModeScreen from '@features/safety/screens/FindModeScreen';
import SOSHoldScreen from '@features/safety/screens/SOSHoldScreen';
import IncidentReportScreen from '@features/safety/screens/IncidentReportScreen';
import QRScanViewerScreen from '@features/qr/screens/QRScanViewerScreen';
import TripSummaryScreen from '@features/trips/screens/TripSummaryScreen';

const Stack = createNativeStackNavigator<AppStackParams>();

const AppNavigator: React.FC = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="MainTabs" component={TabNavigator} />
    <Stack.Screen name="TripCreate" component={TripCreateScreen} />
    <Stack.Screen name="TripDetails" component={TripDetailsScreen} />
    <Stack.Screen name="LiveMap" component={LiveMapScreen} />
    <Stack.Screen name="Members" component={MembersScreen} />
    <Stack.Screen name="Announcements" component={AnnouncementsScreen} />
    <Stack.Screen name="Expenses" component={ExpensesScreen} />
    <Stack.Screen name="Plan" component={PlanScreen} />
    <Stack.Screen name="SafetyTab" component={SafetyTabScreen} />
    <Stack.Screen name="ReportMissing" component={ReportMissingScreen} />
    <Stack.Screen name="FindMode" component={FindModeScreen} />
    <Stack.Screen
      name="SOSHold"
      component={SOSHoldScreen}
      options={{ presentation: 'fullScreenModal', gestureEnabled: false }}
    />
    <Stack.Screen name="IncidentReport" component={IncidentReportScreen} />
    <Stack.Screen name="QRScanViewer" component={QRScanViewerScreen} />
    <Stack.Screen name="TripSummary" component={TripSummaryScreen} />
  </Stack.Navigator>
);

export default AppNavigator;
