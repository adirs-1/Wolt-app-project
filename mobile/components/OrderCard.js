import { View, Text, TouchableOpacity } from 'react-native';
// NEW: Import useTheme for dynamic colors
import { useTheme } from '../context/ThemeContext';
// CHANGED: Import the dynamic getStyles generator
import { getStyles } from '../styles/OrderCard.styles';

export default function OrderCard({ order, onDelete }) {
  // NEW: Extract colors and generate styles dynamically
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const date = order.createdAt
    ? new Date(order.createdAt).toLocaleString()
    : 'Unknown date';

  return (
    <View style={styles.card}>
      <View style={styles.pageHeader}>
          <Text style={styles.pageTitle}>My Order</Text>
      </View>
      <View style={styles.cardHeader}>
        <View style={{ flex: 1 }}>
          <Text style={styles.restaurantName}>
            Order from restaurant
          </Text>
          <Text style={styles.orderDate}>{date}</Text>
        </View>
        {onDelete && (
          <TouchableOpacity style={styles.deleteBtn} onPress={() => onDelete(order.id)}>
            <Text style={styles.deleteBtnText}>🗑️</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.itemsSection}>
        {(order.items || []).map((item, i) => (
          <View key={i} style={styles.itemRow}>
            <Text style={styles.itemName}>
              {item.name} x{item.quantity}
            </Text>
            <Text style={styles.itemQtyPrice}>
              ₪{(item.price * item.quantity).toFixed(2)}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.footer}>
        <Text style={styles.totalLabel}>Total</Text>
        <View>
          <Text style={styles.totalAmount}>₪{Number(order.total).toFixed(2)}</Text>
          {order.deliveryLat !== undefined && (
            <Text style={styles.locationText}>
              📍 {order.deliveryLat}, {order.deliveryLng}
            </Text>
          )}
        </View>
      </View>
    </View>
  );
}