import { StyleSheet } from 'react-native';
import { COLORS, FONTS, SPACING } from './Theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  categoryBar: {
    paddingTop: SPACING.md,
    paddingBottom: SPACING.md,
    paddingHorizontal: SPACING.sm,
    backgroundColor: COLORS.navBg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  categoryBtn: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.xs + 2,
    borderRadius: 20,
    marginRight: SPACING.sm,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  categoryBtnActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  categoryBtnText: {
    fontSize: FONTS.small,
    fontWeight: FONTS.lightBold,
    color: COLORS.secondary,
  },
  categoryBtnTextActive: {
    color: COLORS.cardBg,
  },
  sectionContainer: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
  },
  // row with title block on the left and see all on the right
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
    color: COLORS.primary,
  },
  sectionSubtitle: {
    fontSize: FONTS.small,
    color: COLORS.secondary,
  },
  // see all / show less button in section header
  seeAllBtn: {
    color: COLORS.accent,
    fontSize: FONTS.small,
    fontWeight: FONTS.lightBold,
    paddingTop: 4,
  },
  // horizontal carousel - each card wrapper has a fixed width so you can see the next one peeking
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
    color: COLORS.primary,
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: FONTS.standard,
    color: COLORS.secondary,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  viewAllBtn: {
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.accent,
  },
  viewAllBtnText: {
    color: COLORS.accent,
    fontWeight: FONTS.lightBold,
    fontSize: FONTS.standard,
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 20,
    backgroundColor: COLORS.accent,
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
    color: COLORS.cardBg,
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
    color: COLORS.error,
    textAlign: 'center',
    padding: SPACING.lg,
    fontSize: FONTS.standard,
  },
  // success toast centered on screen same as the web version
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
