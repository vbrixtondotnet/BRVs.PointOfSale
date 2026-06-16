import {MD3LightTheme, configureFonts} from 'react-native-paper';
import {colors} from './colors';

const fontConfig = {
  fontFamily: 'System',
};

export const appTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: colors.primary,
    onPrimary: '#FFFFFF',
    primaryContainer: colors.primaryLight,
    secondary: colors.secondary,
    onSecondary: '#212121',
    secondaryContainer: colors.secondaryDark,
    tertiary: colors.accent,
    onTertiary: '#FFFFFF',
    background: colors.background,
    surface: colors.surface,
    onSurface: colors.text,
    outline: colors.border,
    error: colors.error,
  },
  fonts: configureFonts({config: fontConfig}),
};
