import React from 'react';

/**
 * @description The main dashboard/home page shown after successful login.
 * @returns {JSX.Element} The HTML markup for the Home page
 */
const HomePage = () => {
    return (
        <div className="container mt-5">
            <h2>Welcome to Wolt Home Page!</h2>
            <p>You are successfully logged in and viewing a protected route.</p>
        </div>
    );
};

export default HomePage;