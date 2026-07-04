import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { SECTION_B_QUESTIONS, SectionBQuestion } from "@/constants/section-b-questions";
import { SUBJECTS } from "@/constants/questions";
import { useSectionB } from "@/context/SectionBContext";
import { useColors } from "@/hooks/useColors";

const TYPE_LABELS: Record<string, { label: string; icon: string; color: string }> = {
  essay: { label: "Essay", icon: "edit-3", color: "#006B3F" },
  letter: { label: "Letter", icon: "mail", color: "#1565C0" },
  structured: { label: "Structured", icon: "list", color: "#E65100" },
  comprehension: { label: "Comprehension", icon: "book-open", color: "#7B1FA2" },
};

export default function SectionBIndexScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { startSession } = useSectionB();

  const handleSelect = (question: SectionBQuestion) => {
    startSession(question);
    router.push("/section-b/play");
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

      <View style={[styles.header, { backgroundColor: "#1565C0" + "15" }]}>
        <Feather name="edit-3" size={26} color="#1565C0" />
        <View style={styles.headerText}>
          <Text style={[styles.headerTitle, { color: colors.foreground }]}>Section B</Text>
          <Text style={[styles.headerSub, { color: colors.mutedForeground }]}>Written Answers · Essays · Letters</Text>
        </View>
      </View>

      <View style={[styles.infoCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Feather name="info" size={16} color={colors.mutedForeground} />
        <Text style={[styles.infoText, { color: colors.mutedForeground }]}>
          Write your answer, then review the model answer and mark yourself honestly. Self-assessment builds exam confidence.
        </Text>
      </View>

      {SUBJECTS.map((subj) => {
        const subjectQs = SECTION_B_QUESTIONS.filter((q) => q.subject === subj.id);
        if (subjectQs.length === 0) return null;
        return (
          <View key={subj.id} style={styles.subjectBlock}>
            <View style={styles.subjectHeader}>
              <View style={[styles.subjectIcon, { backgroundColor: subj.color + "18" }]}>
                <Feather name={subj.icon as any} size={18} color={subj.color} />
              </View>
              <Text style={[styles.subjectName, { color: colors.foreground }]}>{subj.name}</Text>
              <Text style={[styles.subjectCount, { color: colors.mutedForeground }]}>{subjectQs.length} questions</Text>
            </View>

            {subjectQs.map((q) => {
              const typeInfo = TYPE_LABELS[q.type] ?? TYPE_LABELS.structured;
              return (
                <TouchableOpacity
                  key={q.id}
                  style={[styles.questionCard, { backgroundColor: colors.card, borderColor: colors.border }]}
                  onPress={() => handleSelect(q)}
                  activeOpacity={0.75}
                  accessibilityLabel={`${q.title}, ${typeInfo.label}, ${q.totalMarks} marks`}
                >
                  <View style={styles.qTop}>
                    <View style={[styles.typeBadge, { backgroundColor: typeInfo.color + "18" }]}>
                      <Feather name={typeInfo.icon as any} size={12} color={typeInfo.color} />
                      <Text style={[styles.typeBadgeText, { color: typeInfo.color }]}>{typeInfo.label}</Text>
                    </View>
                    <View style={styles.qMeta}>
                      <Feather name="clock" size={12} color={colors.mutedForeground} />
                      <Text style={[styles.qMetaText, { color: colors.mutedForeground }]}>{q.timeAllowed} min</Text>
                      <Feather name="target" size={12} color={colors.mutedForeground} />
                      <Text style={[styles.qMetaText, { color: colors.mutedForeground }]}>{q.totalMarks} marks</Text>
                    </View>
                  </View>
                  <Text style={[styles.qTitle, { color: colors.foreground }]}>{q.title}</Text>
                  {q.topic && (
                    <Text style={[styles.qTopic, { color: colors.mutedForeground }]}>{q.topic}</Text>
                  )}
                  <View style={styles.qBottom}>
                    <Text style={[styles.qParts, { color: colors.mutedForeground }]}>
                      {q.parts.length} part{q.parts.length !== 1 ? "s" : ""}
                    </Text>
                    <Feather name="chevron-right" size={16} color={colors.mutedForeground} />
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 20 },
  back: { marginBottom: 16 },
  header: { flexDirection: "row", alignItems: "center", gap: 14, padding: 16, borderRadius: 14, marginBottom: 12 },
  headerText: { flex: 1 },
  headerTitle: { fontSize: 20, fontFamily: "Inter_700Bold" },
  headerSub: { fontSize: 13, fontFamily: "Inter_400Regular", marginTop: 2 },
  infoCard: { flexDirection: "row", gap: 10, padding: 14, borderRadius: 12, borderWidth: 1, marginBottom: 20, alignItems: "flex-start" },
  infoText: { flex: 1, fontSize: 12, fontFamily: "Inter_400Regular", lineHeight: 18 },
  subjectBlock: { marginBottom: 20 },
  subjectHeader: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 10 },
  subjectIcon: { width: 34, height: 34, borderRadius: 8, alignItems: "center", justifyContent: "center" },
  subjectName: { flex: 1, fontSize: 15, fontFamily: "Inter_600SemiBold" },
  subjectCount: { fontSize: 12, fontFamily: "Inter_400Regular" },
  questionCard: { borderRadius: 12, borderWidth: 1, padding: 14, marginBottom: 8 },
  qTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 },
  typeBadge: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  typeBadgeText: { fontSize: 11, fontFamily: "Inter_600SemiBold" },
  qMeta: { flexDirection: "row", alignItems: "center", gap: 4 },
  qMetaText: { fontSize: 11, fontFamily: "Inter_400Regular", marginRight: 4 },
  qTitle: { fontSize: 14, fontFamily: "Inter_600SemiBold", marginBottom: 2 },
  qTopic: { fontSize: 12, fontFamily: "Inter_400Regular", marginBottom: 8 },
  qBottom: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 4 },
  qParts: { fontSize: 12, fontFamily: "Inter_400Regular" },
});
