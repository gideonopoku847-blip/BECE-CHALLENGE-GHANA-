import { Feather } from "@expo/vector-icons";
import { Platform, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { SUBJECTS } from "@/constants/questions";
import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";

function BarChart({ value, maxValue, color, label, sublabel }: {
  value: number;
  maxValue: number;
  color: string;
  label: string;
  sublabel?: string;
}) {
  const colors = useColors();
  const pct = maxValue > 0 ? Math.min((value / maxValue) * 100, 100) : 0;
  return (
    <View style={barStyles.row}>
      <View style={barStyles.labelCol}>
        <Text style={[barStyles.label, { color: colors.foreground }]} numberOfLines={1}>{label}</Text>
        {sublabel && <Text style={[barStyles.sublabel, { color: colors.mutedForeground }]}>{sublabel}</Text>}
      </View>
      <View style={[barStyles.track, { backgroundColor: colors.muted }]}>
        <View style={[barStyles.fill, { width: `${pct}%`, backgroundColor: color }]} />
      </View>
      <Text style={[barStyles.value, { color: colors.foreground }]}>{value}</Text>
    </View>
  );
}

const barStyles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 10 },
  labelCol: { width: 90 },
  label: { fontSize: 12, fontFamily: "Inter_500Medium" },
  sublabel: { fontSize: 10, fontFamily: "Inter_400Regular" },
  track: { flex: 1, height: 10, borderRadius: 5, overflow: "hidden" },
  fill: { height: "100%", borderRadius: 5 },
  value: { fontSize: 12, fontFamily: "Inter_700Bold", width: 36, textAlign: "right" },
});

function StatRow({ icon, label, value, color }: { icon: string; label: string; value: string | number; color?: string }) {
  const colors = useColors();
  return (
    <View style={[statStyles.row, { borderBottomColor: colors.border }]}>
      <View style={[statStyles.iconWrap, { backgroundColor: (color ?? colors.ghanaGreen) + "18" }]}>
        <Feather name={icon as any} size={16} color={color ?? colors.ghanaGreen} />
      </View>
      <Text style={[statStyles.label, { color: colors.foreground }]}>{label}</Text>
      <Text style={[statStyles.value, { color: color ?? colors.foreground }]}>{value}</Text>
    </View>
  );
}

const statStyles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 12, borderBottomWidth: 1 },
  iconWrap: { width: 34, height: 34, borderRadius: 8, alignItems: "center", justifyContent: "center" },
  label: { flex: 1, fontSize: 13, fontFamily: "Inter_400Regular" },
  value: { fontSize: 14, fontFamily: "Inter_700Bold" },
});

