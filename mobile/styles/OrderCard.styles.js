import { StyleSheet } from 'react-native';
// REMOVED COLORS
import { FONTS, SPACING } from './Theme';

// NEW: Dynamic styles function
export const getStyles = (colors) => StyleSheet.create({
  card: {
    backgroundColor: colors.cardBg,
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.md,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  restaurantName: {
    fontSize: FONTS.standard,
    fontWeight: FONTS.bold,
    color: colors.primary,
    flex: 1,
  },
  orderDate: {
    fontSize: FONTS.small,
    color: colors.secondary,
    marginTop: 2,
  },
  deleteBtn: {
    backgroundColor: colors.error,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 8,
    alignSelf: 'center',
  },
  deleteBtnText: {
    fontSize: FONTS.small,
    fontWeight: FONTS.semiBold,
    color: '#ffffff',
  },
  itemsSection: {
    padding: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  itemName: {
    fontSize: FONTS.small,
    color: colors.primary,
    flex: 1,
  },
  itemQtyPrice: {
    fontSize: FONTS.small,
    color: colors.secondary,
    textAlign: 'right',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.md,
  },
  totalLabel: {
    fontSize: FONTS.standard,
    fontWeight: FONTS.bold,
    color: colors.primary,
  },
  totalAmount: {
    fontSize: FONTS.standard,
    fontWeight: FONTS.bold,
    color: colors.accent,
  },
  locationText: {
    fontSize: FONTS.small,
    color: colors.secondary,
  },
});