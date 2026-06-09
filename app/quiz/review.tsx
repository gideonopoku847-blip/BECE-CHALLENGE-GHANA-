import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useQuiz } from "@/context/QuizContext";
import { useColors } from "@/hooks/useColors";

const LETTERS = ["A", "B", "C", "D"];

export default function ReviewScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { session, endQuiz } = useQuiz();

  if (!session) {
    router.replace("/(tabs)");
    return null;
  }

  const handleDone = () => {
    endQuiz();
    router.replace("/(tabs)");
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
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.foreground }]}>Review Answers</Text>
        <TouchableOpacity style={[styles.doneBtn, { backgroundColor: colors.ghanaGreen }]} onPress={handleDone}>
          <Text style={styles.doneBtnText}>Done</Text>
        </TouchableOpacity>
      </View>

      {session.questions.map((question, qi) => {
        const answer = session.answers[qi];
        const isCorrect = answer?.correct ?? false;
        const selectedIdx = answer?.selectedIndex ?? -1;

        return (
          <View key={question.id} style={[styles.questionBlock, { backgroundColor: colors.card, borderColor: colors.border }]}>
            {/* Question header */}
            <View style={styles.qHeader}>
              <View style={[styles.qNum, { backgroundColor: isCorrect ? colors.correct + "20" : colors.incorrect + "20" }]}>
                <Text style={[styles.qNumText, { color: isCorrect ? colors.correct : colors.incorrect }]}>{qi + 1}</Text>
              </View>
              <View style={styles.qStatus}>
                <Feather
                  name={isCorrect ? "check-circle" : "x-circle"}
                  size={18}
                  color={isCorrect ? colors.correct : colors.incorrect}
                />
                <Text style={[styles.qStatusText, { color: isCorrect ? colors.correct : colors.incorrect }]}>
                  {isCorrect ? "Correct" : selectedIdx === -1 ? "Time's Up" : "Incorrect"}
                </Text>
              </View>
            </View>

            <Text style={[styles.questionText, { color: colors.foreground }]}>{question.question}</Text>

            {/* Options */}
            {question.options.map((opt, oi) => {
              const isCorrectOpt = oi === question.correctIndex;
              const isSelected = oi === selectedIdx;

              let bg = colors.background;
              let border = colors.border;
              let text = colors.mutedForeground;
              let letterBg = colors.muted;

              if (isCorrectOpt) {
                bg = colors.correct + "15";
                border = colors.correct + "60";
                text = colors.correct;
                letterBg = colors.correct;
              } else if (isSelected && !isCorrectOpt) {
                bg = colors.incorrect + "15";
                border = colors.incorrect + "60";
                text = colors.incorrect;
                letterBg = colors.incorrect;
              }

              return (
                <View key={oi} style={[styles.option, { backgroundColor: bg, borderColor: border }]}>
                  <View style={[styles.optLetter, { backgroundColor: isCorrectOpt || isSelected ? letterBg : colors.muted }]}>
                    <Text style={[styles.optLetterText, { color: (isCorrectOpt || isSelected) ? "#fff" : colors.mutedForeground }]}>
                      {LETTERS[oi]}
                    </Text>
                  </View>
                  <Text style={[styles.optText, { color: text }]}>{opt}</Text>
                  {isCorrectOpt && <Feather name="check" size={14} color={colors.correct} />}
                </View>
              );
            })}

            {/* Explanation */}
            <View style={[styles.explanation, { backgroundColor: colors.muted }]}>
              <Feather name="info" size={13} color={colors.mutedForeground} />
              <Text style={[styles.explanationText, { color: colors.mutedForeground }]}>{question.explanation}</Text>
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 20 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  title: { fontSize: 22, fontFamily: "Inter_700Bold" },
  doneBtn: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
  doneBtnText: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: "#fff" },
  questionBlock: { borderRadius: 14, borderWidth: 1, padding: 16, marginBottom: 12, gap: 12 },
  qHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  qNum: { width: 28, height: 28, borderRadius: 8, alignItems: "center", justifyContent: "center" },
  qNumText: { fontSize: 13, fontFamily: "Inter_700Bold" },
  qStatus: { flexDirection: "row", alignItems: "center", gap: 4 },
  qStatusText: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  questionText: { fontSize: 15, fontFamily: "Inter_500Medium", lineHeight: 22 },
  option: { flexDirection: "row", alignItems: "center", gap: 10, padding: 10, borderRadius: 10, borderWidth: 1 },
  optLetter: { width: 26, height: 26, borderRadius: 6, alignItems: "center", justifyContent: "center" },
  optLetterText: { fontSize: 12, fontFamily: "Inter_700Bold" },
  optText: { flex: 1, fontSize: 13, fontFamily: "Inter_400Regular" },
  explanation: { flexDirection: "row", gap: 8, padding: 10, borderRadius: 8 },
  explanationText: { flex: 1, fontSize: 12, fontFamily: "Inter_400Regular", lineHeight: 17 },
});
