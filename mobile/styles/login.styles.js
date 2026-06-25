import { StyleSheet } from 'react-native';
import { SPACING, FONTS } from './Theme';

/**
 * @description Generates styles dynamically based on the active color palette.
 */
export const getStyles = (COLORS) => StyleSheet.create({
    container: {
        flex: 1, 
        padding: SPACING.xl, 
        backgroundColor: COLORS.background, 
        justifyContent: 'center', 
    },
    headerContainer: {
        alignItems: 'center',
        marginBottom: SPACING.xl,
    },
    woltLogoTitle: {
        fontSize: 40,
        fontWeight: 'bold',
        fontStyle: 'italic',
        color: COLORS.accent,
        marginBottom: -10,
    },
    loginSubtitle: {
        fontSize: FONTS.large,
        fontWeight: FONTS.bold,
        color: COLORS.primary,
    },
    button: {
        backgroundColor: COLORS.accent, 
        height: FONTS.inputHeight,
        borderRadius: SPACING.sm,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: SPACING.lg, 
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
    /* NEW: Styles for the floating theme toggle button */
    themeToggleButton: {
        position: 'absolute', // Detaches the button from regular flow
        bottom: SPACING.xl,   // Places it 20px from the bottom
        left: SPACING.xl,     // Places it 20px from the left
        width: 50,            // Fixed width
        height: 50,           // Fixed height
        borderRadius: 25,     // Half of width/height makes it a perfect circle
        backgroundColor: COLORS.cardBg, // Uses the active theme card color
        justifyContent: 'center', // Centers the emoji vertically
        alignItems: 'center',     // Centers the emoji horizontally
        borderWidth: 1,
        borderColor: COLORS.border,
        // Added shadows so it floats nicely above the content
        elevation: 5,               // Shadow for Android
        shadowColor: '#000',        // Shadow for iOS
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    themeToggleText: {
        fontSize: 24, // Size of the emoji
    }
});