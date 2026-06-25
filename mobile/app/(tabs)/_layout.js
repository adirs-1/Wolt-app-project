import { Tabs } from 'expo-router';
// NEW: Imported TouchableOpacity to create the theme toggle button
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../context/AuthContext';
// NEW: Imported the theme context to access colors and toggle function
import { useTheme } from '../../context/ThemeContext';
import { styles } from '../../styles/tabs._layout.styles';

export default function TabsLayout() {
  const { user } = useAuth();
  const isOwner = user?.role === 'owner';
  
  // Extracting theme variables
  const { theme, toggleTheme, colors } = useTheme();

  return (
    // Applied dynamic background color to the main wrapper
    <View style={[styles.wrapper, { backgroundColor: colors.background }]}>
      
      {/* Applied dynamic background color to the global header */}
      <SafeAreaView style={[styles.headerContainer, { backgroundColor: colors.background }]} edges={['top']}>
        
        {/* Adjusted header content to use flex-row with space-between to separate Logo and Button */}
        <View style={[styles.headerContent, { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16 }]}>
          <Text style={styles.logoText}>Wolt</Text>

          {/* Theme Toggle Button aligned to the far right */}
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
              shadowRadius: 3
            }}
          >
            <Text style={{ fontSize: 16 }}>{theme === 'light' ? '☀️' : '🌙'}</Text>
          </TouchableOpacity>
        </View>

      </SafeAreaView>

      <Tabs screenOptions={{
          headerShown: false,
          // Dynamic tab bar colors based on active theme
          tabBarStyle: { 
            backgroundColor: theme === 'light' ? '#ffffff' : '#0f1f35', 
            borderTopColor: theme === 'light' ? '#e2e8f0' : '#1e3a5a' 
          },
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