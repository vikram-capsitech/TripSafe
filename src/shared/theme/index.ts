// ─── Colour Palette ────────────────────────────────────────────────────────
const palette = {
  primary: '#2C6BED',
  primaryDark: '#1A50C8',
  primaryLight: '#5E8FF2',

  secondary: '#F5A623',
  secondaryDark: '#D48A10',

  danger: '#E53E3E',
  dangerLight: '#FC8181',
  warning: '#DD6B20',
  success: '#38A169',
  info: '#3182CE',

  // Neutrals
  white: '#FFFFFF',
  black: '#000000',
  grey50: '#F9FAFB',
  grey100: '#F3F4F6',
  grey200: '#E5E7EB',
  grey300: '#D1D5DB',
  grey400: '#9CA3AF',
  grey500: '#6B7280',
  grey600: '#4B5563',
  grey700: '#374151',
  grey800: '#1F2937',
  grey900: '#111827',
};

// ─── Spacing ───────────────────────────────────────────────────────────────
const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

// ─── Typography ────────────────────────────────────────────────────────────
const typography = {
  fontSizeXs: 11,
  fontSizeSm: 13,
  fontSizeMd: 15,
  fontSizeLg: 17,
  fontSizeXl: 20,
  fontSizeXxl: 24,
  fontSizeDisplay: 32,

  fontWeightLight: '300' as const,
  fontWeightRegular: '400' as const,
  fontWeightMedium: '500' as const,
  fontWeightSemibold: '600' as const,
  fontWeightBold: '700' as const,

  lineHeightSm: 18,
  lineHeightMd: 22,
  lineHeightLg: 28,
};

// ─── Border Radius ─────────────────────────────────────────────────────────
const borderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

// ─── Shadows ──────────────────────────────────────────────────────────────
const shadows = {
  sm: {
    shadowColor: palette.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: palette.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: palette.black,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
};

// ─── Light Theme ───────────────────────────────────────────────────────────
export const lightTheme = {
  dark: false,
  colors: {
    background: palette.grey50,
    surface: palette.white,
    surfaceVariant: palette.grey100,
    primary: palette.primary,
    primaryDark: palette.primaryDark,
    secondary: palette.secondary,
    danger: palette.danger,
    dangerLight: palette.dangerLight,
    success: palette.success,
    warning: palette.warning,
    text: palette.grey900,
    textSecondary: palette.grey600,
    textDisabled: palette.grey400,
    border: palette.grey200,
    icon: palette.grey600,
    placeholder: palette.grey400,
    tabBar: palette.white,
    tabBarActive: palette.primary,
    tabBarInactive: palette.grey400,
    statusBar: palette.white,
    card: palette.white,
    notification: palette.danger,
    headerBackground: palette.white,
    headerText: palette.grey900,
  },
  spacing,
  typography,
  borderRadius,
  shadows,
  palette,
};

// ─── Dark Theme ────────────────────────────────────────────────────────────
export const darkTheme = {
  dark: true,
  colors: {
    background: palette.grey900,
    surface: palette.grey800,
    surfaceVariant: palette.grey700,
    primary: palette.primaryLight,
    primaryDark: palette.primary,
    secondary: palette.secondary,
    danger: palette.dangerLight,
    dangerLight: palette.danger,
    success: palette.success,
    warning: palette.warning,
    text: palette.grey50,
    textSecondary: palette.grey400,
    textDisabled: palette.grey600,
    border: palette.grey700,
    icon: palette.grey400,
    placeholder: palette.grey600,
    tabBar: palette.grey800,
    tabBarActive: palette.primaryLight,
    tabBarInactive: palette.grey500,
    statusBar: palette.grey900,
    card: palette.grey800,
    notification: palette.dangerLight,
    headerBackground: palette.grey800,
    headerText: palette.grey50,
  },
  spacing,
  typography,
  borderRadius,
  shadows,
  palette,
};

export type AppTheme = typeof lightTheme;
