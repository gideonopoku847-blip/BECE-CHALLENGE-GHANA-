import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import { useEffect } from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { StatCard } from "@/components/StatCard";
import { useAuth } from "@/context/AuthContext";
import { useQuiz } from "@/context/QuizContext";
import { useColors } from "@/hooks/useColors";

export default function ResultsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { session, getResults, endQuiz } = useQuiz();
  const { addCoins, addScore, checkAndUpdateStreak, markDailyChallengeComplete } = useAuth();

  const results = getResults();

  useEffect(() => {
    if (!results || !session) return;
    const save = async () => {
      await addCoins(results.coins);
      await addScore(results.score, session.subject, results.correct, results.total);
      await checkAndUpdateStreak();
      if (session.isDailyChallenge) {
        await markDailyChallengeComplete(new Date().toDateString());
      }
      if (results.accuracy === 100) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    };
    save();
  }, []);

  if (!results || !session) {
    router.replace("/(tabs)");
    return null;
  }

  const grade =
    results.accuracy >= 90 ? { label: "Excellent!", color: colors.ghanaGreen, icon: "star" } :
    results.accuracy >= 70 ? { label: "Great Job!", color: "#1565C0", icon: "thumbs-up" } :
    results.accuracy >= 50 ? { label: "Good Effort!", color: colors.ghanaGold, icon: "award" } :
    { label: "Keep Practicing!", color: colors.ghanaRed, icon: "refresh-cw" };

  const handlePlayAgain = () => {
    endQuiz();
    router.replace("/quiz/subject-select");
  };

  const handleReview = () => {
    router.push("/quiz/review");
  };

  const handleHome = () => {
    endQuiz();
    router.replace("/(tabs)");
  };

  return (
    <ScrollView
      style={[styles.scroll, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.container,
        { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 40), paddingBottom: insets.bottom + 32 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* Result badge */}
      <View style={[styles.badge, { backgroundColor: grade.color + "18", borderColor: grade.color + "40" }]}>
        <View style={[styles.badgeInner, { backgroundColor: grade.color + "25" }]}>
          <Feather name={grade.icon as any} size={36} color={grade.color} />
        </View>
        <Text style={[styles.gradeLabel, { color: grade.color }]}>{grade.label}</Text>
        <Text style={[styles.accuracyLarge, { color: colors.foreground }]}>{results.accuracy}%</Text>
        <Text style={[styles.accuracySub, { color: colors.mutedForeground }]}>Accuracy</Text>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        <StatCard icon="check-circle" label="Correct" value={`${results.correct}/${results.total}`} color={colors.ghanaGreen} />
        <StatCard icon="circle" label="Coins Earned" value={`+${results.coins}`} color={colors.ghanaGold} />
        <StatCard icon="clock" label="Time Taken" value={`${results.timeTaken}s`} color="#1565C0" />
      </View>

      {/* Coins breakdown */}
      <View style={[styles.coinsCard, { backgroundColor: colors.ghanaGold + "15", borderColor: colors.ghanaGold + "30" }]}>
        <Feather name="circle" size={20} color={colors.ghanaGold} />
        <View style={styles.coinsInfo}>
          <Text style={[styles.coinsTitle, { color: colors.foreground }]}>Coins Breakdown</Text>
          <Text style={[styles.coinsDetail, { color: colors.mutedForeground }]}>
            {results.correct} correct × 10 = {results.correct * 10} coins
          </Text>
          {results.coins > results.correct * 10 && (
            <Text style={[styles.coinsBonus, { color: colors.ghanaGold }]}>
              +{results.coins - results.correct * 10} bonus for {results.accuracy}% accuracy!
            </Text>
          )}
        </View>
        <Text style={[styles.coinsTotal, { color: colors.ghanaGold }]}>+{results.coins}</Text>
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.btnPrimary, { backgroundColor: colors.ghanaGreen }]}
          onPress={handlePlayAgain}
          activeOpacity={0.85}
        >
          <Feather name="refresh-cw" size={18} color="#fff" />
          <Text style={styles.btnPrimaryText}>Play Again</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btnSecondary, { borderColor: colors.border, backgroundColor: colors.card }]}
          onPress={handleReview}
          activeOpacity={0.85}
        >
          <Feather name="eye" size={18} color={colors.foreground} />
          <Text style={[styles.btnSecondaryText, { color: colors.foreground }]}>Review Answers</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.homeBtn} onPress={handleHome} activeOpacity={0.7}>
          <Text style={[styles.homeText, { color: colors.mutedForeground }]}>Back to Home</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 24 },
  badge: { alignItems: "center", borderRadius: 20, borderWidth: 1, padding: 28, marginBottom: 20, gap: 10 },
  badgeInner: { width: 80, height: 80, borderRadius: 24, alignItems: "center", justifyContent: "center", marginBottom: 8 },
  gradeLabel: { fontSize: 20, fontFamily: "Inter_700Bold" },
  accuracyLarge: { fontSize: 48, fontFamily: "Inter_700Bold", letterSpacing: -2 },
  accuracySub: { fontSize: 14, fontFamily: "Inter_400Regular", marginTop: -6 },
  statsRow: { flexDirection: "row", gap: 8, marginBottom: 16 },
  coinsCard: { flexDirection: "row", alignItems: "flex-start", gap: 12, padding: 16, borderRadius: 14, borderWidth: 1, marginBottom: 28 },
  coinsInfo: { flex: 1 },
  coinsTitle: { fontSize: 14, fontFamily: "Inter_600SemiBold", marginBottom: 4 },
  coinsDetail: { fontSize: 13, fontFamily: "Inter_400Regular" },
  coinsBonus: { fontSize: 13, fontFamily: "Inter_500Medium", marginTop: 4 },
  coinsTotal: { fontSize: 18, fontFamily: "Inter_700Bold" },
  actions: { gap: 12 },
  btnPrimary: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, height: 52, borderRadius: 14 },
  btnPrimaryText: { fontSize: 16, fontFamily: "Inter_600SemiBold", color: "#fff" },
  btnSecondary: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, height: 52, borderRadius: 14, borderWidth: 1.5 },
  btnSecondaryText: { fontSize: 16, fontFamily: "Inter_600SemiBold" },
  homeBtn: { alignItems: "center", paddingVertical: 8 },
  homeText: { fontSize: 14, fontFamily: "Inter_400Regular", textDecorationLine: "underline" },
});
