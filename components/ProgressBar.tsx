import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";

interface Props {
  current: number;
  total: number;
  color?: string;
  showLabel?: boolean;
}

export function ProgressBar({ current, total, color, showLabel = true }: Props) {
  const colors = useColors();
  const pct = total > 0 ? Math.min(current / total, 1) : 0;
  const barColor = color ?? colors.primary;

  return (
    <View style={styles.container}>
      <View style={[styles.track, { backgroundColor: colors.border }]}>
        <View style={[styles.fill, { width: `${pct * 100}%`, backgroundColor: barColor }]} />
      </View>
      {showLabel && (
        <Text style={[styles.label, { color: colors.mutedForeground }]}>{current}/{total}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: "row", alignItems: "center", gap: 8 },
  track: { flex: 1, height: 6, borderRadius: 3, overflow: "hidden" },
  fill: { height: "100%", borderRadius: 3 },
  label: { fontSize: 12, fontFamily: "Inter_500Medium", width: 40, textAlign: "right" },
});
