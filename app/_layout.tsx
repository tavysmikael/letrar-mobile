import { Stack, type ErrorBoundaryProps } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AudioProvider } from '../src/core/audio/AudioProvider';
import { FoundationProvider } from '../src/core/database/FoundationProvider';
import { tokens } from '../src/design-system/tokens';
import { StatusScreen } from '../src/design-system/StatusScreen';
import { ptBR } from '../src/i18n/pt-BR';

export function ErrorBoundary({ retry }: ErrorBoundaryProps) {
  return (
    <SafeAreaProvider>
      <AudioProvider>
        <StatusScreen
          error={ptBR.common.loadError}
          retry={() => {
            void retry();
          }}
        />
      </AudioProvider>
    </SafeAreaProvider>
  );
}
export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AudioProvider>
        <FoundationProvider>
          <StatusBar style="dark" />
          <Stack
            screenOptions={{
              headerShown: false,
              animation: 'none',
              contentStyle: { backgroundColor: tokens.colors.background },
            }}
          >
            <Stack.Screen name="index" />
            <Stack.Screen name="settings" />
          </Stack>
        </FoundationProvider>
      </AudioProvider>
    </SafeAreaProvider>
  );
}
