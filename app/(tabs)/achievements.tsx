import { Feather } from "@expo/vector-icons";
import { Platform, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AchievementBadge } from "@/components/AchievementBadge";
import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";

export default function AchievementsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { user } = useAuth();

  const achievements = user?.achievements ?? [];
  const earned = achievements.filter((a) => a.earned);
  const locked = achievements.filter((a) => !a.earned);

  return (
    <ScrollView
      style={[styles.scroll, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.container,
        { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 16), paddingBottom: insets.bottom + 100 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.pageTitle, { color: colors.foreground }]}>Achievements</Text>

      {/* Summary */}
      <View style={[styles.summaryCard, { backgroundColor: colors.ghanaGold + "18", borderColor: colors.ghanaGold + "40" }]}>
        <View style={[styles.summaryIcon, { backgroundColor: colors.ghanaGold + "30" }]}>
          <Feather name="award" size={28} color={colors.ghanaGold} />
        </View>
        <View style={styles.summaryInfo}>
          <Text style={[styles.summaryTitle, { color: colors.foreground }]}>
            {earned.length} / {achievements.length} Earned
          </Text>
          <Text style={[styles.summarySub, { color: colors.mutedForeground }]}>
            Keep playing to unlock more badges!
          </Text>
        </View>
      </View>

      {/* Earned */}
      {earned.length > 0 && (
        <>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Earned</Text>
          <View style={[styles.list, { backgroundColor: colors.card, borderColor: colors.border }]}>
            {earned.map((a, i) => (
              <View
                key={a.id}
                style={[
                  styles.achRow,
                  i < earned.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border },
                ]}
              >
                <AchievementBadge achievement={a} large />
                {a.earnedAt && (
                  <Text style={[styles.earnedDate, { color: colors.mutedForeground }]}>
                    {new Date(a.earnedAt).toLocaleDateString()}
                  </Text>
                )}
              </View>
            ))}
          </View>
        </>
      )}

      {/* Locked */}
      {locked.length > 0 && (
        <>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Locked</Text>
          <View style={[styles.list, { backgroundColor: colors.card, borderColor: colors.border }]}>
            {locked.map((a, i) => (
              <View
                key={a.id}
                style={[
                  styles.achRow,
                  i < locked.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border },
                ]}
              >
                <AchievementBadge achievement={a} large />
                <View style={[styles.progressBg, { backgroundColor: colors.border }]}>
                  <View
                    style={[
                      styles.progressFill,
                      {
                        backgroundColor: colors.primary,
                        width: `${Math.min(
                          ((a.type === "coins" ? user?.coins ?? 0 : a.type === "score" ? user?.totalScore ?? 0 : user?.streak ?? 0) / a.requirement) * 100,
                          100
                        )}%`,
                      },
                    ]}
                  />
                </View>
              </View>
            ))}
          </View>
        </>
      )}

      {earned.length === 0 && locked.length === 0 && (
        <View style={styles.empty}>
          <Feather name="award" size={40} color={colors.mutedForeground} />
          <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>No achievements yet. Start playing!</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 20 },
  pageTitle: { fontSize: 26, fontFamily: "Inter_700Bold", marginBottom: 16 },
  summaryCard: { flexDirection: "row", alignItems: "center", gap: 14, padding: 16, borderRadius: 14, borderWidth: 1, marginBottom: 24 },
  summaryIcon: { width: 56, height: 56, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  summaryInfo: { flex: 1 },
  summaryTitle: { fontSize: 16, fontFamily: "Inter_600SemiBold", marginBottom: 4 },
  summarySub: { fontSize: 13, fontFamily: "Inter_400Regular" },
  sectionTitle: { fontSize: 16, fontFamily: "Inter_600SemiBold", marginBottom: 10 },
  list: { borderRadius: 14, borderWidth: 1, overflow: "hidden", marginBottom: 20 },
  achRow: { padding: 16, gap: 10 },
  earnedDate: { fontSize: 11, fontFamily: "Inter_400Regular", marginLeft: 60 },
  progressBg: { height: 4, borderRadius: 2, overflow: "hidden", marginLeft: 60 },
  progressFill: { height: "100%", borderRadius: 2 },
  empty: { alignItems: "center", gap: 12, paddingVertical: 60 },
  emptyText: { fontSize: 14, fontFamily: "Inter_400Regular", textAlign: "center" },
});
