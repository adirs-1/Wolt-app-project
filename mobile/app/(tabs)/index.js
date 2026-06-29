import { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  FlatList,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  Animated,
} from 'react-native';
import { useAuth } from '../../context/AuthContext';
// NEW: Import theme context and the dynamic styles generator
import { useTheme } from '../../context/ThemeContext';
import { getStyles } from '../../styles/index.styles';

import api from '../../components/api';
import { calculateDistance } from '../../components/geo';
import RestaurantCard from '../../components/RestaurantCard';
import RestaurantFormModal from '../../components/RestaurantFormModal';

const CATEGORIES = [
  'All', 'Pizza', 'Sushi', 'Burgers', 'Salads',
  'Asian', 'Desserts', 'Vegan', 'Mexican', 'Italian', 'Other',
];

// one carousel section with horizontal swipe and see all toggle
function CarouselSection({ title, subtitle, icon, items, onEdit, onDelete, currentUser }) {
  const [showAll, setShowAll] = useState(false);
  const listRef = useRef(null);
  
  // NEW: Extract active colors and generate styles dynamically for this section
  const { colors } = useTheme();
  const styles = getStyles(colors);

  useEffect(() => {
    listRef.current?.scrollToOffset({ offset: 0, animated: false });
  }, [items]);

  if (items.length === 0) return null;

  return (
    <View style={styles.sectionContainer}>
      <View style={styles.sectionHeaderRow}>
        <View style={styles.sectionTitleBlock}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>{icon}</Text>
            <Text style={styles.sectionTitle}>{title}</Text>
          </View>
          <Text style={styles.sectionSubtitle}>{subtitle}</Text>
        </View>
        <TouchableOpacity onPress={() => setShowAll(s => !s)}>
          <Text style={styles.seeAllBtn}>{showAll ? 'Show less' : 'See all'}</Text>
        </TouchableOpacity>
      </View>

      {showAll ? (
        items.map(r => (
          <RestaurantCard
            key={r.id}
            restaurant={r}
            currentUser={currentUser}
            onEdit={currentUser?.id === r.ownerId ? onEdit : null}
            onDelete={currentUser?.id === r.ownerId ? onDelete : null}
          />
        ))
      ) : (
        <FlatList
          ref={listRef}
          data={items}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <View style={styles.carouselCardWrapper}>
              <RestaurantCard
                restaurant={item}
                currentUser={currentUser}
                onEdit={currentUser?.id === item.ownerId ? onEdit : null}
                onDelete={currentUser?.id === item.ownerId ? onDelete : null}
              />
            </View>
          )}
          contentContainerStyle={styles.carouselContent}
        />
      )}
    </View>
  );
}

