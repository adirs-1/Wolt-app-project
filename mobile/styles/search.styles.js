import { StyleSheet } from 'react-native';
import { COLORS, FONTS, SPACING } from './Theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardBg,
    margin: SPACING.lg,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    gap: SPACING.sm,
  },
  searchIcon: {
    fontSize: FONTS.large,
  },
  searchInput: {
    flex: 1,
    height: FONTS.inputHeight,
    fontSize: FONTS.standard,
    color: COLORS.primary,
  },
  clearBtn: {
    fontSize: FONTS.large,
    color: COLORS.secondary,
    padding: 4,
  },
  sectionTitle: {
    fontSize: FONTS.standard,
    fontWeight: FONTS.bold,
    color: COLORS.primary,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.sm,
  },
  resultCount: {
    fontSize: FONTS.small,
    color: COLORS.secondary,
    fontWeight: '400',
  },
  restaurantRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardBg,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    gap: SPACING.md,
  },
  restaurantEmoji: {
    fontSize: FONTS.xxlarge,
    width: 44,
    textAlign: 'center',
  },
  restaurantInfo: {
    flex: 1,
  },
  restaurantName: {
    fontSize: FONTS.standard,
    fontWeight: FONTS.semiBold,
    color: COLORS.primary,
  },
  restaurantDesc: {
    fontSize: FONTS.small,
    color: COLORS.secondary,
    marginTop: 2,
  },
  chevron: {
    fontSize: FONTS.large,
    color: COLORS.secondary,
  },
  categoryBadge: {
    backgroundColor: COLORS.accent + '18',
    borderRadius: 6,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
  },
  categoryBadgeText: {
    fontSize: FONTS.small,
    color: COLORS.accent,
    fontWeight: FONTS.lightBold,
  },
  productCard: {
    backgroundColor: COLORS.cardBg,
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.sm,
    borderRadius: 10,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  productName: {
    fontSize: FONTS.standard,
    fontWeight: FONTS.semiBold,
    color: COLORS.primary,
  },
  productDesc: {
    fontSize: FONTS.small,
    color: COLORS.secondary,
    marginTop: 2,
  },
  productPrice: {
    fontSize: FONTS.standard,
    fontWeight: FONTS.bold,
    color: COLORS.accent,
    marginTop: SPACING.xs,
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
  },
  spinner: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  errorText: {
    color: COLORS.error,
    textAlign: 'center',
    padding: SPACING.lg,
  },
});
