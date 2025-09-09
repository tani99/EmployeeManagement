import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { YStack, XStack, ScrollView } from '@tamagui/core';

import { AuthStackParamList } from '@/types';
import { SCREEN_NAMES } from '@/constants';
import { loginSchema, LoginFormData } from '@/utils/validation';
import { useAuth } from '@/services/auth/AuthContext';
import { Button, Input, Text, Card } from '@/components/ui';

type LoginScreenNavigationProp = NavigationProp<AuthStackParamList, 'Login'>;

export const LoginScreen: React.FC = () => {
  const navigation = useNavigation<LoginScreenNavigationProp>();
  const { signIn } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: 'onChange',
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      setIsLoading(true);
      await signIn({
        email: data.email,
        password: data.password,
      });
    } catch (error: any) {
      Alert.alert('Sign In Failed', error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const navigateToSignup = () => {
    navigation.navigate(SCREEN_NAMES.AUTH.SIGNUP);
  };

  const navigateToForgotPassword = () => {
    navigation.navigate(SCREEN_NAMES.AUTH.FORGOT_PASSWORD);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        flex={1}
        backgroundColor="$background"
        padding="$lg"
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
      >
        <YStack space="$lg" alignItems="center">
          <YStack space="$md" alignItems="center">
            <Text variant="h1" color="primary" align="center">
              Welcome Back
            </Text>
            <Text variant="body" color="muted" align="center">
              Sign in to your account to continue
            </Text>
          </YStack>

          <Card variant="elevated" width="100%" maxWidth={400}>
            <YStack space="$md">
              <Controller
                control={control}
                name="email"
                render={({ field: { onChange, onBlur, value } }) => (
                  <Input
                    label="Email Address"
                    placeholder="Enter your email"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    error={errors.email?.message}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoComplete="email"
                    textContentType="emailAddress"
                  />
                )}
              />

              <Controller
                control={control}
                name="password"
                render={({ field: { onChange, onBlur, value } }) => (
                  <Input
                    label="Password"
                    placeholder="Enter your password"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    error={errors.password?.message}
                    secureTextEntry
                    autoComplete="current-password"
                    textContentType="password"
                  />
                )}
              />

              <Button
                onPress={handleSubmit(onSubmit)}
                loading={isLoading}
                disabled={!isValid || isLoading}
                variant="primary"
              >
                Sign In
              </Button>

              <Button
                onPress={navigateToForgotPassword}
                variant="ghost"
                size="sm"
              >
                Forgot Password?
              </Button>
            </YStack>
          </Card>

          <XStack alignItems="center" space="$xs">
            <Text variant="caption">Don't have an account?</Text>
            <Button
              onPress={navigateToSignup}
              variant="ghost"
              size="sm"
            >
              Sign Up
            </Button>
          </XStack>
        </YStack>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};