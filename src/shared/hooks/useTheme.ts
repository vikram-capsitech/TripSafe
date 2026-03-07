import { useColorScheme } from 'react-native';

import { lightTheme, darkTheme, AppTheme } from '@shared/theme';

export const useTheme = (): AppTheme => {
  const colorScheme = useColorScheme();
  return colorScheme === 'dark' ? darkTheme : lightTheme;
};
