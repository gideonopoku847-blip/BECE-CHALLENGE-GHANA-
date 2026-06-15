import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useAuth } from "@/context/AuthContext";
import { useChallenge } from "@/context/ChallengeContext";
import { useColors } from "@/hooks/useColors";

export default function ChallengeResultsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { challenge, resetChallenge } = useChallenge();
  const { addCoins } = useAuth();
  const [confettiVisible, setConfettiVisible] = useState(true);
  const scale = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!challenge || challenge.phase !== "results") return;

    Animated.parallel([
      Animated.spring(scale, { toValue: 1, tension: 60, friction: 8, useNativeDriver: true }),
      Animated.timing(opacity, { toValue: 1, duration: 500, useNativeDriver: true }),
    ]).start();

    const { player1, player2 } = challenge;
    const p2 = player2 as { correct: number; score: number; accuracy: number; coins: number; totalTime: number; name: string };

    if (player1.correct > (p2.correct ?? 0)) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }

    addCoins(Math.max(player1.coins, p2.coins ?? 0));

    setTimeout(() => setConfettiVisible(false), 3000);
  }, []);

  if (!challenge || challenge.phase !== "results") {
    router.replace("/challenge");
    return null;
  }

  const { player1, player2, questions } = challenge;
  const p2 = player2 as { correct: number; score: number; accuracy: number; coins: number; totalTime: number; name: string; answers: any[] };

  const p1Correct = player1.correct;
  const p2Correct = p2.correct ?? 0;
  const total = questions.length;

  const isDraw = p1Correct === p2Correct;
  const p1Wins = p1Correct > p2Correct;
  const winner = isDraw ? null : p1Wins ? player1 : p2;
  const loser = isDraw ? null : p1Wins ? p2 : player1;

  const winnerColor = isDraw ? colors.ghanaGold : p1Wins ? colors.ghanaGreen : colors.ghanaRed;

  const handlePlayAgain = () => {
    resetChallenge();
    router.replace("/challenge");
  };

  const handleHome = () => {
    resetChallenge();
    router.replace("/(tabs)");
  };

  return (
    <ScrollView
      style={[styles.scroll, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.container,
        {
          paddingTop: insets.top + (Platform.OS === "web" ? 67 : 32),
          paddingBottom: insets.bottom + 32,
        },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* Winner announcement */}
      <Animated.View
        style={[
          styles.winnerCard,
          {
            backgroundColor: winnerColor + "18",
            borderColor: winnerColor + "50",
            transform: [{ scale }],
            opacity,
          },
        ]}
      >
        <View style={[styles.winnerIcon, { backgroundColor: winnerColor + "30" }]}>
          {isDraw ? (
            <Feather name="award" size={44} color={colors.ghanaGold} />
          ) : (
            <Feather name={"award" as any} size={44} color={winnerColor} />          )}
        </View>

        {isDraw ? (
          <>
            <Text style={[styles.winnerLabel, { color: colors.ghanaGold }]}>It's a Draw!</Text>
            <Text style={[styles.winnerSub, { color: colors.mutedForeground }]}>
              Both players got {p1Correct}/{total} questions right!
            </Text>
          </>
        ) : (
          <>
            <View style={styles.crownRow}>
              <Feather name="star" size={16} color={winnerColor} />
              <Text style={[styles.winnerLabel, { color: winnerColor }]}>{winner?.name} Wins!</Text>
              <Feather name="star" size={16} color={winnerColor} />
            </View>
            <Text style={[styles.winnerSub, { color: colors.mutedForeground }]}>
              {loser?.name} put up a great fight!
            </Text>
          </>
        )}
      </Animated.View>

      {/* Head-to-head comparison */}
      <View style={styles.comparison}>
        {/* Column headers */}
        <View style={styles.compRow}>
          <View style={[styles.compPlayerHeader, { borderColor: colors.ghanaGreen + "60", backgroundColor: colors.ghanaGreen + "15" }]}>
            <View style={[styles.compAvatar, { backgroundColor: colors.ghanaGreen }]}>
              <Text style={styles.compAvatarText}>{player1.name.charAt(0).toUpperCase()}</Text>
            </View>
            <Text style={[styles.compPlayerName, { color: colors.ghanaGreen }]}>{player1.name}</Text>
            {!isDraw && p1Wins && <Feather name="award" size={14} color={colors.ghanaGold} />}
          </View>

          <View style={[styles.compVs, { backgroundColor: colors.muted }]}>
            <Text style={[styles.compVsText, { color: colors.mutedForeground }]}>VS</Text>
          </View>

          <View style={[styles.compPlayerHeader, { borderColor: colors.ghanaRed + "60", backgroundColor: colors.ghanaRed + "15" }]}>
            {!isDraw && !p1Wins && <Feather name="award" size={14} color={colors.ghanaGold} />}
            <Text style={[styles.compPlayerName, { color: colors.ghanaRed }]}>{p2.name}</Text>
            <View style={[styles.compAvatar, { backgroundColor: colors.ghanaRed }]}>
              <Text style={styles.compAvatarText}>{p2.name.charAt(0).toUpperCase()}</Text>
            </View>
          </View>
        </View>

        {/* Stats rows */}
        {[
          {
            label: "Correct Answers",
            p1: `${p1Correct}/${total}`,
            p2: `${p2Correct}/${total}`,
            p1Better: p1Correct > p2Correct,
            draw: p1Correct === p2Correct,
          },
          {
            label: "Accuracy",
            p1: `${player1.accuracy}%`,
            p2: `${p2.accuracy}%`,
            p1Better: player1.accuracy > (p2.accuracy ?? 0),
            draw: player1.accuracy === p2.accuracy,
          },
          {
            label: "Coins Earned",
            p1: `+${player1.coins}`,
            p2: `+${p2.coins ?? 0}`,
            p1Better: player1.coins > (p2.coins ?? 0),
            draw: player1.coins === p2.coins,
          },
          {
            label: "Time Taken",
            p1: `${player1.totalTime}s`,
            p2: `${p2.totalTime ?? 0}s`,
            p1Better: (player1.totalTime ?? 0) < (p2.totalTime ?? 0),
            draw: player1.totalTime === p2.totalTime,
          },
        ].map((stat) => (
          <View key={stat.label} style={[styles.statRow, { borderTopWidth: 1, borderTopColor: colors.border }]}>
            <View style={styles.statSideLeft}>
              <Text
                style={[
                  styles.statValue,
                  {
                    color: stat.draw ? colors.foreground : stat.p1Better ? colors.ghanaGreen : colors.mutedForeground,
                    fontFamily: stat.p1Better ? "Inter_700Bold" : "Inter_400Regular",
                  },
                ]}
              >
                {stat.p1}
              </Text>
              {stat.p1Better && !stat.draw && (
                <Feather name="arrow-right" size={12} color={colors.ghanaGreen} />
              )}
            </View>

            <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>{stat.label}</Text>

            <View style={styles.statSideRight}>
              {!stat.p1Better && !stat.draw && (
                <Feather name="arrow-left" size={12} color={colors.ghanaRed} />
              )}
              <Text
                style={[
                  styles.statValue,
                  {
                    color: stat.draw ? colors.foreground : !stat.p1Better ? colors.ghanaRed : colors.mutedForeground,
                    fontFamily: !stat.p1Better ? "Inter_700Bold" : "Inter_400Regular",
                  },
                ]}
              >
                {stat.p2}
              </Text>
            </View>
          </View>
        ))}
      </View>

      {/* Per-question breakdown */}
      <Text style={[styles.breakdownTitle, { color: colors.foreground }]}>Question Breakdown</Text>
      <View style={[styles.breakdown, { backgroundColor: colors.card, borderColor: colors.border }]}>
        {questions.map((q, i) => {
          const a1 = player1.answers[i];
          const a2 = p2.answers?.[i];
          const p1c = a1?.correct ?? false;
          const p2c = a2?.correct ?? false;
          return (
            <View
              key={q.id}
              style={[
                styles.breakdownRow,
                i < questions.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border },
              ]}
            >
              <Text style={[styles.bqNum, { color: colors.mutedForeground }]}>Q{i + 1}</Text>
              <Feather name={p1c ? "check-circle" : "x-circle"} size={16} color={p1c ? colors.ghanaGreen : colors.ghanaRed} />
              <View style={styles.bqLine}>
                <View style={[styles.bqDot, { backgroundColor: colors.border }]} />
              </View>
              <Feather name={p2c ? "check-circle" : "x-circle"} size={16} color={p2c ? colors.ghanaRed : colors.mutedForeground} />
              <Text style={[styles.bqBothText, { color: colors.mutedForeground }]} numberOfLines={1}>
                {p1c && p2c ? "Both correct" : !p1c && !p2c ? "Both missed" : p1c ? `${player1.name} only` : `${p2.name} only`}
              </Text>
            </View>
          );
        })}
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.btnPrimary, { backgroundColor: colors.ghanaGold }]}
          onPress={handlePlayAgain}
          activeOpacity={0.85}
        >
          <Feather name="refresh-cw" size={18} color="#1A1A1A" />
          <Text style={[styles.btnPrimaryText, { color: "#1A1A1A" }]}>Play Again</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btnSecondary, { borderColor: colors.border, backgroundColor: colors.card }]}
          onPress={handleHome}
          activeOpacity={0.85}
        >
          <Feather name="home" size={18} color={colors.foreground} />
          <Text style={[styles.btnSecText, { color: colors.foreground }]}>Back to Home</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 20 },
  winnerCard: {
    alignItems: "center",
    borderRadius: 20,
    borderWidth: 1.5,
    padding: 28,
    marginBottom: 20,
    gap: 10,
  },
  winnerIcon: {
    width: 90,
    height: 90,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  crownRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  winnerLabel: { fontSize: 24, fontFamily: "Inter_700Bold" },
  winnerSub: { fontSize: 14, fontFamily: "Inter_400Regular", textAlign: "center" },
  comparison: { borderRadius: 14, overflow: "hidden", marginBottom: 20, borderWidth: 1, borderColor: "#E0E0E0" },
  compRow: { flexDirection: "row", alignItems: "center", gap: 8, padding: 14 },
  compPlayerHeader: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
  },
  compAvatar: { width: 32, height: 32, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  compAvatarText: { fontSize: 14, fontFamily: "Inter_700Bold", color: "#fff" },
  compPlayerName: { flex: 1, fontSize: 13, fontFamily: "Inter_600SemiBold" },
  compVs: { width: 32, height: 32, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  compVsText: { fontSize: 11, fontFamily: "Inter_700Bold" },
  statRow: { flexDirection: "row", alignItems: "center", paddingVertical: 12, paddingHorizontal: 16 },
  statSideLeft: { flex: 1, flexDirection: "row", alignItems: "center", gap: 6, justifyContent: "flex-end" },
  statSideRight: { flex: 1, flexDirection: "row", alignItems: "center", gap: 6 },
  statLabel: { width: 100, fontSize: 11, fontFamily: "Inter_400Regular", textAlign: "center" },
  statValue: { fontSize: 15 },
  breakdownTitle: { fontSize: 15, fontFamily: "Inter_600SemiBold", marginBottom: 10 },
  breakdown: { borderRadius: 14, borderWidth: 1, overflow: "hidden", marginBottom: 20 },
  breakdownRow: { flexDirection: "row", alignItems: "center", gap: 8, padding: 12 },
  bqNum: { fontSize: 12, fontFamily: "Inter_500Medium", width: 26 },
  bqLine: { flex: 1, alignItems: "center" },
  bqDot: { height: 1, width: "100%" },
  bqBothText: { flex: 2, fontSize: 11, fontFamily: "Inter_400Regular", textAlign: "right" },
  actions: { gap: 12 },
  btnPrimary: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    height: 52,
    borderRadius: 14,
  },
  btnPrimaryText: { fontSize: 16, fontFamily: "Inter_600SemiBold" },
  btnSecondary: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    height: 52,
    borderRadius: 14,
    borderWidth: 1.5,
  },
  btnSecText: { fontSize: 16, fontFamily: "Inter_600SemiBold" },
});
