import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { SUBJECTS } from "@/constants/questions";
import { STUDY_NOTES } from "@/constants/study-notes";
import { SECTION_B_QUESTIONS } from "@/constants/section-b-questions";
import { PAST_QUESTION_YEARS } from "@/constants/past-questions";
import { useAuth } from "@/context/AuthContext";
import { useSubscription } from "@/context/SubscriptionContext";
import { useColors } from "@/hooks/useColors";

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const { isPremium } = useSubscription();

  const todayDate = new Date().toDateString();
  const dailyDone = user?.dailyChallengeCompletedDates.includes(todayDate);

  const quickActions = [
    { icon: "play-circle", label: "Start Quiz", route: "/quiz/subject-select", color: colors.ghanaGreen },
    { icon: "book-open", label: "Practice", route: "/practice", color: "#1565C0" },
    { icon: "zap", label: "Daily\nChallenge", route: "/daily-challenge", color: dailyDone ? colors.mutedForeground : colors.ghanaRed, badge: !dailyDone },
    { icon: "users", label: "Challenge\nFriend", route: "/challenge", color: "#7B1FA2" },
  ];

  const studyTools = [
    {
      icon: "edit-3",
      label: "Section B",
      sub: "Essays & written answers",
      route: "/section-b",
      color: "#1565C0",
      count: `${SECTION_B_QUESTIONS.length} questions`,
    },
    {
      icon: "book",
      label: "Study Notes",
      sub: "Topic-by-topic revision",
      route: "/study-notes",
      color: "#7B1FA2",
      count: `${STUDY_NOTES.length} topics`,
    },
    {
      icon: "archive",
      label: "Past Questions",
      sub: "BECE 2021–2023",
      route: "/past-questions",
      color: colors.ghanaGold,
      count: `${PAST_QUESTION_YEARS.length} years`,
    },
    {
      icon: "clipboard",
      label: "Mock Exam",
      sub: "Full timed examination",
      route: "/mock-exam",
      color: colors.ghanaRed,
      count: "Section A + B",
    },
  ];

  const aiTools = [
    {
      icon: "cpu",
      label: "AI Tutor",
      sub: "Ask anything about BECE",
      route: "/ai-tutor",
      color: colors.ghanaGreen,
    },
    {
      icon: "calendar",
      label: "Study Plan",
      sub: "Personalised daily schedule",
      route: "/study-plan",
      color: "#1565C0",
    },
    {
      icon: "bar-chart-2",
      label: "Reports",
      sub: "Weekly & monthly progress",
      route: "/reports",
      color: "#7B1FA2",
    },
    {
      icon: "star",
      label: isPremium ? "Premium ✓" : "Go Premium",
      sub: isPremium ? "Subscription active" : "Unlock all features",
      route: "/subscription",
      color: colors.ghanaGold,
    },
  ];

  return (
    <ScrollView
      style={[styles.scroll, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.container,
        { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 16), paddingBottom: insets.bottom + 100 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* Ghana flag stripe */}
      <View style={styles.flagStripe}>
        <View style={[styles.stripe, { backgroundColor: colors.ghanaRed }]} />
        <View style={[styles.stripe, { backgroundColor: colors.ghanaGold }]} />
        <View style={[styles.stripe, { backgroundColor: colors.ghanaGreen }]} />
      </View>

      {/* Greeting */}
      <View style={styles.greeting}>
        <View style={styles.greetLeft}>
          <Text style={[styles.greetSub, { color: colors.mutedForeground }]}>Ready to study?</Text>
          <Text style={[styles.greetName, { color: colors.foreground }]}>
            {user?.name.split(" ")[0] ?? "Student"}
          </Text>
        </View>
        <View style={styles.greetRight}>
          {isPremium && (
            <View style={[styles.premiumBadge, { backgroundColor: colors.ghanaGold + "20", borderColor: colors.ghanaGold + "50" }]}>
              <Feather name="star" size={12} color={colors.ghanaGold} />
              <Text style={[styles.premiumText, { color: colors.ghanaGold }]}>Premium</Text>
            </View>
          )}
          <View style={[styles.coinBadge, { backgroundColor: colors.ghanaGold + "22", borderColor: colors.ghanaGold + "50" }]}>
            <Feather name="circle" size={14} color={colors.ghanaGold} />
            <Text style={[styles.coinText, { color: colors.foreground }]}>{user?.coins ?? 0}</Text>
          </View>
          <View style={[styles.streakBadge, { backgroundColor: colors.ghanaRed + "15", borderColor: colors.ghanaRed + "30" }]}>
            <Feather name="zap" size={14} color={colors.ghanaRed} />
            <Text style={[styles.streakText, { color: colors.ghanaRed }]}>{user?.streak ?? 0}</Text>
          </View>
        </View>
      </View>

      {/* Level card */}
      <View style={[styles.levelCard, { backgroundColor: colors.ghanaGreen, shadowColor: colors.ghanaGreen }]}>
        <View>
          <Text style={styles.levelLabel}>Level {user?.level ?? 1}</Text>
          <Text style={styles.levelSub}>{(user?.xp ?? 0) % 500} / 500 XP to next level</Text>
        </View>
        <View style={styles.levelRight}>
          <View style={[styles.levelBar, { backgroundColor: "rgba(255,255,255,0.25)" }]}>
            <View style={[styles.levelFill, { width: `${((user?.xp ?? 0) % 500) / 5}%` }]} />
          </View>
          <Text style={styles.levelScore}>{user?.totalScore ?? 0} pts</Text>
        </View>
      </View>

      {/* Quick Actions */}
      <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Quick Actions</Text>
      <View style={styles.actions}>
        {quickActions.map((action) => (
          <TouchableOpacity
            key={action.label}
            style={[styles.actionBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => router.push(action.route as any)}
            activeOpacity={0.75}
            accessibilityLabel={action.label.replace("\n", " ")}
          >
            <View style={[styles.actionIcon, { backgroundColor: action.color + "18" }]}>
              <Feather name={action.icon as any} size={22} color={action.color} />
              {action.badge && (
                <View style={[styles.actionBadge, { backgroundColor: colors.ghanaRed }]} />
              )}
            </View>
            <Text style={[styles.actionLabel, { color: colors.foreground }]}>{action.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* AI-Powered Tools */}
      <Text style={[styles.sectionTitle, { color: colors.foreground }]}>🤖 AI-Powered Tools</Text>
      <View style={styles.studyGrid}>
        {aiTools.map((tool) => (
          <TouchableOpacity
            key={tool.label}
            style={[styles.studyCard, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => router.push(tool.route as any)}
            activeOpacity={0.75}
            accessibilityLabel={`${tool.label}: ${tool.sub}`}
          >
            <View style={[styles.studyIcon, { backgroundColor: tool.color + "18" }]}>
              <Feather name={tool.icon as any} size={22} color={tool.color} />
            </View>
            <Text style={[styles.studyLabel, { color: colors.foreground }]}>{tool.label}</Text>
            <Text style={[styles.studySub, { color: colors.mutedForeground }]} numberOfLines={2}>{tool.sub}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* BECE Study Tools */}
      <Text style={[styles.sectionTitle, { color: colors.foreground }]}>BECE Study Tools</Text>
      <View style={styles.studyGrid}>
        {studyTools.map((tool) => (
          <TouchableOpacity
            key={tool.label}
            style={[styles.studyCard, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => router.push(tool.route as any)}
            activeOpacity={0.75}
            accessibilityLabel={`${tool.label}: ${tool.sub}`}
          >
            <View style={[styles.studyIcon, { backgroundColor: tool.color + "18" }]}>
              <Feather name={tool.icon as any} size={22} color={tool.color} />
            </View>
            <Text style={[styles.studyLabel, { color: colors.foreground }]}>{tool.label}</Text>
            <Text style={[styles.studySub, { color: colors.mutedForeground }]} numberOfLines={2}>{tool.sub}</Text>
            <View style={[styles.studyCount, { backgroundColor: tool.color + "15" }]}>
              <Text style={[styles.studyCountText, { color: tool.color }]}>{tool.count}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Subjects */}
      <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Subjects</Text>
      <View style={styles.subjects}>
        {SUBJECTS.map((subj) => {
          const stat = user?.subjectStats.find((s) => s.subject === subj.id);
          const accuracy = stat && stat.totalAnswered > 0
            ? Math.round((stat.correct / stat.totalAnswered) * 100)
            : null;
          return (
            <TouchableOpacity
              key={subj.id}
              style={[styles.subjectBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => router.push({ pathname: "/quiz/difficulty-select", params: { subject: subj.id } })}
              activeOpacity={0.75}
              accessibilityLabel={`${subj.name}: ${accuracy !== null ? `${accuracy}% accuracy` : "Not started"}`}
            >
              <View style={[styles.subjectIcon, { backgroundColor: subj.color + "18" }]}>
                <Feather name={subj.icon as any} size={20} color={subj.color} />
              </View>
              <View style={styles.subjectInfo}>
                <Text style={[styles.subjectName, { color: colors.foreground }]} numberOfLines={1}>{subj.name}</Text>
                {accuracy !== null ? (
                  <Text style={[styles.subjectStat, { color: colors.mutedForeground }]}>{accuracy}% accuracy · {stat!.totalAnswered} Qs</Text>
                ) : (
                  <Text style={[styles.subjectStat, { color: colors.mutedForeground }]}>Not started</Text>
                )}
              </View>
              <Feather name="chevron-right" size={16} color={colors.mutedForeground} />
            </TouchableOpacity>
          );
        })}
      </View>

      {/* More */}
      <Text style={[styles.sectionTitle, { color: colors.foreground }]}>More</Text>
      <View style={[styles.moreCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        {[
          { icon: "trophy", label: "Achievements", route: "/(tabs)/achievements", color: colors.ghanaGold },
          { icon: "trending-up", label: "Analytics", route: "/(tabs)/analytics", color: "#1565C0" },
          { icon: "user", label: "My Profile", route: "/(tabs)/profile", color: colors.ghanaGreen },
          { icon: "settings", label: "Settings", route: "/(tabs)/settings", color: colors.mutedForeground },
          { icon: "shield", label: "Admin Panel", route: "/admin", color: colors.ghanaGreen, adminOnly: true },
          { icon: "info", label: "About App", route: "/about", color: "#7B1FA2" },
        ]
          .filter((item) => !("adminOnly" in item) || user?.isAdmin)
          .map((item, i, arr) => (
            <TouchableOpacity
              key={item.label}
              style={[styles.moreRow, i < arr.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border }]}
              onPress={() => router.push(item.route as any)}
              activeOpacity={0.7}
              accessibilityLabel={item.label}
            >
              <View style={[styles.moreIcon, { backgroundColor: item.color + "18" }]}>
                <Feather name={item.icon as any} size={18} color={item.color} />
              </View>
              <Text style={[styles.moreLabel, { color: colors.foreground }]}>{item.label}</Text>
              <Feather name="chevron-right" size={16} color={colors.mutedForeground} />
            </TouchableOpacity>
          ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 20 },
  flagStripe: { flexDirection: "row", height: 4, borderRadius: 2, overflow: "hidden", marginBottom: 20 },
  stripe: { flex: 1 },
  greeting: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 },
  greetLeft: {},
  greetSub: { fontSize: 13, fontFamily: "Inter_400Regular", marginBottom: 2 },
  greetName: { fontSize: 24, fontFamily: "Inter_700Bold" },
  greetRight: { flexDirection: "row", gap: 8, alignItems: "center", flexWrap: "wrap", justifyContent: "flex-end" },
  premiumBadge: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 20, borderWidth: 1 },
  premiumText: { fontSize: 11, fontFamily: "Inter_600SemiBold" },
  coinBadge: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 20, borderWidth: 1 },
  coinText: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  streakBadge: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 20, borderWidth: 1 },
  streakText: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  levelCard: { borderRadius: 16, padding: 16, marginBottom: 24, flexDirection: "row", justifyContent: "space-between", alignItems: "center", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 4 },
  levelLabel: { fontSize: 18, fontFamily: "Inter_700Bold", color: "#fff" },
  levelSub: { fontSize: 12, fontFamily: "Inter_400Regular", color: "rgba(255,255,255,0.75)", marginTop: 2 },
  levelRight: { alignItems: "flex-end", gap: 6 },
  levelBar: { width: 100, height: 6, borderRadius: 3, overflow: "hidden" },
  levelFill: { height: "100%", backgroundColor: "#fff", borderRadius: 3 },
  levelScore: { fontSize: 12, fontFamily: "Inter_500Medium", color: "rgba(255,255,255,0.9)" },
  sectionTitle: { fontSize: 16, fontFamily: "Inter_600SemiBold", marginBottom: 12 },
  actions: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 24 },
  actionBtn: { width: "47%", alignItems: "center", paddingVertical: 16, paddingHorizontal: 12, borderRadius: 14, borderWidth: 1, gap: 8 },
  actionIcon: { width: 48, height: 48, borderRadius: 14, alignItems: "center", justifyContent: "center", position: "relative" },
  actionBadge: { width: 8, height: 8, borderRadius: 4, position: "absolute", top: 6, right: 6 },
  actionLabel: { fontSize: 13, fontFamily: "Inter_500Medium", textAlign: "center" },
  studyGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 24 },
  studyCard: { width: "47%", borderRadius: 14, borderWidth: 1, padding: 14, gap: 6 },
  studyIcon: { width: 44, height: 44, borderRadius: 12, alignItems: "center", justifyContent: "center", marginBottom: 4 },
  studyLabel: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  studySub: { fontSize: 12, fontFamily: "Inter_400Regular", lineHeight: 17 },
  studyCount: { alignSelf: "flex-start", paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8, marginTop: 4 },
  studyCountText: { fontSize: 11, fontFamily: "Inter_600SemiBold" },
  subjects: { gap: 0, marginBottom: 24 },
  subjectBtn: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14, borderRadius: 12, borderWidth: 1, marginBottom: 8 },
  subjectIcon: { width: 40, height: 40, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  subjectInfo: { flex: 1 },
  subjectName: { fontSize: 14, fontFamily: "Inter_600SemiBold", marginBottom: 2 },
  subjectStat: { fontSize: 12, fontFamily: "Inter_400Regular" },
  moreCard: { borderRadius: 14, borderWidth: 1, marginBottom: 16, overflow: "hidden" },
  moreRow: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14 },
  moreIcon: { width: 34, height: 34, borderRadius: 8, alignItems: "center", justifyContent: "center" },
  moreLabel: { flex: 1, fontSize: 14, fontFamily: "Inter_500Medium" },
});
