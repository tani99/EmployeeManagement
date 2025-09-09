import React from 'react';
import { YStack, ScrollView } from '@tamagui/core';
import { RefreshControl } from 'react-native';

import { useAuth } from '@/services/auth/AuthContext';
import { Text, Card, Button } from '@/components/ui';

export const HomeScreen: React.FC = () => {
  const { user } = useAuth();
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    // Simulate refresh
    setTimeout(() => setRefreshing(false), 2000);
  }, []);

  return (
    <ScrollView
      flex={1}
      backgroundColor="$background"
      padding="$lg"
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <YStack space="$lg">
        <YStack space="$md">
          <Text variant="h2" color="primary">
            Welcome back!
          </Text>
          <Text variant="body" color="muted">
            {user?.displayName || user?.email}
          </Text>
        </YStack>

        <Card variant="elevated">
          <YStack space="$md">
            <Text variant="h3">Quick Stats</Text>
            <YStack space="$sm">
              <Text variant="body">
                Account created: {new Date(user?.createdAt || '').toLocaleDateString()}
              </Text>
              <Text variant="body">
                Email verified: {user?.emailVerified ? '✓ Yes' : '✗ No'}
              </Text>
              <Text variant="body">
                Profile completion: 75%
              </Text>
            </YStack>
          </YStack>
        </Card>

        <Card variant="elevated">
          <YStack space="$md">
            <Text variant="h3">Quick Actions</Text>
            <YStack space="$sm">
              <Button variant="outline">
                Update Profile
              </Button>
              <Button variant="outline">
                View Activity
              </Button>
              <Button variant="outline">
                Manage Notifications
              </Button>
            </YStack>
          </YStack>
        </Card>

        <Card variant="elevated">
          <YStack space="$md">
            <Text variant="h3">Recent Activity</Text>
            <YStack space="$sm">
              <Text variant="caption" color="muted">
                No recent activity to show
              </Text>
            </YStack>
          </YStack>
        </Card>
      </YStack>
    </ScrollView>
  );
};