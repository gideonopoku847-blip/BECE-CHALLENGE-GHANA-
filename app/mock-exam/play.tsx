import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { OptionButton } from "@/components/OptionButton";
import { useMockExam } from "@/context/MockExamContext";
import { useColors } from "@/hooks/useColors";

export default function MockExamPlayScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { session, answerSectionA, nextSectionA, moveToSectionB, updateSectionBAnswer, scoreSectionBPart, finishExam, clearExam } = useMockExam();
  const [selectedA, setSelectedA] = useState<number | null>(null);
  const [revealedA, setRevealedA] = useState(false);
  const [activeBQuestion, setActiveBQuestion] = useState(0);
  const [activeBPart, setActiveBPart] = useState(0);
  const [showModelAnswer, setShowModelAnswer] = useState<Record<string, boolean>>({});
  const navigating = useRef(false);

  useEffect(() => {
    if (!session && !navigating.current) {
      navigating.current = true;
      router.replace("/mock-exam");
    }
  }, [session]);

  useEffect(() => {
    if (!session) return;
    if (session.currentSection === "complete") {
      navigating.current = true;
      router.replace("/mock-exam/results");
    }
  }, [session?.currentSection]);

  useEffect(() => {
    if (!session) return;
    setSelectedA(null);
    setRevealedA(false);
  }, [session?.currentIndexA]);

  if (!session) return null;

  const timeRemaining = session.timeRemainingSeconds;
  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;
  const timeStr = `${minutes}:${seconds.toString().padStart(2, "0")}`;
  const timeWarning = timeRemaining < 300;

  const handleQuit = () => {
    Alert.alert("End Exam", "Are you sure you want to end the exam early?", [
      { text: "Continue Exam", style: "cancel" },
      { text: "End Exam", style: "destructive", onPress: () => { finishExam(); navigating.current = true; router.replace("/mock-exam/results"); } },
    ]);
  };

  // ---- Section A ----
  if (session.currentSection === "A") {
    const question = session.sectionAQuestions[session.currentIndexA];
    const isLast = session.currentIndexA === session.sectionAQuestions.length - 1;
    const answeredCount = session.answersA.length;

    const handleSelect = (idx: number) => {
      if (revealedA) return;
      setSelectedA(idx);
      setRevealedA(true);
      answerSectionA(idx);
      if (idx === question.correctIndex) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } else {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      }
    };

    const handleNext = () => {
      if (isLast) {
        moveToSectionB();
      } else {
        nextSectionA();
      }
    };

    return (
      <View style={[styles.flex, { backgroundColor: colors.background }]}>
        <View style={[styles.header, { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 12), borderBottomColor: colors.border }]}>
          <TouchableOpacity onPress={handleQuit} style={styles.iconBtn}>
            <Feather name="x" size={22} color={colors.foreground} />
          </TouchableOpacity>
          <View style={styles.headerCenter}>
            <View style={[styles.sectionBadge, { backgroundColor: colors.ghanaGreen + "20" }]}>
              <Text style={[styles.sectionBadgeText, { color: colors.ghanaGreen }]}>Section A</Text>
            </View>
            <Text style={[styles.headerProgress, { color: colors.mutedForeground }]}>
              Q{session.currentIndexA + 1} of {session.sectionAQuestions.length}
            </Text>
          </View>
          <View style={[styles.timerBox, { backgroundColor: timeWarning ? colors.ghanaRed + "20" : colors.muted }]}>
            <Feather name="clock" size={12} color={timeWarning ? colors.ghanaRed : colors.mutedForeground} />
            <Text style={[styles.timerText, { color: timeWarning ? colors.ghanaRed : colors.foreground }]}>{timeStr}</Text>
          </View>
        </View>

        <ScrollView
          style={styles.scrollArea}
          contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]}
          showsVerticalScrollIndicator={false}
        >
          <View style={[styles.progressBar, { backgroundColor: colors.muted }]}>
            <View style={[styles.progressFill, { width: `${((session.currentIndexA) / session.sectionAQuestions.length) * 100}%`, backgroundColor: colors.ghanaGreen }]} />
          </View>

          <View style={[styles.questionCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.questionNumber, { color: colors.mutedForeground }]}>Question {session.currentIndexA + 1}</Text>
            <Text style={[styles.questionText, { color: colors.foreground }]}>{question.question}</Text>
          </View>

          <View style={styles.options}>
            {question.options.map((opt, idx) => (
              <OptionButton
                key={idx}
                label={opt}
                index={idx}
                selected={selectedA === idx}
                revealed={revealedA}
                correct={idx === question.correctIndex}
                onPress={() => handleSelect(idx)}
                disabled={revealedA}
              />
            ))}
          </View>

          {revealedA && (
            <View style={[styles.explanationCard, {
              backgroundColor: selectedA === question.correctIndex ? colors.correct + "15" : colors.incorrect + "15",
              borderColor: selectedA === question.correctIndex ? colors.correct + "40" : colors.incorrect + "40",
            }]}>
              <Feather
                name={selectedA === question.correctIndex ? "check-circle" : "x-circle"}
                size={16}
                color={selectedA === question.correctIndex ? colors.correct : colors.incorrect}
              />
              <Text style={[styles.explanationText, { color: colors.foreground }]}>{question.explanation}</Text>
            </View>
          )}

          {revealedA && (
            <TouchableOpacity
              style={[styles.nextBtn, { backgroundColor: colors.ghanaGreen }]}
              onPress={handleNext}
              accessibilityLabel={isLast ? "Move to Section B" : "Next question"}
            >
              <Text style={styles.nextBtnText}>{isLast ? "Move to Section B →" : "Next Question →"}</Text>
            </TouchableOpacity>
          )}

          <View style={[styles.statusBar, { borderColor: colors.border }]}>
            <Text style={[styles.statusText, { color: colors.mutedForeground }]}>
              {answeredCount}/{session.sectionAQuestions.length} answered
            </Text>
          </View>
        </ScrollView>
      </View>
    );
  }

  // ---- Section B ----
  if (session.currentSection === "B") {
    const bQuestion = session.sectionBQuestions[activeBQuestion];
    const bAnswer = session.answersB.find((ab) => ab.questionId === bQuestion.id);
    const currentPart = bQuestion?.parts[activeBPart];
    const currentPartAnswer = bAnswer?.answers.find((a) => a.part === currentPart?.part);
    const currentPartScore = bAnswer?.selfScores.find((s) => s.part === currentPart?.part);
    const partKey = `${bQuestion?.id}_${currentPart?.part}`;

    const wordCount = (currentPartAnswer?.text ?? "").trim().split(/\s+/).filter(Boolean).length;

    return (
      <KeyboardAvoidingView
        style={[styles.flex, { backgroundColor: colors.background }]}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View style={[styles.header, { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 12), borderBottomColor: colors.border }]}>
          <TouchableOpacity onPress={handleQuit} style={styles.iconBtn}>
            <Feather name="x" size={22} color={colors.foreground} />
          </TouchableOpacity>
          <View style={styles.headerCenter}>
            <View style={[styles.sectionBadge, { backgroundColor: "#1565C0" + "20" }]}>
              <Text style={[styles.sectionBadgeText, { color: "#1565C0" }]}>Section B</Text>
            </View>
            <Text style={[styles.headerProgress, { color: colors.mutedForeground }]}>
              Q{activeBQuestion + 1} Part {currentPart?.part.toUpperCase()}
            </Text>
          </View>
          <View style={[styles.timerBox, { backgroundColor: timeWarning ? colors.ghanaRed + "20" : colors.muted }]}>
            <Feather name="clock" size={12} color={timeWarning ? colors.ghanaRed : colors.mutedForeground} />
            <Text style={[styles.timerText, { color: timeWarning ? colors.ghanaRed : colors.foreground }]}>{timeStr}</Text>
          </View>
        </View>

        {/* Part tabs */}
        {bQuestion?.parts.length > 1 && (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={[styles.tabRow, { borderBottomColor: colors.border }]}>
            <View style={styles.tabs}>
              {bQuestion.parts.map((p, pi) => (
                <TouchableOpacity
                  key={p.part}
                  style={[styles.tab, activeBPart === pi && { borderBottomColor: "#1565C0", borderBottomWidth: 2 }]}
                  onPress={() => setActiveBPart(pi)}
                >
                  <Text style={[styles.tabText, { color: activeBPart === pi ? "#1565C0" : colors.mutedForeground }]}>
                    Part {p.part.toUpperCase()}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        )}

        <ScrollView
          style={styles.scrollArea}
          contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 120 }]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {bQuestion?.passage && (
            <View style={[styles.passageCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Text style={[styles.passageLabel, { color: colors.mutedForeground }]}>PASSAGE</Text>
              <Text style={[styles.passageText, { color: colors.foreground }]}>{bQuestion.passage}</Text>
            </View>
          )}

          <View style={[styles.questionCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.partLabel, { color: "#1565C0" }]}>
              Part {currentPart?.part.toUpperCase()} — {currentPart?.marks} mark{currentPart?.marks !== 1 ? "s" : ""}
            </Text>
            <Text style={[styles.questionText, { color: colors.foreground }]}>{currentPart?.question}</Text>
          </View>

          <View style={[styles.editorCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.editorHeader}>
              <Text style={[styles.editorLabel, { color: colors.mutedForeground }]}>Your Answer</Text>
              <Text style={[styles.wordCount, { color: colors.mutedForeground }]}>{wordCount} words</Text>
            </View>
            <TextInput
              style={[styles.editor, { color: colors.foreground, borderColor: colors.border }]}
              multiline
              value={currentPartAnswer?.text ?? ""}
              onChangeText={(t) => bQuestion && updateSectionBAnswer(bQuestion.id, currentPart!.part, t)}
              placeholder="Write your answer here..."
              placeholderTextColor={colors.mutedForeground}
              textAlignVertical="top"
            />
          </View>

          {/* Model answer reveal */}
          <TouchableOpacity
            style={[styles.modelToggle, { borderColor: colors.border, backgroundColor: colors.muted }]}
            onPress={() => setShowModelAnswer((prev) => ({ ...prev, [partKey]: !prev[partKey] }))}
          >
            <Feather name="eye" size={14} color={colors.mutedForeground} />
            <Text style={[styles.modelToggleText, { color: colors.foreground }]}>
              {showModelAnswer[partKey] ? "Hide" : "Show"} Model Answer
            </Text>
          </TouchableOpacity>

          {showModelAnswer[partKey] && currentPart && (
            <View style={[styles.modelCard, { backgroundColor: "#1565C0" + "10", borderColor: "#1565C0" + "30" }]}>
              <Text style={[styles.modelLabel, { color: "#1565C0" }]}>MODEL ANSWER</Text>
              <Text style={[styles.modelText, { color: colors.foreground }]}>{currentPart.modelAnswer}</Text>

              {/* Self-score */}
              <Text style={[styles.selfScoreLabel, { color: colors.foreground }]}>
                Your marks (0–{currentPart.marks}):
              </Text>
              <View style={styles.scoreButtons}>
                {Array.from({ length: currentPart.marks + 1 }, (_, j) => j).map((s) => (
                  <TouchableOpacity
                    key={s}
                    style={[
                      styles.scoreBtn,
                      { borderColor: colors.border, backgroundColor: colors.background },
                      currentPartScore?.score === s && { backgroundColor: "#1565C0", borderColor: "#1565C0" },
                    ]}
                    onPress={() => bQuestion && scoreSectionBPart(bQuestion.id, currentPart.part, s)}
                  >
                    <Text style={[styles.scoreBtnText, { color: currentPartScore?.score === s ? "#fff" : colors.foreground }]}>
                      {s}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}
        </ScrollView>

        {/* Footer */}
        <View style={[styles.footer, { borderTopColor: colors.border, paddingBottom: insets.bottom + 12 }]}>
          <TouchableOpacity
            style={[styles.finishBtn, { backgroundColor: colors.ghanaRed }]}
            onPress={() => {
              Alert.alert("Finish Exam", "Submit all answers and see your final results?", [
                { text: "Keep Going", style: "cancel" },
                {
                  text: "Finish", onPress: () => {
                    finishExam();
                    navigating.current = true;
                    router.replace("/mock-exam/results");
                  }
                },
              ]);
            }}
          >
            <Text style={styles.finishBtnText}>Finish Exam & See Results</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  header: { paddingHorizontal: 16, paddingBottom: 12, flexDirection: "row", alignItems: "center", gap: 10, borderBottomWidth: 1 },
  iconBtn: { width: 36, height: 36, alignItems: "center", justifyContent: "center" },
  headerCenter: { flex: 1, gap: 2 },
  sectionBadge: { alignSelf: "flex-start", paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  sectionBadgeText: { fontSize: 11, fontFamily: "Inter_700Bold" },
  headerProgress: { fontSize: 12, fontFamily: "Inter_500Medium" },
  timerBox: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10 },
  timerText: { fontSize: 13, fontFamily: "Inter_700Bold" },
  tabRow: { borderBottomWidth: 1, maxHeight: 44 },
  tabs: { flexDirection: "row", paddingHorizontal: 16 },
  tab: { paddingHorizontal: 14, paddingVertical: 12 },
  tabText: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  scrollArea: { flex: 1 },
  content: { paddingHorizontal: 16, paddingTop: 16, gap: 14 },
  progressBar: { height: 4, borderRadius: 2, overflow: "hidden" },
  progressFill: { height: "100%", borderRadius: 2 },
  questionCard: { borderRadius: 14, borderWidth: 1, padding: 16 },
  questionNumber: { fontSize: 12, fontFamily: "Inter_500Medium", marginBottom: 8 },
  partLabel: { fontSize: 12, fontFamily: "Inter_700Bold", marginBottom: 8 },
  questionText: { fontSize: 15, fontFamily: "Inter_600SemiBold", lineHeight: 23 },
  options: { gap: 0 },
  explanationCard: { borderRadius: 12, borderWidth: 1, padding: 12, flexDirection: "row", gap: 10, alignItems: "flex-start" },
  explanationText: { flex: 1, fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 19 },
  nextBtn: { height: 50, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  nextBtnText: { fontSize: 15, fontFamily: "Inter_700Bold", color: "#fff" },
  statusBar: { padding: 10, borderTopWidth: 1, alignItems: "center" },
  statusText: { fontSize: 12, fontFamily: "Inter_400Regular" },
  passageCard: { borderRadius: 12, borderWidth: 1, padding: 14 },
  passageLabel: { fontSize: 10, fontFamily: "Inter_700Bold", letterSpacing: 0.8, marginBottom: 8 },
  passageText: { fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 21 },
  editorCard: { borderRadius: 12, borderWidth: 1, padding: 14 },
  editorHeader: { flexDirection: "row", justifyContent: "space-between", marginBottom: 10 },
  editorLabel: { fontSize: 12, fontFamily: "Inter_600SemiBold" },
  wordCount: { fontSize: 11, fontFamily: "Inter_400Regular" },
  editor: { minHeight: 150, fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 21, borderWidth: 1, borderRadius: 10, padding: 10 },
  modelToggle: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 10, borderWidth: 1 },
  modelToggleText: { fontSize: 13, fontFamily: "Inter_500Medium" },
  modelCard: { borderRadius: 12, borderWidth: 1, padding: 14, gap: 10 },
  modelLabel: { fontSize: 10, fontFamily: "Inter_700Bold", letterSpacing: 0.8 },
  modelText: { fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 20 },
  selfScoreLabel: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  scoreButtons: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  scoreBtn: { width: 40, height: 40, borderRadius: 8, borderWidth: 1, alignItems: "center", justifyContent: "center" },
  scoreBtnText: { fontSize: 14, fontFamily: "Inter_700Bold" },
  footer: { paddingHorizontal: 16, paddingTop: 12, borderTopWidth: 1 },
  finishBtn: { height: 50, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  finishBtnText: { fontSize: 15, fontFamily: "Inter_700Bold", color: "#fff" },
});
