import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import * as SecureStore from 'expo-secure-store';
import { LanguageCode } from '../types/learning';

// Custom storage object to interface Zustand with Expo SecureStore
const secureStorage = {
  getItem: async (name: string): Promise<string | null> => {
    return await SecureStore.getItemAsync(name);
  },
  setItem: async (name: string, value: string): Promise<void> => {
    await SecureStore.setItemAsync(name, value);
  },
  removeItem: async (name: string): Promise<void> => {
    await SecureStore.deleteItemAsync(name);
  },
};

interface UserState {
  selectedLanguage: LanguageCode | null;
  setLanguage: (language: LanguageCode) => void;
  clearLanguage: () => void;
  xp: number;
  addXP: (amount: number) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      selectedLanguage: null,
      xp: 0,
      setLanguage: (language) => set({ selectedLanguage: language }),
      clearLanguage: () => set({ selectedLanguage: null }),
      addXP: (amount) => set((state) => ({ xp: state.xp + amount })),
    }),
    {
      name: 'user-storage',
      storage: createJSONStorage(() => secureStorage),
    }
  )
);
