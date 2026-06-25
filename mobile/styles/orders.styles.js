import { StyleSheet } from 'react-native';
import { COLORS, FONTS, SPACING } from './Theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  pageHeader: {
    padding: SPACING.lg,
    backgroundColor: COLORS.cardBg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  pageTitle: {
    fontSize: FONTS.xxlarge,
    fontWeight: FONTS.bold,
    color: COLORS.primary,
  },
  pageSubtitle: {
    fontSize: FONTS.standard,
    color: COLORS.secondary,
    marginTop: 4,
  },
  errorBanner: {
    backgroundColor: '#fdecea',
    margin: SPACING.lg,
    borderRadius: 8,
    padding: SPACING.md,
  },
  errorBannerText: {
    color: COLORS.error,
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
    color: COLORS.primary,
    marginBottom: SPACING.sm,
  },
  emptyText: {
    fontSize: FONTS.standard,
    color: COLORS.secondary,
    textAlign: 'center',
    marginBottom: SPACING.xl,
  },
  browseBtn: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
  },
  browseBtnText: {
    color: COLORS.cardBg,
    fontSize: FONTS.standard,
    fontWeight: FONTS.semiBold,
  },
  spinner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