export default function HomeScreen() {
  const { user } = useAuth();
  
  // NEW: Extract active colors and generate styles dynamically for the main screen
  const { colors } = useTheme();
  const styles = getStyles(colors);
  
  const isOwner = user?.role === 'owner';

  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [userLocation, setUserLocation] = useState(null);

  const toastOpacity = useRef(new Animated.Value(0)).current;
  const toastTranslateY = useRef(new Animated.Value(20)).current;
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    fetchRestaurants();
  }, []);

  useEffect(() => {
    if (user?.id) fetchUserLocation();
  }, [user?.id]);

  async function fetchRestaurants() {
    setError('');
    try {
      const res = await api.get('/api/restaurants');
      if (!res.ok) {
        setError(`Error ${res.status} from server`);
        return;
      }
      setRestaurants(await res.json());
    } catch (err) {
      setError(`Network: ${err.message}`);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  async function fetchUserLocation() {
    try {
      const res = await api.get(`/api/users/${user.id}`);
      if (res.ok) {
        const data = await res.json();
        if (data.lat !== undefined && data.lng !== undefined) {
          setUserLocation({ lat: data.lat, lng: data.lng });
        }
      }
    } catch {
      // user location is optional so we silently skip errors
    }
  }

  function triggerSuccessToast(message = 'Restaurant created successfully!') {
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

  async function handleSave(data) {
    try {
      if (editTarget) {
        const res = await api.patch(`/api/restaurants/${editTarget.id}`, data);
        if (res.ok) {
          const updated = await res.json();
          setRestaurants(prev => prev.map(r => (r.id === updated.id ? updated : r)));
        } else {
          const err = await res.json().catch(() => ({}));
          setError(err.error || 'Failed to update restaurant.');
        }
      } else {
        const res = await api.post('/api/restaurants', data);
        if (res.ok) {
          const created = await res.json();
          setRestaurants(prev => [...prev, created]);
          triggerSuccessToast();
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

  async function handleDelete(id) {
    try {
      const res = await api.delete(`/api/restaurants/${id}`);
      if (res.ok || res.status === 204) {
        setRestaurants(prev => prev.filter(r => r.id !== id));
      } else {
        const err = await res.json().catch(() => ({}));
        setError(err.error || 'Failed to delete restaurant.');
      }
    } catch {
      setError('Network error.');
    }
  }

  function handleEdit(restaurant) {
    setEditTarget(restaurant);
    setShowModal(true);
  }

  const filtered =
    activeCategory === 'All'
      ? restaurants
      : restaurants.filter(
          r => r.category?.toLowerCase() === activeCategory.toLowerCase()
        );

  const withDistance = userLocation
    ? filtered
        .map(r => ({
          ...r,
          distance:
            r.lat !== undefined && r.lng !== undefined
              ? calculateDistance(userLocation.lat, userLocation.lng, r.lat, r.lng)
              : Infinity,
        }))
        .sort((a, b) => a.distance - b.distance)
    : filtered;

  const nearbyRestaurants = userLocation
    ? withDistance.filter(r => r.distance <= 10)
    : [];
  const promotedRestaurants = withDistance.filter(r => r.promoted === true);
  const allRestaurants = withDistance;

  if (loading) {
    return (
      <View style={styles.spinner}>
        <ActivityIndicator size="large" color="#009DE0" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryBar}
        contentContainerStyle={{ alignItems: 'center' }}
      >
        {CATEGORIES.map(cat => (
          <TouchableOpacity
            key={cat}
            style={[styles.categoryBtn, activeCategory === cat && styles.categoryBtnActive]}
            onPress={() => setActiveCategory(cat)}
          >
            <Text
              style={[
                styles.categoryBtnText,
                activeCategory === cat && styles.categoryBtnTextActive,
              ]}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <ScrollView
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true);
              fetchRestaurants();
            }}
          />
        }
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <CarouselSection
          title="Near You"
          subtitle="Restaurants within 10 km"
          icon="📍"
          items={nearbyRestaurants}
          onEdit={handleEdit}
          onDelete={handleDelete}
          currentUser={user}
        />

        <CarouselSection
          title="Promoted"
          subtitle="Featured restaurants"
          icon="⭐"
          items={promotedRestaurants}
          onEdit={handleEdit}
          onDelete={handleDelete}
          currentUser={user}
        />

        <CarouselSection
          title="All Restaurants"
          subtitle="Everything available"
          icon="🍽️"
          items={allRestaurants}
          onEdit={handleEdit}
          onDelete={handleDelete}
          currentUser={user}
        />

        {allRestaurants.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No restaurants here yet</Text>
            <Text style={styles.emptyText}>
              {activeCategory !== 'All'
                ? 'No restaurants in this category.'
                : isOwner
                ? 'Tap + to add the first restaurant!'
                : 'Check back later.'}
            </Text>
            {activeCategory !== 'All' && (
              <TouchableOpacity
                style={styles.viewAllBtn}
                onPress={() => setActiveCategory('All')}
              >
                <Text style={styles.viewAllBtnText}>View all</Text>
              </TouchableOpacity>
            )}
          </View>
        )}

      </ScrollView>

      {isOwner && (
        <TouchableOpacity
          style={styles.fab}
          onPress={() => {
            setEditTarget(null);
            setShowModal(true);
          }}
        >
          <Text style={{ fontSize: 20, color: colors.cardBg }}>+</Text>
          <Text style={styles.fabText}>Add a restaurant</Text>
        </TouchableOpacity>
      )}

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
        style={[styles.toastContainer, { opacity: toastOpacity, transform: [{ translateY: toastTranslateY }] }]}
        pointerEvents="none"
      >
        <Text style={styles.toastText}>{toastMessage}</Text>
      </Animated.View>
    </View>
  );
}