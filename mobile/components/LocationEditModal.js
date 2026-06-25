import { useState, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import api from './api';
import { formatLocation } from './geo';
import { FONTS, SPACING } from '../styles/Theme';

export default function LocationEditModal({ visible, userId, currentLat, currentLng, onSaved, onClose }) {
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const [lat, setLat] = useState('');
  const [lng, setLng] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (visible) {
      setLat(currentLat !== undefined ? String(currentLat) : '');
      setLng(currentLng !== undefined ? String(currentLng) : '');
      setError('');
    }
  }, [visible, currentLat, currentLng]);

  async function handleSave() {
    setError('');
    const numLat = Number(lat);
    const numLng = Number(lng);

    if (!lat.trim() || !lng.trim()) {
      setError('Both latitude and longitude are required.');
      return;
    }
    if (isNaN(numLat) || numLat < -90 || numLat > 90) {
      setError('Latitude must be between -90 and 90.');
      return;
    }
    if (isNaN(numLng) || numLng < -180 || numLng > 180) {
      setError('Longitude must be between -180 and 180.');
      return;
    }

    setSaving(true);
    try {
      const res = await api.patch(`/api/users/${userId}`, { lat: numLat, lng: numLng });
      if (res.ok) {
        onSaved(numLat, numLng);
        onClose();
      } else {
        const data = await res.json().catch(() => ({}));
        setError(data.error || 'Failed to save location.');
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  const preview = lat.trim() && lng.trim() && !isNaN(Number(lat)) && !isNaN(Number(lng))
    ? formatLocation(Number(lat), Number(lng))
    : null;

  return (
    <Modal visible={visible} animationType="fade" transparent onRequestClose={onClose}>
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.card}>
          <Text style={styles.icon}>📍</Text>
          <Text style={styles.title}>Your Delivery Location</Text>
          <Text style={styles.subtitle}>
            We use this to show nearby restaurants and estimate delivery distance.
          </Text>

          {preview ? (
            <View style={styles.previewRow}>
              <Text style={styles.previewLabel}>Resolves to: </Text>
              <Text style={styles.previewValue}>{preview}</Text>
            </View>
          ) : null}

          <View style={styles.row}>
            <View style={styles.half}>
              <Text style={styles.label}>Latitude</Text>
              <TextInput
                style={styles.input}
                value={lat}
                onChangeText={setLat}
                placeholder="32.0853"
                placeholderTextColor={colors.secondary}
                keyboardType="numeric"
              />
            </View>
            <View style={styles.half}>
              <Text style={styles.label}>Longitude</Text>
              <TextInput
                style={styles.input}
                value={lng}
                onChangeText={setLng}
                placeholder="34.7818"
                placeholderTextColor={colors.secondary}
                keyboardType="numeric"
              />
            </View>
          </View>

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          <View style={styles.btnRow}>
            <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.saveBtn, saving && styles.saveBtnDisabled]}
              onPress={handleSave}
              disabled={saving}
            >
              <Text style={styles.saveText}>{saving ? 'Saving…' : 'Save'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const getStyles = (colors) => StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
  },
  card: {
    backgroundColor: colors.cardBg,
    borderRadius: 20,
    padding: 24,
    width: '100%',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 20,
    elevation: 10,
  },
  icon: {
    fontSize: 36,
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  title: {
    fontSize: FONTS.large,
    fontWeight: FONTS.bold,
    color: colors.primary,
    textAlign: 'center',
    marginBottom: SPACING.xs,
  },
  subtitle: {
    fontSize: FONTS.small,
    color: colors.secondary,
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: SPACING.lg,
  },
  previewRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.accent + '18',
    borderRadius: 8,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.md,
  },
  previewLabel: {
    fontSize: FONTS.small,
    color: colors.secondary,
  },
  previewValue: {
    fontSize: FONTS.small,
    fontWeight: FONTS.semiBold,
    color: colors.accent,
  },
  row: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginBottom: SPACING.sm,
  },
  half: {
    flex: 1,
  },
  label: {
    fontSize: FONTS.small,
    color: colors.secondary,
    fontWeight: FONTS.lightBold,
    marginBottom: 4,
  },
  input: {
    height: FONTS.inputHeight,
    backgroundColor: colors.inputBg,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: SPACING.md,
    fontSize: FONTS.standard,
    color: colors.primary,
  },
  errorText: {
    color: colors.error,
    fontSize: FONTS.small,
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  btnRow: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginTop: SPACING.md,
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  cancelText: {
    color: colors.secondary,
    fontSize: FONTS.standard,
    fontWeight: FONTS.lightBold,
  },
  saveBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: colors.accent,
    alignItems: 'center',
  },
  saveBtnDisabled: {
    opacity: 0.6,
  },
  saveText: {
    color: '#ffffff',
    fontSize: FONTS.standard,
    fontWeight: FONTS.semiBold,
  },
});
