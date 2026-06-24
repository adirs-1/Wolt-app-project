import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
// Importing our custom hook to check auth state and get the logout function
import { useAuth } from '../../context/AuthContext';
// Importing the router to navigate between screens
import { useRouter } from 'expo-router';

export default function TabsPlaceholder() {
    // 1. Extracting both the state (isLoggedIn) and the action (logout) from Context
    const { isLoggedIn, logout } = useAuth();
    // 2. Initializing the router for manual navigation
    const router = useRouter();

    /**
     * @description Handles the logout process and explicitly navigates back to login
     */
    const handleLogout = async () => {
        await logout(); // Clears the token and sets isLoggedIn to false
        router.replace('/login'); // Forces the user back to the login screen
    };

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
            {/* Conditional Rendering: 
                If isLoggedIn is true, render the Welcome view.
                If false, render the Guest view.
            */}
            {isLoggedIn ? (
                // --- VIEW FOR LOGGED IN USERS ---
                <>
                    <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 10 }}>Welcome Back!</Text>
                    <Text style={{ fontSize: 16, marginBottom: 20 }}>You are securely Logged In.</Text>
                    <Text style={{ color: 'gray', marginBottom: 30 }}>(Developer 3 will build the real tabs here)</Text>
                    
                    <TouchableOpacity onPress={handleLogout} style={{ padding: 15, backgroundColor: '#ff5252', borderRadius: 8 }}>
                        <Text style={{ color: 'white', fontWeight: 'bold' }}>Logout & Leave</Text>
                    </TouchableOpacity>
                </>
            ) : (
                // --- VIEW FOR GUESTS ---
                <>
                    <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 10 }}>Hello, Guest!</Text>
                    <Text style={{ fontSize: 16, marginBottom: 20 }}>You are currently browsing without an account.</Text>
                    <Text style={{ color: 'gray', marginBottom: 30, textAlign: 'center' }}>
                        (Guest mode limits some features. Developer 3 will implement these limits.)
                    </Text>
                    
                    <TouchableOpacity onPress={() => router.replace('/login')} style={{ padding: 15, backgroundColor: '#009DE0', borderRadius: 8 }}>
                        <Text style={{ color: 'white', fontWeight: 'bold' }}>Go Back to Login</Text>
                    </TouchableOpacity>
                </>
            )}
        </View>
    );
}