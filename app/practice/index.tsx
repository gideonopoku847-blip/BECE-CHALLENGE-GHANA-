import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Difficulty, Subject, SUBJECTS, getQuestionsBySubjectAndDifficulty } from "@/constants/questions";
import { useQuiz } from "@/context/QuizContext";
import { useColors } from "@/hooks/useColors";

const DIFFICULTIES: { id: Difficulty; label: string; color: string }[] = [
  { id: "easy", label: "Easy", color: "#006B3F" },
  { id: "medium", label: "Medium", color: "#E65100" },
  { id: "hard", label: "Hard", color: "#CE1126" },
];

export default function PracticeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { startQuiz } = useQuiz();

  const handleStart = (subject: Subject, difficulty: Difficulty) => {
    const qs = getQuestionsBySubjectAndDifficulty(subject, difficulty, 10);
    startQuiz({ subject, difficulty, questions: qs, isPractice: true });
    router.push("/quiz/play");
  };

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

      <View style={[styles.header, { backgroundColor: "#1565C0" + "18" }]}>
        <Feather name="book-open" size={28} color="#1565C0" />
        <View>
          <Text style={[styles.headerTitle, { color: colors.foreground }]}>Practice Mode</Text>
          <Text style={[styles.headerSub, { color: colors.mutedForeground }]}>No timer. Learn at your own pace.</Text>
        </View>
      </View>

      {SUBJECTS.map((subj) => (
        <View key={subj.id} style={[styles.subjectBlock, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.subjectHeader}>
            <View style={[styles.subjectIcon, { backgroundColor: subj.color + "18" }]}>
              <Feather name={subj.icon as any} size={20} color={subj.color} />
            </View>
            <Text style={[styles.subjectName, { color: colors.foreground }]}>{subj.name}</Text>
          </View>
          <View style={styles.diffRow}>
            {DIFFICULTIES.map((diff) => (
              <TouchableOpacity
                key={diff.id}
                style={[styles.diffBtn, { backgroundColor: diff.color + "18", borderColor: diff.color + "40" }]}
                onPress={() => handleStart(subj.id, diff.id)}
                activeOpacity={0.75}
              >
                <Text style={[styles.diffText, { color: diff.color }]}>{diff.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 20 },
  back: { marginBottom: 16 },
  header: { flexDirection: "row", alignItems: "center", gap: 14, padding: 16, borderRadius: 14, marginBottom: 24 },
  headerTitle: { fontSize: 18, fontFamily: "Inter_700Bold" },
  headerSub: { fontSize: 13, fontFamily: "Inter_400Regular" },
  subjectBlock: { borderRadius: 14, borderWidth: 1, padding: 16, marginBottom: 12, gap: 12 },
  subjectHeader: { flexDirection: "row", alignItems: "center", gap: 10 },
  subjectIcon: { width: 38, height: 38, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  subjectName: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  diffRow: { flexDirection: "row", gap: 8 },
  diffBtn: { flex: 1, alignItems: "center", paddingVertical: 8, borderRadius: 10, borderWidth: 1 },
  diffText: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
});
