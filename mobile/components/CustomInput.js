import React from 'react';
import { View, Text, TextInput } from 'react-native';
import { getStyles } from '../styles/CustomInput.styles';
import { useTheme } from '../context/ThemeContext';

export default function CustomInput({ label, value, onChangeText, placeholder, secureTextEntry, keyboardType }) {
    
    const { colors } = useTheme();
    const styles = getStyles(colors);

    // Check if the input string 'label' contains an asterisk character
    const hasAsterisk = label.includes('*');
    
    // Create a clean string without the asterisk
    const cleanLabel = label.replace('*', '').trim();

    return (
        <View style={styles.container}>
            {/* We render only ONE Text component here. 
                Inside it, we render the clean label text, 
                and if hasAsterisk is true, we render the asterisk with the error color style */}
            <Text style={styles.label}>
                {cleanLabel}
                {hasAsterisk && <Text style={styles.asterisk}> *</Text>}
            </Text>
            
            <TextInput
                style={styles.input}
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                secureTextEntry={secureTextEntry}
                keyboardType={keyboardType}
                autoCapitalize="none"
                placeholderTextColor={colors.secondary} 
            />
        </View>
    );
}