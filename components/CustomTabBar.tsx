import { Ionicons } from "@expo/vector-icons";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  Dimensions,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");
const TAB_BAR_HEIGHT = 80;

export const CustomTabBar = ({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) => {
  const totalTabs = state.routes.length;
  const tabWidth = width / totalTabs;

  // Animation value for the circular indicator
  const translateX = useRef(new Animated.Value(state.index * tabWidth)).current;

  useEffect(() => {
    Animated.spring(translateX, {
      toValue: state.index * tabWidth,
      useNativeDriver: true,
      bounciness: 10,
    }).start();
  }, [state.index, tabWidth]);

  return (
    <View
      className="bg-white flex-row border-t border-neutral-border items-center"
      style={{ height: TAB_BAR_HEIGHT }}
    >
      {/* Active Indicator Circle */}
      <Animated.View
        style={{
          position: "absolute",
          width: tabWidth,
          height: TAB_BAR_HEIGHT,
          transform: [{ translateX }],
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <View
          className="bg-brand-green rounded-2xl"
          style={{ width: tabWidth * 0.8, height: 65, marginBottom: 15 }}
        />
      </Animated.View>

      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
              ? options.title
              : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        const getIcon = (name: string, focused: boolean) => {
          let iconName: keyof typeof Ionicons.glyphMap = "home-outline";
          if (name === "index") iconName = focused ? "home" : "home-outline";
          else if (name === "learn")
            iconName = focused ? "book" : "book-outline";
          else if (name === "ai-teacher")
            iconName = focused ? "happy" : "happy-outline";
          else if (name === "chat")
            iconName = focused ? "chatbubble" : "chatbubble-outline";
          else if (name === "profile")
            iconName = focused ? "person" : "person-outline";

          return (
            <Ionicons
              name={iconName}
              size={24}
              color={focused ? "white" : "#6B7280"}
            />
          );
        };

        return (
          <TouchableOpacity
            key={route.key}
            onPress={onPress}
            style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
            activeOpacity={0.8}
          >
            <View
              className="items-center justify-center"
              style={{ height: 65, marginBottom: 20 }}
            >
              {getIcon(route.name, isFocused)}
              <Text
                className="text-caption mt-1"
                style={{ color: isFocused ? "white" : "#6B7280" }}
              >
                {label.toString()}
              </Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};
