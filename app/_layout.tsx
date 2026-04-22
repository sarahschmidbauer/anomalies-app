import { Stack } from 'expo-router';
import { AnomalyProvider } from '../context/AnomalyContext';

export default function RootLayout() {
  return (
    <AnomalyProvider>
      <Stack screenOptions={{ headerShown: false }}>

        <Stack.Screen name="(tabs)" />

        <Stack.Screen name="apod/[id]" />
      </Stack>
    </AnomalyProvider>
  );
}