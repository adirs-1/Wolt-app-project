import { useState, useEffect } from 'react';
import {
  View,
  Text,
  Modal,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useCart } from './CartContext';
import { useAuth } from '../context/AuthContext';
import api from './api';
import { useTheme } from '../context/ThemeContext';
import { getStyles } from '../styles/CartModal.styles';
import ConfirmModal from './ConfirmModal';

export default function CartModal({ visible, restaurantId, onClose }) {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const router = useRouter();
  const { cart, updateQty, clearCart, totalQty, totalPrice } = useCart();
  const { user } = useAuth();

  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [deliveryLat, setDeliveryLat] = useState('');
  const [deliveryLng, setDeliveryLng] = useState('');

  // load the users saved location when the modal opens
  useEffect(() => {
    if (user?.id && visible) {
      api.get(`/api/users/${user.id}`)
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data && data.lat !== undefined) {
            setDeliveryLat(String(data.lat));
            setDeliveryLng(String(data.lng));
          }
        })
        .catch(() => {});
    }
  }, [user?.id, visible]);

  function handleClose() {
    setError('');
    setSuccess(false);
    onClose();
  }

  async function handlePlaceOrder() {
    if (!user) {
      setShowLoginModal(true);
      return;
    }

    const latNum = Number(deliveryLat);
    const lngNum = Number(deliveryLng);

    if (!deliveryLat || !deliveryLng) {
      setError('Delivery location is required.');
      return;
    }
    if (isNaN(latNum) || latNum < -90 || latNum > 90) {
      setError('Latitude must be between -90 and 90.');
      return;
    }
    if (isNaN(lngNum) || lngNum < -180 || lngNum > 180) {
      setError('Longitude must be between -180 and 180.');
      return;
    }

    setPlacing(true);
    setError('');

    const body = {
      restaurantId,
      items: cart.map(({ productId, name, quantity, price }) => ({
        productId,
        name,
        quantity,
        price,
      })),
      total: totalPrice,
      deliveryLat: latNum,
      deliveryLng: lngNum,
    };

    try {
      const res = await api.post('/api/orders', body);
      if (res.status === 201) {
        setSuccess(true);
        clearCart();
      } else {
        const data = await res.json().catch(() => ({}));
        setError(data.error || 'Failed to place order.');
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setPlacing(false);
    }
  }

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={handleClose}>
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <View style={styles.handle} />
          <View style={styles.header}>
            <Text style={styles.title}>
              Your order {totalQty > 0 ? `(${totalQty})` : ''}
            </Text>
            <TouchableOpacity onPress={handleClose}>
              <Text style={styles.closeBtn}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
            {cart.length === 0 && !success && (
              <View style={styles.emptyCart}>
                <Text style={styles.emptyCartEmoji}>🛍️</Text>
                <Text style={styles.emptyCartText}>
                  Add items from the menu to start your order.
                </Text>
              </View>
            )}

            {cart.map((item) => (
              <View key={item.productId} style={styles.cartItem}>
                <Text style={styles.itemName}>{item.name}</Text>
                <View style={styles.qtyControls}>
                  <TouchableOpacity
                    style={styles.qtyBtn}
                    onPress={() => updateQty(item.productId, -1)}
                  >
                    <Text style={styles.qtyBtnText}>−</Text>
                  </TouchableOpacity>
                  <Text style={styles.qtyNum}>{item.quantity}</Text>
                  <TouchableOpacity
                    style={styles.qtyBtn}
                    onPress={() => updateQty(item.productId, +1)}
                  >
                    <Text style={styles.qtyBtnText}>+</Text>
                  </TouchableOpacity>
                </View>
                <Text style={styles.itemPrice}>
                  ₪{(item.price * item.quantity).toFixed(2)}
                </Text>
              </View>
            ))}

            {cart.length > 0 && (
              <>
                <View style={styles.totalRow}>
                  <Text style={styles.totalLabel}>Total</Text>
                  <Text style={styles.totalAmount}>₪{totalPrice.toFixed(2)}</Text>
                </View>

                <View style={styles.locationBox}>
                  <Text style={styles.locationLabel}>Delivery Location</Text>
                  <View style={styles.locationRow}>
                    <View style={styles.locationField}>
                      <Text style={styles.locationFieldLabel}>Latitude</Text>
                      <TextInput
                        style={styles.locationInput}
                        value={deliveryLat}
                        onChangeText={setDeliveryLat}
                        placeholder="32.0853"
                        keyboardType="numeric"
                        placeholderTextColor={colors.secondary}
                      />
                    </View>
                    <View style={styles.locationField}>
                      <Text style={styles.locationFieldLabel}>Longitude</Text>
                      <TextInput
                        style={styles.locationInput}
                        value={deliveryLng}
                        onChangeText={setDeliveryLng}
                        placeholder="34.7818"
                        keyboardType="numeric"
                        placeholderTextColor={colors.secondary}
                      />
                    </View>
                  </View>
                </View>

                {error ? <Text style={styles.errorText}>{error}</Text> : null}

                <TouchableOpacity
                  style={[styles.placeOrderBtn, placing && styles.disabledBtn]}
                  onPress={handlePlaceOrder}
                  disabled={placing}
                >
                  <Text style={styles.placeOrderBtnText}>
                    {placing ? 'Placing order...' : user ? 'Place order' : 'Log in to order'}
                  </Text>
                </TouchableOpacity>
              </>
            )}

            {success && (
              <View style={styles.successBox}>
                <Text style={styles.successText}>Order placed successfully!</Text>
                <TouchableOpacity
                  onPress={() => {
                    handleClose();
                    router.push('/(tabs)/orders');
                  }}
                >
                  <Text style={styles.successLink}>View my orders</Text>
                </TouchableOpacity>
              </View>
            )}
          </ScrollView>
        </View>
      </View>

      <ConfirmModal
        visible={showLoginModal}
        icon="👤"
        title="Login Required"
        message="You need to be logged in to place an order. Would you like to log in now?"
        confirmLabel="Log in"
        cancelLabel="Stay here"
        onConfirm={() => {
          setShowLoginModal(false);
          onClose();
          router.replace('/login');
        }}
        onCancel={() => setShowLoginModal(false)}
      />
    </Modal>
  );
}
