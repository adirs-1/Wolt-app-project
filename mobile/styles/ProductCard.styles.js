import { StyleSheet } from 'react-native';
import { COLORS, FONTS, SPACING } from './Theme';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 10,
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.md,
    padding: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.md,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: COLORS.border,
  },
  imagePlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: COLORS.inputBg,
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
    color: COLORS.primary,
    marginBottom: 2,
  },
  description: {
    fontSize: FONTS.small,
    color: COLORS.secondary,
    marginBottom: SPACING.xs,
    lineHeight: FONTS.lineHeight,
  },
  price: {
    fontSize: FONTS.standard,
    fontWeight: FONTS.bold,
    color: COLORS.accent,
  },
  right: {
    alignItems: 'flex-end',
    gap: SPACING.sm,
  },
  addBtn: {
    backgroundColor: COLORS.accent,
    borderRadius: 8,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  addBtnText: {
    color: COLORS.cardBg,
    fontSize: FONTS.small,
    fontWeight: FONTS.lightBold,
  },
  ownerActions: {
    flexDirection: 'row',
    gap: SPACING.xs,
  },
  ownerBtn: {
    borderRadius: 6,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderWidth: 1,
  },
  editBtnText: {
    color: COLORS.accent,
    fontSize: FONTS.small,
  },
  deleteBtnText: {
    color: COLORS.error,
    fontSize: FONTS.small,
  },
});
