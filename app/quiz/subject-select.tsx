import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { SUBJECTS } from "@/constants/questions";
import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";

export default function SubjectSelectScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { user } = useAuth();

  return (
    <ScrollView
      style={[styles.scroll, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.container,
        { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 20), paddingBottom: insets.bottom + 32 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <TouchableOpacity style={styles.back} onPress={() => router.back()}>
        <Feather name="arrow-left" size={22} color={colors.foreground} />
      </TouchableOpacity>
      <Text style={[styles.title, { color: colors.foreground }]}>Choose Subject</Text>
      <Text style={[styles.sub, { color: colors.mutedForeground }]}>Select a subject to quiz yourself on</Text>

      <View style={styles.grid}>
        {SUBJECTS.map((subj) => {
          const stat = user?.subjectStats.find((s) => s.subject === subj.id);
          const accuracy = stat && stat.totalAnswered > 0
            ? Math.round((stat.correct / stat.totalAnswered) * 100)
            : null;

          return (
            <TouchableOpacity
              key={subj.id}
              style={[styles.card, { backgroundColor: colors.card, borderColor: subj.color + "40" }]}
              onPress={() => router.push({ pathname: "/quiz/difficulty-select", params: { subject: subj.id } })}
              activeOpacity={0.75}
            >
              <View style={[styles.iconBox, { backgroundColor: subj.color + "18" }]}>
                <Feather name={subj.icon as any} size={30} color={subj.color} />
              </View>
              <Text style={[styles.cardName, { color: colors.foreground }]}>{subj.name}</Text>
              {accuracy !== null ? (
                <View style={[styles.accuracyBadge, { backgroundColor: subj.color + "18" }]}>
                  <Text style={[styles.accuracyText, { color: subj.color }]}>{accuracy}%</Text>
                </View>
              ) : (
                <View style={[styles.accuracyBadge, { backgroundColor: colors.muted }]}>
                  <Text style={[styles.accuracyText, { color: colors.mutedForeground }]}>New</Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 20 },
  back: { marginBottom: 20 },
  title: { fontSize: 26, fontFamily: "Inter_700Bold", marginBottom: 6 },
  sub: { fontSize: 14, fontFamily: "Inter_400Regular", marginBottom: 28 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  card: {
    width: "47%",
    alignItems: "center",
    padding: 20,
    borderRadius: 16,
    borderWidth: 1.5,
    gap: 12,
  },
  iconBox: { width: 60, height: 60, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  cardName: { fontSize: 13, fontFamily: "Inter_600SemiBold", textAlign: "center" },
  accuracyBadge: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: 10 },
  accuracyText: { fontSize: 12, fontFamily: "Inter_600SemiBold" },
});
