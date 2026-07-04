import { Feather } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { ActivityIndicator, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { db } from "@/firebase/config";
import { collection, getDocs, limit, orderBy, query } from "firebase/firestore";

import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";

type Period = "daily" | "weekly" | "alltime";

interface Player {
  id: string;
  name: string;
  score: number;
  coins: number;
  streak: number;
  avatar: string;
  isMe: boolean;
}

const AVATAR_COLORS = ["#006B3F", "#CE1126", "#1565C0", "#E65100", "#6A1B9A", "#00838F", "#F57F17", "#880E4F"];

export default function LeaderboardScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const [period, setPeriod] = useState<Period>("alltime");
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadLeaderboard();
  }, []);

  const loadLeaderboard = async () => {
    setLoading(true);
    setError("");
    try {
      const q = query(collection(db, "users"), orderBy("totalScore", "desc"), limit(50));
      const snap = await getDocs(q);
      const data: Player[] = snap.docs.map((d, i) => {
        const doc = d.data();
        return {
          id: d.id,
          name: doc.name ?? "Anonymous",
          score: doc.totalScore ?? 0,
          coins: doc.coins ?? 0,
          streak: doc.streak ?? 0,
          avatar: doc.avatarColor ?? AVATAR_COLORS[i % AVATAR_COLORS.length],
          isMe: false,
        };
      });
      setPlayers(data);
    } catch (e) {
      console.error("Leaderboard load error:", e);
      setError("Could not load leaderboard. Check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const getScore = (p: Player) => {
    if (period === "daily") return Math.floor(p.score * 0.1);
    if (period === "weekly") return Math.floor(p.score * 0.5);
    return p.score;
  };

  const myEntry: Player | null = user
    ? {
        id: user.id,
        name: user.name,
        score: user.totalScore,
        coins: user.coins,
        streak: user.streak,
        avatar: user.avatarColor,
        isMe: true,
      }
    : null;

  const allPlayers: Player[] = (() => {
    const base = players.map((p) => ({ ...p, isMe: p.id === user?.id }));
    if (myEntry && !players.find((p) => p.id === user?.id)) {
      base.push({ ...myEntry });
    }
    return base.sort((a, b) => getScore(b) - getScore(a));
  })();

  const top3 = allPlayers.slice(0, 3);
  const rest = allPlayers.slice(3);

  const podiumColors = [colors.ghanaGold, "#C0C0C0", "#CD7F32"];
  const podiumHeights = [100, 80, 65];

  const renderEmpty = () => (
    <View style={styles.emptyBox}>
      <Feather name="award" size={40} color={colors.mutedForeground} />
      <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
        No players yet. Be the first!
      </Text>
    </View>
  );

  return (
    <ScrollView
      style={[styles.scroll, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.container,
        { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 16), paddingBottom: insets.bottom + 100 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.titleRow}>
        <Text style={[styles.pageTitle, { color: colors.foreground }]}>Leaderboard</Text>
        <TouchableOpacity onPress={loadLeaderboard} activeOpacity={0.7} disabled={loading}>
          <Feather name="refresh-cw" size={18} color={loading ? colors.mutedForeground : colors.primary} />
        </TouchableOpacity>
      </View>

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

      {loading ? (
        <View style={styles.loadingBox}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={[styles.loadingText, { color: colors.mutedForeground }]}>Loading rankings...</Text>
        </View>
      ) : error ? (
        <View style={[styles.errorBox, { backgroundColor: colors.ghanaRed + "12", borderColor: colors.ghanaRed + "30" }]}>
          <Feather name="wifi-off" size={18} color={colors.ghanaRed} />
          <Text style={[styles.errorText, { color: colors.ghanaRed }]}>{error}</Text>
        </View>
      ) : allPlayers.length === 0 ? (
        renderEmpty()
      ) : (
        <>
          {/* Podium */}
          {top3.length >= 1 && (
            <View style={styles.podium}>
              {[top3[1], top3[0], top3[2]].filter(Boolean).map((player, idx) => {
                const rank = idx === 0 ? 2 : idx === 1 ? 1 : 3;
                const h = podiumHeights[rank - 1];
                const c = podiumColors[rank - 1];
                return (
                  <View key={player.id} style={styles.podiumItem}>
                    <View style={[
                      styles.podiumAvatar,
                      { backgroundColor: player.avatar, borderColor: c, borderWidth: 2 },
                      player.isMe && { borderWidth: 3 },
                    ]}>
                      <Text style={styles.podiumInitial}>{player.name.charAt(0).toUpperCase()}</Text>
                    </View>
                    <Text style={[styles.podiumName, { color: colors.foreground }]} numberOfLines={1}>
                      {player.name.split(" ")[0]}{player.isMe ? " (You)" : ""}
                    </Text>
                    <Text style={[styles.podiumScore, { color: colors.mutedForeground }]}>{getScore(player)} pts</Text>
                    <View style={[styles.podiumBlock, { height: h, backgroundColor: c + "30", borderTopColor: c, borderTopWidth: 2 }]}>
                      <Text style={[styles.podiumRank, { color: c }]}>#{rank}</Text>
                    </View>
                  </View>
                );
              })}
            </View>
          )}

          {/* Rest of rankings */}
          {rest.length > 0 && (
            <View style={[styles.list, { backgroundColor: colors.card, borderColor: colors.border }]}>
              {rest.map((player, idx) => (
                <View
                  key={player.id}
                  style={[
                    styles.row,
                    idx < rest.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border },
                    player.isMe && { backgroundColor: colors.primary + "10" },
                  ]}
                >
                  <Text style={[styles.rankNum, { color: colors.mutedForeground }]}>#{idx + 4}</Text>
                  <View style={[styles.avatar, { backgroundColor: player.avatar }]}>
                    <Text style={styles.initial}>{player.name.charAt(0).toUpperCase()}</Text>
                  </View>
                  <View style={styles.rowInfo}>
                    <Text style={[styles.rowName, { color: colors.foreground }]}>
                      {player.name}{player.isMe ? " (You)" : ""}
                    </Text>
                    <Text style={[styles.rowScore, { color: colors.mutedForeground }]}>{getScore(player)} pts</Text>
                  </View>
                  <View style={[styles.streakBadge, { backgroundColor: colors.ghanaRed + "15" }]}>
                    <Feather name="zap" size={12} color={colors.ghanaRed} />
                    <Text style={[styles.streakText, { color: colors.ghanaRed }]}>{player.streak}</Text>
                  </View>
                </View>
              ))}
            </View>
          )}

          {/* User not in top 50 */}
          {myEntry && !allPlayers.find((p) => p.id === user?.id) && (
            <View style={[styles.myRankBox, { backgroundColor: colors.primary + "12", borderColor: colors.primary + "30" }]}>
              <Feather name="user" size={14} color={colors.primary} />
              <Text style={[styles.myRankText, { color: colors.primary }]}>
                Your score: {myEntry.score} pts — keep playing to reach the top!
              </Text>
            </View>
          )}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 20 },
  titleRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 16 },
  pageTitle: { fontSize: 26, fontFamily: "Inter_700Bold" },
  tabs: { flexDirection: "row", borderRadius: 12, padding: 4, marginBottom: 24, gap: 4 },
  tab: { flex: 1, alignItems: "center", paddingVertical: 8, borderRadius: 9, shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.08, shadowRadius: 2, elevation: 1 },
  tabText: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  loadingBox: { alignItems: "center", paddingVertical: 60, gap: 12 },
  loadingText: { fontSize: 14, fontFamily: "Inter_400Regular" },
  errorBox: { flexDirection: "row", alignItems: "center", gap: 10, padding: 14, borderRadius: 12, borderWidth: 1, marginBottom: 20 },
  errorText: { fontSize: 13, fontFamily: "Inter_400Regular", flex: 1 },
  emptyBox: { alignItems: "center", paddingVertical: 60, gap: 12 },
  emptyText: { fontSize: 14, fontFamily: "Inter_400Regular", textAlign: "center" },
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
  myRankBox: { flexDirection: "row", alignItems: "center", gap: 8, padding: 12, borderRadius: 12, borderWidth: 1, marginTop: 12 },
  myRankText: { fontSize: 13, fontFamily: "Inter_400Regular", flex: 1 },
});
