import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { decodeToken } from '../components/auth';
import { setAuthToken } from '../components/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [token, setToken] = useState(null);
    const [user, setUser] = useState(null);

    useEffect(() => {
        AsyncStorage.getItem('jwt_token').then((saved) => {
            if (saved) {
                const decoded = decodeToken(saved);
                setToken(saved);
                setUser(decoded);
                setIsLoggedIn(true);
                setAuthToken(saved, decoded?.id);
            }
            setIsLoading(false);
        }).catch(() => setIsLoading(false));
    }, []);

    const login = async (newToken) => {
        const decoded = decodeToken(newToken);
        await AsyncStorage.setItem('jwt_token', newToken);
        setToken(newToken);
        setUser(decoded);
        setIsLoggedIn(true);
        setAuthToken(newToken, decoded?.id);
    };

    const logout = async () => {
        await AsyncStorage.removeItem('jwt_token');
        setToken(null);
        setUser(null);
        setIsLoggedIn(false);
        setAuthToken(null, null);
    };

    return (
        <AuthContext.Provider value={{ isLoggedIn, isLoading, token, user, login, logout, saveToken: login }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};
