import React, { useState } from 'react';
import { YStack, XStack, ScrollView, Switch } from '@tamagui/core';
import { Alert, Linking } from 'react-native';

import { Text, Card, Button } from '@/components/ui';
import { APP_CONFIG } from '@/constants';

export const SettingsScreen: React.FC = () => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [crashReporting, setCrashReporting] = useState(true);

  const handleOpenLink = (url: string) => {
    Linking.openURL(url).catch(err => 
      Alert.alert('Error', 'Unable to open link')
    );
  };

  const showAbout = () => {
    Alert.alert(
      APP_CONFIG.name,
      `Version ${APP_CONFIG.version}\n\n${APP_CONFIG.description}`,
      [{ text: 'OK' }]
    );
  };

  return (
    <ScrollView
      flex={1}
      backgroundColor="$background"
      padding="$lg"
    >
      <YStack space="$lg">
        <Text variant="h2" color="primary">
          Settings
        </Text>

        <Card variant="elevated">
          <YStack space="$md">
            <Text variant="h3">Preferences</Text>
            
            <XStack justifyContent="space-between" alignItems="center">
              <YStack flex={1}>
                <Text variant="body">Push Notifications</Text>
                <Text variant="caption" color="muted">
                  Receive notifications about updates
                </Text>
              </YStack>
              <Switch
                checked={notifications}
                onCheckedChange={setNotifications}
              />
            </XStack>

            <XStack justifyContent="space-between" alignItems="center">
              <YStack flex={1}>
                <Text variant="body">Dark Mode</Text>
                <Text variant="caption" color="muted">
                  Use dark theme throughout the app
                </Text>
              </YStack>
              <Switch
                checked={darkMode}
                onCheckedChange={setDarkMode}
              />
            </XStack>

            <XStack justifyContent="space-between" alignItems="center">
              <YStack flex={1}>
                <Text variant="body">Analytics</Text>
                <Text variant="caption" color="muted">
                  Help improve the app by sharing usage data
                </Text>
              </YStack>
              <Switch
                checked={analytics}
                onCheckedChange={setAnalytics}
              />
            </XStack>

            <XStack justifyContent="space-between" alignItems="center">
              <YStack flex={1}>
                <Text variant="body">Crash Reporting</Text>
                <Text variant="caption" color="muted">
                  Automatically report crashes to help fix issues
                </Text>
              </YStack>
              <Switch
                checked={crashReporting}
                onCheckedChange={setCrashReporting}
              />
            </XStack>
          </YStack>
        </Card>

        <Card variant="elevated">
          <YStack space="$md">
            <Text variant="h3">Support</Text>
            <YStack space="$sm">
              <Button
                variant="outline"
                onPress={() => handleOpenLink('mailto:support@example.com')}
              >
                Contact Support
              </Button>
              <Button
                variant="outline"
                onPress={() => handleOpenLink('https://example.com/help')}
              >
                Help Center
              </Button>
              <Button
                variant="outline"
                onPress={() => handleOpenLink('https://example.com/feedback')}
              >
                Send Feedback
              </Button>
            </YStack>
          </YStack>
        </Card>

        <Card variant="elevated">
          <YStack space="$md">
            <Text variant="h3">Legal</Text>
            <YStack space="$sm">
              <Button
                variant="outline"
                onPress={() => handleOpenLink('https://example.com/privacy')}
              >
                Privacy Policy
              </Button>
              <Button
                variant="outline"
                onPress={() => handleOpenLink('https://example.com/terms')}
              >
                Terms of Service
              </Button>
              <Button
                variant="outline"
                onPress={() => handleOpenLink('https://example.com/licenses')}
              >
                Open Source Licenses
              </Button>
            </YStack>
          </YStack>
        </Card>

        <Card variant="elevated">
          <YStack space="$md">
            <Text variant="h3">About</Text>
            <YStack space="$sm">
              <Button variant="outline" onPress={showAbout}>
                App Information
              </Button>
              <XStack justifyContent="space-between">
                <Text variant="caption" color="muted">
                  Version
                </Text>
                <Text variant="caption">
                  {APP_CONFIG.version}
                </Text>
              </XStack>
            </YStack>
          </YStack>
        </Card>
      </YStack>
    </ScrollView>
  );
};