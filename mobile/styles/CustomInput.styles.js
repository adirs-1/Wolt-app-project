import { StyleSheet } from 'react-native';
import { SPACING, FONTS } from './Theme';

/**
 * @description A function that generates styles for CustomInput based on the active color palette.
 * @param {Object} COLORS - The dynamic color palette from the ThemeContext.
 */
export const getStyles = (COLORS) => StyleSheet.create({
    container: {
        marginBottom: SPACING.lg,
    },
    label: {
        fontSize: FONTS.standard,
        fontWeight: FONTS.lightBold,
        // The text color will change automatically based on the mode
        color: COLORS.secondary, 
        marginBottom: SPACING.xs,
    },
    // Style specifically for the red asterisk
    asterisk: {
        color: COLORS.error, // Red color for mandatory fields
    },
    input: {
        height: FONTS.inputHeight,
        // The background of the input changes dynamically
        backgroundColor: COLORS.cardBg, 
        borderColor: COLORS.border,
        borderWidth: 1,
        borderRadius: SPACING.sm,
        paddingHorizontal: SPACING.md,
        fontSize: FONTS.standard,
        // Also making sure the typed text is readable in dark mode
        color: COLORS.primary 
    }
});