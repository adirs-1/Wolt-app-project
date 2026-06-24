import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
// Importing our newly created ThemeProvider
import { ThemeProvider } from '../context/ThemeContext';
/**
 * @description The root layout of the application managing the main navigation stack.
 */
export default function RootLayout() {
  return (
    // Wrapping the entire app in the ThemeProvider
    <ThemeProvider>
      <StatusBar style="auto" />
      <Stack>
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="register" options={{ headerShown: false }} />
        {/* <Stack.Screen name="(tabs)" options={{ headerShown: false }} /> */}
      </Stack>
    </ThemeProvider>
  );
}