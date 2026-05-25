import { View, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "@clerk/expo";
import { useEffect } from "react";

export default function Index() {
  const { isLoaded, isSignedIn } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded) {
      if (isSignedIn) {
        // Redirecionar para home/tabs (ainda não implementado, mantendo na raiz por enquanto ou enviando para uma futura rota)
        // Por enquanto, como só temos index e onboarding, vamos manter a lógica de decisão aqui.
      } else {
        router.replace("/onboarding");
      }
    }
  }, [isLoaded, isSignedIn]);

  return (
    <View className="flex-1 justify-center items-center bg-white">
      <ActivityIndicator size="large" color="#6C4EF5" />
    </View>
  );
}
