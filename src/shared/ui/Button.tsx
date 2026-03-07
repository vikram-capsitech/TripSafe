import React from 'react';
import {
  Pressable,
  PressableProps,
  Text,
  ActivityIndicator,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';

import { useTheme } from '@shared/hooks/useTheme';

type ButtonVariant = 'primary' | 'secondary' | 'destructive' | 'ghost' | 'outline';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends Omit<PressableProps, 'style'> {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Button: React.FC<ButtonProps> = ({
  label,
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  disabled,
  style,
  textStyle,
  ...rest
}) => {
  const theme = useTheme();
  const isDisabled = disabled || loading;

  const containerStyles: ViewStyle = {
    ...styles.base,
    ...sizeStyles(theme, size),
    ...variantContainerStyles(theme, variant),
    ...(fullWidth ? { width: '100%' } : {}),
    ...(isDisabled ? { opacity: 0.5 } : {}),
    ...style,
  };

  const labelStyles: TextStyle = {
    ...styles.label,
    ...sizeLabelStyles(theme, size),
    ...variantLabelStyles(theme, variant),
    ...textStyle,
  };

  return (
    <Pressable
      style={({ pressed }) => ({
        ...containerStyles,
        opacity: pressed ? 0.8 : isDisabled ? 0.5 : 1,
      })}
      disabled={isDisabled}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'primary' ? '#FFFFFF' : theme.colors.primary}
        />
      ) : (
        <Text style={labelStyles}>{label}</Text>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
  },
  label: {
    fontWeight: '600',
  },
});

const sizeStyles = (theme: ReturnType<typeof useTheme>, size: ButtonSize): ViewStyle => {
  const map: Record<ButtonSize, ViewStyle> = {
    sm: { paddingVertical: theme.spacing.xs, paddingHorizontal: theme.spacing.md, minHeight: 36 },
    md: { paddingVertical: theme.spacing.sm + 4, paddingHorizontal: theme.spacing.lg, minHeight: 48 },
    lg: { paddingVertical: theme.spacing.md, paddingHorizontal: theme.spacing.xl, minHeight: 56 },
  };
  return map[size];
};

const sizeLabelStyles = (theme: ReturnType<typeof useTheme>, size: ButtonSize): TextStyle => {
  const map: Record<ButtonSize, TextStyle> = {
    sm: { fontSize: theme.typography.fontSizeSm },
    md: { fontSize: theme.typography.fontSizeMd },
    lg: { fontSize: theme.typography.fontSizeLg },
  };
  return map[size];
};

const variantContainerStyles = (theme: ReturnType<typeof useTheme>, variant: ButtonVariant): ViewStyle => {
  const map: Record<ButtonVariant, ViewStyle> = {
    primary: { backgroundColor: theme.colors.primary },
    secondary: { backgroundColor: theme.colors.secondary },
    destructive: { backgroundColor: theme.colors.danger },
    ghost: { backgroundColor: 'transparent' },
    outline: { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: theme.colors.primary },
  };
  return map[variant];
};

const variantLabelStyles = (theme: ReturnType<typeof useTheme>, variant: ButtonVariant): TextStyle => {
  const map: Record<ButtonVariant, TextStyle> = {
    primary: { color: '#FFFFFF' },
    secondary: { color: '#FFFFFF' },
    destructive: { color: '#FFFFFF' },
    ghost: { color: theme.colors.primary },
    outline: { color: theme.colors.primary },
  };
  return map[variant];
};
