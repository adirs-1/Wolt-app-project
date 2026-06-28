import { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  Modal,
  TextInput,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useTheme } from '../context/ThemeContext';
import { getStyles } from '../styles/RestaurantFormModal.styles';

const CATEGORIES = ['Pizza', 'Sushi', 'Burgers', 'Salads', 'Asian', 'Desserts', 'Vegan', 'Mexican', 'Italian', 'Other'];

export default function RestaurantFormModal({ restaurant, onSave, onClose }) {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const isEditing = !!restaurant;

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Other');
  const [image, setImage] = useState('');
  const [lat, setLat] = useState('');
  const [lng, setLng] = useState('');
  const [promoted, setPromoted] = useState(false);
  const [error, setError] = useState('');

  // fill in the form when editing an existing restaurant
  useEffect(() => {
    if (restaurant) {
      setName(restaurant.name || '');
      setDescription(restaurant.description || '');
      setCategory(restaurant.category || 'Other');
      setImage(restaurant.image || '');
      setLat(restaurant.lat !== undefined ? String(restaurant.lat) : '');
      setLng(restaurant.lng !== undefined ? String(restaurant.lng) : '');
      setPromoted(restaurant.promoted || false);
    } else {
      setName('');
      setDescription('');
      setCategory('Other');
      setImage('');
      setLat('');
      setLng('');
      setPromoted(false);
    }
    setError('');
  }, [restaurant]);

  async function handlePickImage() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return;
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.5,
      base64: true,
    });
    if (!result.canceled) {
      setImage(`data:image/jpeg;base64,${result.assets[0].base64}`);
    }
  }

  function handleSave() {
    setError('');
    if (!name.trim() || !category || !lat.trim() || !lng.trim()) {
      setError('Please fill all required fields.');
      return;
    }
    const numLat = Number(lat);
    const numLng = Number(lng);
    if (isNaN(numLat) || isNaN(numLng)) {
      setError('Latitude and Longitude must be valid numbers.');
      return;
    }

    onSave({
      name: name.trim(),
      description: description.trim(),
      category,
      image: image.trim(),
      lat: numLat,
      lng: numLng,
      promoted,
    });
  }

  return (
    <Modal transparent animationType="fade" visible={true} onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>{isEditing ? 'Edit Restaurant' : 'New Restaurant'}</Text>
          <ScrollView showsVerticalScrollIndicator={false}>
            
            {/* ADDED: Red asterisk to Name */}
            <Text style={styles.label}>Restaurant Name <Text style={styles.asterisk}>*</Text></Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="e.g., Joe's Pizza"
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

            {/* ADDED: Red asterisk to Category */}
            <Text style={styles.label}>Category <Text style={styles.asterisk}>*</Text></Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 16 }}>
              {CATEGORIES.map((c) => (
                <TouchableOpacity
                  key={c}
                  style={{
                    paddingHorizontal: 16,
                    paddingVertical: 8,
                    borderRadius: 20,
                    marginRight: 8,
                    backgroundColor: category === c ? colors.accent : colors.inputBg,
                    borderWidth: 1,
                    borderColor: category === c ? colors.accent : colors.border,
                  }}
                  onPress={() => setCategory(c)}
                >
                  <Text style={{ color: category === c ? '#fff' : colors.primary, fontSize: 12, fontWeight: '600' }}>{c}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Text style={styles.label}>Restaurant Photo</Text>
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

            <View style={styles.row}>
              <View style={styles.half}>
                {/* ADDED: Red asterisk to Latitude */}
                <Text style={styles.label}>Latitude <Text style={styles.asterisk}>*</Text></Text>
                <TextInput
                  style={styles.input}
                  value={lat}
                  onChangeText={setLat}
                  placeholder="32.0853"
                  keyboardType="numeric"
                  placeholderTextColor={colors.secondary}
                />
              </View>
              <View style={styles.half}>
                {/* ADDED: Red asterisk to Longitude */}
                <Text style={styles.label}>Longitude <Text style={styles.asterisk}>*</Text></Text>
                <TextInput
                  style={styles.input}
                  value={lng}
                  onChangeText={setLng}
                  placeholder="34.7818"
                  keyboardType="numeric"
                  placeholderTextColor={colors.secondary}
                />
              </View>
            </View>

            <TouchableOpacity
              style={styles.checkboxRow}
              onPress={() => setPromoted((p) => !p)}
            >
              <View style={[styles.checkbox, promoted && styles.checkboxChecked]}>
                {promoted && <Text style={{ color: '#fff', fontSize: 12 }}>✓</Text>}
              </View>
              <Text style={styles.checkboxText}>Mark as promoted</Text>
            </TouchableOpacity>
            {/* ADDED: 300 ILS note for restaurant owners */}
            <Text style={styles.promotedNote}>* Promoting your restaurant costs 300₪ / month.</Text>

            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <View style={styles.btnRow}>
              <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
                <Text style={styles.saveBtnText}>
                  {isEditing ? 'Save changes' : 'Add restaurant'}
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}