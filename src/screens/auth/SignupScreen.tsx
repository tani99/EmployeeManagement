import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { YStack, XStack, ScrollView } from '@tamagui/core';

import { AuthStackParamList } from '@/types';
import { SCREEN_NAMES } from '@/constants';
import { signupSchema, SignupFormData } from '@/utils/validation';
import { useAuth } from '@/services/auth/AuthContext';
import { Button, Input, Text, Card } from '@/components/ui';

type SignupScreenNavigationProp = NavigationProp<AuthStackParamList, 'Signup'>;

export const SignupScreen: React.FC = () => {
  const navigation = useNavigation<SignupScreenNavigationProp>();
  const { signUp } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    mode: 'onChange',
  });

  const onSubmit = async (data: SignupFormData) => {
    try {
      setIsLoading(true);
      await signUp({
        email: data.email,
        password: data.password,
        confirmPassword: data.confirmPassword,
        acceptTerms: data.acceptTerms,
      });
    } catch (error: any) {
      Alert.alert('Sign Up Failed', error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const navigateToLogin = () => {
    navigation.navigate(SCREEN_NAMES.AUTH.LOGIN);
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
              Create Account
            </Text>
            <Text variant="body" color="muted" align="center">
              Join us to get started with your journey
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
                    autoComplete="new-password"
                    textContentType="newPassword"
                    helperText="Must be at least 8 characters with uppercase, lowercase, number, and special character"
                  />
                )}
              />

              <Controller
                control={control}
                name="confirmPassword"
                render={({ field: { onChange, onBlur, value } }) => (
                  <Input
                    label="Confirm Password"
                    placeholder="Confirm your password"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    error={errors.confirmPassword?.message}
                    secureTextEntry
                    autoComplete="new-password"
                    textContentType="newPassword"
                  />
                )}
              />

              <Controller
                control={control}
                name="acceptTerms"
                render={({ field: { onChange, value } }) => (
                  <XStack alignItems="center" space="$sm">
                    <Button
                      variant={value ? "primary" : "outline"}
                      size="sm"
                      onPress={() => onChange(!value)}
                      width={24}
                      height={24}
                      padding={0}
                    >
                      {value ? "✓" : ""}
                    </Button>
                    <Text variant="caption" flex={1}>
                      I agree to the Terms of Service and Privacy Policy
                    </Text>
                  </XStack>
                )}
              />
              {errors.acceptTerms && (
                <Text variant="caption" color="danger">
                  {errors.acceptTerms.message}
                </Text>
              )}

              <Button
                onPress={handleSubmit(onSubmit)}
                loading={isLoading}
                disabled={!isValid || isLoading}
                variant="primary"
              >
                Create Account
              </Button>
            </YStack>
          </Card>

          <XStack alignItems="center" space="$xs">
            <Text variant="caption">Already have an account?</Text>
            <Button
              onPress={navigateToLogin}
              variant="ghost"
              size="sm"
            >
              Sign In
            </Button>
          </XStack>
        </YStack>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};