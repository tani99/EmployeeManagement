import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface SettingsState {
  // Theme settings
  theme: 'light' | 'dark' | 'system';
  
  // Notification settings
  pushNotifications: boolean;
  emailNotifications: boolean;
  
  // Privacy settings
  analytics: boolean;
  crashReporting: boolean;
  
  // App settings
  language: string;
  
  // Actions
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  setPushNotifications: (enabled: boolean) => void;
  setEmailNotifications: (enabled: boolean) => void;
  setAnalytics: (enabled: boolean) => void;
  setCrashReporting: (enabled: boolean) => void;
  setLanguage: (language: string) => void;
  resetSettings: () => void;
}

const initialState = {
  theme: 'system' as const,
  pushNotifications: true,
  emailNotifications: true,
  analytics: true,
  crashReporting: true,
  language: 'en',
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set, get) => ({
      ...initialState,
      
      setTheme: (theme) => set({ theme }),
      setPushNotifications: (pushNotifications) => set({ pushNotifications }),
      setEmailNotifications: (emailNotifications) => set({ emailNotifications }),
      setAnalytics: (analytics) => set({ analytics }),
      setCrashReporting: (crashReporting) => set({ crashReporting }),
      setLanguage: (language) => set({ language }),
      
      resetSettings: () => set(initialState),
    }),
    {
      name: 'settings-store',
      storage: createJSONStorage(() => AsyncStorage),
      version: 1,
    }
  )
);