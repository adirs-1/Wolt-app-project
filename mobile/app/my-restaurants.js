import { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Animated,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';
import api from '../components/api';
import RestaurantCard from '../components/RestaurantCard';
import RestaurantFormModal from '../components/RestaurantFormModal';
import { useTheme } from '../context/ThemeContext';
import { getStyles } from '../styles/my-restaurants.styles';

export default function MyRestaurantsPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const insets = useSafeAreaInsets();

  const [myRestaurants, setMyRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const toastOpacity = useRef(new Animated.Value(0)).current;
  const toastTranslateY = useRef(new Animated.Value(20)).current;

  function triggerToast(message) {
    setToastMessage(message);
    toastOpacity.setValue(0);
    toastTranslateY.setValue(20);
    Animated.parallel([
      Animated.timing(toastOpacity, { toValue: 1, duration: 250, useNativeDriver: true }),
      Animated.timing(toastTranslateY, { toValue: 0, duration: 250, useNativeDriver: true }),
    ]).start(() => {
      setTimeout(() => {
        Animated.parallel([
          Animated.timing(toastOpacity, { toValue: 0, duration: 300, useNativeDriver: true }),
          Animated.timing(toastTranslateY, { toValue: 20, duration: 300, useNativeDriver: true }),
        ]).start();
      }, 2000);
    });
  }

  useEffect(() => {
    if (!user || user.role !== 'owner') {
      router.replace('/(tabs)');
      return;
    }
    fetchMyRestaurants();
  }, [user]);

  async function fetchMyRestaurants() {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/api/restaurants');
      if (!res.ok) throw new Error('Failed to fetch restaurants.');
      const all = await res.json();
      // filter to only show restaurants owned by this user
      setMyRestaurants(all.filter((r) => r.ownerId === user.id));
    } catch (err) {
      setError(err.message || 'Network error.');
    } finally {
      setLoading(false);
    }
  }

  function handleEdit(restaurant) {
    setEditTarget(restaurant);
    setShowModal(true);
  }

  async function handleDelete(id) {
    try {
      const res = await api.delete(`/api/restaurants/${id}`);
      if (res.ok || res.status === 204) {
        setMyRestaurants((prev) => prev.filter((r) => r.id !== id));
      } else {
        const err = await res.json().catch(() => ({}));
        setError(err.error || 'Failed to delete restaurant.');
      }
    } catch {
      setError('Network error.');
    }
  }

  async function handleSave(data) {
    try {
      if (editTarget) {
        const res = await api.patch(`/api/restaurants/${editTarget.id}`, data);
        if (res.ok) {
          const updated = await res.json();
          setMyRestaurants((prev) =>
            prev.map((r) => (r.id === updated.id ? updated : r))
          );
        } else {
          const err = await res.json().catch(() => ({}));
          setError(err.error || 'Failed to update restaurant.');
        }
      } else {
        const res = await api.post('/api/restaurants', data);
        if (res.ok) {
          const created = await res.json();
          setMyRestaurants((prev) => [...prev, created]);
          triggerToast('Restaurant created successfully!');
        } else {
          setError('Failed to create restaurant.');
        }
      }
    } catch {
      setError('Network error.');
    } finally {
      setShowModal(false);
      setEditTarget(null);
    }
  }

  if (loading) {
    return (
      <View style={styles.spinner}>
        <ActivityIndicator size="large" color="#009DE0" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={[styles.pageHeader, { paddingTop: insets.top + 12 }]}>
        <TouchableOpacity style={styles.backRow} onPress={() => router.back()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.pageTitle}>My Restaurants</Text>
        <Text style={styles.pageSubtitle}>Manage the restaurants you own</Text>
      </View>

      {error ? (
        <View style={styles.errorBanner}>
          <Text style={styles.errorBannerText}>{error}</Text>
        </View>
      ) : null}

      {myRestaurants.length === 0 && !error ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>You don't own any restaurants yet</Text>
          <Text style={styles.emptyText}>
            Tap + to add your first restaurant.
          </Text>
        </View>
      ) : (
        <FlatList
          data={myRestaurants}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <RestaurantCard
              restaurant={item}
              currentUser={user}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}

      <TouchableOpacity
        style={styles.fab}
        onPress={() => {
          setEditTarget(null);
          setShowModal(true);
        }}
      >
        <Text style={{ fontSize: 20, color: colors.cardBg }}>+</Text>
        <Text style={styles.fabText}>Add restaurant</Text>
      </TouchableOpacity>

      {showModal && (
        <RestaurantFormModal
          restaurant={editTarget}
          onSave={handleSave}
          onClose={() => {
            setShowModal(false);
            setEditTarget(null);
          }}
        />
      )}

      <Animated.View
        style={[
          styles.toast,
          { opacity: toastOpacity, transform: [{ translateY: toastTranslateY }] },
        ]}
        pointerEvents="none"
      >
        <Text style={styles.toastText}>{toastMessage}</Text>
      </Animated.View>
    </View>
  );
}
