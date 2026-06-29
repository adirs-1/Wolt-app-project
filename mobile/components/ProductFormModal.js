import { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  Modal,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useTheme } from '../context/ThemeContext';
import { getStyles } from '../styles/ProductFormModal.styles';

export default function ProductFormModal({ product, onSave, onClose }) {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const isEditing = !!product;

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');
  const [error, setError] = useState('');

  // fill the form when editing an existing product
  useEffect(() => {
    if (product) {
      setName(product.name || '');
      setDescription(product.description || '');
      setPrice(product.price !== undefined ? String(product.price) : '');
      setImage(product.image || '');
    } else {
      setName('');
      setDescription('');
      setPrice('');
      setImage('');
    }
    setError('');
  }, [product]);

  async function handlePickImage() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return;
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5,
      base64: true,
    });
    if (!result.canceled) {
      setImage(`data:image/jpeg;base64,${result.assets[0].base64}`);
    }
  }

  function handleSave() {
    setError('');
    if (!name.trim()) {
      setError('Product name is required.');
      return;
    }
    if (!price.trim() || isNaN(Number(price)) || Number(price) < 0) {
      setError('Please enter a valid price.');
      return;
    }
    onSave({
      name: name.trim(),
      description: description.trim(),
      price: Number(price),
      image: image.trim(),
    });
  }

  return (
    <Modal transparent animationType="fade" visible={true} onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>{isEditing ? 'Edit Item' : 'New Item'}</Text>

          {/* ADDED: Red asterisk to Item Name */}
          <Text style={styles.label}>Item Name <Text style={styles.asterisk}>*</Text></Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="e.g., Margherita Pizza"
            placeholderTextColor={colors.secondary}
          />

          <Text style={styles.label}>Description</Text>
          <TextInput
            style={styles.textArea}
            value={description}
            onChangeText={setDescription}
            placeholder="Short description"
            multiline
            placeholderTextColor={colors.secondary}
          />

          {/* ADDED: Red asterisk to Price */}
          <Text style={styles.label}>Price (₪) <Text style={styles.asterisk}>*</Text></Text>
          <TextInput
            style={styles.input}
            value={price}
            onChangeText={setPrice}
            placeholder="0.00"
            keyboardType="numeric"
            placeholderTextColor={colors.secondary}
          />

          <Text style={styles.label}>Item Photo</Text>
          <TouchableOpacity style={styles.imagePicker} onPress={handlePickImage}>
            {image ? (
              <>
                <Image source={{ uri: image }} style={styles.imagePreview} />
                <View style={styles.imageOverlay}>
                  <Text style={styles.imageOverlayText}>Change photo</Text>
                </View>
                <TouchableOpacity style={styles.removeBtn} onPress={(e) => { e.stopPropagation?.(); setImage(''); }}>
                  <Text style={styles.removeBtnText}>✕</Text>
                </TouchableOpacity>
              </>
            ) : (
              <View style={styles.imagePickerEmpty}>
                <Image source={require('../assets/icon-photo.png')} style={styles.imagePickerIcon} />
                <Text style={styles.imagePickerLabel}>Tap to add a photo</Text>
              </View>
            )}
          </TouchableOpacity>

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          <View style={styles.btnRow}>
            <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
              <Text style={styles.saveBtnText}>
                {isEditing ? 'Save changes' : 'Add item'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}