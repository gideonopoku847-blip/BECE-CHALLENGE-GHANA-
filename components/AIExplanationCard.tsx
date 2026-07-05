import { Feather } from "@expo/vector-icons";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { AIService } from "@/services/ai-service";
import { useColors } from "@/hooks/useColors";

interface AIExplanationCardProps {
  questionText: string;
  correctAnswer: string;
  subject: string;
  style?: object;
}

export function AIExplanationCard({ questionText, correctAnswer, subject, style }: AIExplanationCardProps) {
  const colors = useColors();
  const [expanded, setExpanded] = useState(false);
  const explanation = AIService.getAIExplanation(questionText, correctAnswer, subject);

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.ghanaGreen + "40" }, style]}>
      <TouchableOpacity
        style={styles.header}
        onPress={() => setExpanded(!expanded)}
        activeOpacity={0.8}
        accessibilityLabel="Toggle AI explanation"
      >
        <View style={[styles.iconBox, { backgroundColor: colors.ghanaGreen + "18" }]}>
          <Feather name="cpu" size={16} color={colors.ghanaGreen} />
        </View>
        <Text style={[styles.headerText, { color: colors.ghanaGreen }]}>AI Explanation</Text>
        <Feather name={expanded ? "chevron-up" : "chevron-down"} size={16} color={colors.ghanaGreen} />
      </TouchableOpacity>

      {expanded && (
        <View style={styles.content}>
          <Text style={[styles.explanation, { color: colors.foreground }]}>{explanation.explanation}</Text>
          <View style={[styles.tipBox, { backgroundColor: colors.ghanaGold + "12", borderColor: colors.ghanaGold + "30" }]}>
            <Feather name="zap" size={13} color={colors.ghanaGold} />
            <Text style={[styles.tip, { color: colors.foreground }]}>{explanation.tip}</Text>
          </View>
          <View style={styles.conceptRow}>
            <Feather name="book-open" size={13} color={colors.mutedForeground} />
            <Text style={[styles.concept, { color: colors.mutedForeground }]}>
              Related concept: {explanation.relatedConcept}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 12, borderWidth: 1, overflow: "hidden" },
  header: { flexDirection: "row", alignItems: "center", gap: 8, padding: 12 },
  iconBox: { width: 30, height: 30, borderRadius: 8, alignItems: "center", justifyContent: "center" },
  headerText: { flex: 1, fontSize: 13, fontFamily: "Inter_600SemiBold" },
  content: { padding: 12, paddingTop: 0, gap: 10 },
  explanation: { fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 20 },
  tipBox: { flexDirection: "row", alignItems: "flex-start", gap: 8, padding: 10, borderRadius: 8, borderWidth: 1 },
  tip: { fontSize: 12, fontFamily: "Inter_400Regular", flex: 1, lineHeight: 18 },
  conceptRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  concept: { fontSize: 12, fontFamily: "Inter_400Regular" },
});
