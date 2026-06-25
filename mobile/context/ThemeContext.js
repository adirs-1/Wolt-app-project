import React, { createContext, useState, useContext } from 'react';
import { COLORS } from '../styles/Theme';

// 1. Create the Context object
const ThemeContext = createContext();

/**
 * @description A wrapper component that provides the current theme to all its children.
 */
export const ThemeProvider = ({ children }) => {
    // State to hold the current theme string ('light' or 'dark')
    const [theme, setTheme] = useState('light');

    // Function to switch themes
    const toggleTheme = (selectedTheme) => {
        setTheme(selectedTheme);
    };

    // We extract the actual colors object based on the current theme state
    const colors = COLORS[theme];

    return (
        // Providing the theme string, the toggle function, and the active colors to the rest of the app
        <ThemeContext.Provider value={{ theme, toggleTheme, colors }}>
            {children}
        </ThemeContext.Provider>
    );
};

/**
 * @description A custom hook to easily access the theme context from any component.
 */
export const useTheme = () => {
    return useContext(ThemeContext);
};