import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { User as FirebaseUser } from 'firebase/auth';
import { firebaseAuthService } from './firebase';
import { User, AuthState, LoginCredentials, SignupCredentials } from '@/types';

interface AuthContextType extends AuthState {
  signIn: (credentials: LoginCredentials) => Promise<void>;
  signUp: (credentials: SignupCredentials) => Promise<void>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  signInWithGoogle: (idToken: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

type AuthAction =
  | { type: 'SIGN_IN_START' }
  | { type: 'SIGN_IN_SUCCESS'; payload: User }
  | { type: 'SIGN_IN_ERROR' }
  | { type: 'SIGN_OUT' }
  | { type: 'RESTORE_TOKEN'; payload: User | null }
  | { type: 'SET_LOADING'; payload: boolean };

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'SIGN_IN_START':
      return { ...state, isLoading: true };
    case 'SIGN_IN_SUCCESS':
      return {
        user: action.payload,
        isLoading: false,
        isAuthenticated: true,
      };
    case 'SIGN_IN_ERROR':
      return {
        user: null,
        isLoading: false,
        isAuthenticated: false,
      };
    case 'SIGN_OUT':
      return {
        user: null,
        isLoading: false,
        isAuthenticated: false,
      };
    case 'RESTORE_TOKEN':
      return {
        user: action.payload,
        isLoading: false,
        isAuthenticated: !!action.payload,
      };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    default:
      return state;
  }
};

const initialState: AuthState = {
  user: null,
  isLoading: true,
  isAuthenticated: false,
};

interface AuthProviderProps {
  children: ReactNode;
}

const convertFirebaseUser = (firebaseUser: FirebaseUser): User => ({
  uid: firebaseUser.uid,
  email: firebaseUser.email!,
  displayName: firebaseUser.displayName || undefined,
  photoURL: firebaseUser.photoURL || undefined,
  emailVerified: firebaseUser.emailVerified,
  createdAt: firebaseUser.metadata.creationTime || new Date().toISOString(),
});

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    const unsubscribe = firebaseAuthService.onAuthStateChange((firebaseUser) => {
      if (firebaseUser) {
        const user = convertFirebaseUser(firebaseUser);
        dispatch({ type: 'RESTORE_TOKEN', payload: user });
      } else {
        dispatch({ type: 'RESTORE_TOKEN', payload: null });
      }
    });

    return unsubscribe;
  }, []);

  const signIn = async (credentials: LoginCredentials): Promise<void> => {
    try {
      dispatch({ type: 'SIGN_IN_START' });
      const firebaseUser = await firebaseAuthService.signInWithEmail(
        credentials.email,
        credentials.password
      );
      const user = convertFirebaseUser(firebaseUser);
      dispatch({ type: 'SIGN_IN_SUCCESS', payload: user });
    } catch (error) {
      dispatch({ type: 'SIGN_IN_ERROR' });
      throw error;
    }
  };

  const signUp = async (credentials: SignupCredentials): Promise<void> => {
    try {
      dispatch({ type: 'SIGN_IN_START' });
      const firebaseUser = await firebaseAuthService.signUpWithEmail(
        credentials.email,
        credentials.password
      );
      const user = convertFirebaseUser(firebaseUser);
      dispatch({ type: 'SIGN_IN_SUCCESS', payload: user });
    } catch (error) {
      dispatch({ type: 'SIGN_IN_ERROR' });
      throw error;
    }
  };

  const signOut = async (): Promise<void> => {
    try {
      await firebaseAuthService.signOut();
      dispatch({ type: 'SIGN_OUT' });
    } catch (error) {
      console.error('Sign out error:', error);
      throw error;
    }
  };

  const resetPassword = async (email: string): Promise<void> => {
    try {
      await firebaseAuthService.resetPassword(email);
    } catch (error) {
      console.error('Reset password error:', error);
      throw error;
    }
  };

  const signInWithGoogle = async (idToken: string): Promise<void> => {
    try {
      dispatch({ type: 'SIGN_IN_START' });
      const firebaseUser = await firebaseAuthService.signInWithGoogle(idToken);
      const user = convertFirebaseUser(firebaseUser);
      dispatch({ type: 'SIGN_IN_SUCCESS', payload: user });
    } catch (error) {
      dispatch({ type: 'SIGN_IN_ERROR' });
      throw error;
    }
  };

  const value: AuthContextType = {
    ...state,
    signIn,
    signUp,
    signOut,
    resetPassword,
    signInWithGoogle,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};