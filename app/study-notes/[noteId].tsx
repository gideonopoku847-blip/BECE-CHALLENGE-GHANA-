import { Feather } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { getNoteById, StudyNote, NoteSubtopic } from "@/constants/study-notes";
import { SUBJECTS } from "@/constants/questions";
import { useColors } from "@/hooks/useColors";

const DIFFICULTY_COLORS: Record<string, string> = {
  basic: "#006B3F",
  intermediate: "#E65100",
  advanced: "#CE1126",
};

export default function StudyNoteDetailScreen() {
  const { noteId } = useLocalSearchParams<{ noteId: string }>();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [expandedSubtopics, setExpandedSubtopics] = useState<Set<number>>(new Set([0]));

  const note: StudyNote | undefined = noteId ? getNoteById(noteId) : undefined;

  if (!note) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <Feather name="alert-triangle" size={32} color={colors.mutedForeground} />
        <Text style={[styles.errorText, { color: colors.mutedForeground }]}>Note not found.</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={[styles.errorBack, { color: colors.ghanaGreen }]}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const subj = SUBJECTS.find((s) => s.id === note.subject);
  const diffColor = DIFFICULTY_COLORS[note.difficulty] ?? colors.ghanaGreen;

  const toggleSubtopic = (index: number) => {
    setExpandedSubtopics((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  const expandAll = () => setExpandedSubtopics(new Set(note.subtopics.map((_, i) => i)));
  const collapseAll = () => setExpandedSubtopics(new Set());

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

      {/* Hero card */}
      <View style={[styles.heroCard, { backgroundColor: subj?.color ?? "#006B3F" }]}>
        <View style={styles.heroTop}>
          <View style={[styles.subjectIcon, { backgroundColor: "rgba(255,255,255,0.2)" }]}>
            <Feather name={(subj?.icon ?? "book") as any} size={22} color="#fff" />
          </View>
          <View style={[styles.diffBadge, { backgroundColor: "rgba(255,255,255,0.25)" }]}>
            <Text style={styles.diffBadgeText}>{note.difficulty.charAt(0).toUpperCase() + note.difficulty.slice(1)}</Text>
          </View>
        </View>
        <Text style={styles.heroTopic}>{note.topic}</Text>
        <Text style={styles.heroSummary}>{note.summary}</Text>
        <View style={styles.heroMeta}>
          <View style={styles.heroMetaItem}>
            <Feather name="clock" size={12} color="rgba(255,255,255,0.8)" />
            <Text style={styles.heroMetaText}>{note.estimatedMinutes} min read</Text>
          </View>
          <View style={styles.heroMetaItem}>
            <Feather name="list" size={12} color="rgba(255,255,255,0.8)" />
            <Text style={styles.heroMetaText}>{note.subtopics.length} subtopics</Text>
          </View>
        </View>
      </View>

      {/* Tags */}
      <View style={styles.tagRow}>
        {note.tags.map((tag) => (
          <View key={tag} style={[styles.tag, { backgroundColor: colors.muted, borderColor: colors.border }]}>
            <Text style={[styles.tagText, { color: colors.mutedForeground }]}>{tag}</Text>
          </View>
        ))}
      </View>

      {/* Controls */}
      <View style={styles.controls}>
        <Text style={[styles.subtopicsTitle, { color: colors.foreground }]}>
          {note.subtopics.length} Subtopics
        </Text>
        <View style={styles.controlBtns}>
          <TouchableOpacity onPress={expandAll} style={[styles.controlBtn, { borderColor: colors.border }]}>
            <Text style={[styles.controlBtnText, { color: colors.foreground }]}>Expand All</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={collapseAll} style={[styles.controlBtn, { borderColor: colors.border }]}>
            <Text style={[styles.controlBtnText, { color: colors.foreground }]}>Collapse</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Subtopics */}
      {note.subtopics.map((sub: NoteSubtopic, i) => {
        const isExpanded = expandedSubtopics.has(i);
        return (
          <View key={i} style={[styles.subtopic, { borderColor: colors.border, backgroundColor: colors.card }]}>
            <TouchableOpacity
              style={styles.subtopicHeader}
              onPress={() => toggleSubtopic(i)}
              activeOpacity={0.75}
              accessibilityLabel={`${sub.title}, ${isExpanded ? "collapse" : "expand"}`}
            >
              <View style={[styles.subtopicNum, { backgroundColor: subj?.color ?? colors.ghanaGreen }]}>
                <Text style={styles.subtopicNumText}>{i + 1}</Text>
              </View>
              <Text style={[styles.subtopicTitle, { color: colors.foreground }]} numberOfLines={isExpanded ? undefined : 2}>
                {sub.title}
              </Text>
              <Feather name={isExpanded ? "chevron-up" : "chevron-down"} size={18} color={colors.mutedForeground} />
            </TouchableOpacity>

            {isExpanded && (
              <View style={styles.subtopicContent}>
                {/* Main content */}
                <Text style={[styles.contentText, { color: colors.foreground }]}>{sub.content}</Text>

                {/* Formula */}
                {sub.formula && (
                  <View style={[styles.formulaBox, { backgroundColor: subj ? subj.color + "10" : colors.muted, borderColor: subj ? subj.color + "30" : colors.border }]}>
                    <Text style={[styles.formulaLabel, { color: subj?.color ?? colors.ghanaGreen }]}>FORMULA / RULE</Text>
                    <Text style={[styles.formulaText, { color: colors.foreground }]}>{sub.formula}</Text>
                  </View>
                )}

                {/* Key points */}
                {sub.keyPoints && sub.keyPoints.length > 0 && (
                  <View style={[styles.keyPointsBox, { backgroundColor: colors.ghanaGreen + "10", borderColor: colors.ghanaGreen + "30" }]}>
                    <Text style={[styles.keyPointsLabel, { color: colors.ghanaGreen }]}>KEY POINTS TO REMEMBER</Text>
                    {sub.keyPoints.map((kp, ki) => (
                      <View key={ki} style={styles.keyPoint}>
                        <View style={[styles.keyPointDot, { backgroundColor: colors.ghanaGreen }]} />
                        <Text style={[styles.keyPointText, { color: colors.foreground }]}>{kp}</Text>
                      </View>
                    ))}
                  </View>
                )}

                {/* Examples */}
                {sub.examples && sub.examples.length > 0 && (
                  <View style={styles.examplesBlock}>
                    <Text style={[styles.examplesLabel, { color: colors.ghanaGold }]}>WORKED EXAMPLES</Text>
                    {sub.examples.map((ex, ei) => (
                      <View key={ei} style={[styles.exampleCard, { backgroundColor: colors.ghanaGold + "10", borderColor: colors.ghanaGold + "30" }]}>
                        {ex.title && (
                          <Text style={[styles.exampleTitle, { color: colors.ghanaGold }]}>{ex.title}</Text>
                        )}
                        <Text style={[styles.exampleText, { color: colors.foreground }]}>{ex.text}</Text>
                      </View>
                    ))}
                  </View>
                )}
              </View>
            )}
          </View>
        );
      })}

      {/* Study tip */}
      <View style={[styles.tipCard, { backgroundColor: colors.ghanaGold + "12", borderColor: colors.ghanaGold + "30" }]}>
        <Feather name="star" size={16} color={colors.ghanaGold} />
        <Text style={[styles.tipText, { color: colors.foreground }]}>
          After reading, try to summarise this topic in your own words without looking. Then check what you missed. This is the most effective study method!
        </Text>
      </View>

      <TouchableOpacity
        style={[styles.backToNotes, { borderColor: colors.border }]}
        onPress={() => router.back()}
        accessibilityLabel="Back to study notes list"
      >
        <Feather name="arrow-left" size={16} color={colors.foreground} />
        <Text style={[styles.backToNotesText, { color: colors.foreground }]}>Back to Study Notes</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 20 },
  center: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12 },
  errorText: { fontSize: 16, fontFamily: "Inter_400Regular" },
  errorBack: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  back: { marginBottom: 16 },
  heroCard: { borderRadius: 16, padding: 20, marginBottom: 14 },
  heroTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  subjectIcon: { width: 44, height: 44, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  diffBadge: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 10 },
  diffBadgeText: { fontSize: 12, fontFamily: "Inter_600SemiBold", color: "#fff" },
  heroTopic: { fontSize: 20, fontFamily: "Inter_700Bold", color: "#fff", marginBottom: 6 },
  heroSummary: { fontSize: 13, fontFamily: "Inter_400Regular", color: "rgba(255,255,255,0.8)", lineHeight: 20, marginBottom: 14 },
  heroMeta: { flexDirection: "row", gap: 16 },
  heroMetaItem: { flexDirection: "row", alignItems: "center", gap: 4 },
  heroMetaText: { fontSize: 12, fontFamily: "Inter_400Regular", color: "rgba(255,255,255,0.8)" },
  tagRow: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginBottom: 16 },
  tag: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10, borderWidth: 1 },
  tagText: { fontSize: 11, fontFamily: "Inter_400Regular" },
  controls: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 14 },
  subtopicsTitle: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  controlBtns: { flexDirection: "row", gap: 8 },
  controlBtn: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8, borderWidth: 1 },
  controlBtnText: { fontSize: 11, fontFamily: "Inter_500Medium" },
  subtopic: { borderRadius: 14, borderWidth: 1, overflow: "hidden", marginBottom: 10 },
  subtopicHeader: { flexDirection: "row", alignItems: "flex-start", gap: 12, padding: 14 },
  subtopicNum: { width: 28, height: 28, borderRadius: 8, alignItems: "center", justifyContent: "center", marginTop: 2 },
  subtopicNumText: { fontSize: 13, fontFamily: "Inter_700Bold", color: "#fff" },
  subtopicTitle: { flex: 1, fontSize: 14, fontFamily: "Inter_600SemiBold", lineHeight: 21 },
  subtopicContent: { paddingHorizontal: 16, paddingBottom: 16, paddingTop: 0, gap: 14 },
  contentText: { fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 21 },
  formulaBox: { borderRadius: 10, borderWidth: 1, padding: 12 },
  formulaLabel: { fontSize: 10, fontFamily: "Inter_700Bold", letterSpacing: 0.8, marginBottom: 6 },
  formulaText: { fontSize: 13, fontFamily: "Inter_500Medium", lineHeight: 20, fontStyle: "italic" },
  keyPointsBox: { borderRadius: 10, borderWidth: 1, padding: 12, gap: 8 },
  keyPointsLabel: { fontSize: 10, fontFamily: "Inter_700Bold", letterSpacing: 0.8, marginBottom: 2 },
  keyPoint: { flexDirection: "row", alignItems: "flex-start", gap: 8 },
  keyPointDot: { width: 6, height: 6, borderRadius: 3, marginTop: 6 },
  keyPointText: { flex: 1, fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 20 },
  examplesBlock: { gap: 8 },
  examplesLabel: { fontSize: 10, fontFamily: "Inter_700Bold", letterSpacing: 0.8 },
  exampleCard: { borderRadius: 10, borderWidth: 1, padding: 12 },
  exampleTitle: { fontSize: 12, fontFamily: "Inter_700Bold", marginBottom: 4 },
  exampleText: { fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 20 },
  tipCard: { flexDirection: "row", gap: 10, padding: 14, borderRadius: 12, borderWidth: 1, marginTop: 8, marginBottom: 14, alignItems: "flex-start" },
  tipText: { flex: 1, fontSize: 12, fontFamily: "Inter_400Regular", lineHeight: 19 },
  backToNotes: { flexDirection: "row", alignItems: "center", gap: 8, height: 46, borderRadius: 12, borderWidth: 1, justifyContent: "center" },
  backToNotesText: { fontSize: 14, fontFamily: "Inter_500Medium" },
});
