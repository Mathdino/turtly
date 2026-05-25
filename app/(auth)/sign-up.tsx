import VerificationModal from "@/components/VerificationModal";
import { images } from "@/constants/images";
import { useSignUp } from "@clerk/expo";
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

export default function SignUpScreen() {
  const router = useRouter();
  // Clerk SDK v6 (API 2025-11): useSignUp returns { signUp, errors, fetchStatus }
  // No isLoaded or setActive — use signUp.finalize() to activate the session.
  const { signUp, fetchStatus } = useSignUp();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const handleSignUp = async () => {
    if (fetchStatus === "fetching" || !signUp) return;

    try {
      const { error } = await signUp.create({
        emailAddress: email,
        password,
      });

      if (error) throw error;

      const { error: sendError } = await signUp.verifications.sendEmailCode();
      if (sendError) throw sendError;

      setIsModalVisible(true);
    } catch (err: any) {
      const errorMessage =
        err.longMessage || err.message || "Ocorreu um erro ao criar a conta.";
      alert(errorMessage);
    }
  };

  const onVerifyComplete = async (code: string) => {
    if (!signUp) return;

    try {
      const { error } = await signUp.verifications.verifyEmailCode({ code });
      if (error) throw error;

      const { error: finalizeError } = await signUp.finalize();
      if (finalizeError) throw finalizeError;

      router.replace("/");
    } catch (err: any) {
      const errorMessage =
        err.longMessage || err.message || "Código inválido. Tente novamente.";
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
              Criar Conta
            </Text>
            <View style={{ width: 60 }} />
          </View>

          {/* Logo */}
          <View className="items-center">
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

            <View>
              <Text className="text-body-sm font-poppins-medium text-neutral-secondary mb-2 ml-1">
                SENHA
              </Text>
              <View className="relative">
                <TextInput
                  className="bg-neutral-surface border border-neutral-border rounded-2xl px-4 py-4 font-poppins text-neutral-primary pr-12"
                  placeholder="Crie uma senha"
                  placeholderTextColor="#9CA3AF"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                />
                <TouchableOpacity
                  className="absolute right-4 top-4"
                  onPress={() => setShowPassword(!showPassword)}
                >
                  <Ionicons
                    name={showPassword ? "eye-off-outline" : "eye-outline"}
                    size={24}
                    color="#6B7280"
                  />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <TouchableOpacity
            className="btn--primary w-full mb-8"
            onPress={handleSignUp}
            activeOpacity={0.8}
          >
            <Text className="btn__label--primary">CRIAR CONTA</Text>
          </TouchableOpacity>

          {/* Divider */}
          <View className="flex-row items-center mb-4">
            <View className="flex-1 h-[1px] bg-neutral-border" />
            <Text className="px-4 text-caption font-poppins-medium text-neutral-secondary">
              OU CONTINUE COM
            </Text>
            <View className="flex-1 h-[1px] bg-neutral-border" />
          </View>

          {/* Social Auth */}
          <View className="flex-row gap-3 mb-8">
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
              Já tem uma conta?{" "}
            </Text>
            <TouchableOpacity onPress={() => router.push("/(auth)/sign-in")}>
              <Text className="text-body-sm font-poppins-bold text-brand-purple">
                Entrar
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
