import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { PAST_QUESTIONS, PAST_QUESTION_YEARS, PastQuestion } from "@/constants/past-questions";
import { SUBJECTS, Subject } from "@/constants/questions";
import { useColors } from "@/hooks/useColors";

const SECTION_COLORS = { A: "#006B3F", B: "#1565C0" };

export default function PastQuestionsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [selectedYear, setSelectedYear] = useState<number>(PAST_QUESTION_YEARS[0]);
  const [selectedSubject, setSelectedSubject] = useState<Subject | "all">("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return PAST_QUESTIONS.filter((q) => {
      const yearMatch = q.year === selectedYear;
      const subjectMatch = selectedSubject === "all" || q.subject === selectedSubject;
      return yearMatch && subjectMatch;
    });
  }, [selectedYear, selectedSubject]);

  const sectionA = filtered.filter((q) => q.section === "A");
  const sectionB = filtered.filter((q) => q.section === "B");

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const renderQuestion = (q: PastQuestion) => {
    const isExpanded = expandedId === q.id;
    const subj = SUBJECTS.find((s) => s.id === q.subject);
    const sectionColor = SECTION_COLORS[q.section];

    return (
      <TouchableOpacity
        key={q.id}
        style={[styles.qCard, { backgroundColor: colors.card, borderColor: colors.border }]}
        onPress={() => toggleExpand(q.id)}
        activeOpacity={0.75}
        accessibilityLabel={`Question ${q.questionNumber}, ${q.marks} mark${q.marks !== 1 ? "s" : ""}`}
      >
        <View style={styles.qHeader}>
          <View style={[styles.qNumBadge, { backgroundColor: sectionColor + "18" }]}>
            <Text style={[styles.qNumText, { color: sectionColor }]}>Q{q.questionNumber}</Text>
          </View>
          {q.topic && (
            <Text style={[styles.qTopic, { color: colors.mutedForeground }]} numberOfLines={1}>{q.topic}</Text>
          )}
          <View style={styles.qMetaRow}>
            <Text style={[styles.qMarks, { color: colors.mutedForeground }]}>{q.marks}mk</Text>
            <Feather name={isExpanded ? "chevron-up" : "chevron-down"} size={16} color={colors.mutedForeground} />
          </View>
        </View>

        <Text style={[styles.qText, { color: colors.foreground }]} numberOfLines={isExpanded ? undefined : 2}>
          {q.question}
        </Text>

        {isExpanded && (
          <View style={styles.expandedContent}>
            {q.options && q.options.length > 0 && (
              <View style={styles.optionsBlock}>
                {q.options.map((opt, i) => (
                  <View
                    key={i}
                    style={[
                      styles.optionRow,
                      q.correctIndex === i && { backgroundColor: colors.correct + "18", borderRadius: 8 },
                    ]}
                  >
                    <Text style={[styles.optionLetter, { color: q.correctIndex === i ? colors.correct : colors.mutedForeground }]}>
                      {["A", "B", "C", "D"][i]}.
                    </Text>
                    <Text style={[styles.optionText, { color: q.correctIndex === i ? colors.correct : colors.foreground }]}>
                      {opt}
                    </Text>
                    {q.correctIndex === i && (
                      <Feather name="check-circle" size={14} color={colors.correct} />
                    )}
                  </View>
                ))}
              </View>
            )}

            {q.modelAnswer && (
              <View style={[styles.modelAnswer, { backgroundColor: "#1565C0" + "12", borderColor: "#1565C0" + "30" }]}>
                <View style={styles.modelAnswerHeader}>
                  <Feather name="star" size={14} color="#1565C0" />
                  <Text style={[styles.modelAnswerLabel, { color: "#1565C0" }]}>Model Answer</Text>
                </View>
                <Text style={[styles.modelAnswerText, { color: colors.foreground }]}>{q.modelAnswer}</Text>
              </View>
            )}

            {q.markingPoints && q.markingPoints.length > 0 && (
              <View style={[styles.markingBlock, { borderColor: colors.border }]}>
                <Text style={[styles.markingTitle, { color: colors.foreground }]}>Marking Points:</Text>
                {q.markingPoints.map((pt, i) => (
                  <View key={i} style={styles.markingPoint}>
                    <Feather name="check" size={12} color={colors.ghanaGreen} />
                    <Text style={[styles.markingPointText, { color: colors.foreground }]}>{pt}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        )}
      </TouchableOpacity>
    );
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

      <View style={[styles.header, { backgroundColor: colors.ghanaGold + "15" }]}>
        <Feather name="archive" size={26} color={colors.ghanaGold} />
        <View>
          <Text style={[styles.headerTitle, { color: colors.foreground }]}>Past Questions</Text>
          <Text style={[styles.headerSub, { color: colors.mutedForeground }]}>BECE 2021 – 2023</Text>
        </View>
      </View>

      {/* Year filter */}
      <Text style={[styles.filterLabel, { color: colors.mutedForeground }]}>Select Year</Text>
      <View style={styles.filterRow}>
        {PAST_QUESTION_YEARS.map((year) => (
          <TouchableOpacity
            key={year}
            style={[
              styles.filterChip,
              { borderColor: colors.border, backgroundColor: colors.muted },
              selectedYear === year && { backgroundColor: colors.ghanaGreen, borderColor: colors.ghanaGreen },
            ]}
            onPress={() => setSelectedYear(year)}
            accessibilityLabel={`Year ${year}`}
          >
            <Text style={[styles.filterChipText, { color: selectedYear === year ? "#fff" : colors.foreground }]}>
              {year}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Subject filter */}
      <Text style={[styles.filterLabel, { color: colors.mutedForeground }]}>Subject</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.subjScroll}>
        <View style={styles.subjRow}>
          <TouchableOpacity
            style={[
              styles.subjChip,
              { borderColor: colors.border, backgroundColor: colors.muted },
              selectedSubject === "all" && { backgroundColor: colors.foreground, borderColor: colors.foreground },
            ]}
            onPress={() => setSelectedSubject("all")}
          >
            <Text style={[styles.subjChipText, { color: selectedSubject === "all" ? colors.background : colors.foreground }]}>
              All
            </Text>
          </TouchableOpacity>
          {SUBJECTS.map((subj) => (
            <TouchableOpacity
              key={subj.id}
              style={[
                styles.subjChip,
                { borderColor: colors.border, backgroundColor: colors.muted },
                selectedSubject === subj.id && { backgroundColor: subj.color, borderColor: subj.color },
              ]}
              onPress={() => setSelectedSubject(subj.id as Subject)}
            >
              <Text style={[styles.subjChipText, { color: selectedSubject === subj.id ? "#fff" : colors.foreground }]} numberOfLines={1}>
                {subj.name.split(" ")[0]}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Results count */}
      <Text style={[styles.resultCount, { color: colors.mutedForeground }]}>
        {filtered.length} question{filtered.length !== 1 ? "s" : ""} found
      </Text>

      {/* Section A */}
      {sectionA.length > 0 && (
        <>
          <View style={[styles.sectionHeader, { backgroundColor: SECTION_COLORS.A + "18" }]}>
            <Text style={[styles.sectionTitle, { color: SECTION_COLORS.A }]}>Section A — Multiple Choice</Text>
            <Text style={[styles.sectionCount, { color: SECTION_COLORS.A }]}>{sectionA.length} Qs</Text>
          </View>
          {sectionA.map(renderQuestion)}
        </>
      )}

      {/* Section B */}
      {sectionB.length > 0 && (
        <>
          <View style={[styles.sectionHeader, { backgroundColor: SECTION_COLORS.B + "18" }]}>
            <Text style={[styles.sectionTitle, { color: SECTION_COLORS.B }]}>Section B — Written / Essay</Text>
            <Text style={[styles.sectionCount, { color: SECTION_COLORS.B }]}>{sectionB.length} Qs</Text>
          </View>
          {sectionB.map(renderQuestion)}
        </>
      )}

      {filtered.length === 0 && (
        <View style={styles.empty}>
          <Feather name="inbox" size={40} color={colors.mutedForeground} />
          <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>No questions found for this filter.</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 20 },
  back: { marginBottom: 16 },
  header: { flexDirection: "row", alignItems: "center", gap: 14, padding: 16, borderRadius: 14, marginBottom: 16 },
  headerTitle: { fontSize: 20, fontFamily: "Inter_700Bold" },
  headerSub: { fontSize: 12, fontFamily: "Inter_400Regular" },
  filterLabel: { fontSize: 12, fontFamily: "Inter_500Medium", marginBottom: 8 },
  filterRow: { flexDirection: "row", gap: 8, marginBottom: 14 },
  filterChip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, borderWidth: 1 },
  filterChipText: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  subjScroll: { marginBottom: 14 },
  subjRow: { flexDirection: "row", gap: 8, paddingRight: 16 },
  subjChip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 16, borderWidth: 1 },
  subjChipText: { fontSize: 12, fontFamily: "Inter_500Medium" },
  resultCount: { fontSize: 12, fontFamily: "Inter_400Regular", marginBottom: 12 },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 10, borderRadius: 10, marginBottom: 10 },
  sectionTitle: { fontSize: 13, fontFamily: "Inter_700Bold" },
  sectionCount: { fontSize: 12, fontFamily: "Inter_500Medium" },
  qCard: { borderRadius: 12, borderWidth: 1, padding: 14, marginBottom: 8 },
  qHeader: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 8 },
  qNumBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  qNumText: { fontSize: 12, fontFamily: "Inter_700Bold" },
  qTopic: { flex: 1, fontSize: 11, fontFamily: "Inter_400Regular" },
  qMetaRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  qMarks: { fontSize: 11, fontFamily: "Inter_500Medium" },
  qText: { fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 19 },
  expandedContent: { marginTop: 12, gap: 10 },
  optionsBlock: { gap: 4 },
  optionRow: { flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 8, paddingVertical: 4 },
  optionLetter: { fontSize: 13, fontFamily: "Inter_700Bold", width: 20 },
  optionText: { flex: 1, fontSize: 13, fontFamily: "Inter_400Regular" },
  modelAnswer: { borderRadius: 10, borderWidth: 1, padding: 12 },
  modelAnswerHeader: { flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 6 },
  modelAnswerLabel: { fontSize: 12, fontFamily: "Inter_700Bold" },
  modelAnswerText: { fontSize: 12, fontFamily: "Inter_400Regular", lineHeight: 18 },
  markingBlock: { borderTopWidth: 1, paddingTop: 10, gap: 6 },
  markingTitle: { fontSize: 12, fontFamily: "Inter_600SemiBold", marginBottom: 4 },
  markingPoint: { flexDirection: "row", alignItems: "flex-start", gap: 6 },
  markingPointText: { flex: 1, fontSize: 12, fontFamily: "Inter_400Regular", lineHeight: 18 },
  empty: { alignItems: "center", gap: 12, paddingVertical: 48 },
  emptyText: { fontSize: 14, fontFamily: "Inter_400Regular", textAlign: "center" },
});
