import React, { useState , useRef} from 'react';
// Importing the routing tools from react-router-dom
import { useNavigate, Link } from 'react-router-dom';
// Importing our custom API utility for making backend requests
import api from '../api/api';

/**
 * @description Renders the User Registration form, validates input, and sends data to the Node.js API.
 * @returns {JSX.Element} The HTML markup for the registration screen
 */
const Register = () => {
    // Check if a user is already logged in securely
    const existingToken = localStorage.getItem('jwt_token');
    const navigate = useNavigate();

    // The state memory holding the user's input
    // Added default location fields set to Tel Aviv Center
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        phone: '',
        confirmPassword: '',
        image: '',
        // Default location: Tel Aviv Center
        lat: '32.0853',
        lng: '34.7818',
        // The user's role. Defaults to 'regular' (customer)
        role: 'regular'
    });
    
    const fileInputRef = useRef(null);
    
    // The state memory holding error messages for the user
    const [error, setError] = useState('');

    // State to track if our custom dropdown is open or closed
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    // Early return if user is already authenticated
    if (existingToken) {
        return (
            <div className="container mt-5 text-center">
                <h2>You already signed up</h2>
                <p className="text-muted">You are currently logged into the system.</p>
                <button className="btn btn-primary mt-3" onClick={() => navigate('/')}>
                    Go to Home Page
                </button>
            </div>
        );
    }

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        if (file.size > 3 * 1024 * 1024) {
            setError('Image is too large. Please upload an image smaller than 3MB.');
            e.target.value = ''; return;
        }
        if (file.type !== 'image/jpeg' && file.type !== 'image/jpg') {
            setError('Only JPG images are allowed.');
            e.target.value = ''; return;
        }

        const reader = new FileReader();
        reader.onloadend = () => {
            setFormData({ ...formData, image: reader.result });
            setError('');
        };
        reader.readAsDataURL(file);
    };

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
        if (!formData.name || !formData.email || !formData.password || !formData.phone || !formData.confirmPassword || !formData.image) {
            setError('All fields are mandatory.');
            return;
        }

        // Validation 2: Email format check using Regular Expression (Regex)
        // Must contain characters before and after '@', and a valid domain with '.'
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            setError('Please enter a valid email address (must contain @ and a domain like .com).');
            return;
        }

        // Validation 3: Password complexity check using Regex
        // Must be at least 8 characters, contain at least one letter and one number
        const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
        if (!passwordRegex.test(formData.password)) {
            setError('Password must be at least 8 characters long and contain a mix of letters and numbers.');
            return;
        }

        // Validation 4: Check if password matches the confirmation password
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        // Validation 4.5: Detailed Phone validation
        const rawPhone = formData.phone.trim();
        const cleanPhone = rawPhone.replace('-', ''); 

        if (/[^\d-]/.test(rawPhone)) {
            setError('Phone number can only contain digits and an optional dash (no letters or spaces).');
            return;
        }
        if (!cleanPhone.startsWith('05')) {
            setError('Phone number must start with "05".');
            return;
        }
        if (cleanPhone.length < 10) {
            setError('Phone number is too short (must be exactly 10 digits).');
            return;
        }
        if (cleanPhone.length > 10) {
            setError('Phone number is too long (must be exactly 10 digits).');
            return;
        }
        
        const phoneRegex = /^05\d-?\d{7}$/;
        if (!phoneRegex.test(rawPhone)) {
            setError('Invalid phone format. Please use 0501234567 or 050-1234567 format.');
            return;
        }

        // Validation 5: Check location coordinates (Latitude and Longitude)
        if (formData.lat === '' || formData.lng === '') {
            setError('Both Latitude and Longitude are required.');
            return;
        }
        
        const numLat = Number(formData.lat);
        const numLng = Number(formData.lng);

        if (isNaN(numLat) || numLat < -90 || numLat > 90) {
            setError('Latitude must be a valid number between -90 and 90.');
            return;
        }
        if (isNaN(numLng) || numLng < -180 || numLng > 180) {
            setError('Longitude must be a valid number between -180 and 180.');
            return;
        }

        // If we reached here, validations passed! 
        // Now we pack only the exactly required fields for your Node.js server
        // Included lat and lng in the payload
        const dataToSend = {
            name: formData.name,
            email: formData.email,
            password: formData.password,
            phone: formData.phone,
            image: formData.image,
            role: formData.role,
            lat: numLat,
            lng: numLng
        };

        try {
            // Sending the data to the Node.js server
            const response = await api.post('/api/users', dataToSend);

            // If the server returns a 400 status code (e.g. email exists)
            if (!response.ok) {
                const errorData = await response.json();
                setError(errorData.error || 'Registration failed on server.');
                return;
            }

            // Success! The server returned 201 Created
            const successData = await response.json();
            // Auto-login infrastructure
            // If the server returns a token, save it and navigate to the home page seamlessly
            if (successData.token) {
                localStorage.setItem('jwt_token', successData.token);
                navigate('/');
            } else {
                // Fallback route: If server doesn't send a token yet, redirect to login
                alert('Registration Successful! Please login.');
                navigate('/login');
            }

        } catch (err) {
            // Network error (Server is down or not responding)
            setError('Network error. Could not reach the server.');
        }
    };

    return (
        <div className="container mt-5">
            <div style={{ maxWidth: '500px', margin: '0 auto' }}>
                <h2 className="text-center mb-4">Sign up to Wolt</h2>
                
                {error && <div className="alert alert-danger">{error}</div>}
                
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Full Name <span className="text-danger">*</span></label>
                        <input type="text" className="form-control" name="name" value={formData.name} onChange={handleChange} />
                    </div>
                    
                    <div className="mb-3">
                        <label className="form-label">Email <span className="text-danger">*</span></label>
                        <input type="email" className="form-control" name="email" value={formData.email} onChange={handleChange} />
                        <div className="form-text" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                            Must contain an '@' symbol and a valid domain.
                        </div>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Password <span className="text-danger">*</span></label>
                        <input type="password" className="form-control" name="password" value={formData.password} onChange={handleChange} />
                        <div className="form-text" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                            At least 8 characters, combining letters and numbers.
                        </div>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Confirm Password <span className="text-danger">*</span></label>
                        <input type="password" className="form-control" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Phone Number <span className="text-danger">*</span></label>
                        <input type="text" className="form-control" name="phone" value={formData.phone} onChange={handleChange} />
                        <div className="form-text" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                            Format: 05X-XXXXXXX or 05XXXXXXXX
                        </div>
                    </div>
                    
                    <div className="mb-3">
                        <label className="form-label">Profile Image (JPG, Max 3MB) <span className="text-danger">*</span></label>
                        <input type="file" accept=".jpg, .jpeg" onChange={handleFileChange} ref={fileInputRef} style={{ display: 'none' }} />
                        <button type="button" className="btn-secondary w-100 mb-1" style={{ borderStyle: 'dashed' }} onClick={() => fileInputRef.current.click()}>
                            📁 Click to browse image...
                        </button>
                        {formData.image && (
                            <div className="mt-1 d-flex justify-content-between">
                                <span className="text-success" style={{ fontSize: '0.85rem' }}>✓ Loaded</span>
                                <span className="text-danger fw-bold" style={{ cursor: 'pointer', fontSize: '0.85rem' }} onClick={() => { setFormData({...formData, image: ''}); if(fileInputRef.current) fileInputRef.current.value = ''; }}>
                                    🗑️ Remove
                                </span>
                            </div>
                        )}
                    </div>

                    {/* NEW: Default Delivery Location Fields */}
                    <div className="mb-4 p-3 border rounded" style={{ backgroundColor: 'var(--bg-card)' }}>
                        <label className="form-label text-info mb-3">Default Delivery Location <span className="text-danger">*</span></label>
                        <div className="row">
                            <div className="col-md-6 mb-2">
                                <label className="form-label" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Latitude</label>
                                <input 
                                    type="number" 
                                    step="any"
                                    className="form-control" 
                                    name="lat" 
                                    value={formData.lat} 
                                    onChange={handleChange} 
                                />
                            </div>
                            <div className="col-md-6 mb-2">
                                <label className="form-label" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Longitude</label>
                                <input 
                                    type="number" 
                                    step="any"
                                    className="form-control" 
                                    name="lng" 
                                    value={formData.lng} 
                                    onChange={handleChange} 
                                />
                            </div>
                        </div>
                        <div className="form-text" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                            Pre-filled with Tel Aviv center. You can change this now or later in your profile.
                        </div>
                    </div>

                    {/* Elegant Custom Dropdown replacing the native <select> */}
                    <div className="mb-4">
                        <label className="form-label">Account Type <span className="text-danger">*</span></label>
                        
                        {/* Wrapper with relative positioning so the dropdown floats exactly below it */}
                        <div className="position-relative">
                            
                            {/* The "Fake" Input Field */}
                            <div 
                                className={`form-control d-flex justify-content-between align-items-center ${isDropdownOpen ? 'border-primary' : ''}`}
                                style={{ cursor: 'pointer', userSelect: 'none' }}
                                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            >
                                <span>
                                    {formData.role === 'regular' 
                                        ? '👤 Regular User (I want to order food)' 
                                        : '🏪 Restaurant Owner (Manage a restaurant)'}
                                </span>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                    {isDropdownOpen ? '▲' : '▼'}
                                </span>
                            </div>

                            {/* The Floating Dropdown Menu */}
                            {isDropdownOpen && (
                                <div 
                                    className="position-absolute w-100 mt-1 shadow rounded border"
                                    style={{ 
                                        zIndex: 1000, 
                                        backgroundColor: 'var(--bg-card, #ffffff)', // Adapts to theme
                                        color: 'var(--text-primary)', // Dynamic text color
                                        overflow: 'hidden'
                                    }}
                                >
                                    {/* Option 1: Regular */}
                                    <div 
                                        className={`p-3 border-bottom ${formData.role === 'regular' ? 'bg-primary text-white' : ''}`}
                                        style={{ cursor: 'pointer', transition: 'background-color 0.2s' }}
                                        onClick={() => {
                                            setFormData({ ...formData, role: 'regular' });
                                            setIsDropdownOpen(false);
                                        }}
                                    >
                                        👤 Regular User (I want to order food)
                                    </div>
                                    
                                    {/* Option 2: Owner */}
                                    <div 
                                        className={`p-3 ${formData.role === 'owner' ? 'bg-primary text-white' : ''}`}
                                        style={{ cursor: 'pointer', transition: 'background-color 0.2s' }}
                                        onClick={() => {
                                            setFormData({ ...formData, role: 'owner' });
                                            setIsDropdownOpen(false);
                                        }}
                                    >
                                        🏪 Restaurant Owner (Manage a restaurant)
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="d-grid mb-3 mt-4">
                        <button type="submit" className="btn btn-primary">Sign up</button>
                    </div>

                    <div className="text-center mt-3 mb-5">
                        <span style={{ color: 'var(--text-secondary)' }}>Already have an account? </span>
                        <Link to="/login" className="text-primary text-decoration-none fw-bold">
                            Login here
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;