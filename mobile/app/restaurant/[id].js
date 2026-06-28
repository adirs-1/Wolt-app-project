import { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../components/CartContext';
// NEW: Import useTheme for dynamic colors
import { useTheme } from '../../context/ThemeContext';
import api from '../../components/api';
import ProductCard from '../../components/ProductCard';
import CartModal from '../../components/CartModal';
import ProductFormModal from '../../components/ProductFormModal';
import ConfirmModal from '../../components/ConfirmModal';
import { calculateDistance } from '../../components/geo';
import { getStyles } from '../../styles/restaurant.[id].styles';

export default function RestaurantMenuPage() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { user } = useAuth();
  const { addToCart, clearCart, totalQty, cartRestaurantId } = useCart();
  
  // NEW: Extract colors and generate styles dynamically
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const insets = useSafeAreaInsets();
  const backButtonTopPosition = Math.max(insets.top, 50) + 15;

  const [restaurant, setRestaurant] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showCart, setShowCart] = useState(false);
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [userLocation, setUserLocation] = useState(null);
  const [pendingProduct, setPendingProduct] = useState(null);

  const isOwner = user?.role === 'owner' && restaurant?.ownerId === user?.id;
  const cartCount = cartRestaurantId === id ? totalQty : 0;

  useEffect(() => {
    fetchAll();
  }, [id]);

  useEffect(() => {
    if (!user?.id) return;
    api.get(`/api/users/${user.id}`)
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data?.lat !== undefined && data?.lng !== undefined) {
          setUserLocation({ lat: data.lat, lng: data.lng });
        }
      })
      .catch(() => {});
  }, [user?.id]);

  async function fetchAll() {
    setLoading(true);
    setError('');
    try {
      const [rRes, pRes] = await Promise.all([
        api.get(`/api/restaurants/${id}`),
        api.get(`/api/restaurants/${id}/products`),
      ]);
      if (!rRes.ok) {
        setError('Restaurant not found.');
        setLoading(false);
        return;
      }
      setRestaurant(await rRes.json());
      setProducts(pRes.ok ? await pRes.json() : []);
    } catch {
      setError('Network error. Is the server running?');
    } finally {
      setLoading(false);
    }
  }

  async function handleSaveProduct(data) {
    try {
      if (editingProduct) {
        const res = await api.patch(
          `/api/restaurants/${id}/products/${editingProduct.id}`,
          data
        );
        if (res.ok || res.status === 204) await fetchAll();
        else setError('Failed to update product.');
      } else {
        const res = await api.post(`/api/restaurants/${id}/products`, data);
        if (res.status === 201) await fetchAll();
        else setError('Failed to add product.');
      }
    } catch {
      setError('Network error.');
    } finally {
      setShowProductModal(false);
      setEditingProduct(null);
    }
  }

  async function handleDeleteProduct(productId) {
    try {
      const res = await api.delete(`/api/restaurants/${id}/products/${productId}`);
      if (res.ok || res.status === 204) {
        setProducts((prev) => prev.filter((p) => p.id !== productId));
      } else {
        setError('Failed to delete product.');
      }
    } catch {
      setError('Network error.');
    }
  }

  if (loading) {
    return (
      <View style={[styles.spinner, { backgroundColor: colors.background }]}>
        {/* FIXED: Replaced hardcoded color with colors.accent */}
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  if (error && !restaurant) {
    return (
      <View style={[styles.spinner, { backgroundColor: colors.background }]}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity onPress={() => router.back()}>
          {/* FIXED: Dynamic color for go back text */}
          <Text style={{ color: colors.accent, marginTop: 12 }}>Go back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={[styles.backBtn, { 
          top: backButtonTopPosition, 
          zIndex: 9999, 
          elevation: 10 
        }]} 
        onPress={() => router.back()}
        hitSlop={{ top: 25, bottom: 25, left: 25, right: 25 }}
      >
        <Text style={styles.backBtnText}>‹</Text>
      </TouchableOpacity>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        {restaurant?.image ? (
          <Image source={{ uri: restaurant.image }} style={styles.banner} resizeMode="cover" />
        ) : (
          <View style={styles.bannerPlaceholder}>
            <Text style={styles.bannerPlaceholderEmoji}>🍽️</Text>
          </View>
        )}

        <View style={styles.headerBox}>
          <Text style={styles.restaurantName}>{restaurant?.name}</Text>
          {restaurant?.description ? (
            <Text style={styles.restaurantDesc}>{restaurant.description}</Text>
          ) : null}
          {restaurant?.lat !== undefined && (
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 6, gap: 12 }}>
              <Text style={styles.locationText}>
                📍 {restaurant.lat.toFixed(4)}, {restaurant.lng.toFixed(4)}
              </Text>
              {userLocation && restaurant.lat !== undefined && (() => {
                const dist = calculateDistance(userLocation.lat, userLocation.lng, restaurant.lat, restaurant.lng);
                return (
                  <View style={styles.distanceBadge}>
                    <Text style={styles.distanceBadgeText}>
                      {dist < 1 ? '< 1 km away' : `${dist.toFixed(1)} km away`}
                    </Text>
                  </View>
                );
              })()}
            </View>
          )}
        </View>

        <View style={styles.menuHeader}>
          <Text style={styles.menuTitle}>Menu</Text>
          {isOwner && (
            <TouchableOpacity
              style={styles.addItemBtn}
              onPress={() => {
                setEditingProduct(null);
                setShowProductModal(true);
              }}
            >
              <Text style={styles.addItemBtnText}>+ Add item</Text>
            </TouchableOpacity>
          )}
        </View>

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        {products.length === 0 ? (
          <View style={styles.emptyMenu}>
            <Text style={styles.emptyMenuText}>
              {isOwner
                ? 'Tap "Add item" to build the menu.'
                : 'This restaurant has no menu items yet.'}
            </Text>
          </View>
        ) : (
          products.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onAddToCart={(product) => {
                if (cartRestaurantId && cartRestaurantId !== id) {
                  setPendingProduct(product);
                } else {
                  addToCart(product, id);
                }
              }}
              onEdit={isOwner ? (product) => { setEditingProduct(product); setShowProductModal(true); } : null}
              onDelete={isOwner ? handleDeleteProduct : null}
            />
          ))
        )}
      </ScrollView>

      {totalQty > 0 && (
        <TouchableOpacity style={styles.cartFab} onPress={() => setShowCart(true)}>
          <Text style={styles.cartFabText}>View cart</Text>
          <View style={styles.cartBadge}>
            <Text style={styles.cartBadgeText}>{totalQty}</Text>
          </View>
        </TouchableOpacity>
      )}

      <CartModal
        visible={showCart}
        restaurantId={id}
        onClose={() => setShowCart(false)}
      />

      {showProductModal && (
        <ProductFormModal
          product={editingProduct}
          onSave={handleSaveProduct}
          onClose={() => {
            setShowProductModal(false);
            setEditingProduct(null);
          }}
        />
      )}

      <ConfirmModal
        visible={!!pendingProduct}
        icon="🛒"
        title="Start a new order?"
        message={`Your cart has items from a different restaurant. Clear it and add "${pendingProduct?.name}" to this order?`}
        confirmLabel="Clear & Add"
        danger
        onConfirm={() => {
          clearCart();
          addToCart(pendingProduct, id);
          setPendingProduct(null);
        }}
        onCancel={() => setPendingProduct(null)}
      />
    </View>
  );
}