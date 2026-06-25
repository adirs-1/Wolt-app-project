import { StyleSheet } from 'react-native';
// REMOVED COLORS
import { FONTS, SPACING } from './Theme';

// NEW: Dynamic styles function
export const getStyles = (colors) => StyleSheet.create({
  card: {
    backgroundColor: colors.cardBg,
    borderRadius: 10,
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.md,
    padding: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    gap: SPACING.md,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: colors.border,
  },
  imagePlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: colors.inputBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagePlaceholderEmoji: {
    fontSize: 28,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: FONTS.standard,
    fontWeight: FONTS.semiBold,
    color: colors.primary,
    marginBottom: 2,
  },
  description: {
    fontSize: FONTS.small,
    color: colors.secondary,
    marginBottom: SPACING.xs,
    lineHeight: FONTS.lineHeight,
  },
  price: {
    fontSize: FONTS.standard,
    fontWeight: FONTS.bold,
    color: colors.accent,
  },
  right: {
    alignItems: 'flex-end',
    gap: SPACING.sm,
  },
  addBtn: {
    backgroundColor: colors.accent,
    borderRadius: 8,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  addBtnText: {
    color: colors.cardBg,
    fontSize: FONTS.small,
    fontWeight: FONTS.lightBold,
  },
  // ADDED: Moved owner buttons shared styling here so it's dynamic
  ownerActions: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.xs,
  },
  ownerBtn: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
  },
  editBtnText: {
    color: colors.accent,
    fontSize: FONTS.small,
    fontWeight: FONTS.lightBold,
  },
  deleteBtnText: {
    color: colors.error,
    fontSize: FONTS.small,
    fontWeight: FONTS.lightBold,
  },
});