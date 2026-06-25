import { View, Text, Image, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
// NEW: Import theme context and the dynamic styles generator
import { useTheme } from '../context/ThemeContext';
import { getStyles } from '../styles/RestaurantCard.styles';

const CATEGORIES = ['All', 'Pizza', 'Sushi', 'Burgers', 'Salads', 'Asian', 'Desserts', 'Vegan', 'Mexican', 'Italian', 'Other'];

export default function RestaurantCard({ restaurant, currentUser, onEdit, onDelete }) {
  const router = useRouter();
  
  // Extract active colors and generate styles dynamically on every render
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const isMyRestaurant = currentUser && restaurant.ownerId === currentUser.id;

  function handleDelete() {
    Alert.alert(
      'Delete Restaurant',
      'Delete this restaurant and all its menu items?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => onDelete(restaurant.id) },
      ]
    );
  }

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

        {isMyRestaurant && onEdit && onDelete && (
          <View style={styles.ownerActions}>
            <TouchableOpacity style={styles.editBtn} onPress={() => onEdit(restaurant)}>
              <Text style={styles.editBtnText}>Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
              <Text style={styles.deleteBtnText}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}