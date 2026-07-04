import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect } from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useMockExam } from "@/context/MockExamContext";
import { SUBJECTS } from "@/constants/questions";
import { useColors } from "@/hooks/useColors";

export default function MockExamResultsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { result, clearExam } = useMockExam();

  useEffect(() => {
    if (!result) {
      router.replace("/mock-exam");
    }
  }, [result]);

  if (!result) return null;

  const subj = SUBJECTS.find((s) => s.id === result.config.subject);
  const gradeColor = result.overallPercent >= 60 ? colors.correct : result.overallPercent >= 40 ? colors.ghanaGold : colors.incorrect;

  const handleRetry = () => {
    clearExam();
    router.replace("/mock-exam");
  };

  const handleHome = () => {
    clearExam();
    router.replace("/(tabs)");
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
      {/* Grade Card */}
      <View style={[styles.gradeCard, { backgroundColor: gradeColor }]}>
        <View style={styles.gradeTop}>
          <Feather name="clipboard" size={28} color="rgba(255,255,255,0.9)" />
          <Text style={styles.gradeCardTitle}>Mock Exam Complete</Text>
        </View>
        <Text style={styles.gradeBig}>{result.overallPercent}%</Text>
        <Text style={styles.gradeText}>{result.grade}</Text>
        <Text style={styles.gradeSubject}>
          {subj?.name ?? result.config.subject} · {result.durationTaken} min taken
        </Text>
      </View>

      {/* Score breakdown */}
      <View style={[styles.breakdownCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.breakdownTitle, { color: colors.foreground }]}>Score Breakdown</Text>

        {/* Section A */}
        <View style={styles.breakdownRow}>
          <View style={[styles.sectionBadge, { backgroundColor: colors.ghanaGreen + "18" }]}>
            <Text style={[styles.sectionBadgeText, { color: colors.ghanaGreen }]}>A</Text>
          </View>
          <View style={styles.breakdownInfo}>
            <Text style={[styles.breakdownLabel, { color: colors.foreground }]}>Section A — Multiple Choice</Text>
            <View style={[styles.miniBar, { backgroundColor: colors.muted }]}>
              <View style={[styles.miniBarFill, { width: `${result.sectionAPercent}%`, backgroundColor: colors.ghanaGreen }]} />
            </View>
          </View>
          <Text style={[styles.breakdownScore, { color: colors.ghanaGreen }]}>
            {result.sectionAScore}/{result.sectionATotal}
          </Text>
        </View>

        {/* Section B */}
        {result.sectionBTotal > 0 && (
          <View style={styles.breakdownRow}>
            <View style={[styles.sectionBadge, { backgroundColor: "#1565C0" + "18" }]}>
              <Text style={[styles.sectionBadgeText, { color: "#1565C0" }]}>B</Text>
            </View>
            <View style={styles.breakdownInfo}>
              <Text style={[styles.breakdownLabel, { color: colors.foreground }]}>Section B — Written (Self-Scored)</Text>
              <View style={[styles.miniBar, { backgroundColor: colors.muted }]}>
                <View style={[styles.miniBarFill, { width: `${result.sectionBPercent}%`, backgroundColor: "#1565C0" }]} />
              </View>
            </View>
            <Text style={[styles.breakdownScore, { color: "#1565C0" }]}>
              {result.sectionBScore}/{result.sectionBTotal}
            </Text>
          </View>
        )}

        <View style={[styles.divider, { backgroundColor: colors.border }]} />
        <View style={styles.totalRow}>
          <Text style={[styles.totalLabel, { color: colors.foreground }]}>Overall</Text>
          <Text style={[styles.totalScore, { color: gradeColor }]}>
            {result.sectionAScore + result.sectionBScore}/{result.sectionATotal + result.sectionBTotal} ({result.overallPercent}%)
          </Text>
        </View>
      </View>

      {/* Section A Review */}
      <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Section A Review</Text>
      {result.sectionAQuestions.map((q, i) => {
        const answer = result.answersA.find((a) => a.questionIndex === i);
        const isCorrect = answer?.correct ?? false;
        const selected = answer?.selectedIndex ?? -1;
        return (
          <View
            key={i}
            style={[
              styles.reviewCard,
              { backgroundColor: colors.card, borderColor: isCorrect ? colors.correct + "40" : colors.incorrect + "40" },
              { borderLeftWidth: 3, borderLeftColor: isCorrect ? colors.correct : colors.incorrect },
            ]}
          >
            <View style={styles.reviewHeader}>
              <Text style={[styles.reviewNum, { color: colors.mutedForeground }]}>Q{i + 1}</Text>
              <Feather
                name={isCorrect ? "check-circle" : "x-circle"}
                size={16}
                color={isCorrect ? colors.correct : colors.incorrect}
              />
            </View>
            <Text style={[styles.reviewQuestion, { color: colors.foreground }]} numberOfLines={3}>{q.question}</Text>
            {!isCorrect && selected >= 0 && (
              <Text style={[styles.reviewAnswer, { color: colors.incorrect }]}>
                Your answer: {q.options[selected]}
              </Text>
            )}
            <Text style={[styles.reviewCorrect, { color: colors.correct }]}>
              Correct: {q.options[q.correctIndex]}
            </Text>
            <Text style={[styles.reviewExplanation, { color: colors.mutedForeground }]} numberOfLines={3}>
              {q.explanation}
            </Text>
          </View>
        );
      })}

      {/* Section B Review */}
      {result.sectionBQuestions.length > 0 && (
        <>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Section B Review</Text>
          {result.sectionBQuestions.map((bq, qi) => {
            const bAnswer = result.answersB.find((ab) => ab.questionId === bq.id);
            return (
              <View key={bq.id} style={[styles.reviewCard, { backgroundColor: colors.card, borderColor: colors.border, borderLeftWidth: 3, borderLeftColor: "#1565C0" }]}>
                <Text style={[styles.reviewNum, { color: "#1565C0" }]}>Essay Q{qi + 1}: {bq.title}</Text>
                <Text style={[styles.reviewQuestion, { color: colors.foreground }]} numberOfLines={2}>{bq.instructions}</Text>
                <View style={styles.bScoreRow}>
                  <Text style={[styles.bScoreLabel, { color: colors.mutedForeground }]}>Self-score:</Text>
                  <Text style={[styles.bScore, { color: "#1565C0" }]}>
                    {bAnswer?.selfTotal ?? 0}/{bAnswer?.maxMarks ?? bq.totalMarks}
                  </Text>
                </View>
              </View>
            );
          })}
        </>
      )}

      {/* Advice */}
      <View style={[styles.adviceCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Feather name="trending-up" size={20} color={colors.ghanaGreen} />
        <View style={styles.adviceText}>
          <Text style={[styles.adviceTitle, { color: colors.foreground }]}>How to Improve</Text>
          <Text style={[styles.adviceSub, { color: colors.mutedForeground }]}>
            {result.overallPercent >= 70
              ? "Excellent work! Focus on Section B practice and aim for even higher marks."
              : result.overallPercent >= 50
              ? "Good effort. Review incorrect Section A answers and practice more Section B writing."
              : "Keep practising! Read the study notes, then try again. Regular practice makes perfect."}
          </Text>
        </View>
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.retryBtn, { backgroundColor: colors.ghanaGreen }]}
          onPress={handleRetry}
          accessibilityLabel="Try another mock exam"
        >
          <Feather name="refresh-cw" size={16} color="#fff" />
          <Text style={styles.retryBtnText}>Try Another Exam</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.homeBtn, { borderColor: colors.border }]}
          onPress={handleHome}
          accessibilityLabel="Return to home screen"
        >
          <Feather name="home" size={16} color={colors.foreground} />
          <Text style={[styles.homeBtnText, { color: colors.foreground }]}>Home</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 20 },
  gradeCard: { borderRadius: 20, padding: 24, marginBottom: 16, alignItems: "center" },
  gradeTop: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 12 },
  gradeCardTitle: { fontSize: 16, fontFamily: "Inter_600SemiBold", color: "rgba(255,255,255,0.9)" },
  gradeBig: { fontSize: 64, fontFamily: "Inter_700Bold", color: "#fff" },
  gradeText: { fontSize: 20, fontFamily: "Inter_600SemiBold", color: "#fff", marginBottom: 4 },
  gradeSubject: { fontSize: 13, fontFamily: "Inter_400Regular", color: "rgba(255,255,255,0.75)" },
  breakdownCard: { borderRadius: 14, borderWidth: 1, padding: 16, marginBottom: 20, gap: 14 },
  breakdownTitle: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  breakdownRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  sectionBadge: { width: 32, height: 32, borderRadius: 8, alignItems: "center", justifyContent: "center" },
  sectionBadgeText: { fontSize: 14, fontFamily: "Inter_700Bold" },
  breakdownInfo: { flex: 1, gap: 6 },
  breakdownLabel: { fontSize: 12, fontFamily: "Inter_500Medium" },
  miniBar: { height: 6, borderRadius: 3, overflow: "hidden" },
  miniBarFill: { height: "100%", borderRadius: 3 },
  breakdownScore: { fontSize: 15, fontFamily: "Inter_700Bold" },
  divider: { height: 1 },
  totalRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  totalLabel: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  totalScore: { fontSize: 16, fontFamily: "Inter_700Bold" },
  sectionTitle: { fontSize: 16, fontFamily: "Inter_600SemiBold", marginBottom: 10 },
  reviewCard: { borderRadius: 12, borderWidth: 1, padding: 14, marginBottom: 8, gap: 6 },
  reviewHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  reviewNum: { fontSize: 12, fontFamily: "Inter_700Bold" },
  reviewQuestion: { fontSize: 13, fontFamily: "Inter_500Medium", lineHeight: 20 },
  reviewAnswer: { fontSize: 12, fontFamily: "Inter_400Regular" },
  reviewCorrect: { fontSize: 12, fontFamily: "Inter_600SemiBold" },
  reviewExplanation: { fontSize: 12, fontFamily: "Inter_400Regular", lineHeight: 18 },
  bScoreRow: { flexDirection: "row", gap: 8, alignItems: "center" },
  bScoreLabel: { fontSize: 12, fontFamily: "Inter_400Regular" },
  bScore: { fontSize: 14, fontFamily: "Inter_700Bold" },
  adviceCard: { flexDirection: "row", gap: 12, padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 20, alignItems: "flex-start" },
  adviceText: { flex: 1 },
  adviceTitle: { fontSize: 14, fontFamily: "Inter_600SemiBold", marginBottom: 4 },
  adviceSub: { fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 19 },
  actions: { gap: 12 },
  retryBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, height: 52, borderRadius: 14 },
  retryBtnText: { fontSize: 16, fontFamily: "Inter_700Bold", color: "#fff" },
  homeBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, height: 48, borderRadius: 14, borderWidth: 1 },
  homeBtnText: { fontSize: 15, fontFamily: "Inter_500Medium" },
});
