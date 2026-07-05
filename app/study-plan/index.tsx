import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useAuth } from "@/context/AuthContext";
import { AIService, StudyGoal, StudyPlanDay, WeakTopic } from "@/services/ai-service";
import { useColors } from "@/hooks/useColors";

export default function StudyPlanScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const [plan, setPlan] = useState<StudyPlanDay[]>([]);
  const [goal, setGoal] = useState<StudyGoal | null>(null);
  const [weak, setWeak] = useState<WeakTopic[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAll();
  }, []);

  const loadAll = async () => {
    if (!user) return;
    const [p, g] = await Promise.all([
      AIService.getStudyPlanCached(user.subjectStats, user.streak),
      AIService.getDailyGoal(),
    ]);
    const w = AIService.getWeakTopics(user.subjectStats);
    const s = AIService.getSmartRevisionSuggestions(user.subjectStats);
    setPlan(p);
    setGoal(g);
    setWeak(w);
    setSuggestions(s);
    setLoading(false);
  };

  const priorityColor = (p: string) => {
    if (p === "high") return colors.ghanaRed;
    if (p === "medium") return colors.ghanaGold;
    return colors.ghanaGreen;
  };

  if (loading) {
    return (
      <View style={[styles.loading, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.ghanaGreen} />
        <Text style={[styles.loadingText, { color: colors.mutedForeground }]}>Generating your study plan…</Text>
      </View>
    );
  }

  const goalProgress = goal ? Math.min(1, goal.completed / goal.target) : 0;

  return (
    <ScrollView
      style={[styles.scroll, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.container,
        { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 20), paddingBottom: insets.bottom + 100 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <TouchableOpacity style={styles.back} onPress={() => router.back()}>
        <Feather name="arrow-left" size={22} color={colors.foreground} />
      </TouchableOpacity>

      <View style={[styles.headerCard, { backgroundColor: colors.ghanaGreen }]}>
        <Feather name="calendar" size={28} color="#FCD116" />
        <View>
          <Text style={styles.headerTitle}>Personalised Study Plan</Text>
          <Text style={styles.headerSub}>AI-generated based on your performance</Text>
        </View>
      </View>

      {/* Daily Goal */}
      {goal && (
        <>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Today's Goal</Text>
          <View style={[styles.goalCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.goalTop}>
              <View style={[styles.goalIcon, { backgroundColor: colors.ghanaGreen + "20" }]}>
                <Feather name="target" size={22} color={colors.ghanaGreen} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.goalLabel, { color: colors.foreground }]}>{goal.label}</Text>
                <Text style={[styles.goalSub, { color: colors.mutedForeground }]}>
                  {goal.completed} / {goal.target} completed
                </Text>
              </View>
              <Text style={[styles.goalPct, { color: goalProgress >= 1 ? colors.ghanaGreen : colors.foreground }]}>
                {Math.round(goalProgress * 100)}%
              </Text>
            </View>
            <View style={[styles.goalBar, { backgroundColor: colors.muted }]}>
              <View
                style={[
                  styles.goalFill,
                  { width: `${goalProgress * 100}%`, backgroundColor: goalProgress >= 1 ? colors.ghanaGreen : colors.ghanaGold },
                ]}
              />
            </View>
            {goalProgress >= 1 && (
              <View style={[styles.goalDone, { backgroundColor: colors.ghanaGreen + "15" }]}>
                <Feather name="check-circle" size={14} color={colors.ghanaGreen} />
                <Text style={[styles.goalDoneText, { color: colors.ghanaGreen }]}>Daily goal achieved! 🎉</Text>
              </View>
            )}
          </View>
        </>
      )}

      {/* Weak Topics */}
      {weak.length > 0 && (
        <>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Weak Topics to Focus On</Text>
          {weak.map((w) => (
            <TouchableOpacity
              key={w.subject}
              style={[styles.weakCard, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => router.push({ pathname: "/quiz/difficulty-select", params: { subject: w.subject } })}
              activeOpacity={0.8}
            >
              <View
                style={[
                  styles.weakPriority,
                  { backgroundColor: priorityColor(w.priority) + "20" },
                ]}
              >
                <Feather name="alert-triangle" size={16} color={priorityColor(w.priority)} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.weakSubject, { color: colors.foreground }]}>{w.subjectName}</Text>
                <Text style={[styles.weakAccuracy, { color: colors.mutedForeground }]}>
                  {w.accuracy}% accuracy · {w.questionsAnswered} questions answered
                </Text>
              </View>
              <View style={[styles.priorityBadge, { backgroundColor: priorityColor(w.priority) + "20" }]}>
                <Text style={[styles.priorityText, { color: priorityColor(w.priority) }]}>
                  {w.priority.toUpperCase()}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </>
      )}

      {/* 7-Day Plan */}
      <Text style={[styles.sectionTitle, { color: colors.foreground }]}>7-Day Schedule</Text>
      {plan.map((day, i) => {
        const today = new Date().toLocaleDateString("en-US", { weekday: "long" });
        const isToday = day.day === today;
        return (
          <View
            key={day.day}
            style={[
              styles.dayCard,
              { backgroundColor: isToday ? colors.ghanaGreen + "10" : colors.card, borderColor: isToday ? colors.ghanaGreen : colors.border },
              isToday && { borderWidth: 1.5 },
            ]}
          >
            <View style={styles.dayLeft}>
              <Text style={[styles.dayName, { color: isToday ? colors.ghanaGreen : colors.foreground }]}>
                {day.day} {isToday ? "(Today)" : ""}
              </Text>
              <Text style={[styles.daySubject, { color: colors.foreground }]}>{day.subjectName}</Text>
              <Text style={[styles.dayActivity, { color: colors.mutedForeground }]}>{day.activity}</Text>
            </View>
            <View style={styles.dayRight}>
              <View style={[styles.durationBadge, { backgroundColor: colors.muted }]}>
                <Feather name="clock" size={11} color={colors.mutedForeground} />
                <Text style={[styles.durationText, { color: colors.mutedForeground }]}>{day.duration} min</Text>
              </View>
              <View
                style={[styles.priorityDot, { backgroundColor: priorityColor(day.priority) }]}
              />
            </View>
          </View>
        );
      })}

      {/* Smart Suggestions */}
      <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Smart Revision Suggestions</Text>
      {suggestions.map((s, i) => (
        <View
          key={i}
          style={[styles.suggestionCard, { backgroundColor: colors.card, borderColor: colors.border }]}
        >
          <Feather name="zap" size={14} color={colors.ghanaGold} />
          <Text style={[styles.suggestionText, { color: colors.foreground }]}>{s}</Text>
        </View>
      ))}

      {/* AI Tutor CTA */}
      <TouchableOpacity
        style={[styles.tutorCTA, { backgroundColor: colors.ghanaGreen + "12", borderColor: colors.ghanaGreen + "40" }]}
        onPress={() => router.push("/ai-tutor")}
        activeOpacity={0.85}
      >
        <View style={[styles.tutorIcon, { backgroundColor: colors.ghanaGreen + "20" }]}>
          <Feather name="cpu" size={20} color={colors.ghanaGreen} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.tutorCTATitle, { color: colors.foreground }]}>Ask your AI Tutor</Text>
          <Text style={[styles.tutorCTASub, { color: colors.mutedForeground }]}>
            Get instant answers and explanations
          </Text>
        </View>
        <Feather name="chevron-right" size={16} color={colors.mutedForeground} />
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 20 },
  loading: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12 },
  loadingText: { fontSize: 14, fontFamily: "Inter_400Regular" },
  back: { marginBottom: 16 },
  headerCard: { flexDirection: "row", alignItems: "center", gap: 14, padding: 20, borderRadius: 16, marginBottom: 20 },
  headerTitle: { fontSize: 18, fontFamily: "Inter_700Bold", color: "#fff" },
  headerSub: { fontSize: 12, fontFamily: "Inter_400Regular", color: "rgba(255,255,255,0.8)", marginTop: 2 },
  sectionTitle: { fontSize: 15, fontFamily: "Inter_600SemiBold", marginBottom: 10, marginTop: 4 },
  goalCard: { borderRadius: 14, borderWidth: 1, padding: 16, marginBottom: 20, gap: 12 },
  goalTop: { flexDirection: "row", alignItems: "center", gap: 12 },
  goalIcon: { width: 44, height: 44, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  goalLabel: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  goalSub: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 2 },
  goalPct: { fontSize: 20, fontFamily: "Inter_700Bold" },
  goalBar: { height: 8, borderRadius: 4, overflow: "hidden" },
  goalFill: { height: "100%", borderRadius: 4 },
  goalDone: { flexDirection: "row", alignItems: "center", gap: 6, padding: 8, borderRadius: 8 },
  goalDoneText: { fontSize: 13, fontFamily: "Inter_500Medium" },
  weakCard: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14, borderRadius: 12, borderWidth: 1, marginBottom: 8 },
  weakPriority: { width: 40, height: 40, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  weakSubject: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  weakAccuracy: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 2 },
  priorityBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  priorityText: { fontSize: 10, fontFamily: "Inter_700Bold" },
  dayCard: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14, borderRadius: 12, borderWidth: 1, marginBottom: 8 },
  dayLeft: { flex: 1, gap: 3 },
  dayName: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  daySubject: { fontSize: 14, fontFamily: "Inter_500Medium" },
  dayActivity: { fontSize: 12, fontFamily: "Inter_400Regular" },
  dayRight: { alignItems: "flex-end", gap: 8 },
  durationBadge: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  durationText: { fontSize: 11, fontFamily: "Inter_500Medium" },
  priorityDot: { width: 10, height: 10, borderRadius: 5 },
  suggestionCard: { flexDirection: "row", alignItems: "flex-start", gap: 10, padding: 14, borderRadius: 12, borderWidth: 1, marginBottom: 8 },
  suggestionText: { fontSize: 13, fontFamily: "Inter_400Regular", flex: 1, lineHeight: 20 },
  tutorCTA: { flexDirection: "row", alignItems: "center", gap: 12, padding: 16, borderRadius: 14, borderWidth: 1, marginTop: 8 },
  tutorIcon: { width: 44, height: 44, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  tutorCTATitle: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  tutorCTASub: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 2 },
});
