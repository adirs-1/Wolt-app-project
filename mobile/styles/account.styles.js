import { StyleSheet } from 'react-native';
import { FONTS, SPACING } from './Theme';

// Exporting a function that receives active colors and generates styles dynamically
export const getStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  avatarSection: {
    backgroundColor: colors.cardBg,
    alignItems: 'center',
    paddingVertical: SPACING.xl,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  avatarCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
  },
  avatarImage: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: SPACING.md,
  },
  avatarInitials: {
    fontSize: FONTS.xxlarge,
    fontWeight: FONTS.bold,
    color: colors.cardBg,
  },
  userName: {
    fontSize: FONTS.large,
    fontWeight: FONTS.bold,
    color: colors.primary,
  },
  userEmail: {
    fontSize: FONTS.standard,
    color: colors.secondary,
    marginTop: 4,
  },
  userRole: {
    fontSize: FONTS.small,
    color: colors.accent,
    fontWeight: FONTS.lightBold,
    marginTop: 4,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  section: {
    backgroundColor: colors.cardBg,
    marginTop: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: SPACING.md,
  },
  sectionRowLast: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  sectionRowEmoji: {
    fontSize: FONTS.large,
    width: 28,
    textAlign: 'center',
  },
  sectionRowText: {
    flex: 1,
    fontSize: FONTS.standard,
    color: colors.primary,
    fontWeight: FONTS.lightBold,
  },
  sectionRowChevron: {
    fontSize: FONTS.large,
    color: colors.secondary,
  },
  sectionRowTextDanger: {
    flex: 1,
    fontSize: FONTS.standard,
    color: colors.error,
    fontWeight: FONTS.lightBold,
  },
  editSection: {
    backgroundColor: colors.cardBg,
    marginTop: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    padding: SPACING.lg,
  },
  editSectionTitle: {
    fontSize: FONTS.standard,
    fontWeight: FONTS.bold,
    color: colors.primary,
    marginBottom: SPACING.lg,
  },
  label: {
    fontSize: FONTS.small,
    color: colors.secondary,
    marginBottom: 4,
    fontWeight: FONTS.lightBold,
  },
  input: {
    height: FONTS.inputHeight,
    backgroundColor: colors.inputBg, // Changed to inputBg for better contrast
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: SPACING.md,
    fontSize: FONTS.standard,
    color: colors.primary,
    marginBottom: SPACING.md,
  },
  coordRow: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  coordField: {
    flex: 1,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: SPACING.md,
  },
  errorText: {
    color: colors.error,
    fontSize: FONTS.small,
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  successText: {
    color: '#2e7d32', // Keeping success green hardcoded as it usually works on both themes, or can be added to theme later
    fontSize: FONTS.small,
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  saveBtn: {
    backgroundColor: colors.accent,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  saveBtnText: {
    color: colors.cardBg,
    fontSize: FONTS.standard,
    fontWeight: FONTS.semiBold,
  },
  spinner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});