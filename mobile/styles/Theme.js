// flat dark palette — used directly by Epic 3 style files (COLORS.accent, etc.)
export const COLORS = {
  primary:    '#f0f4f8',
  secondary:  '#94a3b8',
  muted:      '#64748b',
  border:     '#1e3a5a',
  background: '#0a1628',
  cardBg:     '#152638',
  navBg:      '#0f1f35',
  inputBg:    '#1a2e45',
  accent:     '#009DE0',
  accent2:    '#33b5e5',
  error:      '#ff5252',

  // nested palettes used by ThemeContext (COLORS[theme])
  light: {
    primary:    '#1a1a1a',
    secondary:  '#666666',
    border:     '#d0d0d0',
    background: '#f5f5f5',
    cardBg:     '#ffffff',
    // navBg and inputBg for light mode
    navBg:      '#ffffff',
    inputBg:    '#e2e8f0', 
    accent:     '#009DE0',
    accent2:    '#007bb5',
    error:      '#ff5252',
  },
  dark: {
    primary:    '#ffffff',
    secondary:  '#a0a0a0',
    border:     '#333333',
    background: '#0f1f35',
    cardBg:     '#142742',
    // navBg and inputBg for dark mode
    navBg:      '#0f1f35',
    inputBg:    '#1a2e45',
    accent:     '#009DE0',
    accent2:    '#66c2ff',
    error:      '#ff6b6b',
  },
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
};

export const FONTS = {
  bold:        '900',
  semiBold:    '800',
  lightBold:   '600',
  lineHeight:  20,
  standard:    16,
  small:       12,
  large:       20,
  xxlarge:     32,
  inputHeight: 55,
};