export default function AnalyticsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { user } = useAuth();

  if (!user) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <Feather name="user" size={32} color={colors.mutedForeground} />
        <Text style={[styles.centerText, { color: colors.mutedForeground }]}>Sign in to view analytics</Text>
      </View>
    );
  }

  const totalAnswered = user.subjectStats.reduce((sum, s) => sum + s.totalAnswered, 0);
  const totalCorrect = user.subjectStats.reduce((sum, s) => sum + s.correct, 0);
  const totalCoinsFromSubjects = user.subjectStats.reduce((sum, s) => sum + s.coins, 0);
  const maxSubjectAnswered = Math.max(...user.subjectStats.map((s) => s.totalAnswered), 1);
  const earnedAchievements = user.achievements.filter((a) => a.earned).length;
  const xpProgress = user.xp % 500;

  const getSubjectColor = (subjId: string) =>
    SUBJECTS.find((s) => s.id === subjId)?.color ?? colors.ghanaGreen;

  const strengthSubject = user.subjectStats.length > 0
    ? user.subjectStats.reduce((best, s) => {
      const acc = s.totalAnswered > 0 ? s.correct / s.totalAnswered : 0;
      const bestAcc = best.totalAnswered > 0 ? best.correct / best.totalAnswered : 0;
      return acc > bestAcc ? s : best;
    })
    : null;

  const weakSubject = user.subjectStats.length > 0
    ? user.subjectStats.reduce((worst, s) => {
      const acc = s.totalAnswered > 0 ? s.correct / s.totalAnswered : 1;
      const worstAcc = worst.totalAnswered > 0 ? worst.correct / worst.totalAnswered : 1;
      return acc < worstAcc ? s : worst;
    })
    : null;

  return (
    <ScrollView
      style={[styles.scroll, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.container,
        { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 16), paddingBottom: insets.bottom + 100 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.screenTitle, { color: colors.foreground }]}>Analytics</Text>
      <Text style={[styles.screenSub, { color: colors.mutedForeground }]}>Your detailed learning progress</Text>

      {/* Overview cards */}
      <View style={styles.overviewGrid}>
        {[
          { label: "Total Score", value: user.totalScore, icon: "target", color: colors.ghanaGreen },
          { label: "Accuracy", value: `${user.accuracy}%`, icon: "percent", color: "#1565C0" },
          { label: "Questions", value: totalAnswered, icon: "help-circle", color: colors.ghanaGold },
          { label: "Streak", value: `${user.streak}d`, icon: "zap", color: colors.ghanaRed },
        ].map((item) => (
          <View key={item.label} style={[styles.overviewCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.overviewIcon, { backgroundColor: item.color + "18" }]}>
              <Feather name={item.icon as any} size={18} color={item.color} />
            </View>
            <Text style={[styles.overviewValue, { color: item.color }]}>{item.value}</Text>
            <Text style={[styles.overviewLabel, { color: colors.mutedForeground }]}>{item.label}</Text>
          </View>
        ))}
      </View>

      {/* Level progress */}
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <View style={styles.cardHeader}>
          <Feather name="trending-up" size={16} color={colors.ghanaGreen} />
          <Text style={[styles.cardTitle, { color: colors.foreground }]}>Level Progress</Text>
        </View>
        <View style={styles.levelRow}>
          <View style={[styles.levelBadge, { backgroundColor: colors.ghanaGreen }]}>
            <Text style={styles.levelBadgeText}>Lv {user.level}</Text>
          </View>
          <View style={styles.levelBar}>
            <View style={[styles.levelBarBg, { backgroundColor: colors.muted }]}>
              <View style={[styles.levelBarFill, { width: `${(xpProgress / 500) * 100}%`, backgroundColor: colors.ghanaGreen }]} />
            </View>
            <Text style={[styles.levelBarText, { color: colors.mutedForeground }]}>{xpProgress}/500 XP to Level {user.level + 1}</Text>
          </View>
          <View style={[styles.levelBadge, { backgroundColor: colors.muted }]}>
            <Text style={[styles.levelBadgeText, { color: colors.mutedForeground }]}>Lv {user.level + 1}</Text>
          </View>
        </View>
        <View style={[styles.xpStats, { borderTopColor: colors.border }]}>
          <StatRow icon="star" label="Total XP earned" value={user.xp} />
          <StatRow icon="circle" label="Total coins" value={user.coins} color={colors.ghanaGold} />
        </View>
      </View>

      {/* Subject performance */}
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <View style={styles.cardHeader}>
          <Feather name="bar-chart-2" size={16} color="#1565C0" />
          <Text style={[styles.cardTitle, { color: colors.foreground }]}>Subject Performance</Text>
        </View>

        {user.subjectStats.length === 0 ? (
          <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>Complete some quizzes to see your subject breakdown.</Text>
        ) : (
          <>
            <Text style={[styles.subSectionLabel, { color: colors.mutedForeground }]}>Questions Attempted</Text>
            {SUBJECTS.map((subj) => {
              const stat = user.subjectStats.find((s) => s.subject === subj.id);
              return (
                <BarChart
                  key={subj.id}
                  label={subj.name.split(" ")[0]}
                  sublabel={subj.name.includes(" ") ? subj.name.split(" ").slice(1).join(" ") : undefined}
                  value={stat?.totalAnswered ?? 0}
                  maxValue={maxSubjectAnswered}
                  color={subj.color}
                />
              );
            })}

            <Text style={[styles.subSectionLabel, { color: colors.mutedForeground, marginTop: 16 }]}>Accuracy by Subject</Text>
            {SUBJECTS.map((subj) => {
              const stat = user.subjectStats.find((s) => s.subject === subj.id);
              const accuracy = stat && stat.totalAnswered > 0 ? Math.round((stat.correct / stat.totalAnswered) * 100) : 0;
              return (
                <BarChart
                  key={subj.id}
                  label={subj.name.split(" ")[0]}
                  sublabel={`${stat?.totalAnswered ?? 0} Qs`}
                  value={accuracy}
                  maxValue={100}
                  color={accuracy >= 70 ? colors.correct : accuracy >= 50 ? colors.ghanaGold : colors.incorrect}
                />
              );
            })}
          </>
        )}
      </View>

      {/* Strengths & weaknesses */}
      {(strengthSubject || weakSubject) && (
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.cardHeader}>
            <Feather name="award" size={16} color={colors.ghanaGold} />
            <Text style={[styles.cardTitle, { color: colors.foreground }]}>Strengths & Focus Areas</Text>
          </View>

          {strengthSubject && strengthSubject.totalAnswered > 0 && (
            <View style={[styles.insightRow, { backgroundColor: colors.correct + "12", borderColor: colors.correct + "30" }]}>
              <Feather name="trending-up" size={18} color={colors.correct} />
              <View style={styles.insightText}>
                <Text style={[styles.insightTitle, { color: colors.correct }]}>Best Subject</Text>
                <Text style={[styles.insightSub, { color: colors.foreground }]}>
                  {SUBJECTS.find((s) => s.id === strengthSubject.subject)?.name} — {Math.round((strengthSubject.correct / strengthSubject.totalAnswered) * 100)}% accuracy
                </Text>
              </View>
            </View>
          )}

          {weakSubject && weakSubject.totalAnswered > 0 && (
            <View style={[styles.insightRow, { backgroundColor: colors.ghanaGold + "12", borderColor: colors.ghanaGold + "30" }]}>
              <Feather name="target" size={18} color={colors.ghanaGold} />
              <View style={styles.insightText}>
                <Text style={[styles.insightTitle, { color: colors.ghanaGold }]}>Focus Area</Text>
                <Text style={[styles.insightSub, { color: colors.foreground }]}>
                  {SUBJECTS.find((s) => s.id === weakSubject.subject)?.name} — {Math.round((weakSubject.correct / weakSubject.totalAnswered) * 100)}% accuracy
                </Text>
              </View>
            </View>
          )}
        </View>
      )}

      {/* Achievements */}
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <View style={styles.cardHeader}>
          <Feather name="award" size={16} color={colors.ghanaGold} />
          <Text style={[styles.cardTitle, { color: colors.foreground }]}>Achievements</Text>
        </View>
        <StatRow icon="award" label="Earned" value={`${earnedAchievements}/${user.achievements.length}`} color={colors.ghanaGold} />
        <StatRow icon="percent" label="Completion" value={`${Math.round((earnedAchievements / user.achievements.length) * 100)}%`} color={colors.ghanaGold} />
        {user.achievements.filter((a) => !a.earned).slice(0, 2).map((ach) => (
          <View key={ach.id} style={[styles.nextAch, { backgroundColor: colors.muted, borderColor: colors.border }]}>
            <Feather name={ach.icon as any} size={16} color={colors.mutedForeground} />
            <Text style={[styles.nextAchText, { color: colors.mutedForeground }]}>
              Next: {ach.title} — {ach.description}
            </Text>
          </View>
        ))}
      </View>

      {/* Detailed stats */}
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <View style={styles.cardHeader}>
          <Feather name="list" size={16} color={colors.mutedForeground} />
          <Text style={[styles.cardTitle, { color: colors.foreground }]}>Detailed Stats</Text>
        </View>
        <StatRow icon="help-circle" label="Total questions answered" value={totalAnswered} />
        <StatRow icon="check-circle" label="Total correct" value={totalCorrect} color={colors.correct} />
        <StatRow icon="x-circle" label="Total incorrect" value={totalAnswered - totalCorrect} color={colors.incorrect} />
        <StatRow icon="percent" label="Overall accuracy" value={`${user.accuracy}%`} color="#1565C0" />
        <StatRow icon="circle" label="Total coins earned" value={user.coins} color={colors.ghanaGold} />
        <StatRow icon="zap" label="Current streak" value={`${user.streak} day${user.streak !== 1 ? "s" : ""}`} color={colors.ghanaRed} />
        <StatRow icon="calendar" label="Daily challenges completed" value={user.dailyChallengeCompletedDates.length} color={colors.ghanaGreen} />
        <StatRow icon="star" label="Total XP" value={user.xp} color={colors.ghanaGreen} />
        {user.joinedAt && (
          <StatRow
            icon="clock"
            label="Member since"
            value={new Date(user.joinedAt).toLocaleDateString("en-GH", { year: "numeric", month: "short" })}
          />
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 20 },
  center: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12 },
  centerText: { fontSize: 16, fontFamily: "Inter_400Regular" },
  screenTitle: { fontSize: 24, fontFamily: "Inter_700Bold", marginBottom: 2 },
  screenSub: { fontSize: 13, fontFamily: "Inter_400Regular", marginBottom: 20 },
  overviewGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 16 },
  overviewCard: { width: "47%", borderRadius: 14, borderWidth: 1, padding: 14, gap: 8, alignItems: "center" },
  overviewIcon: { width: 40, height: 40, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  overviewValue: { fontSize: 22, fontFamily: "Inter_700Bold" },
  overviewLabel: { fontSize: 11, fontFamily: "Inter_400Regular", textAlign: "center" },
  card: { borderRadius: 14, borderWidth: 1, padding: 16, marginBottom: 16 },
  cardHeader: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 14 },
  cardTitle: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  levelRow: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 16 },
  levelBadge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8 },
  levelBadgeText: { fontSize: 12, fontFamily: "Inter_700Bold", color: "#fff" },
  levelBar: { flex: 1, gap: 4 },
  levelBarBg: { height: 10, borderRadius: 5, overflow: "hidden" },
  levelBarFill: { height: "100%", borderRadius: 5 },
  levelBarText: { fontSize: 10, fontFamily: "Inter_400Regular" },
  xpStats: { borderTopWidth: 1, paddingTop: 4 },
  subSectionLabel: { fontSize: 11, fontFamily: "Inter_600SemiBold", letterSpacing: 0.5, marginBottom: 8 },
  emptyText: { fontSize: 13, fontFamily: "Inter_400Regular", textAlign: "center", paddingVertical: 12 },
  insightRow: { flexDirection: "row", alignItems: "center", gap: 12, padding: 12, borderRadius: 10, borderWidth: 1, marginBottom: 8 },
  insightText: { flex: 1 },
  insightTitle: { fontSize: 12, fontFamily: "Inter_700Bold", marginBottom: 2 },
  insightSub: { fontSize: 13, fontFamily: "Inter_400Regular" },
  nextAch: { flexDirection: "row", alignItems: "center", gap: 8, padding: 10, borderRadius: 10, borderWidth: 1, marginBottom: 8 },
  nextAchText: { flex: 1, fontSize: 12, fontFamily: "Inter_400Regular" },
});
