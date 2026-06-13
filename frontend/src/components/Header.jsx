// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';

// /**
//  * @description The top navigation bar of the application. Handles routing links, theme toggling, and logout.
//  * @returns {JSX.Element} The HTML markup for the Header
//  */
// const Header = () => {
//     const [isDarkMode, setIsDarkMode] = useState(false);
//     const navigate = useNavigate();

//     /**
//      * @description Toggles the application theme between light and dark mode.
//      * @returns {void}
//      */
//     const toggleTheme = () => {
//         const newTheme = !isDarkMode;
//         setIsDarkMode(newTheme);
        
//         if (newTheme) {
//             document.documentElement.setAttribute('data-bs-theme', 'dark');
//         } else {
//             document.documentElement.setAttribute('data-bs-theme', 'light');
//         }
//     };

//     /**
//      * @description Logs the user out by clearing the JWT from memory and redirecting to the login screen.
//      * @returns {void}
//      */
//     const handleLogout = () => {
//         localStorage.removeItem('jwt_token');
//         navigate('/login');
//     };

//     const isLoggedIn = localStorage.getItem('jwt_token') !== null;

//     return (
//         <nav className="navbar navbar-expand-lg mb-4 shadow-sm ${isDarkMode ? 'navbar-dark bg-dark' : 'navbar-light bg-light'}">
//             <div className="container">
//                 <Link className="navbar-brand fw-bold text-primary" to="/home">
//                     Wolt Clone
//                 </Link>

//                 <div className="d-flex align-items-center">
//                     {/* Updated Theme Toggle Button:
//                       Now it clearly displays the CURRENT state to the user.
//                     */}
//                     <button 
//                         className={`btn btn-sm me-3 fw-bold ${isDarkMode ? 'btn-outline-light' : 'btn-outline-dark'}`} 
//                         onClick={toggleTheme}
//                     >
//                         {isDarkMode ? '🌙 Dark Mode' : '☀️ Light Mode'}
//                     </button>

//                     {isLoggedIn ? (
//                         <button className="btn btn-outline-danger btn-sm" onClick={handleLogout}>
//                             Logout
//                         </button>
//                     ) : (
//                         <div>
//                             <Link className={`btn btn-sm me-2 ${isDarkMode ? 'btn-outline-light' : 'btn-outline-dark'}`} to="/login">Login</Link>
//                             <Link className="btn btn-outline-primary btn-sm" to="/register">Sign up</Link>
//                         </div>
//                     )}
//                 </div>
//             </div>
//         </nav>
//     );
// };

// export default Header;