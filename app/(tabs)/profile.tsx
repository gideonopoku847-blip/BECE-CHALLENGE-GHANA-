import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { Alert, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { StatCard } from "@/components/StatCard";
import { SUBJECTS } from "@/constants/questions";
import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";

export default function ProfileScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    Alert.alert("Sign Out", "Are you sure you want to sign out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Sign Out", style: "destructive", onPress: async () => {
          await logout();
          router.replace("/(auth)/welcome");
        }
      },
    ]);
  };

  if (!user) return null;

  const earnedBadges = user.achievements.filter((a) => a.earned).length;

  return (
    <ScrollView
      style={[styles.scroll, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.container,
        { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 16), paddingBottom: insets.bottom + 100 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* Profile Card */}
      <View style={[styles.profileCard, { backgroundColor: colors.ghanaGreen }]}>
        <View style={styles.avatarRow}>
          <View style={[styles.avatar, { backgroundColor: user.avatarColor }]}>
            <Text style={styles.avatarInitial}>{user.name.charAt(0).toUpperCase()}</Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{user.name}</Text>
            <Text style={styles.profileEmail}>{user.isGuest ? "Guest Player" : user.email}</Text>
            <View style={styles.levelRow}>
              <View style={styles.levelBadge}>
                <Text style={styles.levelBadgeText}>Level {user.level}</Text>
              </View>
              {user.isAdmin && (
                <View style={[styles.adminBadge]}>
                  <Text style={styles.adminBadgeText}>Admin</Text>
                </View>
              )}
            </View>
          </View>
        </View>
        <View style={styles.xpBarBg}>
          <View style={[styles.xpBarFill, { width: `${((user.xp % 500) / 500) * 100}%` }]} />
        </View>
        <Text style={styles.xpText}>{user.xp % 500} / 500 XP</Text>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        <StatCard icon="target" label="Total Score" value={user.totalScore} color={colors.ghanaGreen} />
        <StatCard icon="circle" label="Coins" value={user.coins} color={colors.ghanaGold} />
        <StatCard icon="percent" label="Accuracy" value={`${user.accuracy}%`} color="#1565C0" />
        <StatCard icon="zap" label="Streak" value={`${user.streak}d`} color={colors.ghanaRed} />
      </View>

      {/* Achievements summary */}
      <TouchableOpacity
        style={[styles.achCard, { backgroundColor: colors.ghanaGold + "18", borderColor: colors.ghanaGold + "40" }]}
        onPress={() => router.push("/(tabs)/achievements")}
        activeOpacity={0.8}
      >
        <Feather name="award" size={24} color={colors.ghanaGold} />
        <View style={styles.achInfo}>
          <Text style={[styles.achTitle, { color: colors.foreground }]}>{earnedBadges} Achievements Earned</Text>
          <Text style={[styles.achSub, { color: colors.mutedForeground }]}>View all badges</Text>
        </View>
        <Feather name="chevron-right" size={18} color={colors.ghanaGold} />
      </TouchableOpacity>

      {/* Subject Stats */}
      <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Subject Performance</Text>
      <View style={[styles.subjectList, { backgroundColor: colors.card, borderColor: colors.border }]}>
        {SUBJECTS.map((subj, i) => {
          const stat = user.subjectStats.find((s) => s.subject === subj.id);
          const accuracy = stat && stat.totalAnswered > 0 ? Math.round((stat.correct / stat.totalAnswered) * 100) : 0;
          const pct = accuracy / 100;
          return (
            <View
              key={subj.id}
              style={[styles.subjectRow, i < SUBJECTS.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border }]}
            >
              <View style={[styles.subjectIcon, { backgroundColor: subj.color + "18" }]}>
                <Feather name={subj.icon as any} size={18} color={subj.color} />
              </View>
              <View style={styles.subjectInfo}>
                <Text style={[styles.subjectName, { color: colors.foreground }]}>{subj.name}</Text>
                <View style={styles.barRow}>
                  <View style={[styles.barBg, { backgroundColor: colors.border }]}>
                    <View style={[styles.barFill, { width: `${pct * 100}%`, backgroundColor: subj.color }]} />
                  </View>
                  <Text style={[styles.barPct, { color: colors.mutedForeground }]}>{accuracy}%</Text>
                </View>
              </View>
              <Text style={[styles.questionsCount, { color: colors.mutedForeground }]}>
                {stat?.totalAnswered ?? 0} Qs
              </Text>
            </View>
          );
        })}
      </View>

      {/* Account Actions */}
      <View style={[styles.actionsCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        {user.isAdmin && (
          <TouchableOpacity
            style={[styles.actionRow, { borderBottomWidth: 1, borderBottomColor: colors.border }]}
            onPress={() => router.push("/admin")}
            activeOpacity={0.7}
          >
            <Feather name="shield" size={18} color={colors.ghanaGreen} />
            <Text style={[styles.actionText, { color: colors.ghanaGreen }]}>Admin Panel</Text>
            <Feather name="chevron-right" size={16} color={colors.mutedForeground} />
          </TouchableOpacity>
        )}
        {!user.isGuest && (
          <TouchableOpacity style={styles.actionRow} onPress={handleLogout} activeOpacity={0.7}>
            <Feather name="log-out" size={18} color={colors.destructive} />
            <Text style={[styles.actionText, { color: colors.destructive }]}>Sign Out</Text>
            <Feather name="chevron-right" size={16} color={colors.mutedForeground} />
          </TouchableOpacity>
        )}
        {user.isGuest && (
          <TouchableOpacity style={styles.actionRow} onPress={() => router.replace("/(auth)/register")} activeOpacity={0.7}>
            <Feather name="user-plus" size={18} color={colors.ghanaGreen} />
            <Text style={[styles.actionText, { color: colors.ghanaGreen }]}>Create Account</Text>
            <Feather name="chevron-right" size={16} color={colors.mutedForeground} />
          </TouchableOpacity>
        )}
      </View>

      <Text style={[styles.joinedDate, { color: colors.mutedForeground }]}>
        Joined {new Date(user.joinedAt).toLocaleDateString("en-GH", { year: "numeric", month: "long", day: "numeric" })}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 20 },
  profileCard: { borderRadius: 16, padding: 20, marginBottom: 16 },
  avatarRow: { flexDirection: "row", gap: 14, alignItems: "center", marginBottom: 14 },
  avatar: { width: 70, height: 70, borderRadius: 35, alignItems: "center", justifyContent: "center" },
  avatarInitial: { fontSize: 30, fontFamily: "Inter_700Bold", color: "#fff" },
  profileInfo: { flex: 1 },
  profileName: { fontSize: 20, fontFamily: "Inter_700Bold", color: "#fff" },
  profileEmail: { fontSize: 13, fontFamily: "Inter_400Regular", color: "rgba(255,255,255,0.75)", marginBottom: 8 },
  levelRow: { flexDirection: "row", gap: 8 },
  levelBadge: { backgroundColor: "rgba(255,255,255,0.25)", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  levelBadgeText: { fontSize: 12, fontFamily: "Inter_600SemiBold", color: "#fff" },
  adminBadge: { backgroundColor: "rgba(252,209,22,0.3)", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  adminBadgeText: { fontSize: 12, fontFamily: "Inter_600SemiBold", color: "#FCD116" },
  xpBarBg: { height: 6, borderRadius: 3, backgroundColor: "rgba(255,255,255,0.25)", overflow: "hidden", marginBottom: 4 },
  xpBarFill: { height: "100%", borderRadius: 3, backgroundColor: "#fff" },
  xpText: { fontSize: 11, fontFamily: "Inter_400Regular", color: "rgba(255,255,255,0.7)" },
  statsRow: { flexDirection: "row", gap: 8, marginBottom: 16 },
  achCard: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 20 },
  achInfo: { flex: 1 },
  achTitle: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  achSub: { fontSize: 12, fontFamily: "Inter_400Regular" },
  sectionTitle: { fontSize: 16, fontFamily: "Inter_600SemiBold", marginBottom: 10 },
  subjectList: { borderRadius: 14, borderWidth: 1, overflow: "hidden", marginBottom: 20 },
  subjectRow: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14 },
  subjectIcon: { width: 38, height: 38, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  subjectInfo: { flex: 1 },
  subjectName: { fontSize: 13, fontFamily: "Inter_500Medium", marginBottom: 6 },
  barRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  barBg: { flex: 1, height: 4, borderRadius: 2, overflow: "hidden" },
  barFill: { height: "100%", borderRadius: 2 },
  barPct: { fontSize: 11, fontFamily: "Inter_500Medium", width: 34, textAlign: "right" },
  questionsCount: { fontSize: 11, fontFamily: "Inter_400Regular" },
  actionsCard: { borderRadius: 14, borderWidth: 1, overflow: "hidden", marginBottom: 12 },
  actionRow: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14 },
  actionText: { flex: 1, fontSize: 14, fontFamily: "Inter_500Medium" },
  joinedDate: { fontSize: 12, fontFamily: "Inter_400Regular", textAlign: "center", marginBottom: 8 },
});
