import { useState, useEffect } from 'react';
import {
  View,
  Text,
  Modal,
  TextInput,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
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

  function handleSave() {
    setError('');
    if (!name.trim()) {
      setError('Restaurant name is required.');
      return;
    }

    const data = {
      name: name.trim(),
      description: description.trim(),
      category,
      image: image.trim(),
      promoted,
    };

    if (lat.trim() || lng.trim()) {
      if (!lat.trim() || !lng.trim()) {
        setError('Both latitude and longitude are required together.');
        return;
      }
      const numLat = Number(lat);
      const numLng = Number(lng);
      if (isNaN(numLat) || numLat < -90 || numLat > 90) {
        setError('Latitude must be between -90 and 90.');
        return;
      }
      if (isNaN(numLng) || numLng < -180 || numLng > 180) {
        setError('Longitude must be between -180 and 180.');
        return;
      }
      data.lat = numLat;
      data.lng = numLng;
    }

    onSave(data);
  }

  return (
    <Modal visible animationType="fade" transparent onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>
            {isEditing ? 'Edit Restaurant' : 'Add Restaurant'}
          </Text>

          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={styles.label}>Name *</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Restaurant name"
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

            <Text style={styles.label}>Category</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={{ marginBottom: 16 }}
            >
              {CATEGORIES.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  onPress={() => setCategory(cat)}
                  style={{
                    paddingHorizontal: 14,
                    paddingVertical: 8,
                    borderRadius: 16,
                    marginRight: 8,
                    backgroundColor: category === cat ? colors.accent : colors.inputBg,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 12,
                      color: category === cat ? '#ffffff' : colors.secondary,
                      fontWeight: category === cat ? '600' : '400',
                    }}
                  >
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Text style={styles.label}>Image URL</Text>
            <TextInput
              style={styles.input}
              value={image}
              onChangeText={setImage}
              placeholder="https://example.com/image.jpg"
              placeholderTextColor={colors.secondary}
              autoCapitalize="none"
            />

            <View style={styles.row}>
              <View style={styles.half}>
                <Text style={styles.label}>Latitude</Text>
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
                <Text style={styles.label}>Longitude</Text>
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
