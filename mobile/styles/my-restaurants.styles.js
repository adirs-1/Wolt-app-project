import { StyleSheet } from 'react-native';
import { FONTS, SPACING } from './Theme';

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
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
    gap: SPACING.sm,
  },
  backText: {
    fontSize: FONTS.standard,
    color: colors.accent,
    fontWeight: FONTS.lightBold,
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
    backgroundColor: colors.error + '20',
    margin: SPACING.lg,
    borderRadius: 8,
    padding: SPACING.md,
  },
  errorBannerText: {
    color: colors.error,
    fontSize: FONTS.small,
  },
  listContent: {
    padding: SPACING.lg,
    paddingBottom: 100,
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
    textAlign: 'center',
  },
  emptyText: {
    fontSize: FONTS.standard,
    color: colors.secondary,
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 20,
    backgroundColor: colors.accent,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 28,
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    gap: SPACING.sm,
  },
  fabText: {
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
