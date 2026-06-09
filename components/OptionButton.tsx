import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { useColors } from "@/hooks/useColors";

interface Props {
  label: string;
  index: number;
  selected: boolean;
  revealed: boolean;
  correct: boolean;
  onPress: () => void;
  disabled: boolean;
}

const LETTERS = ["A", "B", "C", "D"];

export function OptionButton({ label, index, selected, revealed, correct, onPress, disabled }: Props) {
  const colors = useColors();

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  let bgColor = colors.card;
  let borderColor = colors.border;
  let textColor = colors.foreground;
  let letterBg = colors.muted;
  let letterColor = colors.mutedForeground;
  let icon: "check-circle" | "x-circle" | null = null;

  if (revealed) {
    if (correct) {
      bgColor = colors.correct + "20";
      borderColor = colors.correct;
      textColor = colors.correct;
      letterBg = colors.correct;
      letterColor = "#fff";
      icon = "check-circle";
    } else if (selected && !correct) {
      bgColor = colors.incorrect + "20";
      borderColor = colors.incorrect;
      textColor = colors.incorrect;
      letterBg = colors.incorrect;
      letterColor = "#fff";
      icon = "x-circle";
    }
  } else if (selected) {
    bgColor = colors.primary + "18";
    borderColor = colors.primary;
    textColor = colors.primary;
    letterBg = colors.primary;
    letterColor = "#fff";
  }

  return (
    <TouchableOpacity
      style={[styles.btn, { backgroundColor: bgColor, borderColor }]}
      onPress={handlePress}
      disabled={disabled}
      activeOpacity={0.75}
    >
      <View style={[styles.letter, { backgroundColor: letterBg }]}>
        <Text style={[styles.letterText, { color: letterColor }]}>{LETTERS[index]}</Text>
      </View>
      <Text style={[styles.label, { color: textColor }]} numberOfLines={3}>{label}</Text>
      {icon && <Feather name={icon} size={20} color={textColor} style={styles.icon} />}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    borderWidth: 1.5,
    padding: 14,
    marginBottom: 10,
    gap: 12,
  },
  letter: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  letterText: { fontSize: 14, fontFamily: "Inter_700Bold" },
  label: { flex: 1, fontSize: 14, fontFamily: "Inter_500Medium", lineHeight: 20 },
  icon: { flexShrink: 0 },
});
