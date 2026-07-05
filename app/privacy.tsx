import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";

export default function PrivacyScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();

  const sections = [
    {
      title: "Information We Collect",
      body: "We collect information you provide when creating an account, including your name and email address. We also collect quiz performance data, study progress, and app usage statistics to improve your learning experience.",
    },
    {
      title: "How We Use Your Information",
      body: "We use your data to personalise your study plan, track academic progress, maintain leaderboards and achievements, send study reminders (if enabled), improve the app, and process subscription payments securely.",
    },
    {
      title: "Data Storage & Security",
      body: "Your data is stored securely using Google Firebase with industry-standard encryption. Progress is stored locally and synced to the cloud when signed in. We do not store your mobile money PIN or credentials.",
    },
    {
      title: "Mobile Money Payments",
      body: "Subscription payments are processed via MTN MoMo, Telecel Cash, and AirtelTigo Money. We only store transaction references and payment status — not your mobile money credentials.",
    },
    {
      title: "Third-Party Services",
      body: "We use Google Firebase for authentication, database, and analytics. Firebase may collect usage data per Google's Privacy Policy. We do not sell your data to third parties.",
    },
    {
      title: "Children's Privacy",
      body: "BECE Challenge Ghana is designed for students aged 12–17. We do not knowingly collect information from children under 12 without parental consent.",
    },
    {
      title: "Your Rights",
      body: "You may request deletion of your account and data at any time via Settings or by contacting support. You can also clear local study history from the Settings menu.",
    },
    {
      title: "Contact",
      body: "Questions about this policy? Contact us at privacy@becechallenge.gh or via the Contact page in the app.",
    },
  ];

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

      <View style={styles.titleRow}>
        <View style={[styles.iconBox, { backgroundColor: colors.ghanaGreen + "18" }]}>
          <Feather name="shield" size={22} color={colors.ghanaGreen} />
        </View>
        <View>
          <Text style={[styles.title, { color: colors.foreground }]}>Privacy Policy</Text>
          <Text style={[styles.date, { color: colors.mutedForeground }]}>Last updated: July 2025</Text>
        </View>
      </View>

      <Text style={[styles.intro, { color: colors.mutedForeground }]}>
        BECE Challenge Ghana is committed to protecting your privacy. This policy explains how we collect, use, and safeguard your information.
      </Text>

      {sections.map((s) => (
        <View key={s.title} style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>{s.title}</Text>
          <Text style={[styles.body, { color: colors.mutedForeground }]}>{s.body}</Text>
        </View>
      ))}

      <TouchableOpacity
        style={[styles.contactBtn, { backgroundColor: colors.ghanaGreen }]}
        onPress={() => router.push("/contact")}
        activeOpacity={0.85}
      >
        <Feather name="message-square" size={16} color="#fff" />
        <Text style={styles.contactBtnText}>Contact Support</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 20 },
  back: { marginBottom: 16 },
  titleRow: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 12 },
  iconBox: { width: 48, height: 48, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 22, fontFamily: "Inter_700Bold" },
  date: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 2 },
  intro: { fontSize: 14, fontFamily: "Inter_400Regular", lineHeight: 22, marginBottom: 14 },
  section: { borderRadius: 14, borderWidth: 1, padding: 16, marginBottom: 10, gap: 8 },
  sectionTitle: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  body: { fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 21 },
  contactBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, height: 50, borderRadius: 14, marginTop: 8 },
  contactBtnText: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: "#fff" },
});
