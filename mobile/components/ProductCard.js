import { View, Text, Image, TouchableOpacity, Alert } from 'react-native';
// NEW: Import useTheme for dynamic colors
import { useTheme } from '../context/ThemeContext';
// CHANGED: Import the dynamic getStyles generator
import { getStyles } from '../styles/ProductCard.styles';

export default function ProductCard({ product, onAddToCart, onEdit, onDelete }) {
  // NEW: Extract colors and generate styles dynamically
  const { colors } = useTheme();
  const styles = getStyles(colors);

  function handleDelete() {
    Alert.alert(
      'Remove Item',
      'Remove this item from the menu?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Remove', style: 'destructive', onPress: () => onDelete(product.id) },
      ]
    );
  }

  return (
    <View style={styles.card}>
      {product.image ? (
        <Image source={{ uri: product.image }} style={styles.image} resizeMode="cover" />
      ) : (
        <View style={styles.imagePlaceholder}>
          <Text style={styles.imagePlaceholderEmoji}>🍴</Text>
        </View>
      )}

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{product.name}</Text>
        {product.description ? (
          <Text style={styles.description} numberOfLines={2}>{product.description}</Text>
        ) : null}
        <Text style={styles.price}>₪{Number(product.price).toFixed(2)}</Text>
      </View>

      <View style={styles.right}>
        {onAddToCart && (
          <TouchableOpacity style={styles.addBtn} onPress={() => onAddToCart(product)}>
            <Text style={styles.addBtnText}>+ Add</Text>
          </TouchableOpacity>
        )}
        {(onEdit || onDelete) && (
          <View style={styles.ownerActions}>
            {onEdit && (
              <TouchableOpacity
                // FIXED: Replaced hardcoded border color with dynamic colors.accent
                style={[styles.ownerBtn, { borderColor: colors.accent }]}
                onPress={() => onEdit(product)}
              >
                <Text style={styles.editBtnText}>Edit</Text>
              </TouchableOpacity>
            )}
            {onDelete && (
              <TouchableOpacity
                // FIXED: Replaced hardcoded border color with dynamic colors.error
                style={[styles.ownerBtn, { borderColor: colors.error }]}
                onPress={handleDelete}
              >
                <Text style={styles.deleteBtnText}>Del</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>
    </View>
  );
}