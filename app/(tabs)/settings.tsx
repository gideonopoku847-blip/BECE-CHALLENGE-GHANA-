import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Platform, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useAuth } from "@/context/AuthContext";
import { useSubscription } from "@/context/SubscriptionContext";
import { useTheme } from "@/context/ThemeContext";
import { NotificationService, ReminderSettings } from "@/services/notification-service";
import { offlineCache } from "@/services/offline-cache";
import { useColors } from "@/hooks/useColors";

export default function SettingsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { isPremium, subscription, cancelSubscription } = useSubscription();
  const [reminders, setReminders] = useState<ReminderSettings | null>(null);
  const [cacheSize, setCacheSize] = useState(0);

  useEffect(() => {
    NotificationService.getSettings().then(setReminders);
    offlineCache.getCacheSize().then(setCacheSize);
  }, []);

  const toggleReminders = async (enabled: boolean) => {
    if (!reminders) return;
    const updated = { ...reminders, enabled };
    setReminders(updated);
    await NotificationService.saveSettings(updated);
  };

  const handleClearCache = () => {
    Alert.alert("Clear Cache", "Remove all locally cached data? The app will re-fetch on next use.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Clear", style: "destructive", onPress: async () => {
          await offlineCache.clear();
          setCacheSize(0);
          Alert.alert("Done", "Cache cleared.");
        },
      },
    ]);
  };

  const handleLogout = () => {
    Alert.alert("Sign Out", "Are you sure you want to sign out?", [
      { text: "Cancel", style: "cancel" },
      { text: "Sign Out", style: "destructive", onPress: logout },
    ]);
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      "Delete Account",
      "This will permanently delete your account and all progress. This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: async () => { await logout(); } },
      ]
    );
  };

  const handleCancelSub = () => {
    Alert.alert(
      "Cancel Subscription",
      "Your subscription stays active until the expiry date, then reverts to Free.",
      [
        { text: "Keep Premium", style: "cancel" },
        { text: "Cancel Sub", style: "destructive", onPress: cancelSubscription },
      ]
    );
  };

  type SettingItem =
    | { type: "toggle"; icon: string; label: string; value: boolean; onToggle: (v: boolean) => void; color: string }
    | { type: "link"; icon: string; label: string; route: string; color: string; badge?: string }
    | { type: "info"; icon: string; label: string; value: string; color: string }
    | { type: "danger"; icon: string; label: string; onPress: () => void; color: string };

  const sections: { title: string; items: SettingItem[] }[] = [
    {
      title: "Appearance",
      items: [
        { type: "toggle", icon: isDark ? "moon" : "sun", label: "Dark Mode", value: isDark, onToggle: toggleTheme, color: "#7B1FA2" },
      ],
    },
    {
      title: "Notifications",
      items: [
        { type: "toggle", icon: "bell", label: "Study Reminders", value: reminders?.enabled ?? false, onToggle: toggleReminders, color: colors.ghanaGold },
        ...(reminders?.enabled ? [{ type: "info" as const, icon: "clock", label: "Reminder Time", value: NotificationService.getTimeLabel(reminders.hour, reminders.minute), color: colors.ghanaGold }] : []),
      ],
    },
    {
      title: "Subscription",
      items: [
        { type: "link", icon: "star", label: isPremium ? "Manage Premium" : "Go Premium", route: "/subscription", color: colors.ghanaGold, badge: isPremium ? "Active" : "Upgrade" },
        { type: "link", icon: "file-text", label: "Payment History", route: "/subscription/history", color: colors.ghanaGreen },
        ...(isPremium ? [{ type: "danger" as const, icon: "x-circle", label: "Cancel Subscription", onPress: handleCancelSub, color: colors.ghanaRed }] : []),
      ],
    },
    {
      title: "AI & Learning",
      items: [
        { type: "link", icon: "cpu", label: "AI Tutor", route: "/ai-tutor", color: colors.ghanaGreen },
        { type: "link", icon: "calendar", label: "Study Plan", route: "/study-plan", color: "#1565C0" },
        { type: "link", icon: "bar-chart-2", label: "Progress Reports", route: "/reports", color: "#7B1FA2" },
      ],
    },
    {
      title: "Data & Storage",
      items: [
        { type: "info", icon: "database", label: "Cached Entries", value: cacheSize.toString(), color: colors.ghanaGold },
        { type: "danger", icon: "trash-2", label: "Clear Cache", onPress: handleClearCache, color: colors.ghanaRed },
      ],
    },
    {
      title: "Legal",
      items: [
        { type: "link", icon: "shield", label: "Privacy Policy", route: "/privacy", color: colors.ghanaGreen },
        { type: "link", icon: "file-text", label: "Terms of Service", route: "/terms", color: "#1565C0" },
        { type: "link", icon: "info", label: "About App", route: "/about", color: "#7B1FA2" },
        { type: "link", icon: "message-square", label: "Contact Support", route: "/contact", color: colors.ghanaGold },
      ],
    },
    {
      title: "Account",
      items: [
        { type: "danger", icon: "log-out", label: user?.isGuest ? "Exit Guest Mode" : "Sign Out", onPress: handleLogout, color: colors.ghanaRed },
        ...(!user?.isGuest ? [{ type: "danger" as const, icon: "trash", label: "Delete Account", onPress: handleDeleteAccount, color: colors.ghanaRed }] : []),
      ],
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
      <Text style={[styles.pageTitle, { color: colors.foreground }]}>Settings</Text>

      {user && (
        <View style={[styles.userCard, { backgroundColor: colors.ghanaGreen + "12", borderColor: colors.ghanaGreen + "30" }]}>
          <View style={[styles.avatar, { backgroundColor: user.avatarColor }]}>
            <Text style={styles.avatarText}>{user.name.charAt(0).toUpperCase()}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.userName, { color: colors.foreground }]}>{user.name}</Text>
            <Text style={[styles.userEmail, { color: colors.mutedForeground }]}>
              {user.isGuest ? "Guest Mode" : user.email}
            </Text>
            {isPremium && (
              <View style={[styles.premiumBadge, { backgroundColor: colors.ghanaGold + "20" }]}>
                <Feather name="star" size={10} color={colors.ghanaGold} />
                <Text style={[styles.premiumText, { color: colors.ghanaGold }]}>
                  Premium · expires {subscription?.expiresAt ? new Date(subscription.expiresAt).toLocaleDateString() : "—"}
                </Text>
              </View>
            )}
          </View>
        </View>
      )}

      {sections.map((section) => (
        <View key={section.title} style={{ marginBottom: 20 }}>
          <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>{section.title.toUpperCase()}</Text>
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
            {section.items.map((item, i, arr) => {
              const isLast = i === arr.length - 1;
              const divider = !isLast && { borderBottomWidth: 1, borderBottomColor: colors.border };

              if (item.type === "toggle") {
                return (
                  <View key={item.label} style={[styles.row, divider]}>
                    <View style={[styles.iconBox, { backgroundColor: item.color + "18" }]}>
                      <Feather name={item.icon as any} size={16} color={item.color} />
                    </View>
                    <Text style={[styles.rowLabel, { color: colors.foreground }]}>{item.label}</Text>
                    <Switch value={item.value} onValueChange={item.onToggle} trackColor={{ false: colors.muted, true: colors.ghanaGreen + "80" }} thumbColor={item.value ? colors.ghanaGreen : colors.mutedForeground} />
                  </View>
                );
              }
              if (item.type === "link") {
                return (
                  <TouchableOpacity key={item.label} style={[styles.row, divider]} onPress={() => router.push(item.route as any)} activeOpacity={0.7}>
                    <View style={[styles.iconBox, { backgroundColor: item.color + "18" }]}>
                      <Feather name={item.icon as any} size={16} color={item.color} />
                    </View>
                    <Text style={[styles.rowLabel, { color: colors.foreground }]}>{item.label}</Text>
                    {item.badge && (
                      <View style={[styles.badge, { backgroundColor: colors.ghanaGold + "20" }]}>
                        <Text style={[styles.badgeText, { color: colors.ghanaGold }]}>{item.badge}</Text>
                      </View>
                    )}
                    <Feather name="chevron-right" size={16} color={colors.mutedForeground} />
                  </TouchableOpacity>
                );
              }
              if (item.type === "info") {
                return (
                  <View key={item.label} style={[styles.row, divider]}>
                    <View style={[styles.iconBox, { backgroundColor: item.color + "18" }]}>
                      <Feather name={item.icon as any} size={16} color={item.color} />
                    </View>
                    <Text style={[styles.rowLabel, { color: colors.foreground }]}>{item.label}</Text>
                    <Text style={[styles.rowValue, { color: colors.mutedForeground }]}>{item.value}</Text>
                  </View>
                );
              }
              return (
                <TouchableOpacity key={item.label} style={[styles.row, divider]} onPress={item.onPress} activeOpacity={0.7}>
                  <View style={[styles.iconBox, { backgroundColor: item.color + "18" }]}>
                    <Feather name={item.icon as any} size={16} color={item.color} />
                  </View>
                  <Text style={[styles.rowLabel, { color: item.color }]}>{item.label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      ))}

      <Text style={[styles.version, { color: colors.mutedForeground }]}>BECE Challenge Ghana v2.0.0 · Build 2025070401</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 20 },
  pageTitle: { fontSize: 22, fontFamily: "Inter_700Bold", marginBottom: 16 },
  userCard: { flexDirection: "row", alignItems: "center", gap: 12, padding: 16, borderRadius: 14, borderWidth: 1, marginBottom: 20 },
  avatar: { width: 50, height: 50, borderRadius: 25, alignItems: "center", justifyContent: "center" },
  avatarText: { fontSize: 20, fontFamily: "Inter_700Bold", color: "#fff" },
  userName: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  userEmail: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 2 },
  premiumBadge: { flexDirection: "row", alignItems: "center", gap: 4, alignSelf: "flex-start", paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8, marginTop: 6 },
  premiumText: { fontSize: 10, fontFamily: "Inter_600SemiBold" },
  sectionLabel: { fontSize: 11, fontFamily: "Inter_600SemiBold", marginBottom: 6, letterSpacing: 0.8 },
  card: { borderRadius: 14, borderWidth: 1, overflow: "hidden" },
  row: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14 },
  iconBox: { width: 34, height: 34, borderRadius: 8, alignItems: "center", justifyContent: "center" },
  rowLabel: { flex: 1, fontSize: 14, fontFamily: "Inter_500Medium" },
  rowValue: { fontSize: 13, fontFamily: "Inter_400Regular" },
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8, marginRight: 4 },
  badgeText: { fontSize: 11, fontFamily: "Inter_600SemiBold" },
  version: { fontSize: 12, fontFamily: "Inter_400Regular", textAlign: "center", marginTop: 4, marginBottom: 8 },
});
