import VerificationModal from "@/components/VerificationModal";
import { images } from "@/constants/images";
import { useSignIn } from "@clerk/expo";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SignInScreen() {
  const router = useRouter();
  const { isLoaded, signIn, setActive } = useSignIn();

  const [email, setEmail] = useState("");
  const [isModalVisible, setIsModalVisible] = useState(false);

  const handleSignIn = async () => {
    if (!isLoaded) return;

    try {
      const signInAttempt = await signIn.create({
        identifier: email,
      });

      const emailCodeFactor = signInAttempt.supportedFirstFactors?.find(
        (f: any) => f.strategy === "email_code",
      ) as any;

      if (emailCodeFactor) {
        await signInAttempt.prepareFirstFactor({
          strategy: "email_code",
          emailAddressId: emailCodeFactor.emailAddressId,
        });
        setIsModalVisible(true);
      } else {
        alert("Ocorreu um erro: fator de autenticação por e-mail não encontrado.");
      }
    } catch (err: any) {
      const errorMessage = err.errors?.[0]?.longMessage || err.errors?.[0]?.message || "Ocorreu um erro ao entrar.";
      alert(errorMessage);
    }
  };

  const onVerifyComplete = async (code: string) => {
    if (!isLoaded) return;

    try {
      const result = await signIn.attemptFirstFactor({
        strategy: "email_code",
        code,
      });

      if (result.status === "complete") {
        await setActive({ session: result.createdSessionId });
        router.replace("/");
      }
    } catch (err: any) {
      const errorMessage = err.errors?.[0]?.longMessage || err.errors?.[0]?.message || "Código inválido. Tente novamente.";
      alert(errorMessage);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            paddingHorizontal: 24,
            paddingVertical: 20,
          }}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View className="flex-row items-center justify-between mb-8">
            <TouchableOpacity
              onPress={() => router.back()}
              className="flex-row items-center gap-1"
            >
              <Ionicons name="arrow-back" size={20} color="#6C4EF5" />
              <Text className="text-brand-purple font-poppins-semibold">
                Voltar
              </Text>
            </TouchableOpacity>
            <Text className="text-h3 font-poppins-bold text-neutral-primary">
              Entrar
            </Text>
            <View style={{ width: 60 }} />
          </View>

          {/* Logo */}
          <View className="items-center ">
            <Image
              source={images.mascotAuth}
              style={{ width: 220, height: 220 }}
              contentFit="contain"
            />
          </View>

          {/* Form */}
          <View className="gap-4 mb-8">
            <View>
              <Text className="text-body-sm font-poppins-medium text-neutral-secondary mb-2 ml-1">
                E-MAIL
              </Text>
              <TextInput
                className="bg-neutral-surface border border-neutral-border rounded-2xl px-4 py-4 font-poppins text-neutral-primary"
                placeholder="Digite seu e-mail"
                placeholderTextColor="#9CA3AF"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>

          <TouchableOpacity
            className="btn--primary w-full mb-8"
            onPress={handleSignIn}
            activeOpacity={0.8}
          >
            <Text className="btn__label--primary">ENTRAR</Text>
          </TouchableOpacity>

          {/* Divider */}
          <View className="flex-row items-center mb-8">
            <View className="flex-1 h-[1px] bg-neutral-border" />
            <Text className="px-4 text-caption font-poppins-medium text-neutral-secondary">
              OU CONTINUE COM
            </Text>
            <View className="flex-1 h-[1px] bg-neutral-border" />
          </View>

          {/* Social Auth */}
          <View className="flex-row gap-3 mb-10">
            <TouchableOpacity className="flex-1 flex-row items-center justify-center bg-white border border-neutral-border rounded-2xl py-3 gap-2">
              <Ionicons name="logo-google" size={20} color="#DB4437" />
              <Text className="font-poppins-semibold text-neutral-primary text-xs">
                Google
              </Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 flex-row items-center justify-center bg-white border border-neutral-border rounded-2xl py-3 gap-2">
              <Ionicons name="logo-facebook" size={20} color="#4267B2" />
              <Text className="font-poppins-semibold text-neutral-primary text-xs">
                Facebook
              </Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 flex-row items-center justify-center bg-white border border-neutral-border rounded-2xl py-3 gap-2">
              <Ionicons name="logo-apple" size={20} color="#000000" />
              <Text className="font-poppins-semibold text-neutral-primary text-xs">
                Apple
              </Text>
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <View className="flex-row justify-center mt-auto pb-4">
            <Text className="text-body-sm font-poppins text-neutral-secondary">
              Não tem uma conta?{" "}
            </Text>
            <TouchableOpacity onPress={() => router.push("/(auth)/sign-up")}>
              <Text className="text-body-sm font-poppins-bold text-brand-purple">
                Criar Conta
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <VerificationModal
        isVisible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
        onComplete={onVerifyComplete}
      />
    </SafeAreaView>
  );
}
