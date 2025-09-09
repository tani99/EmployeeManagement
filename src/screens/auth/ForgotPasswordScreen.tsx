import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { YStack, ScrollView } from '@tamagui/core';

import { AuthStackParamList } from '@/types';
import { SCREEN_NAMES } from '@/constants';
import { resetPasswordSchema, ResetPasswordFormData } from '@/utils/validation';
import { useAuth } from '@/services/auth/AuthContext';
import { Button, Input, Text, Card } from '@/components/ui';

type ForgotPasswordScreenNavigationProp = NavigationProp<AuthStackParamList, 'ForgotPassword'>;

export const ForgotPasswordScreen: React.FC = () => {
  const navigation = useNavigation<ForgotPasswordScreenNavigationProp>();
  const { resetPassword } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    mode: 'onChange',
  });

  const onSubmit = async (data: ResetPasswordFormData) => {
    try {
      setIsLoading(true);
      await resetPassword(data.email);
      setEmailSent(true);
      Alert.alert(
        'Reset Email Sent',
        'Please check your email for password reset instructions.'
      );
    } catch (error: any) {
      Alert.alert('Reset Failed', error.message);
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
              Reset Password
            </Text>
            <Text variant="body" color="muted" align="center" maxWidth={300}>
              Enter your email address and we'll send you instructions to reset your password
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
                    disabled={emailSent}
                  />
                )}
              />

              {!emailSent ? (
                <Button
                  onPress={handleSubmit(onSubmit)}
                  loading={isLoading}
                  disabled={!isValid || isLoading}
                  variant="primary"
                >
                  Send Reset Email
                </Button>
              ) : (
                <YStack space="$sm">
                  <Text variant="body" color="success" align="center">
                    ✓ Reset email sent successfully!
                  </Text>
                  <Button
                    onPress={() => setEmailSent(false)}
                    variant="outline"
                  >
                    Send Another Email
                  </Button>
                </YStack>
              )}

              <Button
                onPress={navigateToLogin}
                variant="ghost"
              >
                Back to Sign In
              </Button>
            </YStack>
          </Card>
        </YStack>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};