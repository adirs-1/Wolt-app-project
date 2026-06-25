import { StyleSheet } from 'react-native';
import { FONTS, SPACING } from './Theme';

// Exporting a function to generate dynamic styles based on active colors
export const getStyles = (colors) => StyleSheet.create({
  card: {
    backgroundColor: colors.cardBg,
    borderRadius: 12,
    marginBottom: SPACING.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  image: {
    width: '100%',
    height: 160,
    backgroundColor: colors.border,
  },
  imagePlaceholder: {
    width: '100%',
    height: 160,
    backgroundColor: colors.inputBg,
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
    color: colors.primary,
    flex: 1,
  },
  categoryBadge: {
    backgroundColor: colors.accent + '18',
    borderRadius: 6,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
  },
  categoryText: {
    fontSize: FONTS.small,
    color: colors.accent,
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
    color: colors.secondary,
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
    borderColor: colors.accent,
    alignItems: 'center',
  },
  editBtnText: {
    color: colors.accent,
    fontSize: FONTS.small,
    fontWeight: FONTS.lightBold,
  },
  deleteBtn: {
    flex: 1,
    paddingVertical: SPACING.sm,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.error,
    alignItems: 'center',
  },
  deleteBtnText: {
    color: colors.error,
    fontSize: FONTS.small,
    fontWeight: FONTS.lightBold,
  },
  distanceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    backgroundColor: colors.inputBg,
    borderRadius: 8,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    marginTop: SPACING.xs,
    gap: 3,
  },
  distanceBadgeText: {
    fontSize: FONTS.small,
    color: colors.secondary,
    fontWeight: FONTS.lightBold,
  },
});