import { StyleSheet } from 'react-native';
import { COLORS, FONTS, SPACING } from './Theme';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 12,
    marginBottom: SPACING.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  image: {
    width: '100%',
    height: 160,
    backgroundColor: COLORS.border,
  },
  imagePlaceholder: {
    width: '100%',
    height: 160,
    backgroundColor: COLORS.inputBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagePlaceholderEmoji: {
    fontSize: 48,
  },
  info: {
    padding: SPACING.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.xs,
  },
  name: {
    fontSize: FONTS.large,
    fontWeight: FONTS.semiBold,
    color: COLORS.primary,
    flex: 1,
  },
  categoryBadge: {
    backgroundColor: COLORS.accent + '18',
    borderRadius: 6,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
  },
  categoryText: {
    fontSize: FONTS.small,
    color: COLORS.accent,
    fontWeight: FONTS.lightBold,
  },
  promotedBadge: {
    backgroundColor: '#2d2000',
    borderRadius: 6,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    marginLeft: SPACING.xs,
  },
  promotedText: {
    fontSize: FONTS.small,
    color: '#fbbf24',
    fontWeight: FONTS.lightBold,
  },
  description: {
    fontSize: FONTS.small,
    color: COLORS.secondary,
    marginBottom: SPACING.sm,
    lineHeight: FONTS.lineHeight,
  },
  ownerActions: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.xs,
  },
  editBtn: {
    flex: 1,
    paddingVertical: SPACING.sm,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.accent,
    alignItems: 'center',
  },
  editBtnText: {
    color: COLORS.accent,
    fontSize: FONTS.small,
    fontWeight: FONTS.lightBold,
  },
  deleteBtn: {
    flex: 1,
    paddingVertical: SPACING.sm,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.error,
    alignItems: 'center',
  },
  deleteBtnText: {
    color: COLORS.error,
    fontSize: FONTS.small,
    fontWeight: FONTS.lightBold,
  },
});
