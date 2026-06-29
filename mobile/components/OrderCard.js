import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { getStyles } from '../styles/OrderCard.styles';

export default function OrderCard({ order, restaurantName, onDelete }) {
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const date = (() => {
    const d = order.createdAt
      ? new Date(order.createdAt)
      : order.id?.length >= 8
      ? new Date(parseInt(order.id.substring(0, 8), 16) * 1000)
      : null;
    if (!d) return 'Unknown date';
    return d.toLocaleString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  })();

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={{ flex: 1 }}>
          <Text style={styles.restaurantName}>
            Order from {restaurantName} restaurant
          </Text>
          <Text style={styles.orderDate}>{date}</Text>
        </View>
        {onDelete && (
          <TouchableOpacity style={styles.deleteBtn} onPress={() => onDelete(order.id)}>
            <Text style={styles.deleteBtnText}>Delete</Text>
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
        <View style={{ alignItems: 'flex-end' }}>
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
