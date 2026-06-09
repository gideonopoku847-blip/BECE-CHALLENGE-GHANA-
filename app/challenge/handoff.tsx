import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Animated, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useChallenge } from "@/context/ChallengeContext";
import { useColors } from "@/hooks/useColors";

export default function ChallengeHandoffScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { challenge, startPlayer2 } = useChallenge();
  const [revealed, setRevealed] = useState(false);
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.05, duration: 800, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 800, useNativeDriver: true }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, []);

  if (!challenge) {
    router.replace("/challenge");
    return null;
  }

  const { player1, player2, questions } = challenge;
  const accuracy = Math.round((player1.correct / questions.length) * 100);

  const handleReveal = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setRevealed(true);
  };

  const handleReady = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    startPlayer2();
    router.replace("/challenge/play");
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
          paddingTop: insets.top + (Platform.OS === "web" ? 67 : 24),
          paddingBottom: insets.bottom + 32,
        },
      ]}
    >
      {/* P1 done */}
      <View style={[styles.p1Card, { backgroundColor: colors.ghanaGreen + "18", borderColor: colors.ghanaGreen + "40" }]}>
        <View style={[styles.p1Avatar, { backgroundColor: colors.ghanaGreen }]}>
          <Text style={styles.p1Initial}>{player1.name.charAt(0).toUpperCase()}</Text>
        </View>
        <View style={styles.p1Info}>
          <Text style={[styles.p1Name, { color: colors.foreground }]}>{player1.name} finished!</Text>
          {!revealed ? (
            <Text style={[styles.p1Sub, { color: colors.mutedForeground }]}>Score hidden until Player 2 finishes</Text>
          ) : (
            <View style={styles.p1Stats}>
              <Text style={[styles.p1Score, { color: colors.ghanaGreen }]}>
                {player1.correct}/{questions.length} correct
              </Text>
              <View style={[styles.p1Accuracy, { backgroundColor: colors.ghanaGreen + "20" }]}>
                <Text style={[styles.p1AccText, { color: colors.ghanaGreen }]}>{accuracy}%</Text>
              </View>
            </View>
          )}
        </View>
        {!revealed ? (
          <TouchableOpacity
            style={[styles.peekBtn, { backgroundColor: colors.ghanaGold + "25", borderColor: colors.ghanaGold }]}
            onPress={handleReveal}
            activeOpacity={0.7}
          >
            <Feather name="eye" size={14} color={colors.ghanaGold} />
            <Text style={[styles.peekText, { color: colors.ghanaGold }]}>Peek</Text>
          </TouchableOpacity>
        ) : (
          <Feather name="check-circle" size={24} color={colors.ghanaGreen} />
        )}
      </View>

      {/* Handoff animation */}
      <View style={styles.handoffCenter}>
        <Animated.View style={[styles.handoffIcon, { transform: [{ scale: pulse }], backgroundColor: colors.ghanaRed + "18" }]}>
          <Feather name="smartphone" size={48} color={colors.ghanaRed} />
        </Animated.View>
        <Text style={[styles.handoffTitle, { color: colors.foreground }]}>
          Pass the device to
        </Text>
        <Text style={[styles.handoffPlayer, { color: colors.ghanaRed }]}>
          {player2.name ?? "Player 2"}!
        </Text>
        <Text style={[styles.handoffSub, { color: colors.mutedForeground }]}>
          Make sure {player1.name} looks away
        </Text>
      </View>

      {/* P2 ready button */}
      <View style={styles.bottom}>
        <View style={[styles.p2Card, { backgroundColor: colors.ghanaRed + "15", borderColor: colors.ghanaRed + "40" }]}>
          <View style={[styles.p2Avatar, { backgroundColor: colors.ghanaRed }]}>
            <Text style={styles.p2Initial}>{(player2.name ?? "P").charAt(0).toUpperCase()}</Text>
          </View>
          <Text style={[styles.p2Ready, { color: colors.foreground }]}>
            {player2.name ?? "Player 2"}, are you ready?
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.goBtn, { backgroundColor: colors.ghanaRed }]}
          onPress={handleReady}
          activeOpacity={0.85}
        >
          <Feather name="play-circle" size={22} color="#fff" />
          <Text style={styles.goBtnText}>I'm Ready — Start My Turn!</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24 },
  p1Card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    marginBottom: 32,
  },
  p1Avatar: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" },
  p1Initial: { fontSize: 20, fontFamily: "Inter_700Bold", color: "#fff" },
  p1Info: { flex: 1 },
  p1Name: { fontSize: 14, fontFamily: "Inter_600SemiBold", marginBottom: 2 },
  p1Sub: { fontSize: 12, fontFamily: "Inter_400Regular" },
  p1Stats: { flexDirection: "row", alignItems: "center", gap: 8 },
  p1Score: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  p1Accuracy: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  p1AccText: { fontSize: 12, fontFamily: "Inter_600SemiBold" },
  peekBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
  },
  peekText: { fontSize: 11, fontFamily: "Inter_600SemiBold" },
  handoffCenter: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12 },
  handoffIcon: { width: 110, height: 110, borderRadius: 30, alignItems: "center", justifyContent: "center", marginBottom: 8 },
  handoffTitle: { fontSize: 20, fontFamily: "Inter_500Medium", textAlign: "center" },
  handoffPlayer: { fontSize: 30, fontFamily: "Inter_700Bold", textAlign: "center" },
  handoffSub: { fontSize: 13, fontFamily: "Inter_400Regular", textAlign: "center" },
  bottom: { gap: 14 },
  p2Card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
  },
  p2Avatar: { width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center" },
  p2Initial: { fontSize: 18, fontFamily: "Inter_700Bold", color: "#fff" },
  p2Ready: { flex: 1, fontSize: 14, fontFamily: "Inter_500Medium" },
  goBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    height: 54,
    borderRadius: 16,
  },
  goBtnText: { fontSize: 16, fontFamily: "Inter_700Bold", color: "#fff" },
});
