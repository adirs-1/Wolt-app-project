import { StyleSheet } from 'react-native';
// REMOVED COLORS from import, passed dynamically
import { FONTS, SPACING } from './Theme';

// NEW: Exporting a function that receives active colors
export const getStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  pageHeader: {
    padding: SPACING.lg,
    backgroundColor: colors.cardBg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  pageTitle: {
    fontSize: FONTS.xxlarge,
    fontWeight: FONTS.bold,
    color: colors.primary,
  },
  pageSubtitle: {
    fontSize: FONTS.standard,
    color: colors.secondary,
    marginTop: 4,
  },
  errorBanner: {
    // FIXED: Using the dynamic error color with 20% opacity (hex '20') instead of a hardcoded light red
    backgroundColor: colors.error + '20',
    margin: SPACING.lg,
    borderRadius: 8,
    padding: SPACING.md,
  },
  errorBannerText: {
    color: colors.error,
    fontSize: FONTS.small,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: SPACING.xl,
  },
  emptyTitle: {
    fontSize: FONTS.large,
    fontWeight: FONTS.semiBold,
    color: colors.primary,
    marginBottom: SPACING.sm,
  },
  emptyText: {
    fontSize: FONTS.standard,
    color: colors.secondary,
    textAlign: 'center',
    marginBottom: SPACING.xl,
  },
  browseBtn: {
    backgroundColor: colors.accent,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
  },
  browseBtnText: {
    color: colors.cardBg,
    fontSize: FONTS.standard,
    fontWeight: FONTS.semiBold,
  },
  spinner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});