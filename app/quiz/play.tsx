import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Alert, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { OptionButton } from "@/components/OptionButton";
import { ProgressBar } from "@/components/ProgressBar";
import { TimerBar } from "@/components/TimerBar";
import { useQuiz } from "@/context/QuizContext";
import { useColors } from "@/hooks/useColors";

const TIMER_DURATIONS: Record<string, number> = { easy: 30, medium: 25, hard: 20 };

export default function QuizPlayScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { session, answerQuestion, endQuiz } = useQuiz();
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [timerKey, setTimerKey] = useState(0);
  const questionStartTime = useRef(Date.now());
  const navigating = useRef(false);

  const question = session ? session.questions[session.currentIndex] : undefined;
  const isLast = session ? session.currentIndex === session.questions.length - 1 : false;
  const duration = session
    ? session.isPractice ? 999 : TIMER_DURATIONS[session.difficulty] ?? 30
    : 30;

  useEffect(() => {
    if (!session && !navigating.current) {
      navigating.current = true;
      router.replace("/(tabs)");
    }
  }, [session]);

  useEffect(() => {
    if (session && !question && !navigating.current) {
      navigating.current = true;
      router.push("/quiz/results");
    }
  }, [session, question]);

  useEffect(() => {
    if (!session) return;
    setSelected(null);
    setRevealed(false);
    setTimerKey((k) => k + 1);
    questionStartTime.current = Date.now();
    navigating.current = false;
  }, [session?.currentIndex]);

  if (!session || !question) {
    return null;
  }

  const handleSelect = (idx: number) => {
    if (revealed || navigating.current) return;
    setSelected(idx);
    setRevealed(true);

    const timeTaken = Math.round((Date.now() - questionStartTime.current) / 1000);

    if (idx === question.correctIndex) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }

    setTimeout(() => {
      answerQuestion(idx, timeTaken);
      if (isLast) {
        navigating.current = true;
        router.push("/quiz/results");
      }
    }, 1200);
  };

  const handleTimerExpire = () => {
    if (revealed || navigating.current) return;
    setRevealed(true);
    setSelected(-1);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    setTimeout(() => {
      answerQuestion(-1, duration);
      if (isLast) {
        navigating.current = true;
        router.push("/quiz/results");
      }
    }, 1200);
  };

  const handleQuit = () => {
    Alert.alert("Quit Quiz", "Are you sure you want to quit? Progress will be lost.", [
      { text: "Continue", style: "cancel" },
      { text: "Quit", style: "destructive", onPress: () => { endQuiz(); router.replace("/(tabs)"); } },
    ]);
  };

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 12) }]}>
        <TouchableOpacity onPress={handleQuit} style={styles.quitBtn}>
          <Feather name="x" size={22} color={colors.foreground} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={[styles.qNum, { color: colors.mutedForeground }]}>
            {session.currentIndex + 1} / {session.questions.length}
          </Text>
          <ProgressBar
            current={session.currentIndex}
            total={session.questions.length}
            showLabel={false}
          />
        </View>
        {session.isPractice ? (
          <View style={[styles.practiceTag, { backgroundColor: "#1565C0" + "20" }]}>
            <Text style={[styles.practiceTagText, { color: "#1565C0" }]}>Practice</Text>
          </View>
        ) : (
          <View style={styles.quitSpacer} />
        )}
      </View>

      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]}
        showsVerticalScrollIndicator={false}
      >
        {!session.isPractice && (
          <TimerBar key={timerKey} duration={duration} onExpire={handleTimerExpire} running={!revealed} />
        )}

        {/* Question */}
        <View style={[styles.questionCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.questionText, { color: colors.foreground }]}>{question.question}</Text>
        </View>

        {/* Options */}
        <View style={styles.options}>
          {question.options.map((opt, idx) => (
            <OptionButton
              key={idx}
              label={opt}
              index={idx}
              selected={selected === idx}
              revealed={revealed}
              correct={idx === question.correctIndex}
              onPress={() => handleSelect(idx)}
              disabled={revealed}
            />
          ))}
        </View>

        {/* Explanation (after reveal) */}
        {revealed && (
          <View style={[
            styles.explanation,
            {
              backgroundColor: selected === question.correctIndex ? colors.correct + "15" : colors.incorrect + "15",
              borderColor: selected === question.correctIndex ? colors.correct + "40" : colors.incorrect + "40",
            }
          ]}>
            <Feather
              name={selected === question.correctIndex ? "check-circle" : "x-circle"}
              size={18}
              color={selected === question.correctIndex ? colors.correct : colors.incorrect}
            />
            <View style={styles.explanationText}>
              <Text style={[styles.explanationTitle, { color: selected === question.correctIndex ? colors.correct : colors.incorrect }]}>
                {selected === question.correctIndex ? "Correct!" : selected === -1 ? "Time's Up!" : "Incorrect!"}
              </Text>
              <Text style={[styles.explanationBody, { color: colors.foreground }]}>{question.explanation}</Text>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  header: { paddingHorizontal: 20, paddingBottom: 12, flexDirection: "row", alignItems: "center", gap: 12 },
  quitBtn: { width: 36, height: 36, alignItems: "center", justifyContent: "center" },
  quitSpacer: { width: 36 },
  headerCenter: { flex: 1, gap: 6 },
  qNum: { fontSize: 13, fontFamily: "Inter_500Medium", textAlign: "center" },
  practiceTag: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  practiceTagText: { fontSize: 12, fontFamily: "Inter_600SemiBold" },
  scrollArea: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 8 },
  questionCard: { borderRadius: 14, borderWidth: 1, padding: 20, marginBottom: 20 },
  questionText: { fontSize: 17, fontFamily: "Inter_600SemiBold", lineHeight: 26 },
  options: { gap: 0 },
  explanation: { borderRadius: 12, borderWidth: 1, padding: 14, flexDirection: "row", gap: 10, marginTop: 8 },
  explanationText: { flex: 1 },
  explanationTitle: { fontSize: 14, fontFamily: "Inter_700Bold", marginBottom: 4 },
  explanationBody: { fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 19 },
});
