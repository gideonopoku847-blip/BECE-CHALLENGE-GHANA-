import { Feather } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { db } from "@/firebase/config";
import { collection, getCountFromServer } from "firebase/firestore";

import { Difficulty, Question, Subject, SUBJECTS } from "@/constants/questions";
import { SECTION_B_QUESTIONS } from "@/constants/section-b-questions";
import { STUDY_NOTES } from "@/constants/study-notes";
import { PAST_QUESTIONS } from "@/constants/past-questions";
import { offlineCache } from "@/services/offline-cache";
import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";

const STORAGE_KEY = "@bece_custom_questions";
const DIFFICULTIES: Difficulty[] = ["easy", "medium", "hard"];

type AdminTab = "overview" | "questions" | "content";

export default function AdminScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [customQuestions, setCustomQuestions] = useState<Question[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [totalUsers, setTotalUsers] = useState<number | null>(null);
  const [cacheSize, setCacheSize] = useState<number>(0);
  const [form, setForm] = useState({
    question: "",
    options: ["", "", "", ""],
    correctIndex: 0,
    explanation: "",
    subject: "mathematics" as Subject,
    difficulty: "easy" as Difficulty,
  });

  useEffect(() => {
    if (!user?.isAdmin) {
      Alert.alert("Access Denied", "You don't have admin access.", [{ text: "OK", onPress: () => router.back() }]);
      return;
    }
    loadCustomQuestions();
    loadUserCount();
    loadCacheSize();
  }, []);

  const loadUserCount = async () => {
    try {
      const snap = await getCountFromServer(collection(db, "users"));
      setTotalUsers(snap.data().count);
    } catch {
      setTotalUsers(null);
    }
  };

  const loadCacheSize = async () => {
    const size = await offlineCache.getCacheSize();
    setCacheSize(size);
  };

  const loadCustomQuestions = async () => {
    const stored = await AsyncStorage.getItem(STORAGE_KEY);
    if (stored) setCustomQuestions(JSON.parse(stored));
  };

  const saveCustomQuestions = async (qs: Question[]) => {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(qs));
    setCustomQuestions(qs);
  };

  const handleAdd = async () => {
    if (!form.question.trim() || form.options.some((o) => !o.trim()) || !form.explanation.trim()) {
      Alert.alert("Error", "Please fill in all fields.");
      return;
    }
    const newQ: Question = { id: "custom_" + Date.now(), ...form };
    await saveCustomQuestions([...customQuestions, newQ]);
    setForm({ question: "", options: ["", "", "", ""], correctIndex: 0, explanation: "", subject: "mathematics", difficulty: "easy" });
    setShowForm(false);
    Alert.alert("Success", "Question added successfully!");
  };

  const handleDelete = (id: string) => {
    Alert.alert("Delete Question", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => saveCustomQuestions(customQuestions.filter((q) => q.id !== id)) },
    ]);
  };

  const handleClearCache = () => {
    Alert.alert("Clear Cache", "This will remove all cached data. The app will re-fetch on next use.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Clear", style: "destructive", onPress: async () => {
          await offlineCache.clear();
          setCacheSize(0);
          Alert.alert("Done", "Cache cleared.");
        }
      },
    ]);
  };

  const contentStats = [
    { label: "MCQ Questions", value: 200, icon: "help-circle", color: colors.ghanaGreen },
    { label: "Section B Questions", value: SECTION_B_QUESTIONS.length, icon: "edit-3", color: "#1565C0" },
    { label: "Study Notes", value: STUDY_NOTES.length, icon: "book", color: "#7B1FA2" },
    { label: "Past Questions", value: PAST_QUESTIONS.length, icon: "archive", color: colors.ghanaGold },
    { label: "Custom MCQs", value: customQuestions.length, icon: "plus-circle", color: colors.ghanaRed },
    { label: "Registered Users", value: totalUsers ?? "—", icon: "users", color: colors.ghanaGreen },
  ];

  const tabs: { id: AdminTab; label: string; icon: string }[] = [
    { id: "overview", label: "Overview", icon: "grid" },
    { id: "questions", label: "MCQ Manager", icon: "help-circle" },
    { id: "content", label: "Content Stats", icon: "book-open" },
  ];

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

      <View style={[styles.headerCard, { backgroundColor: colors.ghanaGreen }]}>
        <Feather name="shield" size={28} color="#FCD116" />
        <View>
          <Text style={styles.headerTitle}>Admin Panel</Text>
          <Text style={styles.headerSub}>BECE Challenge Ghana · Content Manager</Text>
        </View>
      </View>

      {/* Tabs */}
      <View style={[styles.tabBar, { backgroundColor: colors.card, borderColor: colors.border }]}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.id}
            style={[styles.tabBtn, activeTab === tab.id && { backgroundColor: colors.ghanaGreen }]}
            onPress={() => setActiveTab(tab.id)}
            accessibilityLabel={tab.label}
          >
            <Feather name={tab.icon as any} size={14} color={activeTab === tab.id ? "#fff" : colors.mutedForeground} />
            <Text style={[styles.tabBtnText, { color: activeTab === tab.id ? "#fff" : colors.mutedForeground }]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Overview Tab */}
      {activeTab === "overview" && (
        <>
          <View style={styles.statsGrid}>
            {contentStats.map((stat) => (
              <View key={stat.label} style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <View style={[styles.statIcon, { backgroundColor: stat.color + "18" }]}>
                  <Feather name={stat.icon as any} size={18} color={stat.color} />
                </View>
                <Text style={[styles.statValue, { color: colors.foreground }]}>{stat.value}</Text>
                <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>{stat.label}</Text>
              </View>
            ))}
          </View>

          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>System</Text>
          <View style={[styles.systemCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.systemRow}>
              <View style={[styles.systemIcon, { backgroundColor: colors.ghanaGold + "18" }]}>
                <Feather name="database" size={16} color={colors.ghanaGold} />
              </View>
              <Text style={[styles.systemLabel, { color: colors.foreground }]}>Offline Cache Entries</Text>
              <Text style={[styles.systemValue, { color: colors.foreground }]}>{cacheSize}</Text>
            </View>
            <View style={[styles.systemDivider, { backgroundColor: colors.border }]} />
            <TouchableOpacity style={styles.systemRow} onPress={handleClearCache} activeOpacity={0.7}>
              <View style={[styles.systemIcon, { backgroundColor: colors.ghanaRed + "18" }]}>
                <Feather name="trash-2" size={16} color={colors.ghanaRed} />
              </View>
              <Text style={[styles.systemLabel, { color: colors.ghanaRed }]}>Clear Offline Cache</Text>
              <Feather name="chevron-right" size={16} color={colors.mutedForeground} />
            </TouchableOpacity>
            <View style={[styles.systemDivider, { backgroundColor: colors.border }]} />
            <View style={styles.systemRow}>
              <View style={[styles.systemIcon, { backgroundColor: colors.ghanaGreen + "18" }]}>
                <Feather name="user" size={16} color={colors.ghanaGreen} />
              </View>
              <Text style={[styles.systemLabel, { color: colors.foreground }]}>Admin Email</Text>
              <Text style={[styles.systemValue, { color: colors.mutedForeground }]}>{user?.email}</Text>
            </View>
          </View>

          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Content Overview</Text>
          <View style={[styles.contentCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            {[
              { label: "Section B subjects covered", value: "4/4", good: true },
              { label: "Study notes per subject", value: "2-4 topics", good: true },
              { label: "Past question years", value: "2021, 2022, 2023", good: true },
              { label: "MCQ questions per subject", value: "~50 each", good: true },
              { label: "Offline capability", value: "Enabled", good: true },
            ].map((item, i, arr) => (
              <View key={item.label} style={[styles.contentRow, i < arr.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border }]}>
                <Feather name={item.good ? "check-circle" : "alert-circle"} size={14} color={item.good ? colors.correct : colors.ghanaGold} />
                <Text style={[styles.contentLabel, { color: colors.foreground }]}>{item.label}</Text>
                <Text style={[styles.contentValue, { color: colors.mutedForeground }]}>{item.value}</Text>
              </View>
            ))}
          </View>
        </>
      )}

      {/* MCQ Manager Tab */}
      {activeTab === "questions" && (
        <>
          <TouchableOpacity
            style={[styles.addBtn, { backgroundColor: colors.ghanaGreen }]}
            onPress={() => setShowForm(!showForm)}
            activeOpacity={0.85}
          >
            <Feather name={showForm ? "x" : "plus"} size={20} color="#fff" />
            <Text style={styles.addBtnText}>{showForm ? "Cancel" : "Add New MCQ Question"}</Text>
          </TouchableOpacity>

          {showForm && (
            <View style={[styles.form, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Text style={[styles.formTitle, { color: colors.foreground }]}>New Question</Text>
              <View style={styles.row2}>
                <View style={styles.halfField}>
                  <Text style={[styles.label, { color: colors.foreground }]}>Subject</Text>
                  <View style={[styles.picker, { backgroundColor: colors.muted, borderColor: colors.border }]}>
                    {SUBJECTS.map((s) => (
                      <TouchableOpacity
                        key={s.id}
                        style={[styles.pickerOpt, form.subject === s.id && { backgroundColor: colors.ghanaGreen + "25" }]}
                        onPress={() => setForm((f) => ({ ...f, subject: s.id }))}
                      >
                        <Text style={[styles.pickerOptText, { color: form.subject === s.id ? colors.ghanaGreen : colors.mutedForeground }]} numberOfLines={1}>
                          {s.name.split(" ")[0]}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
                <View style={styles.halfField}>
                  <Text style={[styles.label, { color: colors.foreground }]}>Difficulty</Text>
                  <View style={[styles.picker, { backgroundColor: colors.muted, borderColor: colors.border }]}>
                    {DIFFICULTIES.map((d) => (
                      <TouchableOpacity
                        key={d}
                        style={[styles.pickerOpt, form.difficulty === d && { backgroundColor: colors.ghanaGreen + "25" }]}
                        onPress={() => setForm((f) => ({ ...f, difficulty: d }))}
                      >
                        <Text style={[styles.pickerOptText, { color: form.difficulty === d ? colors.ghanaGreen : colors.mutedForeground }]}>
                          {d.charAt(0).toUpperCase() + d.slice(1)}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              </View>

              <View style={styles.field}>
                <Text style={[styles.label, { color: colors.foreground }]}>Question</Text>
                <TextInput
                  style={[styles.textarea, { backgroundColor: colors.muted, borderColor: colors.border, color: colors.foreground }]}
                  multiline numberOfLines={3}
                  value={form.question}
                  onChangeText={(t) => setForm((f) => ({ ...f, question: t }))}
                  placeholder="Enter the question..."
                  placeholderTextColor={colors.mutedForeground}
                />
              </View>

              {["A", "B", "C", "D"].map((letter, i) => (
                <View key={i} style={styles.field}>
                  <View style={styles.optLabelRow}>
                    <Text style={[styles.label, { color: colors.foreground }]}>Option {letter}</Text>
                    <TouchableOpacity
                      style={[styles.correctMark, form.correctIndex === i && { backgroundColor: colors.ghanaGreen }]}
                      onPress={() => setForm((f) => ({ ...f, correctIndex: i }))}
                    >
                      <Feather name="check" size={12} color={form.correctIndex === i ? "#fff" : colors.mutedForeground} />
                      <Text style={[styles.correctMarkText, { color: form.correctIndex === i ? "#fff" : colors.mutedForeground }]}>Correct</Text>
                    </TouchableOpacity>
                  </View>
                  <TextInput
                    style={[styles.inputField, { backgroundColor: colors.muted, borderColor: form.correctIndex === i ? colors.ghanaGreen : colors.border, color: colors.foreground }]}
                    value={form.options[i]}
                    onChangeText={(t) => setForm((f) => ({ ...f, options: f.options.map((o, j) => j === i ? t : o) }))}
                    placeholder={`Option ${letter}...`}
                    placeholderTextColor={colors.mutedForeground}
                  />
                </View>
              ))}

              <View style={styles.field}>
                <Text style={[styles.label, { color: colors.foreground }]}>Explanation</Text>
                <TextInput
                  style={[styles.textarea, { backgroundColor: colors.muted, borderColor: colors.border, color: colors.foreground }]}
                  multiline numberOfLines={2}
                  value={form.explanation}
                  onChangeText={(t) => setForm((f) => ({ ...f, explanation: t }))}
                  placeholder="Explain the correct answer..."
                  placeholderTextColor={colors.mutedForeground}
                />
              </View>

              <TouchableOpacity style={[styles.saveBtn, { backgroundColor: colors.ghanaGreen }]} onPress={handleAdd} activeOpacity={0.85}>
                <Text style={styles.saveBtnText}>Save Question</Text>
              </TouchableOpacity>
            </View>
          )}

          {customQuestions.length === 0 && (
            <View style={styles.empty}>
              <Feather name="inbox" size={32} color={colors.mutedForeground} />
              <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>No custom questions yet. Add one above.</Text>
            </View>
          )}

          {customQuestions.map((q) => (
            <View key={q.id} style={[styles.qCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={styles.qCardHeader}>
                <View style={styles.qCardMeta}>
                  <Text style={[styles.qCardSubject, { color: colors.ghanaGreen }]}>{q.subject}</Text>
                  <Text style={[styles.qCardDiff, { color: colors.mutedForeground }]}>{q.difficulty}</Text>
                </View>
                <TouchableOpacity onPress={() => handleDelete(q.id)} accessibilityLabel="Delete question">
                  <Feather name="trash-2" size={16} color={colors.ghanaRed} />
                </TouchableOpacity>
              </View>
              <Text style={[styles.qCardText, { color: colors.foreground }]} numberOfLines={2}>{q.question}</Text>
            </View>
          ))}
        </>
      )}

      {/* Content Stats Tab */}
      {activeTab === "content" && (
        <>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Study Notes by Subject</Text>
          {SUBJECTS.map((subj) => {
            const notes = STUDY_NOTES.filter((n) => n.subject === subj.id);
            return (
              <View key={subj.id} style={[styles.contentDetailCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <View style={[styles.contentDetailIcon, { backgroundColor: subj.color + "18" }]}>
                  <Feather name={subj.icon as any} size={16} color={subj.color} />
                </View>
                <View style={styles.contentDetailInfo}>
                  <Text style={[styles.contentDetailTitle, { color: colors.foreground }]}>{subj.name}</Text>
                  <Text style={[styles.contentDetailSub, { color: colors.mutedForeground }]}>
                    {notes.length} note{notes.length !== 1 ? "s" : ""} · {notes.reduce((sum, n) => sum + n.subtopics.length, 0)} subtopics
                  </Text>
                  <Text style={[styles.contentDetailTags, { color: colors.mutedForeground }]} numberOfLines={1}>
                    {notes.map((n) => n.topic).join(" · ")}
                  </Text>
                </View>
              </View>
            );
          })}

          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Section B by Subject</Text>
          {SUBJECTS.map((subj) => {
            const sbs = SECTION_B_QUESTIONS.filter((q) => q.subject === subj.id);
            return (
              <View key={subj.id} style={[styles.contentDetailCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <View style={[styles.contentDetailIcon, { backgroundColor: subj.color + "18" }]}>
                  <Feather name={subj.icon as any} size={16} color={subj.color} />
                </View>
                <View style={styles.contentDetailInfo}>
                  <Text style={[styles.contentDetailTitle, { color: colors.foreground }]}>{subj.name}</Text>
                  <Text style={[styles.contentDetailSub, { color: colors.mutedForeground }]}>
                    {sbs.length} question{sbs.length !== 1 ? "s" : ""} · {sbs.reduce((sum, q) => sum + q.totalMarks, 0)} total marks
                  </Text>
                  <Text style={[styles.contentDetailTags, { color: colors.mutedForeground }]} numberOfLines={1}>
                    Types: {[...new Set(sbs.map((q) => q.type))].join(", ")}
                  </Text>
                </View>
              </View>
            );
          })}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 20 },
  back: { marginBottom: 16 },
  headerCard: { flexDirection: "row", alignItems: "center", gap: 14, padding: 20, borderRadius: 16, marginBottom: 16 },
  headerTitle: { fontSize: 20, fontFamily: "Inter_700Bold", color: "#fff" },
  headerSub: { fontSize: 12, fontFamily: "Inter_400Regular", color: "rgba(255,255,255,0.75)" },
  tabBar: { flexDirection: "row", borderRadius: 12, borderWidth: 1, overflow: "hidden", marginBottom: 16 },
  tabBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 4, paddingVertical: 10, paddingHorizontal: 6 },
  tabBtnText: { fontSize: 11, fontFamily: "Inter_600SemiBold" },
  statsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 20 },
  statCard: { width: "47%", alignItems: "center", padding: 14, borderRadius: 12, borderWidth: 1, gap: 6 },
  statIcon: { width: 40, height: 40, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  statValue: { fontSize: 20, fontFamily: "Inter_700Bold" },
  statLabel: { fontSize: 10, fontFamily: "Inter_400Regular", textAlign: "center" },
  sectionTitle: { fontSize: 15, fontFamily: "Inter_600SemiBold", marginBottom: 10 },
  systemCard: { borderRadius: 12, borderWidth: 1, marginBottom: 20, overflow: "hidden" },
  systemRow: { flexDirection: "row", alignItems: "center", gap: 10, padding: 14 },
  systemIcon: { width: 34, height: 34, borderRadius: 8, alignItems: "center", justifyContent: "center" },
  systemLabel: { flex: 1, fontSize: 13, fontFamily: "Inter_500Medium" },
  systemValue: { fontSize: 12, fontFamily: "Inter_400Regular" },
  systemDivider: { height: 1 },
  contentCard: { borderRadius: 12, borderWidth: 1, marginBottom: 20, overflow: "hidden" },
  contentRow: { flexDirection: "row", alignItems: "center", gap: 10, padding: 12 },
  contentLabel: { flex: 1, fontSize: 13, fontFamily: "Inter_400Regular" },
  contentValue: { fontSize: 12, fontFamily: "Inter_500Medium" },
  addBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, height: 50, borderRadius: 14, marginBottom: 16 },
  addBtnText: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: "#fff" },
  form: { borderRadius: 14, borderWidth: 1, padding: 16, marginBottom: 20, gap: 14 },
  formTitle: { fontSize: 16, fontFamily: "Inter_600SemiBold" },
  row2: { flexDirection: "row", gap: 12 },
  halfField: { flex: 1, gap: 6 },
  field: { gap: 6 },
  label: { fontSize: 13, fontFamily: "Inter_500Medium" },
  picker: { borderRadius: 8, borderWidth: 1, overflow: "hidden" },
  pickerOpt: { paddingVertical: 8, paddingHorizontal: 10 },
  pickerOptText: { fontSize: 12, fontFamily: "Inter_500Medium" },
  textarea: { borderRadius: 10, borderWidth: 1, padding: 10, fontSize: 14, fontFamily: "Inter_400Regular", minHeight: 70, textAlignVertical: "top" },
  inputField: { borderRadius: 10, borderWidth: 1.5, height: 44, paddingHorizontal: 12, fontSize: 14, fontFamily: "Inter_400Regular" },
  optLabelRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  correctMark: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, borderWidth: 1, borderColor: "#ccc" },
  correctMarkText: { fontSize: 11, fontFamily: "Inter_500Medium" },
  saveBtn: { height: 46, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  saveBtnText: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: "#fff" },
  empty: { alignItems: "center", gap: 10, paddingVertical: 32 },
  emptyText: { fontSize: 13, fontFamily: "Inter_400Regular", textAlign: "center" },
  qCard: { borderRadius: 12, borderWidth: 1, padding: 14, marginBottom: 8, gap: 8 },
  qCardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  qCardMeta: { flexDirection: "row", gap: 8 },
  qCardSubject: { fontSize: 12, fontFamily: "Inter_600SemiBold" },
  qCardDiff: { fontSize: 12, fontFamily: "Inter_400Regular" },
  qCardText: { fontSize: 13, fontFamily: "Inter_400Regular" },
  contentDetailCard: { flexDirection: "row", alignItems: "flex-start", gap: 12, padding: 14, borderRadius: 12, borderWidth: 1, marginBottom: 8 },
  contentDetailIcon: { width: 36, height: 36, borderRadius: 8, alignItems: "center", justifyContent: "center", marginTop: 2 },
  contentDetailInfo: { flex: 1, gap: 3 },
  contentDetailTitle: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  contentDetailSub: { fontSize: 12, fontFamily: "Inter_400Regular" },
  contentDetailTags: { fontSize: 11, fontFamily: "Inter_400Regular" },
});
