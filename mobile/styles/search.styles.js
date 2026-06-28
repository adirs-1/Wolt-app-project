import { StyleSheet } from 'react-native';
// REMOVED COLORS from import, as it will be passed dynamically
import { FONTS, SPACING } from './Theme';

// NEW: Exporting a function that receives active colors and generates styles dynamically
export const getStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBg,
    margin: SPACING.lg,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: SPACING.md,
    gap: SPACING.sm,
  },
  searchIcon: {
    width: 20,
    height: 20,
    tintColor: colors.secondary,
  },
  searchInput: {
    flex: 1,
    height: FONTS.inputHeight,
    fontSize: FONTS.standard,
    color: colors.primary,
  },
  clearBtn: {
    fontSize: FONTS.large,
    color: colors.secondary,
    padding: 4,
  },
  sectionTitle: {
    fontSize: FONTS.standard,
    fontWeight: FONTS.bold,
    color: colors.primary,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.sm,
  },
  resultCount: {
    fontSize: FONTS.small,
    color: colors.secondary,
    fontWeight: '400',
  },
  restaurantRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBg,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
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
    color: colors.primary,
  },
  restaurantDesc: {
    fontSize: FONTS.small,
    color: colors.secondary,
    marginTop: 2,
  },
  chevron: {
    fontSize: FONTS.large,
    color: colors.secondary,
  },
  categoryBadge: {
    backgroundColor: colors.accent + '18',
    borderRadius: 6,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
  },
  categoryBadgeText: {
    fontSize: FONTS.small,
    color: colors.accent,
    fontWeight: FONTS.lightBold,
  },
  productCard: {
    backgroundColor: colors.cardBg,
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.sm,
    borderRadius: 10,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  productName: {
    fontSize: FONTS.standard,
    fontWeight: FONTS.semiBold,
    color: colors.primary,
  },
  productDesc: {
    fontSize: FONTS.small,
    color: colors.secondary,
    marginTop: 2,
  },
  productPrice: {
    fontSize: FONTS.standard,
    fontWeight: FONTS.bold,
    color: colors.accent,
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
    color: colors.primary,
    marginBottom: SPACING.sm,
  },
  emptyText: {
    fontSize: FONTS.standard,
    color: colors.secondary,
    textAlign: 'center',
  },
  spinner: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  errorText: {
    color: colors.error,
    textAlign: 'center',
    padding: SPACING.lg,
  },
});