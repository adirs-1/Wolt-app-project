import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { ThemeProvider } from '../context/ThemeContext';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { CartProvider } from '../components/CartContext';

function InitialLayout() {
    const { isLoggedIn, isLoading } = useAuth();
    const segments = useSegments();
    const router = useRouter();

    useEffect(() => {
        if (isLoading) return;
        const inAuthGroup = segments[0] === 'login' || segments[0] === 'register';
        if (isLoggedIn && inAuthGroup) {
            router.replace('/(tabs)');
        }
    }, [isLoggedIn, isLoading, segments]);

    return (
        <Stack>
            <Stack.Screen name="login" options={{ headerShown: false }} />
            <Stack.Screen name="register" options={{ headerShown: false }} />
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="restaurant/[id]" options={{ headerShown: false }} />
            <Stack.Screen name="my-restaurants" options={{ headerShown: false }} />
        </Stack>
    );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <StatusBar style="auto" />
          <InitialLayout />
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
