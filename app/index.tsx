import { useUserStore } from "@/store/useUserStore";
import { useAuth } from "@clerk/expo";
import { useRouter } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { useEffect } from "react";
import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  const { isLoaded, isSignedIn } = useAuth();
  const router = useRouter();
  const { selectedLanguage, clearLanguage } = useUserStore();

  useEffect(() => {
    if (isLoaded) {
      if (!isSignedIn) {
        router.replace("/onboarding");
      } else if (!selectedLanguage) {
        router.replace("/language-selection");
      } else {
        router.replace("/(tabs)");
      }
    }
  }, [isLoaded, isSignedIn, selectedLanguage]);

  const handleClearStorage = async () => {
    await SecureStore.deleteItemAsync("user-storage");
    clearLanguage();
    router.replace("/onboarding");
  };

  if (!isLoaded || (isSignedIn && !selectedLanguage)) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color="#6C4EF5" />
      </View>
    );
  }

  return (
    <View className="flex-1 justify-center items-center bg-white gap-4 p-6">
      <Text className="text--h2 text-center mb-2">Bem-Vindo !</Text>
      <Text className="text--body-md text-neutral-secondary text-center mb-8">
        You are learning: {selectedLanguage?.toUpperCase()}
      </Text>

      <TouchableOpacity
        className="btn--danger w-full"
        onPress={handleClearStorage}
      >
        <Text className="btn__label--primary">CLEAR STORAGE (TEST)</Text>
      </TouchableOpacity>

      <View className="mt-8 items-center">
        <ActivityIndicator size="small" color="#6C4EF5" className="mb-2" />
        <Text className="text-caption text-neutral-secondary">
          Auth status: {isSignedIn ? "Signed In" : "Not Signed In"}
        </Text>
      </View>
    </View>
  );
}
