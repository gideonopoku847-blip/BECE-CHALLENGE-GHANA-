import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useSectionB } from "@/context/SectionBContext";
import { useColors } from "@/hooks/useColors";

export default function SectionBPlayScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { session, updateAnswer, submitSession, clearSession } = useSectionB();
  const [activePart, setActivePart] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const navigating = useRef(false);

  useEffect(() => {
    if (!session && !navigating.current) {
      navigating.current = true;
      router.replace("/section-b");
    }
  }, [session]);

  useEffect(() => {
    timerRef.current = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  if (!session) return null;

  const { question, answers, submitted } = session;
  const currentPart = question.parts[activePart];
  const currentAnswer = answers.find((a) => a.part === currentPart.part);
  const wordCount = (currentAnswer?.text ?? "").trim().split(/\s+/).filter(Boolean).length;
  const totalWords = answers.reduce((sum, a) => sum + (a.text ?? "").trim().split(/\s+/).filter(Boolean).length, 0);
  const isLastPart = activePart === question.parts.length - 1;

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  const handleQuit = () => {
    Alert.alert("Quit Section B", "Your writing will be lost. Are you sure?", [
      { text: "Continue Writing", style: "cancel" },
      { text: "Quit", style: "destructive", onPress: () => { clearSession(); router.replace("/section-b"); } },
    ]);
  };

  const handleSubmit = () => {
    const unanswered = answers.filter((a) => !a.text.trim());
    if (unanswered.length > 0) {
      Alert.alert(
        "Incomplete Answers",
        `You have ${unanswered.length} unanswered part(s). Submit anyway?`,
        [
          { text: "Go Back", style: "cancel" },
          { text: "Submit", onPress: () => { submitSession(); router.replace("/section-b/results"); } },
        ]
      );
    } else {
      Alert.alert(
        "Submit Answers",
        "Once submitted, you'll see the model answers and mark yourself. Ready?",
        [
          { text: "Keep Writing", style: "cancel" },
          { text: "Submit", onPress: () => { submitSession(); router.replace("/section-b/results"); } },
        ]
      );
    }
  };

  const typeInfo: Record<string, { label: string; color: string }> = {
    essay: { label: "Essay", color: "#006B3F" },
    letter: { label: "Letter", color: "#1565C0" },
    structured: { label: "Structured", color: "#E65100" },
    comprehension: { label: "Comprehension", color: "#7B1FA2" },
  };
  const tInfo = typeInfo[question.type] ?? typeInfo.structured;

  return (
    <KeyboardAvoidingView
      style={[styles.flex, { backgroundColor: colors.background }]}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={0}
    >
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 12), borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={handleQuit} style={styles.iconBtn} accessibilityLabel="Quit">
          <Feather name="x" size={22} color={colors.foreground} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <View style={[styles.typeBadge, { backgroundColor: tInfo.color + "20" }]}>
            <Text style={[styles.typeBadgeText, { color: tInfo.color }]}>{tInfo.label}</Text>
          </View>
          <Text style={[styles.headerTitle, { color: colors.foreground }]} numberOfLines={1}>{question.title}</Text>
        </View>
        <View style={[styles.timer, { backgroundColor: colors.muted }]}>
          <Feather name="clock" size={12} color={colors.mutedForeground} />
          <Text style={[styles.timerText, { color: colors.foreground }]}>{formatTime(elapsed)}</Text>
        </View>
      </View>

      {/* Part tabs */}
      {question.parts.length > 1 && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={[styles.tabScroll, { borderBottomColor: colors.border }]}>
          <View style={styles.tabs}>
            {question.parts.map((p, i) => {
              const hasContent = (answers.find((a) => a.part === p.part)?.text ?? "").trim().length > 0;
              return (
                <TouchableOpacity
                  key={p.part}
                  style={[
                    styles.tab,
                    activePart === i && { borderBottomColor: tInfo.color, borderBottomWidth: 2 },
                  ]}
                  onPress={() => setActivePart(i)}
                  accessibilityLabel={`Part ${p.part.toUpperCase()}`}
                >
                  <Text style={[styles.tabText, { color: activePart === i ? tInfo.color : colors.mutedForeground }]}>
                    Part {p.part.toUpperCase()}
                  </Text>
                  {hasContent && <View style={[styles.tabDot, { backgroundColor: colors.ghanaGreen }]} />}
                </TouchableOpacity>
              );
            })}
          </View>
        </ScrollView>
      )}

      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 120 }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Passage (comprehension) */}
        {question.passage && (
          <View style={[styles.passageCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.passageLabel, { color: colors.mutedForeground }]}>READ THE PASSAGE</Text>
            <Text style={[styles.passageText, { color: colors.foreground }]}>{question.passage}</Text>
          </View>
        )}

        {/* Instructions */}
        <View style={[styles.instructionCard, { backgroundColor: tInfo.color + "10", borderColor: tInfo.color + "30" }]}>
          <Text style={[styles.instructionLabel, { color: tInfo.color }]}>Instructions</Text>
          <Text style={[styles.instructionText, { color: colors.foreground }]}>{question.instructions}</Text>
        </View>

        {/* Current Part */}
        <View style={[styles.partCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.partHeader}>
            <View style={[styles.partBadge, { backgroundColor: tInfo.color }]}>
              <Text style={styles.partBadgeText}>Part {currentPart.part.toUpperCase()}</Text>
            </View>
            <Text style={[styles.partMarks, { color: colors.mutedForeground }]}>{currentPart.marks} mark{currentPart.marks !== 1 ? "s" : ""}</Text>
          </View>
          <Text style={[styles.partQuestion, { color: colors.foreground }]}>{currentPart.question}</Text>
          {currentPart.hint && (
            <View style={[styles.hintBox, { backgroundColor: colors.ghanaGold + "15", borderColor: colors.ghanaGold + "40" }]}>
              <Feather name="lightbulb" size={13} color={colors.ghanaGold} />
              <Text style={[styles.hintText, { color: colors.foreground }]}>Hint: {currentPart.hint}</Text>
            </View>
          )}
        </View>

        {/* Text Editor */}
        <View style={[styles.editorCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.editorHeader}>
            <Text style={[styles.editorLabel, { color: colors.mutedForeground }]}>Your Answer</Text>
            <Text style={[styles.wordCount, { color: colors.mutedForeground }]}>{wordCount} words</Text>
          </View>
          <TextInput
            style={[styles.editor, { color: colors.foreground, borderColor: colors.border }]}
            multiline
            value={currentAnswer?.text ?? ""}
            onChangeText={(t) => updateAnswer(currentPart.part, t)}
            placeholder="Start writing your answer here..."
            placeholderTextColor={colors.mutedForeground}
            textAlignVertical="top"
            accessible
            accessibilityLabel={`Answer for Part ${currentPart.part.toUpperCase()}`}
            accessibilityHint="Text field for writing your answer"
          />
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={[styles.footer, { borderTopColor: colors.border, backgroundColor: colors.background, paddingBottom: insets.bottom + 12 }]}>
        <View style={styles.footerStats}>
          <Text style={[styles.footerStat, { color: colors.mutedForeground }]}>
            {totalWords} total words
          </Text>
          <Text style={[styles.footerStat, { color: colors.mutedForeground }]}>
            {answers.filter((a) => a.text.trim().length > 0).length}/{question.parts.length} parts answered
          </Text>
        </View>
        <View style={styles.footerBtns}>
          {!isLastPart && (
            <TouchableOpacity
              style={[styles.nextBtn, { backgroundColor: colors.muted, borderColor: colors.border }]}
              onPress={() => setActivePart(activePart + 1)}
            >
              <Text style={[styles.nextBtnText, { color: colors.foreground }]}>Next Part</Text>
              <Feather name="arrow-right" size={16} color={colors.foreground} />
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={[styles.submitBtn, { backgroundColor: tInfo.color }]}
            onPress={handleSubmit}
            accessibilityLabel="Submit answer"
          >
            <Text style={styles.submitBtnText}>Submit & See Model Answer</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  header: { paddingHorizontal: 16, paddingBottom: 12, flexDirection: "row", alignItems: "center", gap: 10, borderBottomWidth: 1 },
  iconBtn: { width: 36, height: 36, alignItems: "center", justifyContent: "center" },
  headerCenter: { flex: 1, gap: 2 },
  typeBadge: { alignSelf: "flex-start", paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  typeBadgeText: { fontSize: 10, fontFamily: "Inter_700Bold" },
  headerTitle: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  timer: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10 },
  timerText: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  tabScroll: { borderBottomWidth: 1, maxHeight: 44 },
  tabs: { flexDirection: "row", paddingHorizontal: 16 },
  tab: { paddingHorizontal: 16, paddingVertical: 12, flexDirection: "row", alignItems: "center", gap: 4 },
  tabText: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  tabDot: { width: 6, height: 6, borderRadius: 3 },
  scrollArea: { flex: 1 },
  content: { paddingHorizontal: 16, paddingTop: 16, gap: 14 },
  passageCard: { borderRadius: 12, borderWidth: 1, padding: 14 },
  passageLabel: { fontSize: 10, fontFamily: "Inter_700Bold", letterSpacing: 0.8, marginBottom: 8 },
  passageText: { fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 21 },
  instructionCard: { borderRadius: 12, borderWidth: 1, padding: 14 },
  instructionLabel: { fontSize: 10, fontFamily: "Inter_700Bold", letterSpacing: 0.8, marginBottom: 6 },
  instructionText: { fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 20 },
  partCard: { borderRadius: 12, borderWidth: 1, padding: 14 },
  partHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  partBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  partBadgeText: { fontSize: 12, fontFamily: "Inter_700Bold", color: "#fff" },
  partMarks: { fontSize: 12, fontFamily: "Inter_500Medium" },
  partQuestion: { fontSize: 14, fontFamily: "Inter_500Medium", lineHeight: 22 },
  hintBox: { flexDirection: "row", alignItems: "flex-start", gap: 8, padding: 10, borderRadius: 8, borderWidth: 1, marginTop: 10 },
  hintText: { flex: 1, fontSize: 12, fontFamily: "Inter_400Regular", lineHeight: 18 },
  editorCard: { borderRadius: 12, borderWidth: 1, padding: 14 },
  editorHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  editorLabel: { fontSize: 12, fontFamily: "Inter_600SemiBold" },
  wordCount: { fontSize: 11, fontFamily: "Inter_400Regular" },
  editor: { minHeight: 200, fontSize: 14, fontFamily: "Inter_400Regular", lineHeight: 22, borderWidth: 1, borderRadius: 10, padding: 12 },
  footer: { paddingHorizontal: 16, paddingTop: 12, borderTopWidth: 1, gap: 8 },
  footerStats: { flexDirection: "row", justifyContent: "space-between" },
  footerStat: { fontSize: 11, fontFamily: "Inter_400Regular" },
  footerBtns: { flexDirection: "row", gap: 10 },
  nextBtn: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 16, paddingVertical: 12, borderRadius: 12, borderWidth: 1 },
  nextBtnText: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  submitBtn: { flex: 1, alignItems: "center", justifyContent: "center", paddingVertical: 13, borderRadius: 12 },
  submitBtnText: { fontSize: 14, fontFamily: "Inter_700Bold", color: "#fff" },
});
