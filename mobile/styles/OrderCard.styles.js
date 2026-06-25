import { StyleSheet } from 'react-native';
import { COLORS, FONTS, SPACING } from './Theme';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.cardBg,
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.md,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  restaurantName: {
    fontSize: FONTS.standard,
    fontWeight: FONTS.bold,
    color: COLORS.primary,
    flex: 1,
  },
  orderDate: {
    fontSize: FONTS.small,
    color: COLORS.secondary,
    marginTop: 2,
  },
  deleteBtn: {
    padding: 4,
  },
  deleteBtnText: {
    fontSize: 18,
    color: COLORS.secondary,
  },
  itemsSection: {
    padding: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  itemName: {
    fontSize: FONTS.small,
    color: COLORS.primary,
    flex: 1,
  },
  itemQtyPrice: {
    fontSize: FONTS.small,
    color: COLORS.secondary,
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
    color: COLORS.primary,
  },
  totalAmount: {
    fontSize: FONTS.standard,
    fontWeight: FONTS.bold,
    color: COLORS.accent,
  },
  locationText: {
    fontSize: FONTS.small,
    color: COLORS.secondary,
  },
});
