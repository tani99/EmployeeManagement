import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '@/types';

export interface UserProfile extends Omit<User, 'uid'> {
  firstName?: string;
  lastName?: string;
  bio?: string;
  phoneNumber?: string;
  dateOfBirth?: string;
  location?: string;
  website?: string;
  preferences: {
    newsletter: boolean;
    marketingEmails: boolean;
    activityNotifications: boolean;
  };
}

export interface UserState {
  profile: UserProfile | null;
  isLoading: boolean;
  lastUpdated?: string;
  
  // Actions
  setProfile: (profile: UserProfile) => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  setLoading: (loading: boolean) => void;
  clearProfile: () => void;
  
  // Computed getters
  getDisplayName: () => string;
  getFullName: () => string;
  isProfileComplete: () => boolean;
}

const initialState = {
  profile: null,
  isLoading: false,
  lastUpdated: undefined,
};

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      ...initialState,
      
      setProfile: (profile) => 
        set({ 
          profile, 
          lastUpdated: new Date().toISOString() 
        }),
      
      updateProfile: (updates) => 
        set((state) => ({
          profile: state.profile ? { ...state.profile, ...updates } : null,
          lastUpdated: new Date().toISOString(),
        })),
      
      setLoading: (isLoading) => set({ isLoading }),
      
      clearProfile: () => set(initialState),
      
      // Computed getters
      getDisplayName: () => {
        const { profile } = get();
        if (!profile) return 'User';
        
        if (profile.displayName) return profile.displayName;
        if (profile.firstName && profile.lastName) {
          return `${profile.firstName} ${profile.lastName}`;
        }
        if (profile.firstName) return profile.firstName;
        return profile.email.split('@')[0];
      },
      
      getFullName: () => {
        const { profile } = get();
        if (!profile) return '';
        
        if (profile.firstName && profile.lastName) {
          return `${profile.firstName} ${profile.lastName}`;
        }
        return profile.displayName || '';
      },
      
      isProfileComplete: () => {
        const { profile } = get();
        if (!profile) return false;
        
        const requiredFields = ['email', 'firstName', 'lastName'];
        const optionalFields = ['bio', 'phoneNumber'];
        
        const hasRequiredFields = requiredFields.every(
          field => profile[field as keyof UserProfile]
        );
        
        const hasOptionalFields = optionalFields.some(
          field => profile[field as keyof UserProfile]
        );
        
        return hasRequiredFields && hasOptionalFields;
      },
    }),
    {
      name: 'user-store',
      storage: createJSONStorage(() => AsyncStorage),
      version: 1,
      partialize: (state) => ({ 
        profile: state.profile,
        lastUpdated: state.lastUpdated 
      }),
    }
  )
);