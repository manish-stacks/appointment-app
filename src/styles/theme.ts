import { MD3LightTheme as DefaultTheme } from 'react-native-paper';

export const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#0f3460',
    primaryContainer: '#B8E5FF',
    secondary: '#0C6F5F',
    secondaryContainer: '#4FEE9B',
    tertiary: '#4A6375',
    background: '#F5F5F5',
    surface: '#FFFFFF',
    error: '#E24C4C',
    onPrimary: '#FFFFFF',
    onSecondary: '#FFFFFF',
    onBackground: '#1C1C1C',
    onSurface: '#1C1C1C',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    xxl: 32,
  },
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
  },
};

export const colors = {
  primary: '#0f3460',
  secondary: '#0C6F5F',
  accent: '#4FEE9B',
  background: '#F5F5F5',
  white: '#FFFFFF',
  black: '#1C1C1C',
  gray: '#8E8E8E',
  lightGray: '#E8E8E8',
  error: '#E24C4C',
  success: '#4FEE9B',
  warning: '#FFB84D',
};
