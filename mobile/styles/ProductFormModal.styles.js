import { StyleSheet } from 'react-native';
import { COLORS, FONTS, SPACING } from './Theme';

export const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    paddingHorizontal: SPACING.lg,
  },
  modal: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 16,
    padding: SPACING.xl,
  },
  title: {
    fontSize: FONTS.large,
    fontWeight: FONTS.bold,
    color: COLORS.primary,
    marginBottom: SPACING.lg,
    textAlign: 'center',
  },
  label: {
    fontSize: FONTS.small,
    color: COLORS.secondary,
    marginBottom: 4,
    fontWeight: FONTS.lightBold,
  },
  input: {
    height: FONTS.inputHeight,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: SPACING.md,
    fontSize: FONTS.standard,
    color: COLORS.primary,
    marginBottom: SPACING.md,
  },
  textArea: {
    height: 70,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.sm,
    fontSize: FONTS.standard,
    color: COLORS.primary,
    marginBottom: SPACING.md,
    textAlignVertical: 'top',
  },
  errorText: {
    color: COLORS.error,
    fontSize: FONTS.small,
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  btnRow: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginTop: SPACING.sm,
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  cancelBtnText: {
    color: COLORS.secondary,
    fontSize: FONTS.standard,
    fontWeight: FONTS.lightBold,
  },
  saveBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 10,
    backgroundColor: COLORS.accent,
    alignItems: 'center',
  },
  saveBtnText: {
    color: COLORS.cardBg,
    fontSize: FONTS.standard,
    fontWeight: FONTS.semiBold,
  },
});
