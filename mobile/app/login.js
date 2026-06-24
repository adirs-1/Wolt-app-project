import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS, SPACING, FONTS } from '../styles/Theme';

export default function LoginScreen() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Login to Wolt</Text>
            
            <Text style={{ textAlign: 'center', marginBottom: SPACING.xl, color: COLORS.secondary }}>
                (Login form will be built here next)
            </Text>

            <TouchableOpacity onPress={() => router.push('/register')} style={styles.linkButton}>
                <Text style={styles.linkText}>Don't have an account? Sign up</Text>
            </TouchableOpacity>
        </View>
    );
}

// Keeping styles in the same file temporarily just for the placeholder. 
// We will move this to /styles/login.styles.js when we actually build the Login feature.
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: SPACING.xl,
        backgroundColor: COLORS.background,
    },
    title: {
        fontSize: FONTS.xxlarge,
        fontWeight: FONTS.bold,
        color: COLORS.primary,
        marginBottom: SPACING.lg,
        textAlign: 'center',
    },
    linkButton: {
        marginTop: SPACING.lg,
        alignItems: 'center',
    },
    linkText: {
        color: COLORS.accent,
        fontSize: FONTS.standard,
        fontWeight: FONTS.lightBold,
    }
});