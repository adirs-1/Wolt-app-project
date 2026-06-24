// We define two separate color palettes for Light and Dark modes
export const COLORS = {
  light: {
    primary: '#1a1a1a',      // Black text
    secondary: '#666666',    // Gray text
    border: '#d0d0d0',       // Light gray borders
    background: '#f5f5f5',   // Off-white background
    cardBg: '#ffffff',       // Pure white cards/inputs
    accent: '#009DE0',       // Wolt Blue
    accent2: '#007bb5',      // Darker Wolt Blue
    error: '#ff5252'         // Red for errors
  },
  dark: {
    primary: '#ffffff',      // White text
    secondary: '#a0a0a0',    // Light gray text
    border: '#333333',       // Dark borders
    background: '#0f1f35',   // Almost black background (standard for dark mode)
    cardBg: '#142742',       // Dark blue cards/inputs
    accent: '#009DE0',       // Wolt Blue (kept the same for brand identity)
    accent2: '#66c2ff',      // Lighter blue for better contrast in dark mode
    error: '#ff6b6b'         // Slightly softer red for dark mode
  }
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
};

export const FONTS = {
  bold: '900',
  semiBold: '800',
  lightBold: '600',
  lineHeight: 20,
  standard: 16,
  small: 12,
  large: 20,
  xxlarge: 32,
  inputHeight: 55,
};