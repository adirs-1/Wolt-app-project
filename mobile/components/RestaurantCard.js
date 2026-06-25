import { useState } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '../context/ThemeContext';
import { getStyles } from '../styles/RestaurantCard.styles';
import ConfirmModal from './ConfirmModal';

const CATEGORIES = ['All', 'Pizza', 'Sushi', 'Burgers', 'Salads', 'Asian', 'Desserts', 'Vegan', 'Mexican', 'Italian', 'Other'];

export default function RestaurantCard({ restaurant, currentUser, onEdit, onDelete }) {
  const router = useRouter();
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const isMyRestaurant = currentUser && restaurant.ownerId === currentUser.id;

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={() => router.push(`/restaurant/${restaurant.id}`)}
    >
      {restaurant.image ? (
        <Image source={{ uri: restaurant.image }} style={styles.image} resizeMode="cover" />
      ) : (
        <View style={styles.imagePlaceholder}>
          <Text style={styles.imagePlaceholderEmoji}>🍽️</Text>
        </View>
      )}

      <View style={styles.info}>
        <View style={styles.row}>
          <Text style={styles.name} numberOfLines={1}>{restaurant.name}</Text>
          <View style={{ flexDirection: 'row', gap: 4 }}>
            {restaurant.category && (
              <View style={styles.categoryBadge}>
                <Text style={styles.categoryText}>{restaurant.category}</Text>
              </View>
            )}
            {restaurant.promoted && (
              <View style={styles.promotedBadge}>
                <Text style={styles.promotedText}>Promoted</Text>
              </View>
            )}
          </View>
        </View>

        {restaurant.description ? (
          <Text style={styles.description} numberOfLines={2}>{restaurant.description}</Text>
        ) : null}

        {restaurant.distance !== undefined && restaurant.distance !== Infinity && (
          <View style={styles.distanceBadge}>
            <Text style={styles.distanceBadgeText}>
              📍 {restaurant.distance < 1 ? '< 1 km' : `${restaurant.distance.toFixed(1)} km`}
            </Text>
          </View>
        )}

        {isMyRestaurant && onEdit && onDelete && (
          <View style={styles.ownerActions}>
            <TouchableOpacity style={styles.editBtn} onPress={() => onEdit(restaurant)}>
              <Text style={styles.editBtnText}>Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.deleteBtn} onPress={() => setShowDeleteModal(true)}>
              <Text style={styles.deleteBtnText}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      <ConfirmModal
        visible={showDeleteModal}
        icon="🏚️"
        title="Delete Restaurant"
        message={`Delete "${restaurant.name}" and all its menu items? This cannot be undone.`}
        confirmLabel="Delete"
        danger
        onConfirm={() => {
          setShowDeleteModal(false);
          onDelete(restaurant.id);
        }}
        onCancel={() => setShowDeleteModal(false)}
      />
    </TouchableOpacity>
  );
}