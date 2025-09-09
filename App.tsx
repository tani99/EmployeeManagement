import { StatusBar } from 'expo-status-bar';
import { TamaguiProvider } from '@tamagui/core';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import config from './src/tamagui.config';
import { RootNavigator } from './src/navigation/RootNavigator';
import { AuthProvider } from './src/services/auth/AuthContext';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      retry: 2,
    },
    mutations: {
      retry: 1,
    },
  },
});

export default function App() {
  return (
    <TamaguiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <SafeAreaProvider>
          <AuthProvider>
            <RootNavigator />
            <StatusBar style="auto" />
          </AuthProvider>
        </SafeAreaProvider>
      </QueryClientProvider>
    </TamaguiProvider>
  );
}