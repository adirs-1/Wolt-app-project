import { StyleSheet } from 'react-native';
import { FONTS, SPACING } from './Theme';

// Exporting a function that receives active colors and generates styles dynamically
export const getStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  categoryBar: {
    paddingTop: SPACING.md,
    paddingBottom: SPACING.md,
    paddingHorizontal: SPACING.sm,
    backgroundColor: colors.navBg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  categoryBtn: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.xs + 2,
    borderRadius: 20,
    marginRight: SPACING.sm,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
  },
  categoryBtnActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  categoryBtnText: {
    fontSize: FONTS.small,
    fontWeight: FONTS.lightBold,
    color: colors.secondary,
  },
  categoryBtnTextActive: {
    color: colors.cardBg,
  },
  sectionContainer: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.md,
  },
  sectionTitleBlock: {
    flex: 1,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  sectionIcon: {
    fontSize: FONTS.large,
    marginRight: SPACING.sm,
  },
  sectionTitle: {
    fontSize: FONTS.large,
    fontWeight: FONTS.bold,
    color: colors.primary,
  },
  sectionSubtitle: {
    fontSize: FONTS.small,
    color: colors.secondary,
  },
  seeAllBtn: {
    color: colors.accent,
    fontSize: FONTS.small,
    fontWeight: FONTS.lightBold,
    paddingTop: 4,
  },
  carouselContent: {
    paddingRight: SPACING.lg,
  },
  carouselCardWrapper: {
    width: 260,
    marginRight: SPACING.md,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 48,
    paddingHorizontal: SPACING.xl,
  },
  emptyTitle: {
    fontSize: FONTS.large,
    fontWeight: FONTS.semiBold,
    color: colors.primary,
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: FONTS.standard,
    color: colors.secondary,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  viewAllBtn: {
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.accent,
  },
  viewAllBtnText: {
    color: colors.accent,
    fontWeight: FONTS.lightBold,
    fontSize: FONTS.standard,
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 20,
    backgroundColor: colors.accent,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 28,
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    gap: SPACING.sm,
  },
  fabText: {
    color: colors.cardBg,
    fontSize: FONTS.standard,
    fontWeight: FONTS.semiBold,
  },
  spinner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
  },
  errorText: {
    color: colors.error,
    textAlign: 'center',
    padding: SPACING.lg,
    fontSize: FONTS.standard,
  },
  toastContainer: {
    position: 'absolute',
    top: '40%',
    alignSelf: 'center',
    backgroundColor: '#1a3a1a',
    borderColor: '#00e676',
    borderWidth: 2,
    borderRadius: 12,
    paddingVertical: 20,
    paddingHorizontal: 32,
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
  },
  toastText: {
    fontSize: FONTS.large,
    fontWeight: FONTS.bold,
    color: '#00e676',
  },
});