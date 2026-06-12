import React, { useState } from 'react';
// Importing the routing tools from react-router-dom
import { useNavigate, Link } from 'react-router-dom';
/**
 * @description Renders the User Registration form, validates input, and sends data to the Node.js API.
 * @returns {JSX.Element} The HTML markup for the registration screen
 */
const Register = () => {
    
    // The state memory holding the user's input
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        phone: '',
        confirmPassword: ''
    });

    // The state memory holding error messages for the user
    const [error, setError] = useState('');

    /**
     * @description Updates the formData state whenever the user types in an input field.
     * @param {Object} e - The DOM event object
     * @returns {void}
     */
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    /**
     * @description Validates the data and sends a POST request to create a new user.
     * @event onSubmit
     * @param {Object} e - The form submission event
     * @returns {Promise<void>}
     */
    const handleSubmit = async (e) => {
        // Prevent the browser from refreshing the page automatically
        e.preventDefault();
        
        // Clear any previous errors
        setError('');

        // Validation 1: Check if any field is completely empty
        if (!formData.name || !formData.email || !formData.password || !formData.phone || !formData.confirmPassword) {
            setError('All fields are mandatory.');
            return;
        }

        // Validation 2: Check if password is at least 8 characters long
        if (formData.password.length < 8) {
            setError('Password must be at least 8 characters long.');
            return;
        }

        // Validation 3: Check if password matches the confirmation password
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        // If we reached here, validations passed! 
        // Now we pack only the exactly required fields for your Node.js server
        const dataToSend = {
            name: formData.name,
            email: formData.email,
            password: formData.password,
            phone: formData.phone
        };

        try {
            // Sending the data to the Node.js server
            const response = await fetch('http://localhost:8000/api/users', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(dataToSend)
            });

            // If the server returns a 400 status code (e.g. email exists)
            if (!response.ok) {
                const errorData = await response.json();
                setError(errorData.error || 'Registration failed on server.');
                return;
            }

            // Success! The server returned 201 Created
            const successData = await response.json();
            console.log('Server created user successfully:', successData);
            alert('Registration Successful! Welcome to Wolt.');

        } catch (err) {
            // Network error (Server is down or not responding)
            setError('Network error. Could not reach the server.');
        }
    };

return (
        <div className="container mt-5">
            <h2>Sign up to Wolt</h2>
            
            {error && <div className="alert alert-danger">{error}</div>}
            
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Full Name</label>
                    <input 
                        type="text" 
                        className="form-control" 
                        name="name" 
                        value={formData.name} 
                        onChange={handleChange} 
                    />
                </div>
                
                <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input 
                        type="email" 
                        className="form-control" 
                        name="email" 
                        value={formData.email} 
                        onChange={handleChange} 
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input 
                        type="password" 
                        className="form-control" 
                        name="password" 
                        value={formData.password} 
                        onChange={handleChange} 
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Confirm Password</label>
                    <input 
                        type="password" 
                        className="form-control" 
                        name="confirmPassword" 
                        value={formData.confirmPassword} 
                        onChange={handleChange} 
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Phone Number</label>
                    <input 
                        type="text" 
                        className="form-control" 
                        name="phone" 
                        value={formData.phone} 
                        onChange={handleChange} 
                    />
                </div>

                {/* Making the register button full-width like the login button */}
                <div className="d-grid mb-3">
                    <button type="submit" className="btn btn-primary">Sign up</button>
                </div>

                {/* 4. The new link section allowing navigation back to Login */}
                <div className="text-center mt-3">
                    <span>Already have an account? </span>
                    <Link to="/login" className="text-primary text-decoration-none fw-bold">
                        Login here
                    </Link>
                </div>
            </form>
        </div>
    );
};

export default Register;