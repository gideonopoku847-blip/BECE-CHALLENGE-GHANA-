import { Feather } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Difficulty, Subject, SUBJECTS, getQuestionsBySubjectAndDifficulty } from "@/constants/questions";
import { useQuiz } from "@/context/QuizContext";
import { useColors } from "@/hooks/useColors";

const DIFFICULTIES: { id: Difficulty; label: string; description: string; icon: string; color: string; questions: number; time: number }[] = [
  { id: "easy", label: "Easy", description: "Basic concepts and straightforward questions", icon: "smile", color: "#006B3F", questions: 10, time: 30 },
  { id: "medium", label: "Medium", description: "Standard BECE level questions", icon: "target", color: "#E65100", questions: 10, time: 25 },
  { id: "hard", label: "Hard", description: "Challenging questions for top students", icon: "zap", color: "#CE1126", questions: 10, time: 20 },
];

export default function DifficultySelectScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { subject } = useLocalSearchParams<{ subject: string }>();
  const { startQuiz } = useQuiz();

  const subjectInfo = SUBJECTS.find((s) => s.id === subject);

  const handleSelect = (difficulty: Difficulty) => {
    const qs = getQuestionsBySubjectAndDifficulty(subject as Subject, difficulty, 10);
    startQuiz({ subject: subject as Subject, difficulty, questions: qs });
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

      {subjectInfo && (
        <View style={[styles.subjectBadge, { backgroundColor: subjectInfo.color + "18" }]}>
          <Feather name={subjectInfo.icon as any} size={18} color={subjectInfo.color} />
          <Text style={[styles.subjectBadgeText, { color: subjectInfo.color }]}>{subjectInfo.name}</Text>
        </View>
      )}

      <Text style={[styles.title, { color: colors.foreground }]}>Choose Difficulty</Text>
      <Text style={[styles.sub, { color: colors.mutedForeground }]}>Select how challenging you want the quiz</Text>

      <View style={styles.cards}>
        {DIFFICULTIES.map((diff) => (
          <TouchableOpacity
            key={diff.id}
            style={[styles.card, { backgroundColor: colors.card, borderColor: diff.color + "50" }]}
            onPress={() => handleSelect(diff.id)}
            activeOpacity={0.75}
          >
            <View style={styles.cardHeader}>
              <View style={[styles.iconBox, { backgroundColor: diff.color + "18" }]}>
                <Feather name={diff.icon as any} size={24} color={diff.color} />
              </View>
              <View style={styles.cardInfo}>
                <Text style={[styles.cardLabel, { color: colors.foreground }]}>{diff.label}</Text>
                <Text style={[styles.cardDesc, { color: colors.mutedForeground }]}>{diff.description}</Text>
              </View>
              <Feather name="chevron-right" size={18} color={diff.color} />
            </View>
            <View style={styles.metaRow}>
              <View style={[styles.metaBadge, { backgroundColor: diff.color + "15" }]}>
                <Feather name="help-circle" size={12} color={diff.color} />
                <Text style={[styles.metaText, { color: diff.color }]}>{diff.questions} questions</Text>
              </View>
              <View style={[styles.metaBadge, { backgroundColor: diff.color + "15" }]}>
                <Feather name="clock" size={12} color={diff.color} />
                <Text style={[styles.metaText, { color: diff.color }]}>{diff.time}s per question</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 20 },
  back: { marginBottom: 20 },
  subjectBadge: { flexDirection: "row", alignItems: "center", gap: 6, alignSelf: "flex-start", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, marginBottom: 16 },
  subjectBadgeText: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  title: { fontSize: 26, fontFamily: "Inter_700Bold", marginBottom: 6 },
  sub: { fontSize: 14, fontFamily: "Inter_400Regular", marginBottom: 28 },
  cards: { gap: 12 },
  card: { borderRadius: 16, borderWidth: 1.5, padding: 16, gap: 12 },
  cardHeader: { flexDirection: "row", alignItems: "center", gap: 12 },
  iconBox: { width: 48, height: 48, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  cardInfo: { flex: 1 },
  cardLabel: { fontSize: 17, fontFamily: "Inter_700Bold", marginBottom: 2 },
  cardDesc: { fontSize: 12, fontFamily: "Inter_400Regular" },
  metaRow: { flexDirection: "row", gap: 8 },
  metaBadge: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20 },
  metaText: { fontSize: 12, fontFamily: "Inter_500Medium" },
});
