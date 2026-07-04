import { Feather } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { db } from "@/firebase/config";
import { collection, getCountFromServer } from "firebase/firestore";

import { Difficulty, Question, Subject, SUBJECTS } from "@/constants/questions";
import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";

const STORAGE_KEY = "@bece_custom_questions";

const DIFFICULTIES: Difficulty[] = ["easy", "medium", "hard"];

export default function AdminScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const [customQuestions, setCustomQuestions] = useState<Question[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [totalUsers, setTotalUsers] = useState<number | null>(null);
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
  }, []);

  const loadUserCount = async () => {
    try {
      const snap = await getCountFromServer(collection(db, "users"));
      setTotalUsers(snap.data().count);
    } catch {
      setTotalUsers(null);
    }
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
    const newQ: Question = {
      id: "custom_" + Date.now(),
      ...form,
    };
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

  return (
    <ScrollView
      style={[styles.scroll, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.container,
        { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 20), paddingBottom: insets.bottom + 32 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <TouchableOpacity style={styles.back} onPress={() => router.back()}>
        <Feather name="arrow-left" size={22} color={colors.foreground} />
      </TouchableOpacity>

      <View style={[styles.headerCard, { backgroundColor: colors.ghanaGreen }]}>
        <Feather name="shield" size={28} color="#FCD116" />
        <View>
          <Text style={styles.headerTitle}>Admin Panel</Text>
          <Text style={styles.headerSub}>Manage quiz content</Text>
        </View>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        <View style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Feather name="help-circle" size={20} color={colors.ghanaGreen} />
          <Text style={[styles.statValue, { color: colors.foreground }]}>{customQuestions.length}</Text>
          <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Custom Questions</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Feather name="database" size={20} color="#1565C0" />
          <Text style={[styles.statValue, { color: colors.foreground }]}>200</Text>
          <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Built-in Questions</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Feather name="users" size={20} color={colors.ghanaRed} />
          <Text style={[styles.statValue, { color: colors.foreground }]}>
            {totalUsers === null ? "—" : totalUsers}
          </Text>
          <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Users</Text>
        </View>
      </View>

      {/* Add Question Button */}
      <TouchableOpacity
        style={[styles.addBtn, { backgroundColor: colors.ghanaGreen }]}
        onPress={() => setShowForm(!showForm)}
        activeOpacity={0.85}
      >
        <Feather name={showForm ? "x" : "plus"} size={20} color="#fff" />
        <Text style={styles.addBtnText}>{showForm ? "Cancel" : "Add New Question"}</Text>
      </TouchableOpacity>

      {/* Add Form */}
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
                    style={[styles.pickerOpt, form.subject === s.id && { backgroundColor: colors.primary + "25" }]}
                    onPress={() => setForm((f) => ({ ...f, subject: s.id }))}
                  >
                    <Text style={[styles.pickerOptText, { color: form.subject === s.id ? colors.primary : colors.mutedForeground }]} numberOfLines={1}>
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
                    style={[styles.pickerOpt, form.difficulty === d && { backgroundColor: colors.primary + "25" }]}
                    onPress={() => setForm((f) => ({ ...f, difficulty: d }))}
                  >
                    <Text style={[styles.pickerOptText, { color: form.difficulty === d ? colors.primary : colors.mutedForeground }]}>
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
              multiline
              numberOfLines={3}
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
              multiline
              numberOfLines={2}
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

      {/* Custom Questions List */}
      {customQuestions.length > 0 && (
        <>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Custom Questions ({customQuestions.length})</Text>
          {customQuestions.map((q) => (
            <View key={q.id} style={[styles.qCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={styles.qCardHeader}>
                <View style={styles.qCardMeta}>
                  <Text style={[styles.qCardSubject, { color: colors.primary }]}>{q.subject}</Text>
                  <Text style={[styles.qCardDiff, { color: colors.mutedForeground }]}>{q.difficulty}</Text>
                </View>
                <TouchableOpacity onPress={() => handleDelete(q.id)}>
                  <Feather name="trash-2" size={16} color={colors.destructive} />
                </TouchableOpacity>
              </View>
              <Text style={[styles.qCardText, { color: colors.foreground }]} numberOfLines={2}>{q.question}</Text>
            </View>
          ))}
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
  headerSub: { fontSize: 13, fontFamily: "Inter_400Regular", color: "rgba(255,255,255,0.75)" },
  statsRow: { flexDirection: "row", gap: 10, marginBottom: 16 },
  statCard: { flex: 1, alignItems: "center", padding: 12, borderRadius: 12, borderWidth: 1, gap: 4 },
  statValue: { fontSize: 18, fontFamily: "Inter_700Bold" },
  statLabel: { fontSize: 10, fontFamily: "Inter_400Regular", textAlign: "center" },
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
  correctMark: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, backgroundColor: "transparent", borderWidth: 1, borderColor: "#ccc" },
  correctMarkText: { fontSize: 11, fontFamily: "Inter_500Medium" },
  saveBtn: { height: 46, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  saveBtnText: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: "#fff" },
  sectionTitle: { fontSize: 16, fontFamily: "Inter_600SemiBold", marginBottom: 10 },
  qCard: { borderRadius: 12, borderWidth: 1, padding: 14, marginBottom: 8, gap: 8 },
  qCardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  qCardMeta: { flexDirection: "row", gap: 8 },
  qCardSubject: { fontSize: 12, fontFamily: "Inter_600SemiBold" },
  qCardDiff: { fontSize: 12, fontFamily: "Inter_400Regular" },
  qCardText: { fontSize: 13, fontFamily: "Inter_400Regular" },
});
