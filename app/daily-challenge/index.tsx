import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { getDailyChallengeQuestions } from "@/constants/questions";
import { useAuth } from "@/context/AuthContext";
import { useQuiz } from "@/context/QuizContext";
import { useColors } from "@/hooks/useColors";

export default function DailyChallengeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const { startQuiz } = useQuiz();

  const todayDate = new Date().toDateString();
  const todayDisplay = new Date().toLocaleDateString("en-GH", { weekday: "long", month: "long", day: "numeric" });
  const alreadyCompleted = user?.dailyChallengeCompletedDates.includes(todayDate) ?? false;

  const handleStart = () => {
    const questions = getDailyChallengeQuestions();
    startQuiz({ subject: "mathematics", difficulty: "medium", questions, isDailyChallenge: true });
    router.push("/quiz/play");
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

      {/* Hero */}
      <View style={[styles.hero, { backgroundColor: colors.ghanaRed }]}>
        <View style={[styles.heroIcon, { backgroundColor: "rgba(255,255,255,0.2)" }]}>
          <Feather name="zap" size={40} color="#FCD116" />
        </View>
        <Text style={styles.heroTitle}>Daily Challenge</Text>
        <Text style={styles.heroDate}>{todayDisplay}</Text>
        {alreadyCompleted && (
          <View style={styles.completedBadge}>
            <Feather name="check-circle" size={16} color="#FCD116" />
            <Text style={styles.completedBadgeText}>Completed Today</Text>
          </View>
        )}
      </View>

      {/* Info */}
      <View style={styles.infoGrid}>
        {[
          { icon: "help-circle", label: "Questions", value: "20", color: colors.ghanaGreen },
          { icon: "layers", label: "Subjects", value: "Mixed", color: "#1565C0" },
          { icon: "circle", label: "Bonus Coins", value: "+100", color: colors.ghanaGold },
          { icon: "refresh-cw", label: "Resets", value: "Daily", color: colors.ghanaRed },
        ].map((info) => (
          <View key={info.label} style={[styles.infoCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Feather name={info.icon as any} size={20} color={info.color} />
            <Text style={[styles.infoValue, { color: colors.foreground }]}>{info.value}</Text>
            <Text style={[styles.infoLabel, { color: colors.mutedForeground }]}>{info.label}</Text>
          </View>
        ))}
      </View>

      <View style={[styles.descCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.descTitle, { color: colors.foreground }]}>How it works</Text>
        <Text style={[styles.descText, { color: colors.mutedForeground }]}>
          Every day brings a fresh set of 20 mixed questions from all four BECE subjects. Complete the daily challenge to earn bonus coins and maintain your streak. Challenges reset at midnight.
        </Text>
      </View>

      <TouchableOpacity
        style={[
          styles.startBtn,
          { backgroundColor: alreadyCompleted ? colors.mutedForeground : colors.ghanaRed },
        ]}
        onPress={alreadyCompleted ? undefined : handleStart}
        activeOpacity={alreadyCompleted ? 1 : 0.85}
        disabled={alreadyCompleted}
      >
        <Feather name={alreadyCompleted ? "check" : "zap"} size={20} color="#fff" />
        <Text style={styles.startBtnText}>
          {alreadyCompleted ? "Already Completed Today" : "Start Daily Challenge"}
        </Text>
      </TouchableOpacity>

      {!alreadyCompleted && (
        <Text style={[styles.hint, { color: colors.mutedForeground }]}>
          Complete daily challenges to build your streak and climb the leaderboard!
        </Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 20 },
  back: { marginBottom: 16 },
  hero: { borderRadius: 20, padding: 28, alignItems: "center", marginBottom: 20, gap: 10 },
  heroIcon: { width: 80, height: 80, borderRadius: 24, alignItems: "center", justifyContent: "center", marginBottom: 8 },
  heroTitle: { fontSize: 26, fontFamily: "Inter_700Bold", color: "#fff" },
  heroDate: { fontSize: 14, fontFamily: "Inter_400Regular", color: "rgba(255,255,255,0.8)" },
  completedBadge: { flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: "rgba(255,255,255,0.2)", paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, marginTop: 4 },
  completedBadgeText: { fontSize: 13, fontFamily: "Inter_600SemiBold", color: "#FCD116" },
  infoGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 16 },
  infoCard: { width: "47%", alignItems: "center", padding: 16, borderRadius: 14, borderWidth: 1, gap: 6 },
  infoValue: { fontSize: 18, fontFamily: "Inter_700Bold" },
  infoLabel: { fontSize: 12, fontFamily: "Inter_400Regular" },
  descCard: { borderRadius: 14, borderWidth: 1, padding: 16, marginBottom: 24, gap: 8 },
  descTitle: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  descText: { fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 20 },
  startBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10, height: 54, borderRadius: 16, marginBottom: 14 },
  startBtnText: { fontSize: 16, fontFamily: "Inter_600SemiBold", color: "#fff" },
  hint: { fontSize: 13, fontFamily: "Inter_400Regular", textAlign: "center" },
});
