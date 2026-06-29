import { useState } from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import api from '../../components/api';
// NEW: Import useTheme to get dynamic colors
import { useTheme } from '../../context/ThemeContext';
// CHANGED: Import the getStyles generator instead of the static styles object
import { getStyles } from '../../styles/search.styles';

export default function SearchScreen() {
  const router = useRouter();
  
  // NEW: Extract colors from ThemeContext and generate dynamic styles
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const [query, setQuery] = useState('');
  const [results, setResults] = useState({ restaurants: [], products: [] });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  async function handleSearch(text) {
    const q = text.trim();
    if (!q) {
      setResults({ restaurants: [], products: [] });
      setSearched(false);
      return;
    }
    setLoading(true);
    setError('');
    setSearched(true);
    try {
      const res = await api.get(`/api/search/${encodeURIComponent(q)}`);
      if (!res.ok) {
        setError('Search failed. Please try again.');
        return;
      }
      setResults(await res.json());
    } catch {
      setError('Network error. Is the server running?');
    } finally {
      setLoading(false);
    }
  }

  const { restaurants = [], products = [] } = results;
  const total = restaurants.length + products.length;

  return (
    <View style={styles.container}>
      <View style={styles.searchBox}>
        <Image source={require('../../assets/icon-search.png')} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          value={query}
          onChangeText={(text) => {
            setQuery(text);
            if (!text.trim()) {
              setResults({ restaurants: [], products: [] });
              setSearched(false);
            }
          }}
          onSubmitEditing={() => handleSearch(query)}
          placeholder="Search restaurants or dishes..."
          // FIXED: Removed hardcoded '#64748b', replaced with dynamic colors.secondary
          placeholderTextColor={colors.secondary}
          returnKeyType="search"
          clearButtonMode="while-editing"
        />
        {query.length > 0 && (
          <TouchableOpacity
            onPress={() => {
              setQuery('');
              setResults({ restaurants: [], products: [] });
              setSearched(false);
            }}
          >
            <Text style={styles.clearBtn}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {loading && (
        <View style={styles.spinner}>
          {/* FIXED: Removed hardcoded '#009DE0', replaced with dynamic colors.accent */}
          <ActivityIndicator size="large" color={colors.accent} />
        </View>
      )}

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      {!loading && !searched && (
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>Find your next meal</Text>
          <Text style={styles.emptyText}>Search for restaurants or dishes above.</Text>
        </View>
      )}

      {!loading && searched && total === 0 && !error && (
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>No results for "{query}"</Text>
          <Text style={styles.emptyText}>Try a different search term.</Text>
        </View>
      )}

      {!loading && (
        <ScrollView showsVerticalScrollIndicator={false}>
          {restaurants.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>
                Restaurants{' '}
                <Text style={styles.resultCount}>({restaurants.length})</Text>
              </Text>
              {restaurants.map((r) => (
                <TouchableOpacity
                  key={r.id}
                  style={styles.restaurantRow}
                  onPress={() => router.push(`/restaurant/${r.id}`)}
                >
                  <Text style={styles.restaurantEmoji}>🍽️</Text>
                  <View style={styles.restaurantInfo}>
                    <Text style={styles.restaurantName}>{r.name}</Text>
                    {r.description ? (
                      <Text style={styles.restaurantDesc} numberOfLines={1}>
                        {r.description}
                      </Text>
                    ) : null}
                  </View>
                  {r.category && (
                    <View style={styles.categoryBadge}>
                      <Text style={styles.categoryBadgeText}>{r.category}</Text>
                    </View>
                  )}
                  <Text style={styles.chevron}>›</Text>
                </TouchableOpacity>
              ))}
            </>
          )}

          {products.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>
                Dishes{' '}
                <Text style={styles.resultCount}>({products.length})</Text>
              </Text>
              {products.map((p) => (
                <TouchableOpacity
                  key={p.id}
                  style={styles.productCard}
                  onPress={() => router.push(`/restaurant/${p.restaurantId}`)}
                >
                  <Text style={styles.productName}>{p.name}</Text>
                  {p.description ? (
                    <Text style={styles.productDesc} numberOfLines={2}>
                      {p.description}
                    </Text>
                  ) : null}
                  {p.price !== undefined && (
                    <Text style={styles.productPrice}>
                      ₪{Number(p.price).toFixed(2)}
                    </Text>
                  )}
                </TouchableOpacity>
              ))}
            </>
          )}
        </ScrollView>
      )}
    </View>
  );
}