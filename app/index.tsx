import { useAuth } from "@clerk/expo";
import { Link, useRouter } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  const { isLoaded, isSignedIn } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded) {
      if (isSignedIn) {
        // Redirecionar para home/tabs (ainda não implementado, mantendo na raiz por enquanto ou enviando para uma futura rota)
      } else {
        // router.replace("/onboarding"); // Mantendo comentado para permitir teste manual da navegação
      }
    }
  }, [isLoaded, isSignedIn]);

  if (!isLoaded) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color="#6C4EF5" />
      </View>
    );
  }

  return (
    <View className="flex-1 justify-center items-center bg-white gap-4 p-6">
      <Text className="text--h2 text-center mb-8">Debug Navigation</Text>

      <Link href="/onboarding" asChild>
        <TouchableOpacity className="btn--secondary w-full">
          <Text className="btn__label--secondary">Go to Onboarding</Text>
        </TouchableOpacity>
      </Link>

      <Link href="/language-selection" asChild>
        <TouchableOpacity className="btn--primary w-full">
          <Text className="btn__label--primary">Choose Language</Text>
        </TouchableOpacity>
      </Link>

      <ActivityIndicator size="small" color="#6C4EF5" className="mt-4" />
      <Text className="text-caption text-neutral-secondary">
        Auth status: {isSignedIn ? "Signed In" : "Not Signed In"}
      </Text>
    </View>
  );
}
