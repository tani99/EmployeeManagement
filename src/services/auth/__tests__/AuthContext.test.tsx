import React from 'react';
import { render, act, waitFor } from '@testing-library/react-native';
import { AuthProvider, useAuth } from '../AuthContext';
import { firebaseAuthService } from '../firebase';

// Mock Firebase service
jest.mock('../firebase', () => ({
  firebaseAuthService: {
    onAuthStateChange: jest.fn(),
    signInWithEmail: jest.fn(),
    signUpWithEmail: jest.fn(),
    signOut: jest.fn(),
    resetPassword: jest.fn(),
  },
}));

const mockFirebaseUser = {
  uid: '123',
  email: 'test@example.com',
  displayName: 'Test User',
  photoURL: null,
  emailVerified: true,
  metadata: {
    creationTime: '2023-01-01T00:00:00Z',
  },
};

// Test component to access auth context
const TestComponent = () => {
  const auth = useAuth();
  return null;
};

describe('AuthContext', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('provides auth context to children', () => {
    const mockUnsubscribe = jest.fn();
    (firebaseAuthService.onAuthStateChange as jest.Mock).mockReturnValue(mockUnsubscribe);

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    expect(firebaseAuthService.onAuthStateChange).toHaveBeenCalled();
  });

  it('handles successful sign in', async () => {
    const mockUnsubscribe = jest.fn();
    (firebaseAuthService.onAuthStateChange as jest.Mock).mockReturnValue(mockUnsubscribe);
    (firebaseAuthService.signInWithEmail as jest.Mock).mockResolvedValue(mockFirebaseUser);

    let authContext: any;

    const TestConsumer = () => {
      authContext = useAuth();
      return null;
    };

    render(
      <AuthProvider>
        <TestConsumer />
      </AuthProvider>
    );

    await act(async () => {
      await authContext.signIn({ email: 'test@example.com', password: 'password' });
    });

    expect(firebaseAuthService.signInWithEmail).toHaveBeenCalledWith(
      'test@example.com',
      'password'
    );
  });

  it('handles sign in error', async () => {
    const mockUnsubscribe = jest.fn();
    (firebaseAuthService.onAuthStateChange as jest.Mock).mockReturnValue(mockUnsubscribe);
    (firebaseAuthService.signInWithEmail as jest.Mock).mockRejectedValue(
      new Error('Invalid credentials')
    );

    let authContext: any;
    let error: Error | null = null;

    const TestConsumer = () => {
      authContext = useAuth();
      return null;
    };

    render(
      <AuthProvider>
        <TestConsumer />
      </AuthProvider>
    );

    await act(async () => {
      try {
        await authContext.signIn({ email: 'test@example.com', password: 'wrong' });
      } catch (e) {
        error = e as Error;
      }
    });

    expect(error?.message).toBe('Invalid credentials');
    expect(authContext.isAuthenticated).toBe(false);
  });

  it('handles sign out', async () => {
    const mockUnsubscribe = jest.fn();
    (firebaseAuthService.onAuthStateChange as jest.Mock).mockReturnValue(mockUnsubscribe);
    (firebaseAuthService.signOut as jest.Mock).mockResolvedValue(undefined);

    let authContext: any;

    const TestConsumer = () => {
      authContext = useAuth();
      return null;
    };

    render(
      <AuthProvider>
        <TestConsumer />
      </AuthProvider>
    );

    await act(async () => {
      await authContext.signOut();
    });

    expect(firebaseAuthService.signOut).toHaveBeenCalled();
  });

  it('throws error when used outside provider', () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => {
      render(<TestComponent />);
    }).toThrow('useAuth must be used within an AuthProvider');

    consoleSpy.mockRestore();
  });
});