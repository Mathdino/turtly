import { images } from "@/constants/images";
import { languages } from "@/data/languages";
import { useUserStore } from "@/store/useUserStore";
import { LanguageCode } from "@/types/learning";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Animated,
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width, height } = Dimensions.get("window");

export default function LanguageSelectionScreen() {
  const router = useRouter();
  const { setLanguage } = useUserStore();
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageCode | null>(
    null,
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [showTransition, setShowTransition] = useState(false);

  const zoomAnim = React.useRef(new Animated.Value(0)).current;
  const fadeAnim = React.useRef(new Animated.Value(0)).current;

  const filteredLanguages = languages.filter((lang) =>
    lang.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleSelect = (id: string) => {
    setSelectedLanguage(id as LanguageCode);
  };

  const handleConfirm = () => {
    if (selectedLanguage) {
      setLanguage(selectedLanguage);
      setShowTransition(true);

      // Start fade in background
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();

      // Start zoom animation (4 seconds) - from 0 to 1 (which will be 95% width)
      Animated.timing(zoomAnim, {
        toValue: 1,
        duration: 4000,
        useNativeDriver: true,
      }).start(() => {
        router.replace("/(tabs)");
      });
    }
  };

  const selectedLanguageData = languages.find((l) => l.id === selectedLanguage);

  return (
    <View style={{ flex: 1, backgroundColor: "white" }}>
      <SafeAreaView style={styles.safeArea}>
        <View className="flex-1">
          {/* Header */}
          <View className="flex-row items-center px-4 py-4">
            <TouchableOpacity onPress={() => router.back()} className="p-2">
              <Ionicons name="chevron-back" size={24} color="#001328" />
            </TouchableOpacity>
            <View className="flex-1 items-center mr-10">
              <Text className="text--h3">Escolha um idioma</Text>
            </View>
          </View>

          {/* Search Bar */}
          <View className="px-6 mb-6">
            <View className="flex-row items-center bg-neutral-surface rounded-full px-4 py-3 border border-neutral-border">
              <Ionicons name="search-outline" size={20} color="#6B7280" />
              <TextInput
                className="flex-1 ml-2 text-body-md font-poppins"
                placeholder="Procure por um idioma"
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholderTextColor="#6B7280"
              />
            </View>
          </View>

          <ScrollView
            className="flex-1 px-6"
            showsVerticalScrollIndicator={false}
          >
            <Text className="text--h4 mb-4">Popular</Text>

            <View className="gap-3">
              {filteredLanguages.map((lang) => (
                <TouchableOpacity
                  key={lang.id}
                  onPress={() => handleSelect(lang.id)}
                  activeOpacity={0.7}
                  className={`flex-row items-center justify-between p-4 rounded-2xl border ${
                    selectedLanguage === lang.id
                      ? "border-brand-green bg-brand-purple/5"
                      : "border-neutral-border bg-white"
                  }`}
                >
                  <View className="flex-row items-center gap-4">
                    <Image
                      source={{ uri: lang.flag }}
                      style={{ width: 48, height: 36, borderRadius: 8 }}
                      contentFit="cover"
                    />
                    <View>
                      <Text className="text-body-lg font-poppins-semibold text-neutral-primary">
                        {lang.name}
                      </Text>
                      <Text className="text-caption text-neutral-secondary">
                        {/* Random learner count for visual similarity to design */}
                        {Math.floor(Math.random() * 20 + 5)}k Estudantes Online
                      </Text>
                    </View>
                  </View>

                  {selectedLanguage === lang.id ? (
                    <View className="bg-brand-green rounded-full p-1">
                      <Ionicons name="checkmark" size={16} color="white" />
                    </View>
                  ) : (
                    <Ionicons
                      name="chevron-forward"
                      size={20}
                      color="#6B7280"
                    />
                  )}
                </TouchableOpacity>
              ))}
            </View>

            {/* Footer Image */}
            <View className="items-center mt-10 mb-20">
              <Image
                source={images.earth}
                style={{ width: "100%", height: 180 }}
                contentFit="contain"
              />
            </View>
          </ScrollView>

          {/* Confirmation Button */}
          {selectedLanguage && (
            <View className="px-6 py-6 border-t border-neutral-border bg-white">
              <TouchableOpacity
                className="btn--primary w-full"
                onPress={handleConfirm}
                activeOpacity={0.8}
              >
                <Text className="btn__label--primary">CONTINUE</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </SafeAreaView>

      {/* Full Screen Transition */}
      {showTransition && selectedLanguageData && (
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            {
              backgroundColor: "white", // Changed to white for a cleaner look during growth
              opacity: fadeAnim,
              zIndex: 1000,
              justifyContent: "center",
              alignItems: "center",
            },
          ]}
        >
          <Animated.View
            style={{
              width: width * 0.95,
              aspectRatio: 4 / 3, // Standard flag aspect ratio
              transform: [{ scale: zoomAnim }],
              borderRadius: 20,
              overflow: "hidden",
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 10 },
              shadowOpacity: 0.3,
              shadowRadius: 20,
              elevation: 10,
            }}
          >
            <Image
              source={{ uri: selectedLanguageData.flag }}
              style={{ width: "100%", height: "100%" }}
              contentFit="cover"
            />
          </Animated.View>

          <Animated.View
            className="absolute"
            style={{
              bottom: 100,
              opacity: zoomAnim, // Text fades in as flag grows
              transform: [{ translateY: Animated.multiply(zoomAnim, -20) }],
            }}
          >
            <Text className="text-neutral-primary text--h1 text-center px-10">
              Vamos aprender {selectedLanguageData.name}!
            </Text>
          </Animated.View>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "white",
  },
});
