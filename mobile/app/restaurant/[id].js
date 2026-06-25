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
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../components/CartContext';
import api from '../../components/api';
import ProductCard from '../../components/ProductCard';
import CartModal from '../../components/CartModal';
import ProductFormModal from '../../components/ProductFormModal';
import { styles } from '../../styles/restaurant.[id].styles';

export default function RestaurantMenuPage() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { user } = useAuth();
  const { addToCart, totalQty, cartRestaurantId } = useCart();

  const [restaurant, setRestaurant] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showCart, setShowCart] = useState(false);
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // The user is only the owner if their role is 'owner' AND their ID matches the restaurant's ownerId.
  // We use optional chaining (?.) because 'restaurant' is initially null during loading.
  const isOwner = user?.role === 'owner' && restaurant?.ownerId === user?.id;
  
  // cart count for this restaurant specifically
  const cartCount = cartRestaurantId === id ? totalQty : 0;

  useEffect(() => {
    fetchAll();
  }, [id]);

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
      <View style={styles.spinner}>
        <ActivityIndicator size="large" color="#009DE0" />
      </View>
    );
  }

  if (error && !restaurant) {
    return (
      <View style={styles.spinner}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={{ color: '#009DE0', marginTop: 12 }}>Go back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* back button floats over the banner image */}
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Text style={styles.backBtnText}>←</Text>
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
            <Text style={styles.locationText}>
              📍 {restaurant.lat}, {restaurant.lng}
            </Text>
          )}
        </View>

        <View style={styles.menuHeader}>
          <Text style={styles.menuTitle}>Menu</Text>
          {/* Add item button only shows if the current user is the REAL owner of this specific restaurant */}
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
              onAddToCart={(product) => addToCart(product, id)}
              // The ProductCard buttons will only be active if isOwner is true
              onEdit={isOwner ? (product) => { setEditingProduct(product); setShowProductModal(true); } : null}
              onDelete={isOwner ? handleDeleteProduct : null}
            />
          ))
        )}
      </ScrollView>

      {/* floating cart button - only shows when cart has items */}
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
    </View>
  );
}