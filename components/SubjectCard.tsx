import { Feather } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { Subject, SUBJECTS } from "@/constants/questions";
import { useColors } from "@/hooks/useColors";

interface Props {
  subject: Subject;
  onPress: () => void;
  totalAnswered?: number;
  correct?: number;
  disabled?: boolean;
}

export function SubjectCard({ subject, onPress, totalAnswered = 0, correct = 0, disabled }: Props) {
  const colors = useColors();
  const info = SUBJECTS.find((s) => s.id === subject)!;
  const accuracy = totalAnswered > 0 ? Math.round((correct / totalAnswered) * 100) : null;

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border, opacity: disabled ? 0.5 : 1 }]}
      onPress={onPress}
      activeOpacity={0.7}
      disabled={disabled}
    >
      <View style={[styles.iconBox, { backgroundColor: info.color + "22" }]}>
        <Feather name={info.icon as any} size={26} color={info.color} />
      </View>
      <View style={styles.info}>
        <Text style={[styles.name, { color: colors.foreground }]}>{info.name}</Text>
        {totalAnswered > 0 ? (
          <Text style={[styles.sub, { color: colors.mutedForeground }]}>
            {totalAnswered} answered · {accuracy}% accuracy
          </Text>
        ) : (
          <Text style={[styles.sub, { color: colors.mutedForeground }]}>Tap to start</Text>
        )}
      </View>
      <View style={[styles.arrow, { backgroundColor: info.color + "15" }]}>
        <Feather name="chevron-right" size={18} color={info.color} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    marginBottom: 10,
    gap: 12,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  info: { flex: 1 },
  name: { fontSize: 15, fontFamily: "Inter_600SemiBold", marginBottom: 2 },
  sub: { fontSize: 12, fontFamily: "Inter_400Regular" },
  arrow: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
});
