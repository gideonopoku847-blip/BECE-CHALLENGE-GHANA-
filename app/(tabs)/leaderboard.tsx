import { Feather } from "@expo/vector-icons";
import { useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";

type Period = "daily" | "weekly" | "alltime";

const MOCK_PLAYERS = [
  { id: "1", name: "Kofi Mensah", score: 4800, coins: 4800, streak: 12, avatar: "#006B3F" },
  { id: "2", name: "Ama Serwah", score: 4200, coins: 4200, streak: 9, avatar: "#CE1126" },
  { id: "3", name: "Kwame Asante", score: 3900, coins: 3900, streak: 7, avatar: "#1565C0" },
  { id: "4", name: "Abena Osei", score: 3400, coins: 3400, streak: 5, avatar: "#E65100" },
  { id: "5", name: "Yaw Darko", score: 3100, coins: 3100, streak: 4, avatar: "#6A1B9A" },
  { id: "6", name: "Akosua Boateng", score: 2800, coins: 2800, streak: 3, avatar: "#00838F" },
  { id: "7", name: "Kweku Acheampong", score: 2400, coins: 2400, streak: 6, avatar: "#F57F17" },
  { id: "8", name: "Adwoa Kusi", score: 2100, coins: 2100, streak: 2, avatar: "#880E4F" },
];

export default function LeaderboardScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const [period, setPeriod] = useState<Period>("alltime");

  const multiplier = period === "daily" ? 0.1 : period === "weekly" ? 0.5 : 1;

  const myEntry = user
    ? { id: "me", name: user.name, score: user.totalScore, coins: user.coins, streak: user.streak, avatar: user.avatarColor, isMe: true }
    : null;

  const allPlayers = myEntry
    ? [...MOCK_PLAYERS.map((p) => ({ ...p, isMe: false, score: Math.floor(p.score * multiplier) })), { ...myEntry, score: Math.floor(myEntry.score * multiplier) }]
    : MOCK_PLAYERS.map((p) => ({ ...p, isMe: false, score: Math.floor(p.score * multiplier) }));

  const sorted = [...allPlayers].sort((a, b) => b.score - a.score);
  const top3 = sorted.slice(0, 3);
  const rest = sorted.slice(3);

  const podiumColors = [colors.ghanaGold, "#C0C0C0", "#CD7F32"];
  const podiumHeights = [100, 80, 65];

  return (
    <ScrollView
      style={[styles.scroll, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.container,
        { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 16), paddingBottom: insets.bottom + 100 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.pageTitle, { color: colors.foreground }]}>Leaderboard</Text>

      {/* Period tabs */}
      <View style={[styles.tabs, { backgroundColor: colors.muted }]}>
        {(["daily", "weekly", "alltime"] as Period[]).map((p) => (
          <TouchableOpacity
            key={p}
            style={[styles.tab, period === p && { backgroundColor: colors.card, shadowColor: "#000" }]}
            onPress={() => setPeriod(p)}
            activeOpacity={0.7}
          >
            <Text style={[styles.tabText, { color: period === p ? colors.primary : colors.mutedForeground }]}>
              {p === "alltime" ? "All Time" : p.charAt(0).toUpperCase() + p.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Podium */}
      <View style={styles.podium}>
        {[top3[1], top3[0], top3[2]].filter(Boolean).map((player, idx) => {
          const rank = idx === 0 ? 2 : idx === 1 ? 1 : 3;
          const h = podiumHeights[rank - 1];
          const c = podiumColors[rank - 1];
          return (
            <View key={player.id} style={styles.podiumItem}>
              <View style={[styles.podiumAvatar, { backgroundColor: player.avatar, borderColor: c, borderWidth: 2 }]}>
                <Text style={styles.podiumInitial}>{player.name.charAt(0)}</Text>
              </View>
              <Text style={[styles.podiumName, { color: colors.foreground }]} numberOfLines={1}>{player.name.split(" ")[0]}</Text>
              <Text style={[styles.podiumScore, { color: colors.mutedForeground }]}>{player.score} pts</Text>
              <View style={[styles.podiumBlock, { height: h, backgroundColor: c + "30", borderTopColor: c, borderTopWidth: 2 }]}>
                <Text style={[styles.podiumRank, { color: c }]}>#{rank}</Text>
              </View>
            </View>
          );
        })}
      </View>

      {/* Rest of rankings */}
      <View style={[styles.list, { backgroundColor: colors.card, borderColor: colors.border }]}>
        {rest.map((player, idx) => (
          <View
            key={player.id}
            style={[
              styles.row,
              idx < rest.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border },
              (player as any).isMe && { backgroundColor: colors.primary + "10" },
            ]}
          >
            <Text style={[styles.rankNum, { color: colors.mutedForeground }]}>#{idx + 4}</Text>
            <View style={[styles.avatar, { backgroundColor: player.avatar }]}>
              <Text style={styles.initial}>{player.name.charAt(0)}</Text>
            </View>
            <View style={styles.rowInfo}>
              <Text style={[styles.rowName, { color: colors.foreground }]}>
                {player.name} {(player as any).isMe ? "(You)" : ""}
              </Text>
              <Text style={[styles.rowScore, { color: colors.mutedForeground }]}>{player.score} pts</Text>
            </View>
            <View style={[styles.streakBadge, { backgroundColor: colors.ghanaRed + "15" }]}>
              <Feather name="zap" size={12} color={colors.ghanaRed} />
              <Text style={[styles.streakText, { color: colors.ghanaRed }]}>{player.streak}</Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 20 },
  pageTitle: { fontSize: 26, fontFamily: "Inter_700Bold", marginBottom: 16 },
  tabs: { flexDirection: "row", borderRadius: 12, padding: 4, marginBottom: 24, gap: 4 },
  tab: { flex: 1, alignItems: "center", paddingVertical: 8, borderRadius: 9, shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.08, shadowRadius: 2, elevation: 1 },
  tabText: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  podium: { flexDirection: "row", alignItems: "flex-end", justifyContent: "center", gap: 12, marginBottom: 24 },
  podiumItem: { alignItems: "center", flex: 1 },
  podiumAvatar: { width: 52, height: 52, borderRadius: 26, alignItems: "center", justifyContent: "center", marginBottom: 6 },
  podiumInitial: { fontSize: 22, fontFamily: "Inter_700Bold", color: "#fff" },
  podiumName: { fontSize: 12, fontFamily: "Inter_600SemiBold", marginBottom: 2, textAlign: "center" },
  podiumScore: { fontSize: 11, fontFamily: "Inter_400Regular", marginBottom: 6 },
  podiumBlock: { width: "100%", borderRadius: 8, alignItems: "center", justifyContent: "center" },
  podiumRank: { fontSize: 18, fontFamily: "Inter_700Bold", paddingVertical: 8 },
  list: { borderRadius: 14, borderWidth: 1, overflow: "hidden" },
  row: { flexDirection: "row", alignItems: "center", gap: 10, padding: 14 },
  rankNum: { fontSize: 13, fontFamily: "Inter_500Medium", width: 28 },
  avatar: { width: 36, height: 36, borderRadius: 18, alignItems: "center", justifyContent: "center" },
  initial: { fontSize: 14, fontFamily: "Inter_700Bold", color: "#fff" },
  rowInfo: { flex: 1 },
  rowName: { fontSize: 14, fontFamily: "Inter_500Medium" },
  rowScore: { fontSize: 12, fontFamily: "Inter_400Regular" },
  streakBadge: { flexDirection: "row", alignItems: "center", gap: 3, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 10 },
  streakText: { fontSize: 12, fontFamily: "Inter_600SemiBold" },
});
