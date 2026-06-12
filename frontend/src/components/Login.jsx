import React, { useState } from 'react';
import { useNavigate , Link} from 'react-router-dom';
/**
 * @description Renders the Login form, authenticates the user, and stores the JWT in localStorage.
 * @returns {JSX.Element} The HTML markup for the login screen
 */
const Login = () => {
    // State memory for the user credentials
    const [credentials, setCredentials] = useState({
        email: '',
        password: ''
    });

    // State memory for displaying error messages
    const [error, setError] = useState('');

    // A hook that allows us to change the URL programmatically
    const navigate = useNavigate();

    /**
     * @description Updates the credentials state when the user types in the input fields.
     * @param {Object} e - The DOM event object
     * @returns {void}
     */
    const handleChange = (e) => {
        const { name, value } = e.target;
        setCredentials({
            ...credentials,
            [name]: value
        });
    };

    /**
     * @description Validates input and sends a POST request to get the JWT.
     * @event onSubmit
     * @param {Object} e - The form submission event
     * @returns {Promise<void>}
     */
    const handleSubmit = async (e) => {
        // Prevent default browser refresh
        e.preventDefault();
        
        // Clear previous errors
        setError('');

        // Basic client-side validation
        if (!credentials.email || !credentials.password) {
            setError('Please enter both email and password.');
            return;
        }

        try {
            // Sending credentials to the Node.js server to get a token
            const response = await fetch('http://localhost:8000/api/tokens', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(credentials)
            });

            // If the server rejected the credentials (401, 404, 400)
            if (!response.ok) {
                const errorData = await response.json();
                setError(errorData.error || 'Login failed. Please check your credentials.');
                return;
            }

            // Success! The server returned 200 OK with the JWT token
            const data = await response.json();
            
            // Save the JWT token to the browser's Local Storage
            localStorage.setItem('jwt_token', data.token);

            console.log('Logged in successfully! Token saved.');
            // Redirect the user to the home page after saving the token
            navigate('/home');

            // Future task: Redirect the user to the HomePage here

        } catch (err) {
            // Network error
            setError('Network error. Could not connect to the server.');
        }
    };

return (
        <div className="container mt-5">
            <h2>Login to Wolt</h2>
            
            {error && <div className="alert alert-danger">{error}</div>}
            
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input 
                        type="email" 
                        className="form-control" 
                        name="email" 
                        value={credentials.email} 
                        onChange={handleChange} 
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input 
                        type="password" 
                        className="form-control" 
                        name="password" 
                        value={credentials.password} 
                        onChange={handleChange} 
                    />
                </div>

                {/* Using Bootstrap's d-grid to make the button take full width for better UI */}
                <div className="d-grid mb-3">
                    <button type="submit" className="btn btn-success">Login</button>
                </div>

                {/* The new section: A link to the Register page */}
                <div className="text-center mt-3">
                    <span>Don't have an account? </span>
                    {/* Link component safely routes to /register without reloading the browser */}
                    <Link to="/register" className="text-primary text-decoration-none fw-bold">
                        Sign up here
                    </Link>
                </div>
            </form>
        </div>
    );
};

export default Login;