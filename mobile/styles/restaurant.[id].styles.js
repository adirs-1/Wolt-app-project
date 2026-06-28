import { StyleSheet } from 'react-native';
// REMOVED COLORS from import, as it will be passed dynamically
import { FONTS, SPACING } from './Theme';

// NEW: Exporting a function that receives active colors and generates styles dynamically
export const getStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  banner: {
    width: '100%',
    height: 220,
    backgroundColor: colors.border,
  },
  bannerPlaceholder: {
    width: '100%',
    height: 220,
    backgroundColor: colors.inputBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerPlaceholderEmoji: {
    fontSize: 64,
  },
  headerBox: {
    backgroundColor: colors.cardBg,
    padding: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  restaurantName: {
    fontSize: FONTS.xxlarge,
    fontWeight: FONTS.bold,
    color: colors.primary,
    marginBottom: SPACING.xs,
  },
  restaurantDesc: {
    fontSize: FONTS.standard,
    color: colors.secondary,
    lineHeight: FONTS.lineHeight,
  },
  locationText: {
    fontSize: FONTS.small,
    color: colors.secondary,
  },
  distanceBadge: {
    backgroundColor: colors.accent + '18',
    borderRadius: 8,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
  },
  distanceBadgeText: {
    fontSize: FONTS.small,
    color: colors.accent,
    fontWeight: FONTS.lightBold,
  },
  menuHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.lg,
    paddingBottom: SPACING.sm,
  },
  menuTitle: {
    fontSize: FONTS.large,
    fontWeight: FONTS.bold,
    color: colors.primary,
  },
  addItemBtn: {
    backgroundColor: colors.accent,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 8,
  },
  addItemBtnText: {
    color: colors.cardBg,
    fontSize: FONTS.small,
    fontWeight: FONTS.lightBold,
  },
  emptyMenu: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyMenuText: {
    fontSize: FONTS.standard,
    color: colors.secondary,
    textAlign: 'center',
  },
  cartFab: {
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
  cartFabText: {
    color: colors.cardBg,
    fontSize: FONTS.standard,
    fontWeight: FONTS.semiBold,
  },
  cartBadge: {
    backgroundColor: colors.cardBg,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  cartBadgeText: {
    color: colors.accent,
    fontSize: FONTS.small,
    fontWeight: FONTS.bold,
  },
  backBtn: {
    position: 'absolute',
    left: 16,
    backgroundColor: 'rgba(0,0,0,0.45)',
    borderRadius: 20,
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backBtnText: {
    color: '#fff',
    fontSize: 26,
    fontWeight: FONTS.bold,
    lineHeight: 26,
    textAlign: 'center',
    includeFontPadding: false,
  },
  spinner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorText: {
    color: colors.error,
    textAlign: 'center',
    padding: SPACING.lg,
    fontSize: FONTS.standard,
  },
});