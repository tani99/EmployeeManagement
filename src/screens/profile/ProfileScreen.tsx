import React, { useState } from 'react';
import { YStack, XStack, ScrollView, Avatar } from '@tamagui/core';
import { Alert } from 'react-native';

import { useAuth } from '@/services/auth/AuthContext';
import { Text, Card, Button } from '@/components/ui';

export const ProfileScreen: React.FC = () => {
  const { user, signOut } = useAuth();
  const [isSigningOut, setIsSigningOut] = useState(false);

  const handleSignOut = async () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            try {
              setIsSigningOut(true);
              await signOut();
            } catch (error: any) {
              Alert.alert('Sign Out Failed', error.message);
              setIsSigningOut(false);
            }
          },
        },
      ]
    );
  };

  return (
    <ScrollView
      flex={1}
      backgroundColor="$background"
      padding="$lg"
    >
      <YStack space="$lg">
        <Card variant="elevated" alignItems="center">
          <YStack space="$md" alignItems="center">
            <Avatar circular size={100}>
              <Avatar.Image
                source={{
                  uri: user?.photoURL || `https://api.dicebear.com/7.x/initials/svg?seed=${user?.displayName || user?.email}&backgroundColor=007AFF&color=ffffff`,
                }}
              />
              <Avatar.Fallback>
                <Text variant="h2" color="primary">
                  {(user?.displayName || user?.email)?.charAt(0).toUpperCase()}
                </Text>
              </Avatar.Fallback>
            </Avatar>

            <YStack alignItems="center" space="$xs">
              <Text variant="h3">
                {user?.displayName || 'User'}
              </Text>
              <Text variant="body" color="muted">
                {user?.email}
              </Text>
              {!user?.emailVerified && (
                <Text variant="caption" color="warning">
                  Email not verified
                </Text>
              )}
            </YStack>

            <Button variant="outline">
              Edit Profile
            </Button>
          </YStack>
        </Card>

        <Card variant="elevated">
          <YStack space="$md">
            <Text variant="h3">Account Information</Text>
            <YStack space="$sm">
              <XStack justifyContent="space-between">
                <Text variant="body" color="muted">User ID:</Text>
                <Text variant="caption" maxWidth={200} numberOfLines={1}>
                  {user?.uid}
                </Text>
              </XStack>
              <XStack justifyContent="space-between">
                <Text variant="body" color="muted">Member since:</Text>
                <Text variant="body">
                  {new Date(user?.createdAt || '').toLocaleDateString()}
                </Text>
              </XStack>
              <XStack justifyContent="space-between">
                <Text variant="body" color="muted">Email verified:</Text>
                <Text variant="body" color={user?.emailVerified ? 'success' : 'warning'}>
                  {user?.emailVerified ? 'Yes' : 'No'}
                </Text>
              </XStack>
            </YStack>
          </YStack>
        </Card>

        <Card variant="elevated">
          <YStack space="$md">
            <Text variant="h3">Account Actions</Text>
            <YStack space="$sm">
              <Button variant="outline">
                Change Password
              </Button>
              <Button variant="outline">
                Privacy Settings
              </Button>
              <Button variant="outline">
                Download Data
              </Button>
              <Button 
                variant="danger" 
                onPress={handleSignOut}
                loading={isSigningOut}
              >
                Sign Out
              </Button>
            </YStack>
          </YStack>
        </Card>
      </YStack>
    </ScrollView>
  );
};