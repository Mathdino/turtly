import { images } from "@/constants/images";
import { languages } from "@/data/languages";
import { lessons } from "@/data/lessons";
import { useUserStore } from "@/store/useUserStore";
import { useUser } from "@clerk/expo";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const { user } = useUser();
  const { selectedLanguage, xp } = useUserStore();
  const router = useRouter();

  const currentLanguage = languages.find((l) => l.id === selectedLanguage);
  const dailyGoal = 20;
  const progress = (xp / dailyGoal) * 100;

  // Get greeting based on language
  const getGreeting = (langId: string | null) => {
    switch (langId) {
      case "pt":
        return "Olá";
      case "en":
        return "Hello";
      case "es":
        return "Hola";
      case "fr":
        return "Bonjour";
      case "de":
        return "Hallo";
      case "it":
        return "Ciao";
      default:
        return "Hola";
    }
  };

  // Get name from first part of email
  const displayName =
    user?.firstName ||
    user?.primaryEmailAddress?.emailAddress.split("@")[0] ||
    "Alex";

  const greeting = getGreeting(selectedLanguage);

  // Filter lessons for the selected language (mock logic based on IDs)
  const languageLessons = lessons.filter((l) =>
    l.id.startsWith(selectedLanguage || ""),
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <ScrollView
        className="flex-1 px-6"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Header */}
        <View className="flex-row items-center justify-between py-6">
          <View className="flex-row items-center gap-3">
            <View className="w-10 h-10 rounded-full overflow-hidden ">
              <Image
                source={{ uri: currentLanguage?.flag }}
                style={{ width: "100%", height: "100%" }}
                contentFit="cover"
              />
            </View>
            <Text className="text--h4">
              {greeting}, {displayName}! 🤙
            </Text>
          </View>
          <View className="flex-row items-center gap-4">
            <View className="flex-row items-center gap-1">
              <Image
                source={images.streakFire}
                style={{ width: 24, height: 24 }}
              />
              <Text className="text-body-lg font-poppins-semibold text-neutral-primary">
                12
              </Text>
            </View>
            <TouchableOpacity>
              <Ionicons
                name="notifications-outline"
                size={24}
                color="#001328"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Daily Goal Card */}
        <View className="card--bordered flex-row items-center justify-between mb-6 p-5">
          <View className="flex-1 mr-4">
            <Text className="text-caption text-neutral-secondary mb-1">
              Ofensiva do Dia
            </Text>
            <View className="flex-row items-baseline gap-1 mb-3">
              <Text className="text-h2 font-poppins-bold text-neutral-primary">
                {xp}
              </Text>
              <Text className="text-body-md text-neutral-secondary">
                / {dailyGoal} XP
              </Text>
            </View>
            {/* Progress Bar */}
            <View className="h-2 bg-neutral-surface rounded-full overflow-hidden">
              <View
                className="h-full bg-semantic-streak rounded-full"
                style={{ width: `${Math.min(progress, 100)}%` }}
              />
            </View>
          </View>
          <Image
            source={images.treasure}
            style={{ width: 80, height: 80 }}
            contentFit="contain"
          />
        </View>

        {/* Continue Learning Card */}
        <View className="bg-brand-purple rounded-xl p-6 relative overflow-hidden mb-8">
          <View className="z-10 w-2/3">
            <Text className="text-white opacity-80 font-poppins-medium text-body-sm mb-1">
              Continue estudando
            </Text>
            <Text className="text-white text-h2 font-poppins-bold mb-1">
              {currentLanguage?.name || ""}
            </Text>
            <Text className="text-white opacity-90 text-body-sm mb-4">
              A1 • Unid 3
            </Text>
            <TouchableOpacity className="bg-white rounded-2xl py-2 px-6 self-start">
              <Text className="text-brand-purple font-poppins-bold">
                Continuar
              </Text>
            </TouchableOpacity>
          </View>
          <Image
            source={images.palace}
            style={{
              position: "absolute",
              right: -20,
              bottom: 0,
              width: 180,
              height: 180,
            }}
            contentFit="contain"
          />
        </View>

        {/* Today's Plan */}
        <View className="flex-row items-center justify-between mb-4">
          <Text className="text--h3">Material do Dia</Text>
          <TouchableOpacity>
            <Text className="text-brand-purple font-poppins-semibold">
              Ver Todos
            </Text>
          </TouchableOpacity>
        </View>

        <View className="gap-4 mb-8">
          {languageLessons.map((lesson, index) => (
            <TouchableOpacity
              key={lesson.id}
              className="flex-row items-center justify-between"
            >
              <View className="flex-row items-center gap-4">
                <View
                  className={`w-12 h-12 rounded-2xl items-center justify-center ${
                    index === 0
                      ? "bg-brand-purple"
                      : index === 1
                        ? "bg-brand-blue"
                        : "bg-semantic-error"
                  }`}
                >
                  <Ionicons
                    name={
                      index === 0 ? "book" : index === 1 ? "headset" : "happy"
                    }
                    size={24}
                    color="white"
                  />
                </View>
                <View>
                  <Text className="text-body-lg font-poppins-semibold text-neutral-primary">
                    {index === 0
                      ? "Lesson"
                      : index === 1
                        ? "AI Conversation"
                        : "New words"}
                  </Text>
                  <Text className="text-caption text-neutral-secondary">
                    {lesson.title}
                  </Text>
                </View>
              </View>
              <View
                className={`w-6 h-6 rounded-full border-2 items-center justify-center ${
                  index === 0
                    ? "bg-brand-purple border-brand-purple"
                    : "border-neutral-border"
                }`}
              >
                {index === 0 && (
                  <Ionicons name="checkmark" size={14} color="white" />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Next Up / AI Video Call */}
        <View className="bg-[#f2f8ed] rounded-3xl p-5 flex-row items-center justify-between">
          <View className="flex-row items-center gap-4">
            <View className="w-16 h-16 rounded-full overflow-hidden border-4 border-white">
              <Image
                source={{
                  uri: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
                }}
                style={{ width: "100%", height: "100%" }}
              />
            </View>
            <View>
              <Text className="text-caption text-neutral-secondary font-poppins-medium mb-1">
                Próximo
              </Text>
              <Text className="text-body-lg font-poppins-bold text-neutral-primary">
                AI Video
              </Text>
              <Text className="text-caption text-neutral-secondary">
                Praticar a fala
              </Text>
            </View>
          </View>
          <TouchableOpacity className="w-12 h-12 bg-brand-green rounded-2xl items-center justify-center">
            <Ionicons name="videocam" size={24} color="white" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
