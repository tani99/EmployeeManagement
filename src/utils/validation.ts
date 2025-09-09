import { z } from 'zod';
import { VALIDATION_RULES } from '@/constants';

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, VALIDATION_RULES.email.required)
    .email(VALIDATION_RULES.email.invalid),
  password: z
    .string()
    .min(1, VALIDATION_RULES.password.required),
});

export const signupSchema = z
  .object({
    email: z
      .string()
      .min(1, VALIDATION_RULES.email.required)
      .email(VALIDATION_RULES.email.invalid),
    password: z
      .string()
      .min(8, VALIDATION_RULES.password.minLength)
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
        VALIDATION_RULES.password.pattern
      ),
    confirmPassword: z
      .string()
      .min(1, VALIDATION_RULES.confirmPassword.required),
    acceptTerms: z
      .boolean()
      .refine(val => val === true, {
        message: 'You must accept the terms and conditions',
      }),
  })
  .refine(data => data.password === data.confirmPassword, {
    message: VALIDATION_RULES.confirmPassword.match,
    path: ['confirmPassword'],
  });

export const resetPasswordSchema = z.object({
  email: z
    .string()
    .min(1, VALIDATION_RULES.email.required)
    .email(VALIDATION_RULES.email.invalid),
});

export const profileUpdateSchema = z.object({
  displayName: z
    .string()
    .min(2, VALIDATION_RULES.displayName.minLength)
    .max(50, VALIDATION_RULES.displayName.maxLength),
  email: z
    .string()
    .min(1, VALIDATION_RULES.email.required)
    .email(VALIDATION_RULES.email.invalid),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type SignupFormData = z.infer<typeof signupSchema>;
export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;
export type ProfileUpdateFormData = z.infer<typeof profileUpdateSchema>;