import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { STUDY_NOTES, StudyNote } from "@/constants/study-notes";
import { SUBJECTS, Subject } from "@/constants/questions";
import { useColors } from "@/hooks/useColors";

const DIFFICULTY_COLORS = {
  basic: "#006B3F",
  intermediate: "#E65100",
  advanced: "#CE1126",
};

export default function StudyNotesIndexScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [selectedSubject, setSelectedSubject] = useState<Subject | "all">("all");

  const filtered = selectedSubject === "all"
    ? STUDY_NOTES
    : STUDY_NOTES.filter((n) => n.subject === selectedSubject);

  const grouped = SUBJECTS.map((subj) => ({
    subj,
    notes: filtered.filter((n) => n.subject === subj.id),
  })).filter((g) => g.notes.length > 0);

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

      <View style={[styles.header, { backgroundColor: "#7B1FA2" + "15" }]}>
        <Feather name="book" size={26} color="#7B1FA2" />
        <View>
          <Text style={[styles.headerTitle, { color: colors.foreground }]}>Study Notes</Text>
          <Text style={[styles.headerSub, { color: colors.mutedForeground }]}>
            {STUDY_NOTES.length} topics · All BECE subjects
          </Text>
        </View>
      </View>

      {/* Subject filter */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
        <View style={styles.filterRow}>
          <TouchableOpacity
            style={[styles.chip, { borderColor: colors.border, backgroundColor: colors.muted }, selectedSubject === "all" && { backgroundColor: colors.foreground }]}
            onPress={() => setSelectedSubject("all")}
          >
            <Text style={[styles.chipText, { color: selectedSubject === "all" ? colors.background : colors.foreground }]}>All</Text>
          </TouchableOpacity>
          {SUBJECTS.map((subj) => (
            <TouchableOpacity
              key={subj.id}
              style={[styles.chip, { borderColor: colors.border, backgroundColor: colors.muted }, selectedSubject === subj.id && { backgroundColor: subj.color }]}
              onPress={() => setSelectedSubject(subj.id as Subject)}
            >
              <Feather name={subj.icon as any} size={12} color={selectedSubject === subj.id ? "#fff" : subj.color} />
              <Text style={[styles.chipText, { color: selectedSubject === subj.id ? "#fff" : colors.foreground }]}>
                {subj.name.split(" ")[0]}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <Text style={[styles.countLabel, { color: colors.mutedForeground }]}>
        {filtered.length} topic{filtered.length !== 1 ? "s" : ""}
      </Text>

      {grouped.map(({ subj, notes }) => (
        <View key={subj.id} style={styles.subjectBlock}>
          <View style={styles.subjectHeader}>
            <View style={[styles.subjectIcon, { backgroundColor: subj.color + "18" }]}>
              <Feather name={subj.icon as any} size={18} color={subj.color} />
            </View>
            <Text style={[styles.subjectName, { color: colors.foreground }]}>{subj.name}</Text>
          </View>

          {notes.map((note) => (
            <TouchableOpacity
              key={note.id}
              style={[styles.noteCard, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => router.push({ pathname: "/study-notes/[noteId]", params: { noteId: note.id } })}
              activeOpacity={0.75}
              accessibilityLabel={`${note.topic}, ${note.estimatedMinutes} minutes read`}
            >
              <View style={styles.noteTop}>
                <View style={[styles.diffBadge, { backgroundColor: DIFFICULTY_COLORS[note.difficulty] + "18" }]}>
                  <Text style={[styles.diffText, { color: DIFFICULTY_COLORS[note.difficulty] }]}>
                    {note.difficulty.charAt(0).toUpperCase() + note.difficulty.slice(1)}
                  </Text>
                </View>
                <View style={styles.readTime}>
                  <Feather name="clock" size={11} color={colors.mutedForeground} />
                  <Text style={[styles.readTimeText, { color: colors.mutedForeground }]}>{note.estimatedMinutes} min</Text>
                </View>
              </View>
              <Text style={[styles.noteTopic, { color: colors.foreground }]}>{note.topic}</Text>
              <Text style={[styles.noteSummary, { color: colors.mutedForeground }]} numberOfLines={2}>{note.summary}</Text>
              <View style={styles.noteBottom}>
                <View style={styles.tagRow}>
                  {note.tags.slice(0, 3).map((tag) => (
                    <View key={tag} style={[styles.tag, { backgroundColor: colors.muted }]}>
                      <Text style={[styles.tagText, { color: colors.mutedForeground }]}>{tag}</Text>
                    </View>
                  ))}
                </View>
                <Text style={[styles.subtopicCount, { color: colors.mutedForeground }]}>
                  {note.subtopics.length} subtopic{note.subtopics.length !== 1 ? "s" : ""}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 20 },
  back: { marginBottom: 16 },
  header: { flexDirection: "row", alignItems: "center", gap: 14, padding: 16, borderRadius: 14, marginBottom: 14 },
  headerTitle: { fontSize: 20, fontFamily: "Inter_700Bold" },
  headerSub: { fontSize: 12, fontFamily: "Inter_400Regular" },
  filterScroll: { marginBottom: 12 },
  filterRow: { flexDirection: "row", gap: 8, paddingRight: 8 },
  chip: { flexDirection: "row", alignItems: "center", gap: 5, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 16, borderWidth: 1 },
  chipText: { fontSize: 12, fontFamily: "Inter_500Medium" },
  countLabel: { fontSize: 12, fontFamily: "Inter_400Regular", marginBottom: 16 },
  subjectBlock: { marginBottom: 20 },
  subjectHeader: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 10 },
  subjectIcon: { width: 34, height: 34, borderRadius: 8, alignItems: "center", justifyContent: "center" },
  subjectName: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  noteCard: { borderRadius: 12, borderWidth: 1, padding: 14, marginBottom: 8 },
  noteTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 },
  diffBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  diffText: { fontSize: 11, fontFamily: "Inter_600SemiBold" },
  readTime: { flexDirection: "row", alignItems: "center", gap: 4 },
  readTimeText: { fontSize: 11, fontFamily: "Inter_400Regular" },
  noteTopic: { fontSize: 14, fontFamily: "Inter_600SemiBold", marginBottom: 4 },
  noteSummary: { fontSize: 12, fontFamily: "Inter_400Regular", lineHeight: 18, marginBottom: 10 },
  noteBottom: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  tagRow: { flexDirection: "row", gap: 4, flex: 1, flexWrap: "wrap" },
  tag: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
  tagText: { fontSize: 10, fontFamily: "Inter_400Regular" },
  subtopicCount: { fontSize: 11, fontFamily: "Inter_400Regular" },
});
