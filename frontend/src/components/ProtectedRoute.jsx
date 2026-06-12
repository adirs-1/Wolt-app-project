import React from 'react';
import { Navigate } from 'react-router-dom';

/**
 * @description A wrapper component that protects private routes.
 * It checks for a JWT token in localStorage before allowing access.
 * @param {Object} props - The component's properties.
 * @param {JSX.Element} props.children - The actual screen to render if authenticated.
 * @returns {JSX.Element} The requested screen OR a redirect to login.
 */
const ProtectedRoute = ({ children }) => {
    // Attempt to retrieve the JWT token from the browser's local memory
    const token = localStorage.getItem('jwt_token');

    // If the token does not exist (user is not logged in)
    if (!token) {
        // Automatically redirect the user back to the login page
        return <Navigate to="/login" />;
    }

    // If the token exists, render whatever component is nested inside this wrapper
    return children;
};

export default ProtectedRoute;