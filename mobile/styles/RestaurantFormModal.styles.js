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
  imagePicker: {
    width: '100%',
    height: 140,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
    overflow: 'hidden',
    marginBottom: SPACING.md,
  },
  imagePreview: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.45)',
    paddingVertical: 6,
    alignItems: 'center',
  },
  imageOverlayText: {
    color: '#ffffff',
    fontSize: FONTS.small,
    fontWeight: FONTS.semiBold,
  },
  imagePickerEmpty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
  },
  imagePickerIcon: {
    width: 32,
    height: 32,
    tintColor: colors.secondary,
  },
  imagePickerLabel: {
    fontSize: FONTS.small,
    color: colors.secondary,
  },
  removeBtn: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeBtnText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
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