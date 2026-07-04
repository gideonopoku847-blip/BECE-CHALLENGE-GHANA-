import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Alert, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { SECTION_B_QUESTIONS } from "@/constants/section-b-questions";
import { SUBJECTS, Subject, getQuestionsBySubjectAndDifficulty } from "@/constants/questions";
import { MockExamConfig, useMockExam } from "@/context/MockExamContext";
import { useColors } from "@/hooks/useColors";

const EXAM_CONFIGS = [
  {
    id: "full",
    label: "Full Mock Exam",
    description: "40 MCQs + 2 Section B questions. 2.5 hours.",
    icon: "clipboard",
    color: "#CE1126",
    durationMinutes: 150,
    sectionACount: 10,
    sectionBCount: 1,
  },
  {
    id: "half",
    label: "Half-Length Practice",
    description: "20 MCQs + 1 Section B question. 75 minutes.",
    icon: "clock",
    color: "#E65100",
    durationMinutes: 75,
    sectionACount: 5,
    sectionBCount: 1,
  },
  {
    id: "mini",
    label: "Quick Mock (15 min)",
    description: "10 MCQs + 1 Section B question.",
    icon: "zap",
    color: "#006B3F",
    durationMinutes: 15,
    sectionACount: 5,
    sectionBCount: 1,
  },
];

