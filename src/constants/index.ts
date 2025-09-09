export const APP_CONFIG = {
  name: 'StarterApp',
  version: '1.0.0',
  description: 'Production-ready React Native starter template',
} as const;

export const API_ENDPOINTS = {
  auth: {
    login: '/auth/login',
    signup: '/auth/signup',
    logout: '/auth/logout',
    refresh: '/auth/refresh',
    resetPassword: '/auth/reset-password',
  },
  user: {
    profile: '/user/profile',
    updateProfile: '/user/profile',
  },
} as const;

export const STORAGE_KEYS = {
  auth: {
    accessToken: 'auth.accessToken',
    refreshToken: 'auth.refreshToken',
    user: 'auth.user',
  },
  theme: 'app.theme',
  onboarding: 'app.onboardingComplete',
} as const;

export const VALIDATION_RULES = {
  email: {
    required: 'Email is required',
    invalid: 'Please enter a valid email address',
  },
  password: {
    required: 'Password is required',
    minLength: 'Password must be at least 8 characters',
    pattern: 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character',
  },
  confirmPassword: {
    required: 'Please confirm your password',
    match: 'Passwords do not match',
  },
  displayName: {
    required: 'Display name is required',
    minLength: 'Display name must be at least 2 characters',
    maxLength: 'Display name cannot exceed 50 characters',
  },
} as const;

export const ANIMATIONS = {
  duration: {
    fast: 200,
    normal: 300,
    slow: 500,
  },
  easing: {
    ease: 'ease',
    easeIn: 'ease-in',
    easeOut: 'ease-out',
    easeInOut: 'ease-in-out',
  },
} as const;

export const SCREEN_NAMES = {
  AUTH: {
    LOGIN: 'Login',
    SIGNUP: 'Signup',
    FORGOT_PASSWORD: 'ForgotPassword',
  },
  APP: {
    HOME: 'Home',
    PROFILE: 'Profile',
    SETTINGS: 'Settings',
  },
} as const;