import { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../../context/AuthContext';
// Import useTheme to get dynamic colors
import { useTheme } from '../../context/ThemeContext';
import api from '../../components/api';
// Import the getStyles generator instead of the static styles object
import { getStyles } from '../../styles/account.styles';

export default function AccountScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();
  
  // Extract colors from ThemeContext and generate dynamic styles
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [lat, setLat] = useState('');
  const [lng, setLng] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  useEffect(() => {
    if (!user?.id) {
      setLoading(false);
      return;
    }
    loadProfile();
  }, [user?.id]);

  async function loadProfile() {
    setLoading(true);
    try {
      const res = await api.get(`/api/users/${user.id}`);
      if (!res.ok) throw new Error('Failed to load profile.');
      const data = await res.json();
      setProfileData(data);
      setName(data.name || '');
      setPhone(data.phone || '');
      setLat(data.lat !== undefined ? String(data.lat) : '');
      setLng(data.lng !== undefined ? String(data.lng) : '');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    Alert.alert('Log out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log out',
        style: 'destructive',
        onPress: () => {
          logout();
          router.replace('/login');
        },
      },
    ]);
  }

  async function handleSave() {
    setError('');
    setSuccess('');

    if (!name.trim() || !phone.trim()) {
      setError('Name and phone are required.');
      return;
    }

    const cleanPhone = phone.replace('-', '');
    if (!/^05\d{8}$/.test(cleanPhone)) {
      setError('Phone must be 10 digits starting with 05.');
      return;
    }

    if (password || confirmPassword) {
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
      if (!/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/.test(password)) {
        setError('Password must be 8+ characters with letters and numbers.');
        return;
      }
    }

    const payload = { name: name.trim(), phone: phone.trim() };
    if (password) payload.password = password;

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
      payload.lat = numLat;
      payload.lng = numLng;
    }

    try {
      const res = await api.patch(`/api/users/${user.id}`, payload);
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || 'Failed to update profile.');
      }
      setSuccess('Profile updated successfully!');
      setIsEditing(false);
      setPassword('');
      setConfirmPassword('');
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return (
      <View style={[styles.spinner, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  // not logged in state
  if (!user) {
    return (
      <View style={styles.container}>
        <View style={{ alignItems: 'center', paddingVertical: 60, paddingHorizontal: 24 }}>
          {/* FIXED: Removed hardcoded '#1a1a1a', replaced with dynamic colors.primary */}
          <Text style={{ fontSize: 20, fontWeight: '800', color: colors.primary, marginBottom: 12 }}>
            Not logged in
          </Text>
          {/* FIXED: Removed hardcoded '#666', replaced with dynamic colors.secondary */}
          <Text style={{ fontSize: 16, color: colors.secondary, marginBottom: 24, textAlign: 'center' }}>
            Log in to view your profile and orders.
          </Text>
          <TouchableOpacity
            style={styles.saveBtn}
            // Using router.push instead of replace to ensure proper navigation from within a Tab
            onPress={() => router.push('/login')}
          >
            <Text style={styles.saveBtnText}>Log in</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // get the first letter of name for the avatar
  const initials = (profileData?.name || user?.name || '?')[0].toUpperCase();

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 60 }}>
      {/* avatar and name header */}
      <View style={styles.avatarSection}>
        {profileData?.image ? (
          <Image source={{ uri: profileData.image }} style={styles.avatarImage} />
        ) : (
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarInitials}>{initials}</Text>
          </View>
        )}
        <Text style={styles.userName}>{profileData?.name || user?.name}</Text>
        <Text style={styles.userEmail}>{profileData?.email || user?.email}</Text>
        <Text style={styles.userRole}>
          {profileData?.role === 'owner' ? 'Restaurant Owner' : 'Customer'}
        </Text>
      </View>

      {/* quick links */}
      <View style={styles.section}>
        {user?.role === 'owner' && (
          <TouchableOpacity
            style={styles.sectionRow}
            onPress={() => router.push('/my-restaurants')}
          >
            <Text style={styles.sectionRowEmoji}>🏪</Text>
            <Text style={styles.sectionRowText}>My Restaurants</Text>
            <Text style={styles.sectionRowChevron}>›</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={styles.sectionRow}
          onPress={() => router.push('/(tabs)/orders')}
        >
          <Text style={styles.sectionRowEmoji}>📦</Text>
          <Text style={styles.sectionRowText}>My Orders</Text>
          <Text style={styles.sectionRowChevron}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.sectionRowLast} onPress={handleLogout}>
          <Text style={styles.sectionRowEmoji}>🚪</Text>
          <Text style={styles.sectionRowTextDanger}>Log out</Text>
        </TouchableOpacity>
      </View>

      {/* edit profile section */}
      <View style={styles.editSection}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <Text style={styles.editSectionTitle}>Profile Details</Text>
          {!isEditing ? (
            <TouchableOpacity onPress={() => { setIsEditing(true); setSuccess(''); }}>
              {/* FIXED: Removed hardcoded '#009DE0', replaced with dynamic colors.accent */}
              <Text style={{ color: colors.accent, fontSize: 14, fontWeight: '600' }}>Edit</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={() => { setIsEditing(false); setError(''); setSuccess(''); }}>
              {/* FIXED: Removed hardcoded '#666', replaced with dynamic colors.secondary */}
              <Text style={{ color: colors.secondary, fontSize: 14 }}>Cancel</Text>
            </TouchableOpacity>
          )}
        </View>

        {error ? <Text style={styles.errorText}>{error}</Text> : null}
        {success ? <Text style={styles.successText}>{success}</Text> : null}

        <Text style={styles.label}>Full Name</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          editable={isEditing}
          // FIXED: Removed hardcoded '#64748b', replaced with dynamic colors.secondary
          placeholderTextColor={colors.secondary}
        />

        <Text style={styles.label}>Phone Number</Text>
        <TextInput
          style={styles.input}
          value={phone}
          onChangeText={setPhone}
          editable={isEditing}
          keyboardType="phone-pad"
          placeholderTextColor={colors.secondary}
        />

        <Text style={styles.label}>Email (cannot be changed)</Text>
        <TextInput
          // FIXED: Removed hardcoded '#999', replaced with dynamic colors.secondary
          style={[styles.input, { color: colors.secondary }]}
          value={profileData?.email || ''}
          editable={false}
        />

        <View style={styles.divider} />

        <Text style={styles.label}>Saved Location</Text>
        <View style={styles.coordRow}>
          <View style={styles.coordField}>
            <Text style={[styles.label, { fontSize: 11 }]}>Latitude</Text>
            <TextInput
              style={styles.input}
              value={lat}
              onChangeText={setLat}
              editable={isEditing}
              keyboardType="numeric"
              placeholder="32.0853"
              placeholderTextColor={colors.secondary}
            />
          </View>
          <View style={styles.coordField}>
            <Text style={[styles.label, { fontSize: 11 }]}>Longitude</Text>
            <TextInput
              style={styles.input}
              value={lng}
              onChangeText={setLng}
              editable={isEditing}
              keyboardType="numeric"
              placeholder="34.7818"
              placeholderTextColor={colors.secondary}
            />
          </View>
        </View>

        {isEditing && (
          <>
            <View style={styles.divider} />
            <Text style={styles.label}>New Password (optional)</Text>
            <TextInput
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              placeholder="Leave blank to keep current"
              placeholderTextColor={colors.secondary}
            />
            <Text style={styles.label}>Confirm Password</Text>
            <TextInput
              style={styles.input}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
              placeholder="Repeat new password"
              placeholderTextColor={colors.secondary}
            />
            <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
              <Text style={styles.saveBtnText}>Save Changes</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </ScrollView>
  );
}