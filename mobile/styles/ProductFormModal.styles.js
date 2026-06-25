import { StyleSheet } from 'react-native';
import { FONTS, SPACING } from './Theme';

export const getStyles = (colors) => StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    paddingHorizontal: SPACING.lg,
  },
  modal: {
    backgroundColor: colors.cardBg,
    borderRadius: 16,
    padding: SPACING.xl,
  },
  title: {
    fontSize: FONTS.large,
    fontWeight: FONTS.bold,
    color: colors.primary,
    marginBottom: SPACING.lg,
    textAlign: 'center',
  },
  label: {
    fontSize: FONTS.small,
    color: colors.secondary,
    marginBottom: 4,
    fontWeight: FONTS.lightBold,
  },
  // NEW: Red asterisk style for mandatory fields
  asterisk: {
    color: colors.error,
    fontSize: FONTS.small,
  },
  input: {
    height: FONTS.inputHeight,
    backgroundColor: colors.inputBg,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: SPACING.md,
    fontSize: FONTS.standard,
    color: colors.primary,
    marginBottom: SPACING.md,
  },
  textArea: {
    height: 70,
    backgroundColor: colors.inputBg,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.sm,
    fontSize: FONTS.standard,
    color: colors.primary,
    marginBottom: SPACING.md,
    textAlignVertical: 'top',
  },
  errorText: {
    color: colors.error,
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
    borderColor: colors.border,
    alignItems: 'center',
  },
  cancelBtnText: {
    color: colors.secondary,
    fontSize: FONTS.standard,
    fontWeight: FONTS.semiBold,
  },
  saveBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 10,
    backgroundColor: colors.accent,
    alignItems: 'center',
  },
  saveBtnText: {
    color: '#fff',
    fontSize: FONTS.standard,
    fontWeight: FONTS.semiBold,
  },
});