import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useAuth } from "@/context/AuthContext";
import { AIService } from "@/services/ai-service";
import { useColors } from "@/hooks/useColors";
import { SUBJECTS } from "@/constants/questions";

export default function AnalyticsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { user } = useAuth();

  if (!user) return null;

  const totalAnswered = user.subjectStats.reduce((a, s) => a + s.totalAnswered, 0);
  const totalCorrect = user.subjectStats.reduce((a, s) => a + s.correct, 0);
  const overallAccuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  const weak = AIService.getWeakTopics(user.subjectStats);
  const recs = AIService.getQuizRecommendations(user.subjectStats);
  const suggestions = AIService.getSmartRevisionSuggestions(user.subjectStats);

  const subjectBars = SUBJECTS.map((subj) => {
    const stat = user.subjectStats.find((s) => s.subject === subj.id);
    const acc = stat && stat.totalAnswered > 0 ? Math.round((stat.correct / stat.totalAnswered) * 100) : 0;
    return { ...subj, accuracy: acc, answered: stat?.totalAnswered ?? 0, correct: stat?.correct ?? 0 };
  });

  const earnedAchievements = user.achievements.filter((a) => a.earned).length;
  const totalAchievements = user.achievements.length;

  return (
    <ScrollView
      style={[styles.scroll, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.container,
        { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 16), paddingBottom: insets.bottom + 100 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={[styles.title, { color: colors.foreground }]}>Learning Analytics</Text>
          <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>Track your BECE progress</Text>
        </View>
        <TouchableOpacity
          style={[styles.reportBtn, { backgroundColor: colors.ghanaGreen + "15", borderColor: colors.ghanaGreen + "40" }]}
          onPress={() => router.push("/reports")}
          activeOpacity={0.8}
        >
          <Feather name="file-text" size={14} color={colors.ghanaGreen} />
          <Text style={[styles.reportBtnText, { color: colors.ghanaGreen }]}>Full Report</Text>
        </TouchableOpacity>
      </View>

      {/* Overview Cards */}
      <View style={styles.overviewGrid}>
        {[
          { label: "Total Questions", value: totalAnswered, icon: "help-circle", color: colors.ghanaGreen },
          { label: "Overall Accuracy", value: `${overallAccuracy}%`, icon: "target", color: colors.ghanaGold },
          { label: "Current Streak", value: `${user.streak}d`, icon: "zap", color: colors.ghanaRed },
          { label: "Total Score", value: user.totalScore, icon: "trending-up", color: "#1565C0" },
          { label: "Coins Earned", value: user.coins, icon: "circle", color: colors.ghanaGold },
          { label: "Achievements", value: `${earnedAchievements}/${totalAchievements}`, icon: "award", color: "#7B1FA2" },
        ].map((item) => (
          <View key={item.label} style={[styles.overviewCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.overviewIcon, { backgroundColor: item.color + "18" }]}>
              <Feather name={item.icon as any} size={18} color={item.color} />
            </View>
            <Text style={[styles.overviewValue, { color: colors.foreground }]}>{item.value}</Text>
            <Text style={[styles.overviewLabel, { color: colors.mutedForeground }]}>{item.label}</Text>
          </View>
        ))}
      </View>

      {/* Subject Breakdown */}
      <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Subject Performance</Text>
      {subjectBars.map((s) => (
        <View key={s.id} style={[styles.subjCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.subjLeft}>
            <View style={[styles.subjIcon, { backgroundColor: s.color + "18" }]}>
              <Feather name={s.icon as any} size={18} color={s.color} />
            </View>
            <View style={{ flex: 1 }}>
              <View style={styles.subjTopRow}>
                <Text style={[styles.subjName, { color: colors.foreground }]} numberOfLines={1}>{s.name}</Text>
                <Text style={[styles.subjAcc, {
                  color: s.accuracy >= 70 ? colors.correct : s.accuracy >= 50 ? colors.ghanaGold : s.answered > 0 ? colors.ghanaRed : colors.mutedForeground,
                }]}>
                  {s.answered > 0 ? `${s.accuracy}%` : "Not started"}
                </Text>
              </View>
              <View style={[styles.barTrack, { backgroundColor: colors.muted }]}>
                <View style={[
                  styles.barFill,
                  {
                    width: `${s.accuracy}%`,
                    backgroundColor: s.accuracy >= 70 ? colors.correct : s.accuracy >= 50 ? colors.ghanaGold : colors.ghanaRed,
                  },
                ]} />
              </View>
              <Text style={[styles.subjMeta, { color: colors.mutedForeground }]}>
                {s.answered > 0 ? `${s.correct}/${s.answered} correct` : "Start practising"}
              </Text>
            </View>
          </View>
          <TouchableOpacity
            style={[styles.practiceBtn, { backgroundColor: s.color + "18" }]}
            onPress={() => router.push({ pathname: "/quiz/difficulty-select", params: { subject: s.id } })}
            activeOpacity={0.7}
          >
            <Feather name="play" size={14} color={s.color} />
          </TouchableOpacity>
        </View>
      ))}

      {/* Weak Topics */}
      {weak.length > 0 && (
        <>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>⚠️ Weak Topics</Text>
          {weak.map((w) => (
            <View key={w.subject} style={[styles.weakCard, { backgroundColor: colors.ghanaRed + "08", borderColor: colors.ghanaRed + "30" }]}>
              <Feather name="alert-triangle" size={16} color={colors.ghanaRed} />
              <View style={{ flex: 1 }}>
                <Text style={[styles.weakName, { color: colors.foreground }]}>{w.subjectName}</Text>
                <Text style={[styles.weakAcc, { color: colors.mutedForeground }]}>
                  {w.accuracy}% accuracy · {w.questionsAnswered} questions answered
                </Text>
              </View>
              <View style={[styles.priorityBadge, { backgroundColor: w.priority === "critical" ? colors.ghanaRed : colors.ghanaGold + "20" }]}>
                <Text style={[styles.priorityText, { color: w.priority === "critical" ? "#fff" : colors.ghanaGold }]}>
                  {w.priority.toUpperCase()}
                </Text>
              </View>
            </View>
          ))}
        </>
      )}

      {/* Quiz Recommendations */}
      {recs.length > 0 && (
        <>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>🎯 Recommended Quizzes</Text>
          {recs.map((r, i) => (
            <TouchableOpacity
              key={i}
              style={[styles.recCard, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => router.push(r.route as any)}
              activeOpacity={0.8}
            >
              <View style={[styles.recIcon, { backgroundColor: colors.ghanaGreen + "18" }]}>
                <Feather name="play-circle" size={18} color={colors.ghanaGreen} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.recSubject, { color: colors.foreground }]}>{r.subject}</Text>
                <Text style={[styles.recReason, { color: colors.mutedForeground }]}>{r.reason}</Text>
              </View>
              <Feather name="chevron-right" size={16} color={colors.mutedForeground} />
            </TouchableOpacity>
          ))}
        </>
      )}

      {/* Smart Suggestions */}
      <Text style={[styles.sectionTitle, { color: colors.foreground }]}>💡 Study Suggestions</Text>
      {suggestions.map((s, i) => (
        <View key={i} style={[styles.suggestionCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Feather name="zap" size={14} color={colors.ghanaGold} />
          <Text style={[styles.suggestionText, { color: colors.foreground }]}>{s}</Text>
        </View>
      ))}

      {/* Actions */}
      <View style={styles.actionsRow}>
        <TouchableOpacity
          style={[styles.actionBtn, { backgroundColor: colors.ghanaGreen }]}
          onPress={() => router.push("/study-plan")}
          activeOpacity={0.85}
        >
          <Feather name="calendar" size={16} color="#fff" />
          <Text style={styles.actionBtnText}>Study Plan</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionBtn, { backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 }]}
          onPress={() => router.push("/ai-tutor")}
          activeOpacity={0.85}
        >
          <Feather name="cpu" size={16} color={colors.foreground} />
          <Text style={[styles.actionBtnText, { color: colors.foreground }]}>AI Tutor</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 20 },
  header: { flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 20 },
  title: { fontSize: 22, fontFamily: "Inter_700Bold" },
  subtitle: { fontSize: 13, fontFamily: "Inter_400Regular", marginTop: 2 },
  reportBtn: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, borderWidth: 1 },
  reportBtnText: { fontSize: 12, fontFamily: "Inter_600SemiBold" },
  overviewGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 24 },
  overviewCard: { width: "47%", alignItems: "center", padding: 14, borderRadius: 14, borderWidth: 1, gap: 6 },
  overviewIcon: { width: 40, height: 40, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  overviewValue: { fontSize: 20, fontFamily: "Inter_700Bold" },
  overviewLabel: { fontSize: 10, fontFamily: "Inter_400Regular", textAlign: "center" },
  sectionTitle: { fontSize: 15, fontFamily: "Inter_600SemiBold", marginBottom: 10, marginTop: 4 },
  subjCard: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14, borderRadius: 12, borderWidth: 1, marginBottom: 8 },
  subjLeft: { flex: 1, flexDirection: "row", alignItems: "center", gap: 10 },
  subjIcon: { width: 40, height: 40, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  subjTopRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 6 },
  subjName: { fontSize: 13, fontFamily: "Inter_500Medium", flex: 1 },
  subjAcc: { fontSize: 13, fontFamily: "Inter_700Bold" },
  barTrack: { height: 6, borderRadius: 3, overflow: "hidden", marginBottom: 4 },
  barFill: { height: "100%", borderRadius: 3 },
  subjMeta: { fontSize: 11, fontFamily: "Inter_400Regular" },
  practiceBtn: { width: 34, height: 34, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  weakCard: { flexDirection: "row", alignItems: "center", gap: 10, padding: 14, borderRadius: 12, borderWidth: 1, marginBottom: 8 },
  weakName: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  weakAcc: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 2 },
  priorityBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  priorityText: { fontSize: 10, fontFamily: "Inter_700Bold" },
  recCard: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14, borderRadius: 12, borderWidth: 1, marginBottom: 8 },
  recIcon: { width: 40, height: 40, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  recSubject: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  recReason: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 2 },
  suggestionCard: { flexDirection: "row", alignItems: "flex-start", gap: 10, padding: 12, borderRadius: 12, borderWidth: 1, marginBottom: 8 },
  suggestionText: { fontSize: 13, fontFamily: "Inter_400Regular", flex: 1, lineHeight: 20 },
  actionsRow: { flexDirection: "row", gap: 10, marginTop: 8, marginBottom: 8 },
  actionBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, height: 50, borderRadius: 14 },
  actionBtnText: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: "#fff" },
});
