import { Feather } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { Tabs } from "expo-router";
import { SymbolView } from "expo-symbols";
import { Platform, StyleSheet, View } from "react-native";

import { useColors } from "@/hooks/useColors";

const TABS = [
  { name: "index", title: "Home", feather: "home" as const, sf: "house" },
  { name: "leaderboard", title: "Ranking", feather: "bar-chart-2" as const, sf: "chart.bar" },
  { name: "analytics", title: "Analytics", feather: "trending-up" as const, sf: "chart.line.uptrend.xyaxis" },
  { name: "achievements", title: "Awards", feather: "award" as const, sf: "trophy" },
  { name: "profile", title: "Profile", feather: "user" as const, sf: "person" },
  { name: "settings", title: "Settings", feather: "settings" as const, sf: "gearshape" },
];

export default function TabLayout() {
  const colors = useColors();
  const isIOS = Platform.OS === "ios";
  const isWeb = Platform.OS === "web";

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.ghanaGreen,
        tabBarInactiveTintColor: colors.mutedForeground,
        headerShown: false,
        tabBarStyle: {
          position: "absolute",
          backgroundColor: isIOS ? "transparent" : colors.background,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          elevation: 0,
          height: isWeb ? 84 : 60,
          paddingBottom: isWeb ? 34 : 8,
        },
        tabBarBackground: () =>
          isIOS ? (
            <BlurView
              intensity={90}
              tint={colors.isDark ? "dark" : "light"}
              style={StyleSheet.absoluteFill}
            />
          ) : (
            <View style={[StyleSheet.absoluteFill, { backgroundColor: colors.background }]} />
          ),
        tabBarLabelStyle: { fontSize: 10, fontFamily: "Inter_500Medium" },
      }}
    >
      {TABS.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ color }) =>
              isIOS ? (
                <SymbolView name={tab.sf as any} tintColor={color} size={22} />
              ) : (
                <Feather name={tab.feather} size={20} color={color} />
              ),
          }}
        />
      ))}
    </Tabs>
  );
}
