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
    maxHeight: '90%',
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
    height: 80,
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
  row: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  half: {
    flex: 1,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs, // Reduced margin to make room for the note below
    gap: SPACING.md,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  checkboxText: {
    fontSize: FONTS.small,
    color: colors.primary,
  },
  // Styling for the 300 ILS note
  promotedNote: {
    fontSize: 11,
    color: colors.secondary,
    marginLeft: 34, // Aligns with the text of the checkbox
    marginBottom: SPACING.lg,
    fontStyle: 'italic',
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