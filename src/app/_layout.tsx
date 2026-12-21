import { Stack } from 'expo-router';

import { AgendaProvider } from '@/state/agenda';

export default function RootLayout() {
  return (
    <AgendaProvider>
      <Stack>
        <Stack.Screen name="index" options={{ title: 'Agenda' }} />
        <Stack.Screen name="session/[id]" options={{ title: 'Session' }} />
        <Stack.Screen
          name="settings"
          options={{ title: 'Settings', presentation: 'modal' }}
        />
      </Stack>
    </AgendaProvider>
  );
}
