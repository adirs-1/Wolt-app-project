import React from 'react';
import { View, Text, Image, TouchableOpacity, Alert } from 'react-native';
// Importing the Expo library for handling media
import * as ImagePicker from 'expo-image-picker';
// Importing getStyles (the function) instead of styles (the object)
import { getStyles } from '../styles/ProfileImagePicker.styles';
// Importing our Context hook
import { useTheme } from '../context/ThemeContext';

/**
 * @description A component that allows users to pick a profile image from their device.
 * It requests permissions and returns a Base64 string of the cropped image.
 */
export default function ProfileImagePicker({ imageBase64, onImageSelected }) {
    
    // Extracting dynamic colors from our global state
    const { colors } = useTheme();
    // Generating the styles using the current colors
    const styles = getStyles(colors);

    // Function triggered when the user taps the image area
    const handlePickImage = async () => {
        // 1. Request permission to access the media library
        const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (permissionResult.granted === false) {
            Alert.alert('Permission Required', 'You need to allow access to your photos to upload a profile picture.');
            return;
        }

        // 2. Launch the image picker interface
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'], // Only images, no videos
            allowsEditing: true, // Allows the user to crop the image
            aspect: [1, 1], // Forces a square crop (perfect for avatars)
            quality: 0.5, // Compresses the image to save bandwidth
            base64: true, // Crucial: asks Expo to read the file into a Base64 string for our server
        });

        // 3. If the user picked an image (didn't hit cancel)
        if (!result.canceled) {
            // Construct the full Base64 string exactly as a browser's FileReader would
            const base64String = `data:image/jpeg;base64,${result.assets[0].base64}`;
            // Pass the string back to the parent component
            onImageSelected(base64String);
        }
    };

    return (
        <View style={styles.container}>
            {/* The circular area showing the image or a placeholder */}
            <TouchableOpacity onPress={handlePickImage} style={styles.imageWrapper}>
                {imageBase64 ? (
                    <Image source={{ uri: imageBase64 }} style={styles.image} />
                ) : (
                    <Text style={styles.placeholderText}>Tap to select image</Text>
                )}
            </TouchableOpacity>

            {/* A text button below the image for better UX */}
            <TouchableOpacity onPress={handlePickImage}>
                <Text style={styles.buttonText}>
                    {imageBase64 ? 'Change Photo' : 'Upload Profile Photo'}
                </Text>
            </TouchableOpacity>
        </View>
    );
}