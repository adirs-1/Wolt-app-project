import { StyleSheet } from 'react-native';
import { COLORS, FONTS, SPACING } from './Theme';

export const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  headerContainer: {
    backgroundColor: COLORS.navBg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
  },
  logoText: {
    fontSize: FONTS.xxlarge,
    fontWeight: FONTS.bold,
    color: COLORS.accent,
    letterSpacing: -1,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    flexShrink: 1,
  },
  locationPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.accent + '18',
    borderRadius: 12,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    maxWidth: 160,
    gap: 3,
  },
  locationPillIcon: {
    fontSize: 11,
  },
  locationPillText: {
    fontSize: 12,
    color: COLORS.accent,
    fontWeight: '600',
  },
});
