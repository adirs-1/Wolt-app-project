import { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import api from '../../components/api';
import OrderCard from '../../components/OrderCard';
import ConfirmModal from '../../components/ConfirmModal';
import { getStyles } from '../../styles/orders.styles';

export default function OrdersScreen() {
  const router = useRouter();
  const { user } = useAuth();
  
  // NEW: Extract dynamic colors and generate styles
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const [orders, setOrders] = useState([]);
  const [restaurantMap, setRestaurantMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteOrderId, setDeleteOrderId] = useState(null);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }
    fetchOrders();
  }, [user]);

  async function fetchOrders() {
    setLoading(true);
    setError('');
    try {
      const [ordersRes, restaurantsRes] = await Promise.all([
        api.get('/api/orders'),
        api.get('/api/restaurants'),
      ]);
      if (ordersRes.status === 401) {
        router.replace('/login');
        return;
      }
      if (!ordersRes.ok) {
        setError('Failed to load orders.');
        return;
      }
      const data = await ordersRes.json();
      setOrders(data.reverse());

      if (restaurantsRes.ok) {
        const restaurants = await restaurantsRes.json();
        const map = {};
        restaurants.forEach((r) => { map[r.id] = r.name; });
        setRestaurantMap(map);
      }
    } catch {
      setError('Network error. Is the server running?');
    } finally {
      setLoading(false);
    }
  }

  function confirmDelete(orderId) {
    setDeleteOrderId(orderId);
  }

  async function handleDelete(orderId) {
    try {
      const res = await api.delete(`/api/orders/${orderId}`);
      if (res.ok || res.status === 204) {
        setOrders((prev) => prev.filter((o) => o.id !== orderId));
      } else {
        setError('Failed to delete order.');
      }
    } catch {
      setError('Network error.');
    }
  }

  if (loading) {
    return (
      <View style={[styles.spinner, { backgroundColor: colors.background }]}>
        {/* FIXED: Replaced hardcoded '#009DE0' with dynamic colors.accent */}
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  if (!user) {
    return (
      <View style={styles.container}>
        <View style={styles.pageHeader}>
          <Text style={styles.pageTitle}>My Orders</Text>
        </View>
        <View style={{ alignItems: 'center', paddingVertical: 60 }}>
          <Text style={{ fontSize: 16, color: colors.secondary, marginBottom: 20 }}>
            Log in to see your orders.
          </Text>
          <TouchableOpacity
            style={styles.browseBtn}
            onPress={() => router.push('/login')}
          >
            <Text style={styles.browseBtnText}>Log in</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.pageHeader}>
        <Text style={styles.pageTitle}>My Orders</Text>
        <Text style={styles.pageSubtitle}>
          {orders.length === 0
            ? 'No orders yet.'
            : `${orders.length} order${orders.length !== 1 ? 's' : ''} total`}
        </Text>
      </View>

      {error ? (
        <View style={styles.errorBanner}>
          <Text style={styles.errorBannerText}>{error}</Text>
        </View>
      ) : null}

      {orders.length === 0 && !error ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>No orders yet</Text>
          <Text style={styles.emptyText}>
            Browse restaurants and place your first order!
          </Text>
          <TouchableOpacity
            style={styles.browseBtn}
            onPress={() => router.push('/(tabs)')}
          >
            <Text style={styles.browseBtnText}>Browse restaurants</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <OrderCard
              order={item}
              restaurantName={restaurantMap[item.restaurantId] || 'Unknown Restaurant'}
              onDelete={confirmDelete}
            />
          )}
          contentContainerStyle={{ paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
        />
      )}

      <ConfirmModal
        visible={deleteOrderId !== null}
        icon="🗑️"
        title="Remove Order"
        message="Remove this order from your history?"
        confirmLabel="Remove"
        danger
        onConfirm={() => {
          const id = deleteOrderId;
          setDeleteOrderId(null);
          handleDelete(id);
        }}
        onCancel={() => setDeleteOrderId(null)}
      />
    </View>
  );
}