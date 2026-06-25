import { Tabs } from 'expo-router';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../context/AuthContext';
import { styles } from '../../styles/tabs._layout.styles';

export default function TabsLayout() {
  const { user } = useAuth();
  const isOwner = user?.role === 'owner';

  return (
    <View style={styles.wrapper}>
      <SafeAreaView style={styles.headerContainer} edges={['top']}>
        <View style={styles.headerContent}>
          <Text style={styles.logoText}>Wolt</Text>
        </View>
      </SafeAreaView>

      <Tabs screenOptions={{
          headerShown: false,
          tabBarStyle: { backgroundColor: '#0f1f35', borderTopColor: '#1e3a5a' },
          tabBarActiveTintColor: '#009DE0',
          tabBarInactiveTintColor: '#64748b',
        }}>
        <Tabs.Screen
          name="index"
          options={{
            tabBarLabel: 'Discover',
            tabBarIcon: ({ color }) => (
              <Text style={{ fontSize: 20, color }}>🍽️</Text>
            ),
          }}
        />
        <Tabs.Screen
          name="search"
          options={{
            tabBarLabel: 'Search',
            tabBarIcon: ({ color }) => (
              <Text style={{ fontSize: 20, color }}>🔍</Text>
            ),
          }}
        />
        <Tabs.Screen
          name="orders"
          options={{
            tabBarLabel: 'Orders',
            tabBarIcon: ({ color }) => (
              <Text style={{ fontSize: 20, color }}>📦</Text>
            ),
          }}
        />
        <Tabs.Screen
          name="account"
          options={{
            tabBarLabel: 'Account',
            tabBarIcon: ({ color }) => (
              <Text style={{ fontSize: 20, color }}>👤</Text>
            ),
          }}
        />
      </Tabs>
    </View>
  );
}
