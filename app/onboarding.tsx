import { images } from "@/constants/images";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function OnboardingScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <View className="flex-1 px-6 justify-between py-10">
        {/* Top Logo & Name */}
        <View className="flex-row items-center justify-center gap-2">
          <Image
            source={images.mascotLogo}
            style={{ width: 40, height: 40 }}
            contentFit="contain"
          />
          <Text className="text-h3 font-poppins-bold text-brand-green">
            Turtingo
          </Text>
        </View>

        {/* Text Content */}
        <View className="items-center">
          <Text className="text--h1 text-center mb-4">
            Aprenda idiomas com o Turtly
          </Text>
          <Text className="text--body-lg text-center text-neutral-secondary px-4">
            A maneira nº 1 do mundo de aprender um idioma. É grátis, divertido e eficaz!
          </Text>
        </View>

        {/* Center Illustration */}
        <View className="items-center justify-center relative">
          <Image
            source={images.mascotWelcome}
            style={{ width: 320, height: 320 }}
            contentFit="contain"
          />

          {/* Speech Bubbles */}
          <View
            className="absolute bg-white px-4 py-2 rounded-2xl border border-neutral-border"
            style={{
              top: 20,
              left: 10,
              transform: [{ rotate: "-10deg" }],
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
              borderCurve: "continuous",
            }}
          >
            <Text className="text-body-md font-poppins-semibold text-neutral-primary">
              Olá !
            </Text>
          </View>

          <View
            className="absolute bg-white px-4 py-2 rounded-2xl border border-neutral-border"
            style={{
              top: 60,
              right: 10,
              transform: [{ rotate: "10deg" }],
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
              borderCurve: "continuous",
            }}
          >
            <Text className="text-body-md font-poppins-semibold text-neutral-primary">
              Hello !
            </Text>
          </View>

          <View
            className="absolute bg-white px-4 py-2 rounded-2xl border border-neutral-border"
            style={{
              bottom: 40,
              left: 10,
              transform: [{ rotate: "-5deg" }],
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
              borderCurve: "continuous",
            }}
          >
            <Text className="text-body-md font-poppins-semibold text-neutral-primary">
              你好 !
            </Text>
          </View>
        </View>

        {/* Buttons */}
        <View className="gap-4">
          <TouchableOpacity
            className="btn--primary w-full"
            activeOpacity={0.8}
            onPress={() => router.push("/(auth)/sign-up")}
          >
            <Text className="btn__label--primary">VAMOS COMEÇAR</Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="btn--secondary w-full"
            activeOpacity={0.8}
            onPress={() => router.push("/(auth)/sign-in")}
          >
            <Text className="btn__label--secondary">
              EU JÁ TENHO UMA CONTA
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
