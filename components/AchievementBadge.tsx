import { Feather } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { Achievement } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";

interface Props {
  achievement: Achievement;
  large?: boolean;
}

export function AchievementBadge({ achievement, large }: Props) {
  const colors = useColors();
  const size = large ? 64 : 48;
  const iconSize = large ? 28 : 22;

  const badgeColors: Record<string, string> = {
    bronze_scholar: "#CD7F32",
    silver_scholar: "#C0C0C0",
    gold_scholar: "#FFD700",
    bece_champion: "#CE1126",
    first_perfect: "#006B3F",
    streak_3: "#FF6B35",
    streak_7: "#FF6B35",
    high_scorer: "#1565C0",
  };

  const color = badgeColors[achievement.id] ?? colors.primary;

  return (
    <View style={[styles.wrapper, large && styles.wrapperLarge]}>
      <View
        style={[
          styles.badge,
          { width: size, height: size, borderRadius: size / 2, borderColor: color },
          achievement.earned ? { backgroundColor: color + "22" } : { backgroundColor: colors.muted },
        ]}
      >
        <Feather
          name={achievement.icon as any}
          size={iconSize}
          color={achievement.earned ? color : colors.mutedForeground}
        />
      </View>
      {!achievement.earned && (
        <View style={styles.lockBadge}>
          <Feather name="lock" size={10} color="#fff" />
        </View>
      )}
      {large && (
        <View style={styles.labelBox}>
          <Text style={[styles.title, { color: achievement.earned ? colors.foreground : colors.mutedForeground }]}>
            {achievement.title}
          </Text>
          <Text style={[styles.desc, { color: colors.mutedForeground }]}>{achievement.description}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { alignItems: "center", gap: 6, position: "relative" },
  wrapperLarge: { flexDirection: "row", gap: 12 },
  badge: { alignItems: "center", justifyContent: "center", borderWidth: 2 },
  lockBadge: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#888",
    alignItems: "center",
    justifyContent: "center",
  },
  labelBox: { flex: 1 },
  title: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  desc: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 2 },
});
