# React Native Starter Template

A production-ready React Native starter template built with Expo, TypeScript, and Firebase Authentication. This template provides a solid foundation for building cross-platform mobile applications with modern development practices.

## 🚀 Features

- **Cross-platform**: iOS, Android, and Web support
- **TypeScript**: Full type safety throughout the application
- **Authentication**: Firebase Auth with email/password and social sign-in
- **Navigation**: React Navigation v7 with type-safe routing
- **UI System**: Tamagui design system with custom components
- **State Management**: Zustand for client state, React Query for server state
- **Forms**: react-hook-form with Zod validation
- **Testing**: Jest and React Native Testing Library
- **CI/CD**: GitHub Actions with EAS Build
- **Security**: Secure token storage with expo-secure-store
- **Performance**: Optimized with code splitting and caching strategies
- **Accessibility**: WCAG-compliant components

## 📱 Screenshots

[Add screenshots of your app here]

## 🛠 Prerequisites

- Node.js 18+ and npm
- Expo CLI
- EAS CLI (for building)
- iOS Simulator (for iOS development)
- Android Studio (for Android development)

## 🏁 Quick Start

1. **Clone and install**
   ```bash
   git clone <your-repo-url>
   cd TanishaStarterApp
   npm install
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your Firebase config
   ```

3. **Start development**
   ```bash
   npm run dev
   ```

4. **Run on platforms**
   ```bash
   npm run ios     # iOS Simulator
   npm run android # Android Emulator
   npm run web     # Web browser
   ```

## 🔧 Configuration

### Firebase Setup

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com)
2. Enable Authentication with Email/Password
3. (Optional) Configure Google and Apple sign-in
4. Copy configuration to `.env.local`:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=your-api-key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
# ... other Firebase config
```

### EAS Build Setup

1. Install EAS CLI: `npm install -g @expo/eas-cli`
2. Login: `eas login`
3. Configure: `eas build:configure`
4. Build: `eas build --platform all`

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run with coverage
npm test -- --coverage
```

## 🏗 Build & Deploy

### Development Build
```bash
eas build --platform all --profile development
```

### Production Build
```bash
eas build --platform all --profile production
```

### Submit to Stores
```bash
eas submit --platform all
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Design system components
│   ├── forms/          # Form-specific components
│   └── layout/         # Layout components
├── screens/            # Screen components
│   ├── auth/          # Authentication screens
│   ├── home/          # Home screens
│   └── profile/       # Profile screens
├── navigation/         # Navigation configuration
├── services/          # External service integrations
│   ├── auth/         # Authentication service
│   ├── api/          # API clients
│   └── analytics/    # Analytics service
├── stores/           # Zustand stores
├── hooks/            # Custom React hooks
├── utils/            # Utility functions
├── constants/        # App constants
└── types/           # TypeScript type definitions
```

## 🎨 Design System

The app uses Tamagui for a consistent design system:

- **Tokens**: Spacing, colors, typography, border radius
- **Components**: Button, Input, Text, Card, and more
- **Themes**: Light and dark mode support
- **Responsive**: Mobile, tablet, and web layouts

## 📱 Screens

### Authentication Flow
- **Login**: Email/password with social sign-in options
- **Signup**: Account creation with validation
- **Forgot Password**: Password reset functionality

### Main App Flow
- **Home**: Dashboard with user stats and quick actions
- **Profile**: User profile management and account settings
- **Settings**: App preferences and configuration

## 🔐 Security

- Secure token storage using Keychain/Keystore
- Input validation with Zod schemas
- Environment variable protection
- HTTPS-only API communication
- Security audit in CI pipeline

## ♿ Accessibility

- Screen reader support with proper labels
- Keyboard navigation
- WCAG AA color contrast
- Touch target sizes (44pt minimum)
- Focus management

## 📊 Performance

- Code splitting with lazy loading
- Image optimization
- Bundle size monitoring
- React Query caching
- Optimistic updates

## 🔄 CI/CD Pipeline

GitHub Actions workflows for:
- **CI**: Linting, type checking, testing
- **Build**: EAS builds for preview/production
- **Release**: Automated app store submission

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Expo](https://expo.dev) for the amazing development platform
- [Tamagui](https://tamagui.dev) for the beautiful UI system
- [Firebase](https://firebase.google.com) for authentication services
- [React Navigation](https://reactnavigation.org) for navigation

## 📞 Support

- Create an issue for bug reports
- Start a discussion for feature requests
- Check the [documentation](./docs) for detailed guides

---

Built with ❤️ using React Native and Expo