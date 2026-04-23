import { Stack } from 'expo-router';
import { AnomalyProvider } from '../context/AnomalyContext';
import { ApodProvider } from '../context/ApodContext';

export default function RootLayout() {
  return (
    <AnomalyProvider>
    <ApodProvider>
      <Stack screenOptions={{ headerShown: false }}>

        <Stack.Screen name="(tabs)" />

        <Stack.Screen name="apod/[id]" />
      </Stack>
    </ApodProvider>
    </AnomalyProvider>
  );
}