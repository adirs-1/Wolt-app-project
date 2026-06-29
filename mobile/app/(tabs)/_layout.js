import { useState, useEffect } from 'react';
import { Tabs } from 'expo-router';
import { View, Text, Image, TouchableOpacity } from 'react-native';

// To revert to emoji icons, change USE_IMAGE_ICONS to false
const USE_IMAGE_ICONS = true;

const TAB_ICONS = {
  discover: require('../../assets/icon-discover.png'),
  search:   require('../../assets/icon-search.png'),
  orders:   require('../../assets/icon-orders.png'),
  account:  require('../../assets/icon-account.png'),
};

function TabIcon({ emoji, iconKey, color }) {
  if (USE_IMAGE_ICONS) {
    return <Image source={TAB_ICONS[iconKey]} style={{ width: 24, height: 24, tintColor: color }} />;
  }
  return <Text style={{ fontSize: 20, color }}>{emoji}</Text>;
}
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { styles } from '../../styles/tabs._layout.styles';
import api from '../../components/api';
import { formatLocation } from '../../components/geo';
import LocationEditModal from '../../components/LocationEditModal';

export default function TabsLayout() {
  const { user } = useAuth();
  const { theme, toggleTheme, colors } = useTheme();

  const [userCoords, setUserCoords] = useState(null); // { lat, lng }
  const [locationLabel, setLocationLabel] = useState(null);
  const [showEditLocation, setShowEditLocation] = useState(false);

  useEffect(() => {
    if (!user?.id) {
      setUserCoords(null);
      setLocationLabel(null);
      return;
    }
    api.get(`/api/users/${user.id}`)
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data?.lat !== undefined && data?.lng !== undefined) {
          setUserCoords({ lat: data.lat, lng: data.lng });
          setLocationLabel(formatLocation(data.lat, data.lng));
        } else {
          setUserCoords(null);
          setLocationLabel(null);
        }
      })
      .catch(() => {});
  }, [user?.id]);

  function handleLocationSaved(lat, lng) {
    setUserCoords({ lat, lng });
    setLocationLabel(formatLocation(lat, lng));
  }

  return (
    <View style={[styles.wrapper, { backgroundColor: colors.background }]}>

      <SafeAreaView style={[styles.headerContainer, { backgroundColor: colors.background }]} edges={['top']}>
        <View style={[styles.headerContent, { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16 }]}>

          {/* Logo + location pill */}
          <View style={styles.logoRow}>
            <Text style={styles.logoText}>Wolt</Text>
            {user ? (
              <TouchableOpacity
                style={[styles.locationPill, { backgroundColor: colors.accent + '18' }]}
                onPress={() => setShowEditLocation(true)}
                activeOpacity={0.7}
              >
                <Text style={styles.locationPillIcon}>📍</Text>
                <Text
                  style={[styles.locationPillText, { color: colors.accent }]}
                  numberOfLines={1}
                >
                  {locationLabel ?? 'Set location'}
                </Text>
              </TouchableOpacity>
            ) : null}
          </View>

          {/* Theme toggle */}
          <TouchableOpacity
            onPress={() => toggleTheme(theme === 'light' ? 'dark' : 'light')}
            style={{
              padding: 8,
              backgroundColor: theme === 'light' ? '#f0f0f0' : '#2a2a2a',
              borderRadius: 20,
              elevation: 3,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.2,
              shadowRadius: 3,
            }}
          >
            <Text style={{ fontSize: 16 }}>{theme === 'light' ? '☀️' : '🌙'}</Text>
          </TouchableOpacity>

        </View>
      </SafeAreaView>

      <Tabs screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme === 'light' ? '#ffffff' : '#0f1f35',
          borderTopColor: theme === 'light' ? '#e2e8f0' : '#1e3a5a',
        },
        tabBarActiveTintColor: '#009DE0',
        tabBarInactiveTintColor: '#64748b',
      }}>
        <Tabs.Screen name="index" options={{ tabBarLabel: 'Discover', tabBarIcon: ({ color }) => <TabIcon emoji="🍽️" iconKey="discover" color={color} /> }} />
        <Tabs.Screen name="search" options={{ tabBarLabel: 'Search', tabBarIcon: ({ color }) => <TabIcon emoji="🔍" iconKey="search" color={color} /> }} />
        <Tabs.Screen name="orders" options={{ tabBarLabel: 'Orders', tabBarIcon: ({ color }) => <TabIcon emoji="📦" iconKey="orders" color={color} /> }} />
        <Tabs.Screen name="account" options={{ tabBarLabel: 'Account', tabBarIcon: ({ color }) => <TabIcon emoji="👤" iconKey="account" color={color} /> }} />
      </Tabs>

      <LocationEditModal
        visible={showEditLocation}
        userId={user?.id}
        currentLat={userCoords?.lat}
        currentLng={userCoords?.lng}
        onSaved={handleLocationSaved}
        onClose={() => setShowEditLocation(false)}
      />
    </View>
  );
}
