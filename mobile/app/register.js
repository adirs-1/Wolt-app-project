import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert,Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import CustomInput from '../components/CustomInput';
// Importing Image Picker component
import ProfileImagePicker from '../components/ProfileImagePicker';
// Importing getStyles instead of styles
import { getStyles } from '../styles/register.styles';
import { useTheme } from '../context/ThemeContext';
// Import our authentication context hook
import { useAuth } from '../context/AuthContext';
import AnimatedEmojiGrid from '../components/AnimatedEmojiGrid';

const { height } = Dimensions.get('window');

export default function RegisterScreen() {
    const router = useRouter();
    const { theme, toggleTheme, colors } = useTheme();
    const styles = getStyles(colors);
    
    // Extracting the login function from AuthContext for auto-login after register
    const { login } = useAuth();

    // Added default Tel Aviv coordinates to formData
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        phone: '',
        role: 'regular',
        image: '', // Stores the Base64 string
        lat: '32.0853', // Tel Aviv Latitude
        lng: '34.7818'  // Tel Aviv Longitude
    });

    const [error, setError] = useState(''); // State to hold the error message

    const handleChange = (name, value) => {
        setFormData({
            ...formData,
            [name]: value
        });
        // Clear error when user starts typing again
        if (error) setError('');
    };

    /**
     * @description Validates all input fields before submitting to the server
     */
    const handleSubmit = async () => {
        setError('');

        // 1. Check if any text field is empty
        if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword || !formData.phone || !formData.lat || !formData.lng) {
            setError('All fields are mandatory.');
            return;
        }
        
        // Check if image is selected
        if (!formData.image) {
            setError('Please select a profile image.');
            return;
        }

        // 2. Email format validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            setError('Please enter a valid email address.');
            return;
        }

        // 3. Password complexity validation (min 8 chars, letter + number)
        const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
        if (!passwordRegex.test(formData.password)) {
            setError('Password must be at least 8 characters long and contain both letters and numbers.');
            return;
        }

        // 4. Confirm Password validation
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        // 5. Phone validation (Israel format 05X-XXXXXXX or 05XXXXXXXX)
        const rawPhone = formData.phone.trim();
        const phoneRegex = /^05\d-?\d{7}$/;
        if (!phoneRegex.test(rawPhone)) {
            setError('Invalid phone format. Please use 0501234567 or 050-1234567 format.');
            return;
        }

        // 6. Coordinates validation (Ensures they are valid numbers)
        if (isNaN(parseFloat(formData.lat)) || isNaN(parseFloat(formData.lng))) {
            setError('Latitude and Longitude must be valid numbers.');
            return;
        }

        // If we reached here, validations passed!
        console.log('Valid data to send to server:', formData);
        
        // NEW: Auto-login after successful registration (mocking server response)
        await login('mock-jwt-token-12345');

        // Redirecting to the main app layout. We use replace so the user can't hit "back".
        router.replace('/(tabs)');
    };

    return (
        <View style={{ flex: 1, backgroundColor: colors.background }}>
            <AnimatedEmojiGrid />
            <ScrollView 
                contentContainerStyle={{ flexGrow: 1 }}
                showsVerticalScrollIndicator={false}
            >
                <View style={{ height: height * 0.35 }} />

                <View style={[styles.container, { backgroundColor: colors.background, flex: 1, borderRadius: 20 }]}>
                    
                    {/* Updated Two-Part Header */}
                    <View style={styles.headerContainer}>
                        {/* Wrapped Wolt logo in TouchableOpacity for Guest Access */}
                        <TouchableOpacity onPress={() => router.replace('/(tabs)')}>
                            <Text style={styles.woltLogoTitle}>Wolt</Text>
                        </TouchableOpacity>
                        <Text style={styles.signupSubtitle}>Sign up</Text>
                    </View>

                    {/* Display error box if there is an error */}
                    {error ? (
                        <View style={styles.errorBox}>
                            <Text style={styles.errorText}>{error}</Text>
                        </View>
                    ) : null}

                    

                    <CustomInput
                        label="Full Name *"
                        value={formData.name}
                        onChangeText={(text) => handleChange('name', text)}
                        placeholder="Enter your full name"
                    />

                    <CustomInput
                        label="Email *"
                        value={formData.email}
                        onChangeText={(text) => handleChange('email', text)}
                        placeholder="Enter your email"
                        keyboardType="email-address"
                    />

                    <CustomInput
                        label="Password *"
                        value={formData.password}
                        onChangeText={(text) => handleChange('password', text)}
                        placeholder="Enter password (min 8 chars)"
                        secureTextEntry={true} 
                    />

                    <CustomInput
                        label="Confirm Password *"
                        value={formData.confirmPassword}
                        onChangeText={(text) => handleChange('confirmPassword', text)}
                        placeholder="Confirm your password"
                        secureTextEntry={true} 
                    />

                    <CustomInput
                        label="Phone Number *"
                        value={formData.phone}
                        onChangeText={(text) => handleChange('phone', text)}
                        placeholder="05X-XXXXXXX"
                        keyboardType="phone-pad" 
                    />

                    {/* Location row wrapped in a standalone Card Box */}
                    <View style={styles.sectionBox}>
                        <Text style={styles.sectionTitle}>
                            Default Delivery Location <Text style={styles.asterisk}>*</Text>
                        </Text>
                        
                        {/* Location row with Lat and Lng side by side */}
                        <View style={styles.locationRow}>
                            <View style={styles.locationInputWrapper}>
                                {/* Removed asterisks here since the section title has one */}
                                <CustomInput
                                    label="Latitude"
                                    value={formData.lat}
                                    onChangeText={(text) => handleChange('lat', text)}
                                    placeholder="e.g., 32.0853"
                                    keyboardType="numeric" 
                                />
                            </View>
                            <View style={styles.locationInputWrapper}>
                                <CustomInput
                                    label="Longitude"
                                    value={formData.lng}
                                    onChangeText={(text) => handleChange('lng', text)}
                                    placeholder="e.g., 34.7818"
                                    keyboardType="numeric" 
                                />
                            </View>
                        </View>
                        {/* Helper text below the location fields */}
                        <Text style={styles.locationHelperText}>
                            Pre-filled with Tel Aviv center. You can change this now or later in your profile.
                        </Text>
                    </View>


                    {/* Image Picker wrapped in a standalone Card Box */}
                    <View style={styles.sectionBox}>
                        <Text style={styles.sectionTitle}>
                            Profile Picture <Text style={styles.asterisk}>*</Text>
                        </Text>
                        
                        {/* Image Picker */}
                        <ProfileImagePicker 
                            imageBase64={formData.image} 
                            onImageSelected={(base64String) => handleChange('image', base64String)} 
                        />
                    </View>

                    {/* Global Theme Toggle Buttons */}
                    <Text style={{ marginTop: 10, color: colors.primary, fontWeight: '600' }}>App Theme</Text>
                    <View style={styles.roleContainer}>
                        <TouchableOpacity 
                            style={[styles.roleButton, theme === 'light' && styles.roleButtonActive]}
                            onPress={() => toggleTheme('light')}
                        >
                            <Text style={[styles.roleText, theme === 'light' && styles.roleTextActive]}>Light ☀️</Text>
                        </TouchableOpacity>

                        <TouchableOpacity 
                            style={[styles.roleButton, theme === 'dark' && styles.roleButtonActive]}
                            onPress={() => toggleTheme('dark')}
                        >
                            <Text style={[styles.roleText, theme === 'dark' && styles.roleTextActive]}>Dark 🌙</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Applying the red asterisk properly to the standalone label */}
                    <Text style={{ marginTop: 10, color: colors.primary, fontWeight: '600' }}>
                        Account Type <Text style={styles.asterisk}>*</Text>
                    </Text>
                    
                    <View style={styles.roleContainer}>
                        <TouchableOpacity 
                            style={[styles.roleButton, formData.role === 'regular' && styles.roleButtonActive]}
                            onPress={() => handleChange('role', 'regular')}
                        >
                            <Text style={[styles.roleText, formData.role === 'regular' && styles.roleTextActive]}>Regular</Text>
                        </TouchableOpacity>

                        <TouchableOpacity 
                            style={[styles.roleButton, formData.role === 'owner' && styles.roleButtonActive]}
                            onPress={() => handleChange('role', 'owner')}
                        >
                            <Text style={[styles.roleText, formData.role === 'owner' && styles.roleTextActive]}>Owner</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Connected button to handleSubmit function */}
                    <TouchableOpacity style={styles.button} onPress={handleSubmit}>
                        <Text style={styles.buttonText}>Sign up</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => router.push('/login')} style={styles.linkButton}>
                        <Text style={styles.linkText}>Already have an account? Login</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </View>
    );
}