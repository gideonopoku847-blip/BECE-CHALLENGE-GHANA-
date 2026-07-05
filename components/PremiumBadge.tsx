import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useColors } from "@/hooks/useColors";

interface PremiumBadgeProps {
  style?: object;
  compact?: boolean;
}

export function PremiumBadge({ style, compact }: PremiumBadgeProps) {
  const colors = useColors();
  if (compact) {
    return (
      <View style={[styles.compactBadge, { backgroundColor: colors.ghanaGold + "20", borderColor: colors.ghanaGold + "50" }, style]}>
        <Feather name="star" size={10} color={colors.ghanaGold} />
        <Text style={[styles.compactText, { color: colors.ghanaGold }]}>PREMIUM</Text>
      </View>
    );
  }
  return (
    <TouchableOpacity
      style={[styles.badge, { backgroundColor: colors.ghanaGold + "15", borderColor: colors.ghanaGold + "40" }, style]}
      onPress={() => router.push("/subscription")}
      activeOpacity={0.8}
    >
      <Feather name="star" size={14} color={colors.ghanaGold} />
      <Text style={[styles.text, { color: colors.ghanaGold }]}>Go Premium</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  badge: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20, borderWidth: 1 },
  text: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  compactBadge: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 6, paddingVertical: 3, borderRadius: 8, borderWidth: 1 },
  compactText: { fontSize: 9, fontFamily: "Inter_700Bold" },
});
