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
import api from '../../components/api';
import { calculateDistance } from '../../components/geo';
import RestaurantCard from '../../components/RestaurantCard';
import RestaurantFormModal from '../../components/RestaurantFormModal';
import { styles } from '../../styles/index.styles';

const CATEGORIES = [
  'All', 'Pizza', 'Sushi', 'Burgers', 'Salads',
  'Asian', 'Desserts', 'Vegan', 'Mexican', 'Italian', 'Other',
];

// one carousel section with horizontal swipe and see all toggle
// same concept as CarouselSection in the web homepage
function CarouselSection({ title, subtitle, icon, items, onEdit, onDelete, currentUser }) {
  const [showAll, setShowAll] = useState(false);
  const listRef = useRef(null);

  // when the item list changes (category filter) scroll back to the start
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
        // vertical list when user taps see all
        items.map(r => (
          <RestaurantCard
            key={r.id}
            restaurant={r}
            currentUser={currentUser}
            // Only pass edit/delete callbacks if the current user is the specific owner of this restaurant
            onEdit={currentUser?.id === r.ownerId ? onEdit : null}
            onDelete={currentUser?.id === r.ownerId ? onDelete : null}
          />
        ))
      ) : (
        // horizontal swipe carousel - mobile equivalent of the web carousel arrows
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
                // Security check - ensure ownership before enabling edit/delete buttons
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
  
  // This check is fine for the global "Add Restaurant" FAB. 
  // Any owner can add a NEW restaurant.
  const isOwner = user?.role === 'owner';

  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [userLocation, setUserLocation] = useState(null);

  // animated toast for successful restaurant creation (matches web app behavior)
  const toastOpacity = useRef(new Animated.Value(0)).current;
  const [showToast, setShowToast] = useState(false);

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

  function triggerSuccessToast() {
    setShowToast(true);
    toastOpacity.setValue(1);
    // wait 1 second then fade out over 500ms just like the web app does
    setTimeout(() => {
      Animated.timing(toastOpacity, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }).start(() => setShowToast(false));
    }, 1000);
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

  // filter by active category
  const filtered =
    activeCategory === 'All'
      ? restaurants
      : restaurants.filter(
          r => r.category?.toLowerCase() === activeCategory.toLowerCase()
        );

  // attach distance to each restaurant then sort nearest first when user location is known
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

  // 3 sections matching the web home page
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
      {/* category filter pill bar */}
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
        {/* section 1 near you - only shows when user has a saved location */}
        <CarouselSection
          title="Near You"
          subtitle="Restaurants within 10 km"
          icon="📍"
          items={nearbyRestaurants}
          onEdit={handleEdit}
          onDelete={handleDelete}
          currentUser={user}
        />

        {/* section 2 promoted restaurants */}
        <CarouselSection
          title="Promoted"
          subtitle="Featured restaurants"
          icon="⭐"
          items={promotedRestaurants}
          onEdit={handleEdit}
          onDelete={handleDelete}
          currentUser={user}
        />

        {/* section 3 all restaurants - carousel just like the other two */}
        <CarouselSection
          title="All Restaurants"
          subtitle="Everything available"
          icon="🍽️"
          items={allRestaurants}
          onEdit={handleEdit}
          onDelete={handleDelete}
          currentUser={user}
        />

        {/* empty state only shows when there are truly no restaurants */}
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

      {/* owner floating add button */}
      {isOwner && (
        <TouchableOpacity
          style={styles.fab}
          onPress={() => {
            setEditTarget(null);
            setShowModal(true);
          }}
        >
          <Text style={{ fontSize: 20, color: '#fff' }}>+</Text>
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

      {/* success toast matches the web app fade animation */}
      {showToast && (
        <Animated.View style={[styles.toastContainer, { opacity: toastOpacity }]}>
          <Text style={styles.toastText}>✅ Restaurant Added Successfully!</Text>
        </Animated.View>
      )}
    </View>
  );
}