import { useState } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { getStyles } from '../styles/ProductCard.styles';
import ConfirmModal from './ConfirmModal';

export default function ProductCard({ product, onAddToCart, onEdit, onDelete }) {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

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
                style={[styles.ownerBtn, { borderColor: colors.error }]}
                onPress={() => setShowDeleteModal(true)}
              >
                <Text style={styles.deleteBtnText}>Del</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>

      <ConfirmModal
        visible={showDeleteModal}
        icon="🗑️"
        title="Remove Item"
        message={`Remove "${product.name}" from the menu?`}
        confirmLabel="Remove"
        danger
        onConfirm={() => {
          setShowDeleteModal(false);
          onDelete(product.id);
        }}
        onCancel={() => setShowDeleteModal(false)}
      />
    </View>
  );
}