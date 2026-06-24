import React, { createContext, useState, useEffect, useContext } from 'react';
// Importing the secure storage library from Expo to act as our "localStorage"
import * as SecureStore from 'expo-secure-store';

// 1. Create the Context object
const AuthContext = createContext();

/**
 * @description A wrapper component that manages global authentication state.
 */
export const AuthProvider = ({ children }) => {
    // State to hold whether the user is currently logged in
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    // State to handle the loading phase while checking secure storage on app start
    const [isLoading, setIsLoading] = useState(true);

    // This useEffect runs once when the app is opened
    useEffect(() => {
        const checkToken = async () => {
            try {
                // Check if a token already exists in the device's secure vault
                const token = await SecureStore.getItemAsync('jwt_token');
                if (token) {
                    setIsLoggedIn(true); // User was already logged in from a previous session
                }
            } catch (error) {
                console.error('Error checking secure storage:', error);
            } finally {
                setIsLoading(false); // We finished checking, tell the app to stop loading
            }
        };
        checkToken();
    }, []);

    /**
     * @description Saves the token and updates the global login state
     * @param {string} token - The JWT received from the server
     */
    const login = async (token) => {
        try {
            await SecureStore.setItemAsync('jwt_token', token);
            setIsLoggedIn(true);
        } catch (error) {
            console.error('Error saving token:', error);
        }
    };

    /**
     * @description Deletes the token and logs the user out
     */
    const logout = async () => {
        try {
            await SecureStore.deleteItemAsync('jwt_token');
            setIsLoggedIn(false);
        } catch (error) {
            console.error('Error removing token:', error);
        }
    };

    return (
        // Providing the auth state, loading state, and functions to the rest of the app
        <AuthContext.Provider value={{ isLoggedIn, isLoading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

/**
 * @description A custom hook to easily access the auth context from any component.
 */
export const useAuth = () => {
    return useContext(AuthContext);
};