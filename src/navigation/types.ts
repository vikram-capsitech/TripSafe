import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

// ─── Onboarding Stack ──────────────────────────────────────────────────────
export type OnboardingStackParams = {
  Welcome: undefined;
  OTPLogin: undefined;
  ProfileSetup: undefined;
  EmergencyCard: undefined;
  TrustedContacts: undefined;
  PrivacySettings: undefined;
  QRCard: undefined;
};

// ─── Tab Navigator ─────────────────────────────────────────────────────────
export type TabParams = {
  Home: undefined;
  Trips: undefined;
  Safety: undefined;
  Explore: undefined;
  Profile: undefined;
};

// ─── App Stack (authenticated modal stack) ─────────────────────────────────
export type AppStackParams = {
  MainTabs: undefined;
  TripCreate: undefined;
  TripDetails: { tripId: string };
  LiveMap: { tripId: string };
  Members: { tripId: string };
  Announcements: { tripId: string };
  Expenses: { tripId: string };
  Plan: { tripId: string };
  SafetyTab: { tripId: string };
  ReportMissing: { tripId?: string };
  FindMode: { targetUserId: string };
  SOSHold: undefined;
  IncidentReport: { incidentId?: string };
  QRScanViewer: undefined;
  TripSummary: { tripId: string };
};

// ─── Root Navigator ────────────────────────────────────────────────────────
export type RootStackParams = {
  Onboarding: undefined;
  App: undefined;
};

// ─── Screen Props helpers ──────────────────────────────────────────────────
export type OnboardingScreenProps<T extends keyof OnboardingStackParams> = NativeStackScreenProps<
  OnboardingStackParams,
  T
>;
export type AppScreenProps<T extends keyof AppStackParams> = NativeStackScreenProps<
  AppStackParams,
  T
>;
export type TabScreenProps<T extends keyof TabParams> = BottomTabScreenProps<TabParams, T>;
