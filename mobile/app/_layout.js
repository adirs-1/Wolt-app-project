import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

/**
 * @description The root layout of the application managing the main navigation stack.
 */
export default function RootLayout() {
  return (
    <>
      <StatusBar style="auto" />
      {/* The Stack component manages screen transitions. 
        We hide the default header because we will build our own custom headers later.
      */}
      <Stack>
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="register" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </>
  );
}