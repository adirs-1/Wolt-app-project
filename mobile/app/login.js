import React, { useState } from 'react';
// Added ScrollView and Dimensions to support the animated background layout
import { View, Text, TouchableOpacity, Alert, ScrollView, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import CustomInput from '../components/CustomInput';
import { getStyles } from '../styles/login.styles';
import { useTheme } from '../context/ThemeContext';
// NEW: Import our authentication context hook
import { useAuth } from '../context/AuthContext';
// Importing the animation component
import AnimatedEmojiGrid from '../components/AnimatedEmojiGrid';
// Import our custom api tool to communicate with the backend
import api from '../components/api';

// Fetch screen dimensions to calculate the transparent spacer height
const { height } = Dimensions.get('window');

export default function LoginScreen() {
    const router = useRouter();

    // Extracting theme state, toggle function, and active colors from context
    const { theme, toggleTheme, colors } = useTheme();
    const styles = getStyles(colors);

    // Extracting the login function from our global AuthContext
    const { login } = useAuth();

    const [credentials, setCredentials] = useState({
        email: '',
        password: ''
    });

    const [error, setError] = useState('');

    const handleChange = (name, value) => {
        setCredentials({
            ...credentials,
            [name]: value
        });
        if (error) setError('');
    };

    const handleSubmit = async () => {
        setError('');

        if (!credentials.email || !credentials.password) {
            setError('Please enter both email and password.');
            return;
        }

        try {
            // Making a POST request to our backend server
            // We assume the endpoint is /api/tokens (Standard for TokenRoutes.js)
            const res = await api.post('/api/tokens', {
                email: credentials.email.trim().toLowerCase(),
                password: credentials.password
            });

            // If the server responds with an error (e.g., 401 Unauthorized)
            if (!res.ok) {
                // Try to parse the error message from the backend, fallback to generic if fails
                const errData = await res.json().catch(() => ({}));
                throw new Error(errData.error || 'Invalid email or password.');
            }

            // Extracting the response data which should contain the real JWT token
            const data = await res.json();
            
            // Execute the global login function with the REAL token from the database
            await login(data.token);
            
            Alert.alert('Success', 'Logged in successfully!');
            
            // Redirecting to the main app layout. We use replace so the user can't hit "back" to login.
            router.replace('/(tabs)');
            
        } catch (err) {
            // Display the error message caught during the API call
            setError(err.message);
        }
    };

    return (
        // Root container wrapped with dynamic background color
        <View style={{ flex: 1, backgroundColor: colors.background }}>
            
            {/* The animated background placed at the absolute back */}
            <AnimatedEmojiGrid />

            {/* ScrollView allows the login form to slide over the animation */}
            <ScrollView 
                contentContainerStyle={{ flexGrow: 1 }}
                showsVerticalScrollIndicator={false}
            >
                {/* Transparent spacer pushing the form down to reveal the animation */}
                <View style={{ height: height * 0.30 }} />

                {/* Main form container, styled to curve at the top */}
                <View style={[styles.container, { backgroundColor: colors.background, flex: 1, borderRadius: 20 }]}>
                    
                    <View style={styles.headerContainer}>
                        {/* Wrapped Wolt logo in TouchableOpacity for Guest Access */}
                        <TouchableOpacity onPress={() => router.replace('/(tabs)')}>
                            <Text style={styles.woltLogoTitle}>Wolt</Text>
                        </TouchableOpacity>
                        <Text style={styles.loginSubtitle}>Login</Text>
                    </View>
                    
                    {error ? (
                        <View style={styles.errorBox}>
                            <Text style={styles.errorText}>{error}</Text>
                        </View>
                    ) : null}

                    <CustomInput
                        label="Email"
                        value={credentials.email}
                        onChangeText={(text) => handleChange('email', text)}
                        placeholder="Enter your email"
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />

                    <CustomInput
                        label="Password"
                        value={credentials.password}
                        onChangeText={(text) => handleChange('password', text)}
                        placeholder="Enter your password"
                        secureTextEntry={true} 
                    />

                    <TouchableOpacity style={styles.button} onPress={handleSubmit}>
                        <Text style={styles.buttonText}>Login</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => router.push('/register')} style={styles.linkButton}>
                        <Text style={styles.linkText}>Don't have an account? Sign up here</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>

            {/* Floating Theme Toggle Button */}
            <TouchableOpacity 
                style={styles.themeToggleButton}
                // Toggle logic: If light switch to dark, else switch to light
                onPress={() => toggleTheme(theme === 'light' ? 'dark' : 'light')}
            >
                {/* Dynamically render Sun or Moon based on active theme */}
                <Text style={styles.themeToggleText}>
                    {theme === 'light' ? '☀️' : '🌙'}
                </Text>
            </TouchableOpacity>
        </View>
    );
}