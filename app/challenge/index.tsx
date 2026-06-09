import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Difficulty, Subject, SUBJECTS, getQuestionsBySubjectAndDifficulty } from "@/constants/questions";
import { useAuth } from "@/context/AuthContext";
import { useChallenge } from "@/context/ChallengeContext";
import { useColors } from "@/hooks/useColors";

const DIFFICULTIES: { id: Difficulty; label: string; icon: string; color: string; time: number }[] = [
  { id: "easy", label: "Easy", icon: "smile", color: "#006B3F", time: 30 },
  { id: "medium", label: "Medium", icon: "target", color: "#E65100", time: 25 },
  { id: "hard", label: "Hard", icon: "zap", color: "#CE1126", time: 20 },
];

export default function ChallengeSetupScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const { startChallenge } = useChallenge();

  const [player1Name, setPlayer1Name] = useState(user?.name.split(" ")[0] ?? "Player 1");
  const [player2Name, setPlayer2Name] = useState("");
  const [selectedSubject, setSelectedSubject] = useState<Subject>("mathematics");
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>("medium");

  const handleStart = () => {
    const p2 = player2Name.trim() || "Player 2";
    const questions = getQuestionsBySubjectAndDifficulty(selectedSubject, selectedDifficulty, 10);
    startChallenge({
      subject: selectedSubject,
      difficulty: selectedDifficulty,
      questions,
      player1Name: player1Name.trim() || "Player 1",
      player2Name: p2,
    });
    router.push("/challenge/play");
  };

  return (
    <KeyboardAvoidingView
      style={[styles.flex, { backgroundColor: colors.background }]}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 20), paddingBottom: insets.bottom + 32 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity style={styles.back} onPress={() => router.back()}>
          <Feather name="arrow-left" size={22} color={colors.foreground} />
        </TouchableOpacity>

        {/* Header */}
        <View style={[styles.hero, { backgroundColor: colors.ghanaGold + "18", borderColor: colors.ghanaGold + "40" }]}>
          <View style={[styles.heroIcon, { backgroundColor: colors.ghanaGold + "30" }]}>
            <Feather name="users" size={32} color={colors.ghanaGold} />
          </View>
          <Text style={[styles.heroTitle, { color: colors.foreground }]}>Challenge a Friend</Text>
          <Text style={[styles.heroSub, { color: colors.mutedForeground }]}>
            Pass-and-play — take turns on the same device
          </Text>
        </View>

        {/* Players */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Players</Text>
          <View style={styles.playerRow}>
            {/* Player 1 */}
            <View style={[styles.playerCard, { backgroundColor: colors.card, borderColor: colors.ghanaGreen + "50" }]}>
              <View style={[styles.playerBadge, { backgroundColor: colors.ghanaGreen }]}>
                <Text style={styles.playerBadgeNum}>1</Text>
              </View>
              <Text style={[styles.playerLabel, { color: colors.mutedForeground }]}>Player 1</Text>
              <TextInput
                style={[styles.playerInput, { color: colors.foreground, borderColor: colors.border, backgroundColor: colors.muted }]}
                value={player1Name}
                onChangeText={setPlayer1Name}
                placeholder="Your name"
                placeholderTextColor={colors.mutedForeground}
                maxLength={16}
              />
            </View>

            {/* VS */}
            <View style={[styles.vs, { backgroundColor: colors.ghanaRed + "18" }]}>
              <Text style={[styles.vsText, { color: colors.ghanaRed }]}>VS</Text>
            </View>

            {/* Player 2 */}
            <View style={[styles.playerCard, { backgroundColor: colors.card, borderColor: colors.ghanaRed + "50" }]}>
              <View style={[styles.playerBadge, { backgroundColor: colors.ghanaRed }]}>
                <Text style={styles.playerBadgeNum}>2</Text>
              </View>
              <Text style={[styles.playerLabel, { color: colors.mutedForeground }]}>Player 2</Text>
              <TextInput
                style={[styles.playerInput, { color: colors.foreground, borderColor: colors.border, backgroundColor: colors.muted }]}
                value={player2Name}
                onChangeText={setPlayer2Name}
                placeholder="Friend's name"
                placeholderTextColor={colors.mutedForeground}
                maxLength={16}
                autoFocus
              />
            </View>
          </View>
        </View>

        {/* Subject */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Subject</Text>
          <View style={styles.subjectGrid}>
            {SUBJECTS.map((s) => {
              const active = selectedSubject === s.id;
              return (
                <TouchableOpacity
                  key={s.id}
                  style={[
                    styles.subjectBtn,
                    {
                      backgroundColor: active ? s.color + "20" : colors.card,
                      borderColor: active ? s.color : colors.border,
                    },
                  ]}
                  onPress={() => setSelectedSubject(s.id)}
                  activeOpacity={0.75}
                >
                  <Feather name={s.icon as any} size={18} color={active ? s.color : colors.mutedForeground} />
                  <Text
                    style={[styles.subjectBtnText, { color: active ? s.color : colors.mutedForeground }]}
                    numberOfLines={2}
                  >
                    {s.name.replace("Integrated ", "").replace(" Studies", "")}
                  </Text>
                  {active && (
                    <View style={[styles.subjectCheck, { backgroundColor: s.color }]}>
                      <Feather name="check" size={10} color="#fff" />
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Difficulty */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Difficulty</Text>
          <View style={styles.diffRow}>
            {DIFFICULTIES.map((d) => {
              const active = selectedDifficulty === d.id;
              return (
                <TouchableOpacity
                  key={d.id}
                  style={[
                    styles.diffBtn,
                    {
                      backgroundColor: active ? d.color + "20" : colors.card,
                      borderColor: active ? d.color : colors.border,
                      borderWidth: active ? 2 : 1,
                    },
                  ]}
                  onPress={() => setSelectedDifficulty(d.id)}
                  activeOpacity={0.75}
                >
                  <Feather name={d.icon as any} size={18} color={active ? d.color : colors.mutedForeground} />
                  <Text style={[styles.diffText, { color: active ? d.color : colors.mutedForeground }]}>
                    {d.label}
                  </Text>
                  <Text style={[styles.diffTime, { color: colors.mutedForeground }]}>{d.time}s</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Challenge summary */}
        <View style={[styles.summary, { backgroundColor: colors.muted, borderColor: colors.border }]}>
          <Feather name="info" size={14} color={colors.mutedForeground} />
          <Text style={[styles.summaryText, { color: colors.mutedForeground }]}>
            Both players answer <Text style={{ fontFamily: "Inter_600SemiBold" }}>10 identical questions</Text> from{" "}
            <Text style={{ fontFamily: "Inter_600SemiBold" }}>{SUBJECTS.find((s) => s.id === selectedSubject)?.name}</Text>.
            Player 1 goes first, then passes the device.
          </Text>
        </View>

        {/* Start button */}
        <TouchableOpacity
          style={[styles.startBtn, { backgroundColor: colors.ghanaGold }]}
          onPress={handleStart}
          activeOpacity={0.85}
        >
          <Feather name="play-circle" size={22} color="#1A1A1A" />
          <Text style={[styles.startBtnText, { color: "#1A1A1A" }]}>Start Challenge!</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { paddingHorizontal: 20 },
  back: { marginBottom: 16 },
  hero: {
    alignItems: "center",
    borderRadius: 16,
    borderWidth: 1,
    padding: 20,
    marginBottom: 24,
    gap: 8,
  },
  heroIcon: {
    width: 72,
    height: 72,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  heroTitle: { fontSize: 22, fontFamily: "Inter_700Bold" },
  heroSub: { fontSize: 13, fontFamily: "Inter_400Regular", textAlign: "center" },
  section: { marginBottom: 20 },
  sectionTitle: { fontSize: 15, fontFamily: "Inter_600SemiBold", marginBottom: 10 },
  playerRow: { flexDirection: "row", gap: 10, alignItems: "center" },
  playerCard: {
    flex: 1,
    borderRadius: 14,
    borderWidth: 1.5,
    padding: 14,
    alignItems: "center",
    gap: 8,
  },
  playerBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  playerBadgeNum: { fontSize: 18, fontFamily: "Inter_700Bold", color: "#fff" },
  playerLabel: { fontSize: 12, fontFamily: "Inter_400Regular" },
  playerInput: {
    width: "100%",
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 7,
    fontSize: 14,
    fontFamily: "Inter_500Medium",
    textAlign: "center",
  },
  vs: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  vsText: { fontSize: 13, fontFamily: "Inter_700Bold" },
  subjectGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  subjectBtn: {
    width: "47%",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    position: "relative",
  },
  subjectBtnText: { fontSize: 12, fontFamily: "Inter_500Medium", flex: 1 },
  subjectCheck: {
    position: "absolute",
    top: 6,
    right: 6,
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  diffRow: { flexDirection: "row", gap: 8 },
  diffBtn: {
    flex: 1,
    alignItems: "center",
    padding: 12,
    borderRadius: 12,
    gap: 4,
  },
  diffText: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  diffTime: { fontSize: 10, fontFamily: "Inter_400Regular" },
  summary: {
    flexDirection: "row",
    gap: 10,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 20,
  },
  summaryText: { flex: 1, fontSize: 12, fontFamily: "Inter_400Regular", lineHeight: 18 },
  startBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    height: 54,
    borderRadius: 16,
  },
  startBtnText: { fontSize: 17, fontFamily: "Inter_700Bold" },
});
