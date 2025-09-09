import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View } from '@tamagui/core';

import { useAuth } from '@/services/auth/AuthContext';
import { RootStackParamList } from '@/types';
import { AuthNavigator } from './AuthNavigator';
import { AppNavigator } from './AppNavigator';
import { Text } from '@/components/ui';

const Stack = createNativeStackNavigator<RootStackParamList>();

const LoadingScreen = () => (
  <View flex={1} alignItems="center" justifyContent="center" backgroundColor="$background">
    <Text variant="h3">Loading...</Text>
  </View>
);

export const RootNavigator: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isAuthenticated ? (
          <Stack.Screen name="App" component={AppNavigator} />
        ) : (
          <Stack.Screen name="Auth" component={AuthNavigator} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};