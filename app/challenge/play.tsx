import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { OptionButton } from "@/components/OptionButton";
import { ProgressBar } from "@/components/ProgressBar";
import { TimerBar } from "@/components/TimerBar";
import { useChallenge } from "@/context/ChallengeContext";
import { useColors } from "@/hooks/useColors";

const TIMER_DURATIONS: Record<string, number> = { easy: 30, medium: 25, hard: 20 };

export default function ChallengePlayScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { challenge, answerQuestion, completePlayer1, completePlayer2, getCurrentPlayerName, getCurrentPlayerAnswerCount } = useChallenge();

  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [timerKey, setTimerKey] = useState(0);
  const questionStartTime = useRef(Date.now());
  const completing = useRef(false);

  const isInvalidPhase = !challenge || challenge.phase === "idle" || challenge.phase === "handoff" || challenge.phase === "results";

  useEffect(() => {
    if (isInvalidPhase) {
      router.replace("/challenge");
    }
  }, [isInvalidPhase]);

  const isPlayer1 = challenge?.phase === "player1";
  const currentAnswerCount = challenge ? getCurrentPlayerAnswerCount() : 0;
  const question = challenge ? challenge.questions[currentAnswerCount] : undefined;
  const total = challenge ? challenge.questions.length : 0;
  const playerName = challenge ? getCurrentPlayerName() : "";
  const playerColor = isPlayer1 ? colors.ghanaGreen : colors.ghanaRed;
  const duration = challenge ? (TIMER_DURATIONS[challenge.difficulty] ?? 25) : 25;
  const isLast = currentAnswerCount === total - 1;

  useEffect(() => {
    setSelected(null);
    setRevealed(false);
    setTimerKey((k) => k + 1);
    questionStartTime.current = Date.now();
    completing.current = false;
  }, [currentAnswerCount, challenge?.phase]);

  useEffect(() => {
    if (!challenge || completing.current) return;
    if (!question && !isInvalidPhase) {
      completing.current = true;
      if (isPlayer1) {
        completePlayer1();
        router.push("/challenge/handoff");
      } else {
        completePlayer2();
        router.push("/challenge/results");
      }
    }
  }, [question, isInvalidPhase, challenge]);

  if (isInvalidPhase || !challenge || !question) {
    return null;
  }

  const handleSelect = (idx: number) => {
    if (revealed || completing.current) return;
    const timeTaken = Math.round((Date.now() - questionStartTime.current) / 1000);
    setSelected(idx);
    setRevealed(true);

    if (idx === question.correctIndex) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }

    setTimeout(() => {
      answerQuestion(idx, timeTaken);
      if (isLast) {
        completing.current = true;
        if (isPlayer1) {
          completePlayer1();
          router.push("/challenge/handoff");
        } else {
          completePlayer2();
          router.push("/challenge/results");
        }
      } else {
        setSelected(null);
        setRevealed(false);
        setTimerKey((k) => k + 1);
        questionStartTime.current = Date.now();
      }
    }, 1200);
  };

  const handleTimerExpire = () => {
    if (revealed || completing.current) return;
    const timeTaken = duration;
    setRevealed(true);
    setSelected(-1);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    setTimeout(() => {
      answerQuestion(-1, timeTaken);
      if (isLast) {
        completing.current = true;
        if (isPlayer1) {
          completePlayer1();
          router.push("/challenge/handoff");
        } else {
          completePlayer2();
          router.push("/challenge/results");
        }
      } else {
        setSelected(null);
        setRevealed(false);
        setTimerKey((k) => k + 1);
        questionStartTime.current = Date.now();
      }
    }, 1200);
  };

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      {/* Player banner */}
      <View
        style={[
          styles.playerBanner,
          {
            backgroundColor: playerColor,
            paddingTop: insets.top + (Platform.OS === "web" ? 67 : 12),
          },
        ]}
      >
        <View style={styles.bannerContent}>
          <View style={[styles.playerAvatar, { backgroundColor: "rgba(255,255,255,0.25)" }]}>
            <Text style={styles.playerAvatarText}>{playerName.charAt(0).toUpperCase()}</Text>
          </View>
          <View style={styles.bannerInfo}>
            <Text style={styles.bannerLabel}>
              {isPlayer1 ? "Player 1" : "Player 2"} — {playerName}
            </Text>
            <ProgressBar
              current={currentAnswerCount}
              total={total}
              color="rgba(255,255,255,0.9)"
              showLabel={false}
            />
          </View>
          <Text style={styles.bannerQNum}>
            {currentAnswerCount + 1}/{total}
          </Text>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]}
        showsVerticalScrollIndicator={false}
      >
        <TimerBar key={timerKey} duration={duration} onExpire={handleTimerExpire} running={!revealed} />

        <View style={[styles.questionCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.questionText, { color: colors.foreground }]}>{question.question}</Text>
        </View>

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

        {revealed && (
          <View
            style={[
              styles.explanation,
              {
                backgroundColor:
                  selected === question.correctIndex ? colors.correct + "15" : colors.incorrect + "15",
                borderColor:
                  selected === question.correctIndex ? colors.correct + "40" : colors.incorrect + "40",
              },
            ]}
          >
            <Feather
              name={selected === question.correctIndex ? "check-circle" : "x-circle"}
              size={18}
              color={selected === question.correctIndex ? colors.correct : colors.incorrect}
            />
            <View style={styles.expText}>
              <Text
                style={[
                  styles.expTitle,
                  { color: selected === question.correctIndex ? colors.correct : colors.incorrect },
                ]}
              >
                {selected === question.correctIndex ? "Correct!" : selected === -1 ? "Time's Up!" : "Incorrect!"}
              </Text>
              <Text style={[styles.expBody, { color: colors.foreground }]}>{question.explanation}</Text>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  playerBanner: { paddingHorizontal: 20, paddingBottom: 14 },
  bannerContent: { flexDirection: "row", alignItems: "center", gap: 12 },
  playerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  playerAvatarText: { fontSize: 18, fontFamily: "Inter_700Bold", color: "#fff" },
  bannerInfo: { flex: 1, gap: 6 },
  bannerLabel: { fontSize: 13, fontFamily: "Inter_600SemiBold", color: "#fff" },
  bannerQNum: { fontSize: 14, fontFamily: "Inter_700Bold", color: "rgba(255,255,255,0.9)" },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 16 },
  questionCard: { borderRadius: 14, borderWidth: 1, padding: 20, marginBottom: 20 },
  questionText: { fontSize: 17, fontFamily: "Inter_600SemiBold", lineHeight: 26 },
  options: { gap: 0 },
  explanation: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    flexDirection: "row",
    gap: 10,
    marginTop: 8,
  },
  expText: { flex: 1 },
  expTitle: { fontSize: 14, fontFamily: "Inter_700Bold", marginBottom: 4 },
  expBody: { fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 19 },
});
