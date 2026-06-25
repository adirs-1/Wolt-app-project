// NEW: Imported useRouter and useSegments for automatic navigation
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
// NEW: Imported useEffect to watch for auth changes
import { useEffect } from 'react';
import { ThemeProvider } from '../context/ThemeContext';
// Added useAuth to our import
import { AuthProvider, useAuth } from '../context/AuthContext';

/**
 * @description This is the "Traffic Cop" component. It watches the auth state and
 * automatically redirects the user ONLY if they are logged in and trying to access auth screens.
 * It NO LONGER blocks guests from entering the app.
 */
function InitialLayout() {
    // 1. Get the current auth state from our Context
    const { isLoggedIn, isLoading } = useAuth();
    // 2. useSegments tells us exactly which folder/screen the user is currently looking at
    const segments = useSegments();
    // 3. useRouter allows us to force-change the screen
    const router = useRouter();

    useEffect(() => {
        // If the app just opened and we are still reading SecureStore, do nothing yet.
        if (isLoading) return;

        // Check if the user is currently looking at the login or register screens
        const inAuthGroup = segments[0] === 'login' || segments[0] === 'register';

        // RULE: If user IS logged in (has a token), but they are looking at the login/register screen
        if (isLoggedIn && inAuthGroup) {
            // Skip the login screen and send them to the main app (tabs) immediately
            router.replace('/(tabs)');
        }
        
        // NOTE: We intentionally removed the rule that kicks users OUT if they are not logged in.
        // This allows "Guest Mode" where unauthenticated users can still view the /(tabs) layout.
        // Route protection will now happen at the component/action level (e.g., trying to place an order).

    }, [isLoggedIn, isLoading, segments]); // Re-run this check whenever these variables change

    return (
        <Stack>
            <Stack.Screen name="login" options={{ headerShown: false }} />
            <Stack.Screen name="register" options={{ headerShown: false }} />
            { <Stack.Screen name="(tabs)" options={{ headerShown: false }} /> }
        </Stack>
    );
}

/**
 * @description The root layout of the application.
 */
export default function RootLayout() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <StatusBar style="auto" />
        {/* We use InitialLayout inside AuthProvider so it can access the useAuth hook */}
        <InitialLayout />
      </AuthProvider>
    </ThemeProvider>
  );
}