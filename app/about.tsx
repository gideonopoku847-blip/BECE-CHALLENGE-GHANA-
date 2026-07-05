import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { Image, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";

const APP_VERSION = "2.0.0";
const BUILD = "2025070401";

export default function AboutScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={[styles.scroll, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.container,
        { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 20), paddingBottom: insets.bottom + 32 },
      ]}
    >
      <TouchableOpacity style={styles.back} onPress={() => router.back()} accessibilityLabel="Go back">
        <Feather name="arrow-left" size={22} color={colors.foreground} />
      </TouchableOpacity>

      <View style={styles.logoBox}>
        <Image source={require("../assets/images/icon.png")} style={styles.logo} resizeMode="contain" />
        <Text style={[styles.appName, { color: colors.ghanaGreen }]}>BECE Challenge Ghana</Text>
        <Text style={[styles.version, { color: colors.mutedForeground }]}>
          Version {APP_VERSION} (Build {BUILD})
        </Text>
        <View style={[styles.flagStripe, { marginTop: 8 }]}>
          <View style={[styles.stripe, { backgroundColor: colors.ghanaRed }]} />
          <View style={[styles.stripe, { backgroundColor: colors.ghanaGold }]} />
          <View style={[styles.stripe, { backgroundColor: colors.ghanaGreen }]} />
        </View>
      </View>

      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>About the App</Text>
        <Text style={[styles.body, { color: colors.mutedForeground }]}>
          BECE Challenge Ghana is an intelligent learning platform designed to help Junior High School students in Ghana excel in the Basic Education Certificate Examination (BECE).{"\n\n"}
          With AI-powered tutoring, personalised study plans, comprehensive question banks, and detailed analytics, students get a complete exam preparation experience right on their phone.
        </Text>
      </View>

      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Features</Text>
        {[
          "200+ MCQ questions across 4 core BECE subjects",
          "AI Tutor for instant explanations and guidance",
          "Personalised study plan based on your performance",
          "Weak topic detection and smart revision suggestions",
          "Section B written answer practice with marking schemes",
          "Past BECE questions (2021–2023)",
          "Full mock exam simulation (Section A + B)",
          "Weekly and monthly progress reports",
          "Daily challenges and streak tracking",
          "Achievement system with 11 badges",
          "Challenge a friend mode",
          "Leaderboard ranking",
          "Dark mode support",
          "Offline capability",
        ].map((f) => (
          <View key={f} style={styles.featureRow}>
            <Feather name="check-circle" size={14} color={colors.ghanaGreen} />
            <Text style={[styles.featureText, { color: colors.mutedForeground }]}>{f}</Text>
          </View>
        ))}
      </View>

      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Subjects Covered</Text>
        {[
          { name: "Mathematics", icon: "hash", color: "#1565C0" },
          { name: "English Language", icon: "book-open", color: colors.ghanaGreen },
          { name: "Integrated Science", icon: "zap", color: colors.ghanaGold },
          { name: "Social Studies", icon: "globe", color: colors.ghanaRed },
        ].map((s) => (
          <View key={s.name} style={styles.featureRow}>
            <Feather name={s.icon as any} size={14} color={s.color} />
            <Text style={[styles.featureText, { color: colors.foreground }]}>{s.name}</Text>
          </View>
        ))}
      </View>

      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Legal</Text>
        {[
          { label: "Privacy Policy", route: "/privacy", icon: "shield" },
          { label: "Terms of Service", route: "/terms", icon: "file-text" },
          { label: "Contact Support", route: "/contact", icon: "message-square" },
        ].map((item, i, arr) => (
          <TouchableOpacity
            key={item.label}
            style={[styles.legalRow, i < arr.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border }]}
            onPress={() => router.push(item.route as any)}
            activeOpacity={0.7}
          >
            <Feather name={item.icon as any} size={16} color={colors.ghanaGreen} />
            <Text style={[styles.legalText, { color: colors.foreground }]}>{item.label}</Text>
            <Feather name="chevron-right" size={14} color={colors.mutedForeground} />
          </TouchableOpacity>
        ))}
      </View>

      <Text style={[styles.copyright, { color: colors.mutedForeground }]}>
        © 2025 BECE Challenge Ghana. Made with ❤️ for Ghanaian students.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 20 },
  back: { marginBottom: 16 },
  logoBox: { alignItems: "center", marginBottom: 24, gap: 8 },
  logo: { width: 90, height: 90, borderRadius: 20 },
  appName: { fontSize: 22, fontFamily: "Inter_700Bold", textAlign: "center" },
  version: { fontSize: 13, fontFamily: "Inter_400Regular" },
  flagStripe: { flexDirection: "row", height: 4, width: 80, borderRadius: 2, overflow: "hidden" },
  stripe: { flex: 1 },
  card: { borderRadius: 14, borderWidth: 1, padding: 16, marginBottom: 12, gap: 10 },
  sectionTitle: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  body: { fontSize: 14, fontFamily: "Inter_400Regular", lineHeight: 22 },
  featureRow: { flexDirection: "row", alignItems: "flex-start", gap: 8 },
  featureText: { fontSize: 13, fontFamily: "Inter_400Regular", flex: 1, lineHeight: 20 },
  legalRow: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 12 },
  legalText: { flex: 1, fontSize: 14, fontFamily: "Inter_500Medium" },
  copyright: { fontSize: 12, fontFamily: "Inter_400Regular", textAlign: "center", marginTop: 8, marginBottom: 8 },
});
