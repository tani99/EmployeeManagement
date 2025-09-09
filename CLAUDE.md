# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a production-ready React Native starter template built with:
- **Expo SDK 52** with TypeScript
- **Firebase Authentication** (email/password, Google, Apple sign-in)
- **Tamagui** design system with custom components
- **React Navigation v7** with type-safe routing
- **Zustand** for client state management
- **React Query** for server state management
- **Complete CI/CD** pipeline with GitHub Actions and EAS Build

## Quick Start Commands

```bash
# Development
npm run dev          # Start Expo development server
npm run ios          # Run on iOS simulator
npm run android      # Run on Android emulator
npm run web          # Run on web browser

# Quality Assurance
npm run lint         # Run ESLint
npm run typecheck    # TypeScript type checking
npm test             # Run Jest tests
npm run test:watch   # Run tests in watch mode

# Building
npm run build:ios    # EAS build for iOS
npm run build:android # EAS build for Android
npm run build:all    # EAS build for all platforms
```

## Project Architecture

### Folder Structure
```
src/
├── components/      # Reusable UI components
│   ├── ui/         # Design system primitives (Button, Input, Text, Card)
│   ├── forms/      # Form-specific components
│   └── layout/     # Layout components
├── screens/        # Screen components organized by feature
│   ├── auth/       # LoginScreen, SignupScreen, ForgotPasswordScreen
│   ├── home/       # HomeScreen
│   ├── profile/    # ProfileScreen
│   └── settings/   # SettingsScreen
├── navigation/     # Navigation setup
│   ├── RootNavigator.tsx    # Main navigation controller
│   ├── AuthNavigator.tsx    # Auth flow navigation
│   └── AppNavigator.tsx     # Authenticated app navigation
├── services/       # External integrations
│   ├── auth/       # Firebase auth service & context
│   ├── api/        # API clients
│   └── analytics/  # Analytics service
├── stores/         # Zustand state stores
│   ├── useSettingsStore.ts  # App settings
│   └── useUserStore.ts      # User profile data
├── hooks/          # Custom React hooks
├── utils/          # Utility functions
│   └── validation.ts        # Zod schemas for form validation
├── constants/      # App constants and configuration
└── types/          # TypeScript type definitions
```

### Key Technologies & Patterns

**Authentication Flow:**
- Firebase Auth with secure token storage via expo-secure-store
- AuthContext provides authentication state across the app
- Route guards automatically redirect based on auth status
- Support for email/password, Google, and Apple sign-in

**State Management:**
- Zustand for lightweight client state (settings, user profile)
- React Query for server state management and caching
- AuthContext for authentication state

**UI & Theming:**
- Tamagui design system with custom tokens and themes
- Consistent spacing, colors, typography, and components
- Light/dark theme support
- Responsive design for mobile, tablet, and web

**Forms & Validation:**
- react-hook-form for form state management
- Zod schemas for runtime validation and TypeScript inference
- Custom Input components with error states and helpers

## Development Guidelines

### Adding New Screens
1. Create screen component in appropriate `src/screens/` subfolder
2. Add route to navigation configuration
3. Update TypeScript navigation types in `src/types/index.ts`

### Creating UI Components
1. Build with Tamagui styled components for consistency
2. Follow existing patterns in `src/components/ui/`
3. Add prop types and use TypeScript strictly
4. Include variants for different use cases

### Authentication Integration
- Use `useAuth()` hook to access authentication state
- Wrap protected screens with authentication checks
- Handle loading and error states consistently

### State Management
- Use Zustand stores for client-side state
- Use React Query for server data with proper caching
- Follow existing store patterns for consistency

### Environment Configuration
- Copy `.env.example` to `.env.local` for development
- All public environment variables must be prefixed with `EXPO_PUBLIC_`
- Never commit actual environment files with secrets

## Firebase Setup

1. Create Firebase project at console.firebase.google.com
2. Enable Authentication with Email/Password provider
3. Configure Google/Apple sign-in if needed
4. Copy configuration to `.env.local`
5. For iOS: Add GoogleService-Info.plist
6. For Android: Add google-services.json

## EAS Build Configuration

The project includes three build profiles in `eas.json`:
- **development**: Development builds with dev client
- **preview**: Internal distribution builds for testing
- **production**: App store ready builds

Build commands:
```bash
eas build --platform ios --profile preview
eas build --platform android --profile production
eas submit --platform all  # Submit to app stores
```

## Testing Strategy

- **Unit Tests**: Jest with React Native Testing Library
- **Component Tests**: UI component testing with mocked dependencies
- **Integration Tests**: Authentication flow and navigation testing
- **E2E Tests**: Detox configuration included for mobile testing

Test files are co-located with source files in `__tests__` folders.

## CI/CD Pipeline

GitHub Actions workflows:
- **ci.yml**: Runs on every PR (lint, typecheck, test, security audit)
- **build.yml**: EAS builds for preview/production
- **release.yml**: Automated store submission on version tags

Required GitHub Secrets:
- `EXPO_TOKEN`: EAS authentication
- `CODECOV_TOKEN`: Code coverage reporting
- Apple/Google store credentials for submission

## Common Development Tasks

### Adding a New Feature
1. Create feature branch from `main`
2. Add screens, components, and navigation as needed
3. Update types and add appropriate tests
4. Run quality checks: `npm run lint && npm run typecheck && npm test`
5. Create pull request - CI will run automatically

### Updating Dependencies
1. Use `npm update` for minor updates
2. Check for breaking changes before major updates
3. Test on all platforms after dependency changes
4. Update package.json scripts if needed

### Debugging
- Use React DevTools and Flipper for debugging
- Check Expo logs with `npx expo logs`
- Use `console.log` sparingly - prefer debugger statements
- Test authentication flows on actual devices when possible

## Performance Considerations

- Images are optimized with expo-image
- Navigation uses lazy loading for screens
- React Query provides intelligent caching
- Bundle size is monitored in CI pipeline
- Avoid unnecessary re-renders with proper memoization

## Accessibility

- All interactive elements have proper accessibility labels
- Touch targets meet 44pt minimum size requirement
- Color contrast meets WCAG AA standards
- Screen reader support is built into all custom components