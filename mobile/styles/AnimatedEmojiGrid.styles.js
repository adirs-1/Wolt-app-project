import { StyleSheet, Dimensions } from 'react-native';

// Get the actual height of the device screen
const { height } = Dimensions.get('window');

/**
 * @description Generates the styles for the emoji grid, adapting to the active theme.
 * @param {Object} COLORS - The dynamic color palette from ThemeContext.
 */
export const getStyles = (COLORS) => StyleSheet.create({
    // The main wrapper that sits fixed behind the screen content
    backgroundWrapper: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: height * 0.35, // Takes roughly 35% of the screen height
        backgroundColor: COLORS.background,
        overflow: 'hidden', // Ensures emojis don't bleed out of this container
        flexDirection: 'row',
        justifyContent: 'space-evenly',
    },
    // Styles for each column of emojis
    column: {
        width: '30%',
        alignItems: 'center',
    },
    // Styles for an individual emoji box
    emojiBox: {
        width: 80,
        height: 80,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 16,
        marginVertical: 10,
    },
    emojiText: {
        fontSize: 40,
    },
    // The gradient overlay that creates the fade out effect at the bottom
    gradientOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 100, // The height of the fade transition
    }
});