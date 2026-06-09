import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { Platform, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";

export default function SettingsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();

  const sections = [
    {
      title: "Appearance",
      items: [
        { label: "Dark Mode", icon: "moon", type: "toggle" as const, value: colors.isDark },
      ],
    },
    {
      title: "Audio",
      items: [
        { label: "Sound Effects", icon: "volume-2", type: "toggle" as const, value: true },
        { label: "Background Music", icon: "music", type: "toggle" as const, value: false },
      ],
    },
    {
      title: "Notifications",
      items: [
        { label: "Daily Reminders", icon: "bell", type: "toggle" as const, value: true },
        { label: "Achievement Alerts", icon: "award", type: "toggle" as const, value: true },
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
          <Text style={[styles.sectionTitle, { color: colors.mutedForeground }]}>{section.title.toUpperCase()}</Text>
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
                    onValueChange={() => {}}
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
