import { Feather } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Platform, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTheme } from "@/context/ThemeContext";
import { useColors } from "@/hooks/useColors";

const SETTINGS_KEYS = {
  SOUND_EFFECTS: "@bece_sound_effects",
  BACKGROUND_MUSIC: "@bece_bg_music",
  DAILY_REMINDERS: "@bece_daily_reminders",
  ACHIEVEMENT_ALERTS: "@bece_achievement_alerts",
};

export default function SettingsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { isDark, setThemeMode, themeMode } = useTheme();

  const [soundEffects, setSoundEffects] = useState(true);
  const [bgMusic, setBgMusic] = useState(false);
  const [dailyReminders, setDailyReminders] = useState(true);
  const [achievementAlerts, setAchievementAlerts] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [sound, music, daily, achieve] = await Promise.all([
          AsyncStorage.getItem(SETTINGS_KEYS.SOUND_EFFECTS),
          AsyncStorage.getItem(SETTINGS_KEYS.BACKGROUND_MUSIC),
          AsyncStorage.getItem(SETTINGS_KEYS.DAILY_REMINDERS),
          AsyncStorage.getItem(SETTINGS_KEYS.ACHIEVEMENT_ALERTS),
        ]);
        if (sound !== null) setSoundEffects(sound === "true");
        if (music !== null) setBgMusic(music === "true");
        if (daily !== null) setDailyReminders(daily === "true");
        if (achieve !== null) setAchievementAlerts(achieve === "true");
      } catch (e) {
        console.error("Settings load error:", e);
      }
    };
    load();
  }, []);

  const toggleDarkMode = () => {
    if (themeMode === "dark") {
      setThemeMode("light");
    } else {
      setThemeMode("dark");
    }
  };

  const toggleSoundEffects = async (val: boolean) => {
    setSoundEffects(val);
    await AsyncStorage.setItem(SETTINGS_KEYS.SOUND_EFFECTS, String(val));
  };

  const toggleBgMusic = async (val: boolean) => {
    setBgMusic(val);
    await AsyncStorage.setItem(SETTINGS_KEYS.BACKGROUND_MUSIC, String(val));
  };

  const toggleDailyReminders = async (val: boolean) => {
    setDailyReminders(val);
    await AsyncStorage.setItem(SETTINGS_KEYS.DAILY_REMINDERS, String(val));
  };

  const toggleAchievementAlerts = async (val: boolean) => {
    setAchievementAlerts(val);
    await AsyncStorage.setItem(SETTINGS_KEYS.ACHIEVEMENT_ALERTS, String(val));
  };

  const sections = [
    {
      title: "Appearance",
      items: [
        {
          label: "Dark Mode",
          icon: "moon",
          type: "toggle" as const,
          value: isDark,
          onToggle: toggleDarkMode,
        },
      ],
    },
    {
      title: "Audio",
      items: [
        {
          label: "Sound Effects",
          icon: "volume-2",
          type: "toggle" as const,
          value: soundEffects,
          onToggle: toggleSoundEffects,
        },
        {
          label: "Background Music",
          icon: "music",
          type: "toggle" as const,
          value: bgMusic,
          onToggle: toggleBgMusic,
        },
      ],
    },
    {
      title: "Notifications",
      items: [
        {
          label: "Daily Reminders",
          icon: "bell",
          type: "toggle" as const,
          value: dailyReminders,
          onToggle: toggleDailyReminders,
        },
        {
          label: "Achievement Alerts",
          icon: "award",
          type: "toggle" as const,
          value: achievementAlerts,
          onToggle: toggleAchievementAlerts,
        },
      ],
    },
    {
      title: "Information",
      items: [
        { label: "About App", icon: "info", type: "link" as const, route: "/about" },
        { label: "Privacy Policy", icon: "shield", type: "link" as const, route: "/privacy" },
        { label: "Terms of Use", icon: "file-text", type: "link" as const, route: "/terms" },
        { label: "Contact Support", icon: "message-square", type: "link" as const, route: "/contact" },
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

      {sections.map((section) => (
        <View key={section.title} style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.mutedForeground }]}>
            {section.title.toUpperCase()}
          </Text>
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
            {section.items.map((item, i) => (
              <View
                key={item.label}
                style={[
                  styles.row,
                  i < section.items.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border },
                ]}
              >
                <View style={[styles.rowIcon, { backgroundColor: colors.primary + "15" }]}>
                  <Feather name={item.icon as any} size={16} color={colors.primary} />
                </View>
                <Text style={[styles.rowLabel, { color: colors.foreground }]}>{item.label}</Text>
                {item.type === "toggle" ? (
                  <Switch
                    value={item.value}
                    onValueChange={item.onToggle}
                    trackColor={{ false: colors.border, true: colors.primary }}
                    thumbColor="#fff"
                  />
                ) : (
                  <TouchableOpacity onPress={() => router.push((item as any).route)} activeOpacity={0.7}>
                    <Feather name="chevron-right" size={18} color={colors.mutedForeground} />
                  </TouchableOpacity>
                )}
              </View>
            ))}
          </View>
        </View>
      ))}

      <View style={[styles.versionCard, { backgroundColor: colors.muted }]}>
        <Text style={[styles.versionText, { color: colors.mutedForeground }]}>BECE Challenge Ghana</Text>
        <Text style={[styles.versionNum, { color: colors.mutedForeground }]}>Version 1.0.0</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 20 },
  pageTitle: { fontSize: 26, fontFamily: "Inter_700Bold", marginBottom: 20 },
  section: { marginBottom: 20 },
  sectionTitle: { fontSize: 11, fontFamily: "Inter_600SemiBold", letterSpacing: 0.8, marginBottom: 8 },
  card: { borderRadius: 14, borderWidth: 1, overflow: "hidden" },
  row: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14 },
  rowIcon: { width: 34, height: 34, borderRadius: 8, alignItems: "center", justifyContent: "center" },
  rowLabel: { flex: 1, fontSize: 14, fontFamily: "Inter_500Medium" },
  versionCard: { borderRadius: 12, padding: 16, alignItems: "center", gap: 4 },
  versionText: { fontSize: 13, fontFamily: "Inter_500Medium" },
  versionNum: { fontSize: 12, fontFamily: "Inter_400Regular" },
});
