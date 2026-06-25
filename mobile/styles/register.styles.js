import { StyleSheet } from 'react-native';
import { SPACING, FONTS } from './Theme';

/**
 * @description A function that generates styles based on the active color palette.
 * @param {Object} COLORS - The dynamic color palette from the ThemeContext.
 */
export const getStyles = (COLORS) => StyleSheet.create({
    container: {
        flexGrow: 1,
        padding: SPACING.xl,
        justifyContent: 'center',
    },
    /* Header specific styles */
    headerContainer: {
        alignItems: 'center',
        marginBottom: SPACING.xl,
    },
    woltLogoTitle: {
        fontSize: 40,
        fontWeight: 'bold',
        fontStyle: 'italic', // Mimics the cursive/angled Wolt logo
        color: COLORS.accent, // The Wolt Blue color
        marginBottom: -10, // Pulls the subtitle closer to the logo
    },
    signupSubtitle: {
        fontSize: FONTS.large,
        fontWeight: FONTS.bold,
        color: COLORS.primary, // Adapts to Dark/Light mode
    },
    /* Box containers for specific sections (Image, Location) */
    sectionBox: {
        backgroundColor: COLORS.cardBg, // The new dark blue / white background
        padding: SPACING.lg,
        borderRadius: SPACING.md,
        borderWidth: 1,
        borderColor: COLORS.border,
        marginBottom: SPACING.lg,
    },
    sectionTitle: {
        fontSize: FONTS.standard,
        fontWeight: FONTS.semiBold,
        color: COLORS.primary,
        marginBottom: SPACING.md,
    },
    asterisk: {
        color: COLORS.error,
    },
    title: {
        fontSize: FONTS.xxlarge,
        fontWeight: FONTS.bold,
        color: COLORS.primary,
        marginBottom: SPACING.xl,
        textAlign: 'center',
    },
    button: {
        backgroundColor: COLORS.accent,
        height: FONTS.inputHeight,
        borderRadius: SPACING.sm,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: SPACING.xl,
    },
    buttonText: {
        color: '#ffffff', 
        fontSize: FONTS.large,
        fontWeight: FONTS.semiBold,
    },
    linkButton: {
        marginTop: SPACING.lg,
        alignItems: 'center',
    },
    linkText: {
        color: COLORS.accent2,
        fontSize: FONTS.standard,
    },
    roleContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: SPACING.md,
        marginBottom: SPACING.lg,
    },
    roleButton: {
        flex: 1,
        padding: SPACING.md,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: SPACING.sm,
        alignItems: 'center',
        marginHorizontal: SPACING.xs,
    },
    roleButtonActive: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    roleText: {
        color: COLORS.secondary,
        fontWeight: FONTS.semiBold,
    },
    roleTextActive: {
        color: COLORS.cardBg,
    },
    errorBox: {
        backgroundColor: COLORS.cardBg,
        padding: SPACING.md,
        borderRadius: SPACING.sm,
        marginBottom: SPACING.lg,
        borderWidth: 1,
        borderColor: COLORS.error,
    },
    errorText: {
        color: COLORS.error,
        fontSize: FONTS.standard,
        textAlign: 'center',
        fontWeight: FONTS.semiBold,
    },
    /* Styles for Location fields */
    locationRow: {
        flexDirection: 'row', // Places the two inputs side-by-side
        justifyContent: 'space-between',
        gap: SPACING.md, // Adds space between the inputs
    },
    locationInputWrapper: {
        flex: 1, // Makes both inputs take equal width
    },
    locationHelperText: {
        color: COLORS.secondary,
        fontSize: FONTS.small,
        textAlign: 'center',
        marginBottom: SPACING.lg,
        marginTop: -SPACING.sm, // Pulls the text slightly closer to the inputs above it
    }
});