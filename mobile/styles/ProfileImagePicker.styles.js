import { StyleSheet } from 'react-native';
import { SPACING, FONTS } from './Theme';

/**
 * @description A function that generates styles for ProfileImagePicker dynamically.
 */
export const getStyles = (COLORS) => StyleSheet.create({
    container: {
        alignItems: 'center', 
        marginBottom: SPACING.xl,
    },
    imageWrapper: {
        width: 120,
        height: 120,
        borderRadius: 60, 
        // Adapts to dark/light mode automatically
        backgroundColor: COLORS.cardBg,
        borderWidth: 2,
        borderColor: COLORS.border,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden', 
    },
    image: {
        width: '100%',
        height: '100%',
    },
    placeholderText: {
        color: COLORS.secondary,
        fontSize: FONTS.small,
        textAlign: 'center',
        padding: SPACING.sm,
    },
    buttonText: {
        marginTop: SPACING.sm,
        color: COLORS.accent,
        fontWeight: FONTS.lightBold,
        fontSize: FONTS.standard,
    }
});