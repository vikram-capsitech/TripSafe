import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import { Screen } from '@shared/ui/Screen';
import { Button } from '@shared/ui/Button';
import { useTheme } from '@shared/hooks/useTheme';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { sendOtp, verifyOtp, setPhoneNumber } from '@features/auth/slice/authSlice';
import type { OnboardingScreenProps } from '@navigation/types';

type Props = OnboardingScreenProps<'OTPLogin'>;

export const OTPLoginScreen: React.FC<Props> = ({ navigation }) => {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const { loading, error, otpSent, phoneNumber } = useAppSelector(s => s.auth);

  const [phone, setPhone] = useState('+91 ');
  const [otp, setOtp] = useState('');

  const handleSendOtp = async () => {
    const cleaned = phone.replace(/\s/g, '');
    if (cleaned.length < 12) {
      Alert.alert('Invalid Phone', 'Please enter a valid 10-digit phone number.');
      return;
    }
    dispatch(setPhoneNumber(cleaned));
    await dispatch(sendOtp(cleaned));
  };

  const handleVerify = async () => {
    if (otp.length !== 6) {
      Alert.alert('Invalid OTP', 'Please enter the 6-digit OTP.');
      return;
    }
    const result = await dispatch(verifyOtp({ phone: phoneNumber, code: otp }));
    if (verifyOtp.fulfilled.match(result)) {
      // Navigation handled by RootNavigator auth state switch
    } else if (verifyOtp.rejected.match(result)) {
      Alert.alert('Verification Failed', result.payload as string);
    }
  };

  const s = styles(theme);

  return (
    <Screen avoidKeyboard edges={['top', 'bottom']}>
      <View style={s.container}>
        <Text style={s.title}>🛡️ TripSafe</Text>
        <Text style={s.subtitle}>
          {otpSent ? `Enter the OTP sent to ${phoneNumber}` : 'Enter your phone number to continue'}
        </Text>

        {!otpSent ? (
          <>
            <TextInput
              style={s.input}
              value={phone}
              onChangeText={setPhone}
              placeholder="+91 XXXXX XXXXX"
              placeholderTextColor={theme.colors.placeholder}
              keyboardType="phone-pad"
              maxLength={15}
            />
            {error ? <Text style={s.error}>{error}</Text> : null}
            <Button
              label="Send OTP"
              onPress={handleSendOtp}
              loading={loading}
              fullWidth
              size="lg"
              style={s.button}
            />
          </>
        ) : (
          <>
            <TextInput
              style={s.input}
              value={otp}
              onChangeText={setOtp}
              placeholder="6-digit OTP"
              placeholderTextColor={theme.colors.placeholder}
              keyboardType="number-pad"
              maxLength={6}
              autoFocus
            />
            {error ? <Text style={s.error}>{error}</Text> : null}
            <Button
              label="Verify OTP"
              onPress={handleVerify}
              loading={loading}
              fullWidth
              size="lg"
              style={s.button}
            />
            <Button
              label="Change Number"
              variant="ghost"
              onPress={() => dispatch(setPhoneNumber(''))}
              style={s.ghost}
            />
          </>
        )}
      </View>
    </Screen>
  );
};

const styles = (theme: ReturnType<typeof useTheme>) =>
  StyleSheet.create({
    container: { flex: 1, padding: theme.spacing.lg, justifyContent: 'center' },
    title: { fontSize: 32, fontWeight: '700', color: theme.colors.text, textAlign: 'center', marginBottom: 8 },
    subtitle: { fontSize: 15, color: theme.colors.textSecondary, textAlign: 'center', marginBottom: 32 },
    input: {
      height: 52,
      borderWidth: 1.5,
      borderColor: theme.colors.border,
      borderRadius: theme.borderRadius.md,
      paddingHorizontal: 16,
      fontSize: 16,
      color: theme.colors.text,
      backgroundColor: theme.colors.surface,
      marginBottom: 16,
    },
    button: { marginTop: 8 },
    ghost: { marginTop: 12 },
    error: { color: theme.colors.danger, marginBottom: 8, textAlign: 'center' },
  });

export default OTPLoginScreen;
