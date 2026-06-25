import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, Easing } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { getStyles } from '../styles/AnimatedEmojiGrid.styles';
import { useTheme } from '../context/ThemeContext';

// Define the hardcoded list of emojis and their matching background colors
const emojis = [
    { id: 1, e: '🍔', c: '#FFE4B5' },
    { id: 2, e: '🍕', c: '#FFDAB9' },
    { id: 3, e: '🍟', c: '#FFF8DC' },
    { id: 4, e: '🌭', c: '#FFEFD5' },
    { id: 5, e: '🍿', c: '#FFEBCD' }
];

// Duplicate the array to create a seamless infinite scroll effect
const duplicatedEmojis = [...emojis, ...emojis];

// Height of one item (80px height + 20px margins = 100px)
const ITEM_HEIGHT = 100;
// Total height of the original list before duplication
const LIST_HEIGHT = ITEM_HEIGHT * emojis.length;

export default function AnimatedEmojiGrid() {
    // Pull the active colors from our global state
    const { colors } = useTheme();
    // Generate the styles using the active colors
    const styles = getStyles(colors);

    // Initialize an animation value starting at 0. useRef keeps it persistent across re-renders.
    const animationValue = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        // Define the animation: move from 0 to 1 over 5000 milliseconds linearly
        const animation = Animated.timing(animationValue, {
            toValue: 1,
            duration: 5000,
            easing: Easing.linear,
            useNativeDriver: true, // Moves work to the GPU for better performance
        });

        // Wrap the animation in a loop so it runs infinitely
        Animated.loop(animation).start();
    }, [animationValue]);

    // Calculate upward movement (Center column): Moves from 0px to -500px
    const moveUp = animationValue.interpolate({
        inputRange: [0, 1],
        outputRange: [0, -LIST_HEIGHT]
    });

    // Calculate downward movement (Side columns): Starts at -500px and moves down to 0px
    const moveDown = animationValue.interpolate({
        inputRange: [0, 1],
        outputRange: [-LIST_HEIGHT, 0]
    });

    // Helper function to render a column of emoji boxes
    const renderColumn = (translateY) => (
        // Animated.View is a special View that can accept animation variables in its style
        <Animated.View style={[styles.column, { transform: [{ translateY }] }]}>
            {duplicatedEmojis.map((item, index) => (
                <View key={index} style={[styles.emojiBox, { backgroundColor: item.c }]}>
                    <Text style={styles.emojiText}>{item.e}</Text>
                </View>
            ))}
        </Animated.View>
    );

    return (
        <View style={styles.backgroundWrapper}>
            {/* Left Column - Moves Down */}
            {renderColumn(moveDown)}
            {/* Center Column - Moves Up */}
            {renderColumn(moveUp)}
            {/* Right Column - Moves Down */}
            {renderColumn(moveDown)}

            {/* The fading edge at the bottom to blend with the main screen background */}
            <LinearGradient
                // Transparent at the top (0), solid background color at the bottom (1)
                colors={['transparent', colors.background]}
                style={styles.gradientOverlay}
            />
        </View>
    );
}