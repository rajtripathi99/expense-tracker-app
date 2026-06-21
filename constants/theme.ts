// SpendWise Design System — Dark Theme
// Adapted from PRD Section 3 with dark mode

export const Colors = {
  primary: '#1CB0F6',
  primaryDark: '#1899D6',
  primaryLight: '#1CB0F620',
  surface: '#1F2937',
  surfaceLight: '#283444',
  background: '#111827',
  gray100: '#374151',
  gray300: '#6B7280',
  gray500: '#9CA3AF',
  gray900: '#F3F4F6',
  danger: '#FF4B4B',
  dangerDark: '#CC3333',
  success: '#58CC02',
  successDark: '#46A302',
  white: '#FFFFFF',
};

export const Typography = {
  display: {
    fontSize: 28,
    fontWeight: '800' as const,
  },
  heading: {
    fontSize: 20,
    fontWeight: '700' as const,
  },
  body: {
    fontSize: 16,
    fontWeight: '500' as const,
  },
  caption: {
    fontSize: 13,
    fontWeight: '400' as const,
  },
  button: {
    fontSize: 16,
    fontWeight: '700' as const,
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 48,
};

export const CardStyle = {
  borderRadius: 16,
  backgroundColor: Colors.surface,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.3,
  shadowRadius: 8,
  elevation: 4,
  padding: 16,
};