export default function MockExamIndexScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { startExam, session, result } = useMockExam();
  const [selectedSubject, setSelectedSubject] = useState<Subject>("mathematics");
  const [selectedConfig, setSelectedConfig] = useState(EXAM_CONFIGS[0]);

  const handleStart = () => {
    const sectionBQs = SECTION_B_QUESTIONS.filter((q) => q.subject === selectedSubject);
    if (sectionBQs.length === 0) {
      Alert.alert("No Questions", "No Section B questions available for this subject yet.");
      return;
    }

    const easyQs = getQuestionsBySubjectAndDifficulty(selectedSubject, "easy", 5);
    const medQs = getQuestionsBySubjectAndDifficulty(selectedSubject, "medium", 5);
    const hardQs = getQuestionsBySubjectAndDifficulty(selectedSubject, "hard", 3);
    const allMCQ = [...easyQs, ...medQs, ...hardQs];
    const sectionAQs = allMCQ.slice(0, selectedConfig.sectionACount);
    const sectionBPicked = sectionBQs.slice(0, selectedConfig.sectionBCount);

    if (sectionAQs.length === 0) {
      Alert.alert("No MCQ Questions", "No multiple choice questions available for this subject.");
      return;
    }

    const config: MockExamConfig = {
      subject: selectedSubject,
      durationMinutes: selectedConfig.durationMinutes,
      sectionACount: selectedConfig.sectionACount,
      sectionBCount: selectedConfig.sectionBCount,
    };

    startExam(config, sectionAQs, sectionBPicked);
    router.push("/mock-exam/play");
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
      <TouchableOpacity style={styles.back} onPress={() => router.back()} accessibilityLabel="Go back">
        <Feather name="arrow-left" size={22} color={colors.foreground} />
      </TouchableOpacity>

      <View style={[styles.header, { backgroundColor: colors.ghanaRed + "15" }]}>
        <Feather name="clipboard" size={26} color={colors.ghanaRed} />
        <View style={styles.headerText}>
          <Text style={[styles.headerTitle, { color: colors.foreground }]}>Mock Examination</Text>
          <Text style={[styles.headerSub, { color: colors.mutedForeground }]}>
            Section A (MCQ) + Section B (Written)
          </Text>
        </View>
      </View>

      <View style={[styles.infoCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Feather name="alert-circle" size={16} color={colors.ghanaGold} />
        <Text style={[styles.infoText, { color: colors.mutedForeground }]}>
          Treat this as a real exam. No distractions. Section B answers are self-marked against the model answer.
        </Text>
      </View>

      {/* Recent result */}
      {result && (
        <TouchableOpacity
          style={[styles.resultCard, { backgroundColor: colors.ghanaGreen + "15", borderColor: colors.ghanaGreen + "40" }]}
          onPress={() => router.push("/mock-exam/results")}
          activeOpacity={0.8}
        >
          <Feather name="bar-chart-2" size={20} color={colors.ghanaGreen} />
          <View style={styles.resultInfo}>
            <Text style={[styles.resultLabel, { color: colors.ghanaGreen }]}>Last Result: {result.grade}</Text>
            <Text style={[styles.resultSub, { color: colors.mutedForeground }]}>
              {result.overallPercent}% overall · Tap to review
            </Text>
          </View>
          <Feather name="chevron-right" size={16} color={colors.ghanaGreen} />
        </TouchableOpacity>
      )}

      {/* Subject selection */}
      <Text style={[styles.sectionLabel, { color: colors.foreground }]}>Choose Subject</Text>
      <View style={styles.subjectGrid}>
        {SUBJECTS.map((subj) => (
          <TouchableOpacity
            key={subj.id}
            style={[
              styles.subjectBtn,
              { backgroundColor: colors.card, borderColor: colors.border },
              selectedSubject === subj.id && { backgroundColor: subj.color + "18", borderColor: subj.color },
            ]}
            onPress={() => setSelectedSubject(subj.id as Subject)}
            accessibilityLabel={subj.name}
          >
            <Feather name={subj.icon as any} size={20} color={selectedSubject === subj.id ? subj.color : colors.mutedForeground} />
            <Text style={[styles.subjectLabel, { color: selectedSubject === subj.id ? subj.color : colors.foreground }]} numberOfLines={2}>
              {subj.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Exam config */}
      <Text style={[styles.sectionLabel, { color: colors.foreground }]}>Exam Length</Text>
      {EXAM_CONFIGS.map((cfg) => (
        <TouchableOpacity
          key={cfg.id}
          style={[
            styles.configCard,
            { backgroundColor: colors.card, borderColor: colors.border },
            selectedConfig.id === cfg.id && { borderColor: cfg.color, backgroundColor: cfg.color + "10" },
          ]}
          onPress={() => setSelectedConfig(cfg)}
          activeOpacity={0.75}
        >
          <View style={[styles.configIcon, { backgroundColor: cfg.color + "18" }]}>
            <Feather name={cfg.icon as any} size={20} color={cfg.color} />
          </View>
          <View style={styles.configInfo}>
            <Text style={[styles.configLabel, { color: colors.foreground }]}>{cfg.label}</Text>
            <Text style={[styles.configDesc, { color: colors.mutedForeground }]}>{cfg.description}</Text>
          </View>
          <View style={[styles.radioOuter, { borderColor: selectedConfig.id === cfg.id ? cfg.color : colors.border }]}>
            {selectedConfig.id === cfg.id && <View style={[styles.radioInner, { backgroundColor: cfg.color }]} />}
          </View>
        </TouchableOpacity>
      ))}

      {/* Summary */}
      <View style={[styles.summaryCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.summaryTitle, { color: colors.foreground }]}>Exam Summary</Text>
        <View style={styles.summaryRow}>
          <Feather name="list" size={14} color={colors.mutedForeground} />
          <Text style={[styles.summaryText, { color: colors.foreground }]}>
            {selectedConfig.sectionACount} Section A (MCQ) + {selectedConfig.sectionBCount} Section B
          </Text>
        </View>
        <View style={styles.summaryRow}>
          <Feather name="clock" size={14} color={colors.mutedForeground} />
          <Text style={[styles.summaryText, { color: colors.foreground }]}>
            {selectedConfig.durationMinutes} minutes
          </Text>
        </View>
        <View style={styles.summaryRow}>
          <Feather name="book-open" size={14} color={colors.mutedForeground} />
          <Text style={[styles.summaryText, { color: colors.foreground }]}>
            Subject: {SUBJECTS.find((s) => s.id === selectedSubject)?.name}
          </Text>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.startBtn, { backgroundColor: colors.ghanaRed }]}
        onPress={handleStart}
        activeOpacity={0.85}
        accessibilityLabel="Start mock examination"
      >
        <Feather name="play" size={20} color="#fff" />
        <Text style={styles.startBtnText}>Start Mock Exam</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 20 },
  back: { marginBottom: 16 },
  header: { flexDirection: "row", alignItems: "center", gap: 14, padding: 16, borderRadius: 14, marginBottom: 14 },
  headerText: { flex: 1 },
  headerTitle: { fontSize: 20, fontFamily: "Inter_700Bold" },
  headerSub: { fontSize: 12, fontFamily: "Inter_400Regular" },
  infoCard: { flexDirection: "row", gap: 10, padding: 12, borderRadius: 12, borderWidth: 1, marginBottom: 16, alignItems: "flex-start" },
  infoText: { flex: 1, fontSize: 12, fontFamily: "Inter_400Regular", lineHeight: 18 },
  resultCard: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14, borderRadius: 12, borderWidth: 1, marginBottom: 20 },
  resultInfo: { flex: 1 },
  resultLabel: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  resultSub: { fontSize: 12, fontFamily: "Inter_400Regular" },
  sectionLabel: { fontSize: 15, fontFamily: "Inter_600SemiBold", marginBottom: 10 },
  subjectGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 20 },
  subjectBtn: { width: "47%", padding: 14, borderRadius: 12, borderWidth: 1, alignItems: "center", gap: 8 },
  subjectLabel: { fontSize: 12, fontFamily: "Inter_500Medium", textAlign: "center" },
  configCard: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14, borderRadius: 12, borderWidth: 1, marginBottom: 10 },
  configIcon: { width: 44, height: 44, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  configInfo: { flex: 1 },
  configLabel: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  configDesc: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 2 },
  radioOuter: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, alignItems: "center", justifyContent: "center" },
  radioInner: { width: 10, height: 10, borderRadius: 5 },
  summaryCard: { padding: 14, borderRadius: 12, borderWidth: 1, marginBottom: 20, gap: 8 },
  summaryTitle: { fontSize: 14, fontFamily: "Inter_600SemiBold", marginBottom: 4 },
  summaryRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  summaryText: { fontSize: 13, fontFamily: "Inter_400Regular" },
  startBtn: { height: 54, borderRadius: 14, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10 },
  startBtnText: { fontSize: 16, fontFamily: "Inter_700Bold", color: "#fff" },
});
