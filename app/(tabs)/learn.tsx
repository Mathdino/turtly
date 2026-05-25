import { View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LearnScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <View className="flex-1 justify-center items-center">
        <Text className="text--h2">Learn Screen</Text>
        <Text className="text--body-md text-neutral-secondary">Placeholder</Text>
      </View>
    </SafeAreaView>
  );
}
