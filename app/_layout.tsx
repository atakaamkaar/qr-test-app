import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { AuthProvider } from "../src/context/AuthContext";

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

import { Redirect } from "expo-router";

export default function RootLayout() {
  const colorScheme = useColorScheme();



return (
  <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
    <AuthProvider>
      <Stack>
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="otp" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: "modal" }} />
        <Stack.Screen name="scanner" options={{ headerShown: false }} />
        <Stack.Screen name="result" options={{ headerShown: false }} />
       
      </Stack>
    </AuthProvider>

    <StatusBar style="auto" />
  </ThemeProvider>
);

}
