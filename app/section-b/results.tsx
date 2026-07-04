import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useSectionB } from "@/context/SectionBContext";
import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";

export default function SectionBResultsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { session, scorePart, finalizeScores, clearSession } = useSectionB();
  const { user, updateUser } = useAuth();
  const [expandedPart, setExpandedPart] = useState<string | null>(
    session?.question.parts[0]?.part ?? null
  );
  const [finalized, setFinalized] = useState(false);
  const [scores, setScores] = useState<Record<string, number>>({});

  useEffect(() => {
    if (!session && !finalized) {
      router.replace("/section-b");
    }
  }, [session, finalized]);

  if (!session) return null;

  const { question, answers } = session;

  const handleScore = (part: string, score: number, maxMarks: number) => {
    const clamped = Math.max(0, Math.min(score, maxMarks));
    setScores((prev) => ({ ...prev, [part]: clamped }));
    scorePart(part, clamped);
  };

  const totalSelfScore = Object.values(scores).reduce((a, b) => a + b, 0);
  const allScored = question.parts.every((p) => scores[p.part] !== undefined);
  const pct = question.totalMarks > 0 ? Math.round((totalSelfScore / question.totalMarks) * 100) : 0;

  const getGradeColor = (p: number) => {
    if (p >= 70) return colors.correct;
    if (p >= 50) return colors.ghanaGold;
    return colors.incorrect;
  };

  const handleFinalize = () => {
    const submission = finalizeScores();
    if (submission && user) {
      const coins = Math.floor((submission.totalSelfScore / submission.totalMarks) * 20);
      updateUser({ coins: user.coins + coins });
    }
    setFinalized(true);
  };

  const handleDone = () => {
    clearSession();
    router.replace("/section-b");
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
      {/* Header */}
      <View style={[styles.header, { backgroundColor: "#1565C0" + "15" }]}>
        <Feather name="clipboard" size={24} color="#1565C0" />
        <View style={styles.headerText}>
          <Text style={[styles.headerTitle, { color: colors.foreground }]}>Model Answers</Text>
          <Text style={[styles.headerSub, { color: colors.mutedForeground }]}>{question.title}</Text>
        </View>
      </View>

      <View style={[styles.infoCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Feather name="info" size={14} color={colors.mutedForeground} />
        <Text style={[styles.infoText, { color: colors.mutedForeground }]}>
          Compare your answer to the model answer below. Honestly award yourself marks using the marking guide. This builds real exam skill.
        </Text>
      </View>

      {/* Parts */}
      {question.parts.map((part, i) => {
        const answer = answers.find((a) => a.part === part.part);
        const isExpanded = expandedPart === part.part;
        const partScore = scores[part.part];
        const scorePct = partScore !== undefined ? Math.round((partScore / part.marks) * 100) : null;

        return (
          <View key={part.part} style={[styles.partBlock, { borderColor: colors.border }]}>
            <TouchableOpacity
              style={[styles.partHeader, { backgroundColor: colors.card }]}
              onPress={() => setExpandedPart(isExpanded ? null : part.part)}
              activeOpacity={0.75}
            >
              <View style={[styles.partBadge, { backgroundColor: "#1565C0" }]}>
                <Text style={styles.partBadgeText}>Part {part.part.toUpperCase()}</Text>
              </View>
              <Text style={[styles.partQuestion, { color: colors.foreground }]} numberOfLines={2}>
                {part.question}
              </Text>
              <View style={styles.partRight}>
                {partScore !== undefined && (
                  <Text style={[styles.partScore, { color: getGradeColor(scorePct!) }]}>
                    {partScore}/{part.marks}
                  </Text>
                )}
                <Feather name={isExpanded ? "chevron-up" : "chevron-down"} size={16} color={colors.mutedForeground} />
              </View>
            </TouchableOpacity>

            {isExpanded && (
              <View style={[styles.partContent, { backgroundColor: colors.background }]}>
                {/* Student's answer */}
                <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>YOUR ANSWER</Text>
                <View style={[styles.answerBox, { backgroundColor: colors.muted, borderColor: colors.border }]}>
                  <Text style={[styles.answerText, { color: answer?.text?.trim() ? colors.foreground : colors.mutedForeground }]}>
                    {answer?.text?.trim() || "(No answer written)"}
                  </Text>
                </View>

                {/* Model answer */}
                <Text style={[styles.sectionLabel, { color: "#1565C0" }]}>MODEL ANSWER</Text>
                <View style={[styles.modelBox, { backgroundColor: "#1565C0" + "10", borderColor: "#1565C0" + "30" }]}>
                  <Text style={[styles.modelText, { color: colors.foreground }]}>{part.modelAnswer}</Text>
                </View>

                {/* Marking points */}
                {part.markingPoints && part.markingPoints.length > 0 && (
                  <>
                    <Text style={[styles.sectionLabel, { color: colors.ghanaGreen }]}>MARKING POINTS</Text>
                    <View style={[styles.markingBox, { backgroundColor: colors.ghanaGreen + "10", borderColor: colors.ghanaGreen + "30" }]}>
                      {part.markingPoints.map((mp, mi) => (
                        <View key={mi} style={styles.markingRow}>
                          <Feather name="check-square" size={14} color={colors.ghanaGreen} />
                          <Text style={[styles.markingText, { color: colors.foreground }]}>
                            {mp.point}
                            {mp.marks ? <Text style={{ color: colors.mutedForeground }}> [{mp.marks}mk]</Text> : null}
                          </Text>
                        </View>
                      ))}
                    </View>
                  </>
                )}

                {/* Self-scoring */}
                {!finalized && (
                  <View style={[styles.scoringBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
                    <Text style={[styles.scoringTitle, { color: colors.foreground }]}>
                      How many marks do you deserve? (max {part.marks})
                    </Text>
                    <View style={styles.scoreButtons}>
                      {Array.from({ length: part.marks + 1 }, (_, j) => j).map((score) => (
                        <TouchableOpacity
                          key={score}
                          style={[
                            styles.scoreBtn,
                            { borderColor: colors.border, backgroundColor: colors.muted },
                            partScore === score && { backgroundColor: getGradeColor(part.marks > 0 ? (score / part.marks) * 100 : 0), borderColor: "transparent" },
                          ]}
                          onPress={() => handleScore(part.part, score, part.marks)}
                          accessibilityLabel={`Score ${score} marks`}
                        >
                          <Text style={[styles.scoreBtnText, { color: partScore === score ? "#fff" : colors.foreground }]}>
                            {score}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>
                )}

                {finalized && partScore !== undefined && (
                  <View style={[styles.finalScore, { backgroundColor: getGradeColor(scorePct!) + "18" }]}>
                    <Text style={[styles.finalScoreText, { color: getGradeColor(scorePct!) }]}>
                      You scored {partScore}/{part.marks} on this part ({scorePct}%)
                    </Text>
                  </View>
                )}
              </View>
            )}
          </View>
        );
      })}

      {/* Summary card */}
      {allScored && !finalized && (
        <View style={[styles.summaryCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.summaryTitle, { color: colors.foreground }]}>Self-Assessment Summary</Text>
          <View style={styles.summaryScore}>
            <Text style={[styles.summaryBig, { color: getGradeColor(pct) }]}>{totalSelfScore}</Text>
            <Text style={[styles.summaryOf, { color: colors.mutedForeground }]}>/ {question.totalMarks} marks</Text>
          </View>
          <View style={[styles.summaryBar, { backgroundColor: colors.muted }]}>
            <View style={[styles.summaryBarFill, { width: `${pct}%`, backgroundColor: getGradeColor(pct) }]} />
          </View>
          <Text style={[styles.summaryPct, { color: getGradeColor(pct) }]}>{pct}%</Text>
          <TouchableOpacity
            style={[styles.finalizeBtn, { backgroundColor: getGradeColor(pct) }]}
            onPress={handleFinalize}
            accessibilityLabel="Finalize self-assessment"
          >
            <Feather name="check-circle" size={18} color="#fff" />
            <Text style={styles.finalizeBtnText}>Finalize Assessment</Text>
          </TouchableOpacity>
        </View>
      )}

      {finalized && (
        <View style={[styles.doneCard, { backgroundColor: colors.ghanaGreen + "15", borderColor: colors.ghanaGreen + "40" }]}>
          <Feather name="award" size={32} color={colors.ghanaGreen} />
          <Text style={[styles.doneTitle, { color: colors.ghanaGreen }]}>Well Done!</Text>
          <Text style={[styles.doneSub, { color: colors.foreground }]}>
            Final score: {totalSelfScore}/{question.totalMarks} ({pct}%)
          </Text>
          <Text style={[styles.doneMsg, { color: colors.mutedForeground }]}>
            Keep practising Section B to build confidence for the real BECE.
          </Text>
          <TouchableOpacity style={[styles.doneBtn, { backgroundColor: colors.ghanaGreen }]} onPress={handleDone}>
            <Text style={styles.doneBtnText}>Try Another Question</Text>
          </TouchableOpacity>
        </View>
      )}

      {!finalized && !allScored && (
        <View style={[styles.pendingNote, { backgroundColor: colors.muted, borderColor: colors.border }]}>
          <Feather name="alert-circle" size={14} color={colors.mutedForeground} />
          <Text style={[styles.pendingText, { color: colors.mutedForeground }]}>
            Score all parts above to finalize your assessment.
          </Text>
        </View>
      )}

      <TouchableOpacity
        style={[styles.backBtn, { borderColor: colors.border }]}
        onPress={handleDone}
      >
        <Text style={[styles.backBtnText, { color: colors.foreground }]}>Back to Section B</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 20 },
  header: { flexDirection: "row", alignItems: "center", gap: 14, padding: 16, borderRadius: 14, marginBottom: 12 },
  headerText: { flex: 1 },
  headerTitle: { fontSize: 18, fontFamily: "Inter_700Bold" },
  headerSub: { fontSize: 12, fontFamily: "Inter_400Regular" },
  infoCard: { flexDirection: "row", gap: 10, padding: 12, borderRadius: 12, borderWidth: 1, marginBottom: 16, alignItems: "flex-start" },
  infoText: { flex: 1, fontSize: 12, fontFamily: "Inter_400Regular", lineHeight: 18 },
  partBlock: { borderRadius: 14, borderWidth: 1, overflow: "hidden", marginBottom: 12 },
  partHeader: { flexDirection: "row", alignItems: "flex-start", gap: 10, padding: 14 },
  partBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, marginTop: 2 },
  partBadgeText: { fontSize: 11, fontFamily: "Inter_700Bold", color: "#fff" },
  partQuestion: { flex: 1, fontSize: 13, fontFamily: "Inter_500Medium", lineHeight: 20 },
  partRight: { flexDirection: "row", alignItems: "center", gap: 6 },
  partScore: { fontSize: 14, fontFamily: "Inter_700Bold" },
  partContent: { padding: 14, gap: 10 },
  sectionLabel: { fontSize: 10, fontFamily: "Inter_700Bold", letterSpacing: 0.8, marginBottom: 2 },
  answerBox: { borderRadius: 10, borderWidth: 1, padding: 12 },
  answerText: { fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 20 },
  modelBox: { borderRadius: 10, borderWidth: 1, padding: 12 },
  modelText: { fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 20 },
  markingBox: { borderRadius: 10, borderWidth: 1, padding: 12, gap: 8 },
  markingRow: { flexDirection: "row", alignItems: "flex-start", gap: 8 },
  markingText: { flex: 1, fontSize: 12, fontFamily: "Inter_400Regular", lineHeight: 18 },
  scoringBox: { borderRadius: 12, borderWidth: 1, padding: 14 },
  scoringTitle: { fontSize: 13, fontFamily: "Inter_600SemiBold", marginBottom: 10 },
  scoreButtons: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  scoreBtn: { width: 44, height: 44, borderRadius: 10, borderWidth: 1, alignItems: "center", justifyContent: "center" },
  scoreBtnText: { fontSize: 15, fontFamily: "Inter_700Bold" },
  finalScore: { padding: 12, borderRadius: 10 },
  finalScoreText: { fontSize: 14, fontFamily: "Inter_600SemiBold", textAlign: "center" },
  summaryCard: { borderRadius: 14, borderWidth: 1, padding: 16, marginBottom: 12, alignItems: "center", gap: 10 },
  summaryTitle: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  summaryScore: { flexDirection: "row", alignItems: "baseline", gap: 4 },
  summaryBig: { fontSize: 48, fontFamily: "Inter_700Bold" },
  summaryOf: { fontSize: 20, fontFamily: "Inter_400Regular" },
  summaryBar: { width: "100%", height: 8, borderRadius: 4, overflow: "hidden" },
  summaryBarFill: { height: "100%", borderRadius: 4 },
  summaryPct: { fontSize: 18, fontFamily: "Inter_700Bold" },
  finalizeBtn: { flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 12, marginTop: 4 },
  finalizeBtnText: { fontSize: 15, fontFamily: "Inter_700Bold", color: "#fff" },
  doneCard: { borderRadius: 14, borderWidth: 1, padding: 20, alignItems: "center", gap: 10, marginBottom: 12 },
  doneTitle: { fontSize: 24, fontFamily: "Inter_700Bold" },
  doneSub: { fontSize: 18, fontFamily: "Inter_600SemiBold" },
  doneMsg: { fontSize: 13, fontFamily: "Inter_400Regular", textAlign: "center" },
  doneBtn: { paddingHorizontal: 24, paddingVertical: 12, borderRadius: 12, marginTop: 4 },
  doneBtnText: { fontSize: 15, fontFamily: "Inter_700Bold", color: "#fff" },
  pendingNote: { flexDirection: "row", alignItems: "center", gap: 8, padding: 12, borderRadius: 12, borderWidth: 1, marginBottom: 12 },
  pendingText: { flex: 1, fontSize: 12, fontFamily: "Inter_400Regular" },
  backBtn: { borderRadius: 12, borderWidth: 1, height: 46, alignItems: "center", justifyContent: "center" },
  backBtnText: { fontSize: 14, fontFamily: "Inter_500Medium" },
});
