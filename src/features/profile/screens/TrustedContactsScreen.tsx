import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Screen } from '@shared/ui/Screen';
import { useTheme } from '@shared/hooks/useTheme';

const TrustedContactsScreen: React.FC = () => {
  const theme = useTheme();
  return (
    <Screen>
      <View style={styles.container}>
        <Text style={[styles.emoji]}>👥</Text>
        <Text style={[styles.title, { color: theme.colors.text }]}>TrustedContactsScreen</Text>
        <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
          Coming soon – TrustedContactsScreen screen
        </Text>
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  emoji: { fontSize: 48, marginBottom: 16 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 8 },
  subtitle: { fontSize: 14, textAlign: 'center' },
});

export default TrustedContactsScreen;
