import { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../../context/AuthContext';
import api from '../../components/api';
import OrderCard from '../../components/OrderCard';
import { styles } from '../../styles/orders.styles';

export default function OrdersScreen() {
  const router = useRouter();
  const { user } = useAuth();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      // not logged in so nothing to show
      setLoading(false);
      return;
    }
    fetchOrders();
  }, [user]);

  async function fetchOrders() {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/api/orders');
      if (res.status === 401) {
        router.replace('/login');
        return;
      }
      if (!res.ok) {
        setError('Failed to load orders.');
        return;
      }
      const data = await res.json();
      // show newest first
      setOrders(data.reverse());
    } catch {
      setError('Network error. Is the server running?');
    } finally {
      setLoading(false);
    }
  }

  function confirmDelete(orderId) {
    Alert.alert(
      'Remove Order',
      'Remove this order from your history?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => handleDelete(orderId),
        },
      ]
    );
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
      <View style={styles.spinner}>
        <ActivityIndicator size="large" color="#009DE0" />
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
          <Text style={{ fontSize: 16, color: '#666', marginBottom: 20 }}>
            Log in to see your orders.
          </Text>
          <TouchableOpacity
            style={styles.browseBtn}
            onPress={() => router.replace('/login')}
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
            <OrderCard order={item} onDelete={confirmDelete} />
          )}
          contentContainerStyle={{ paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}
