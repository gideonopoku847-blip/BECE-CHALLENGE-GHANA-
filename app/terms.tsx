import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";

export default function TermsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();

  const sections = [
    {
      title: "1. Acceptance of Terms",
      body: "By downloading, installing, or using BECE Challenge Ghana, you agree to be bound by these Terms of Service. If you do not agree, please do not use the application.",
    },
    {
      title: "2. Educational Purpose",
      body: "This app is intended solely for educational purposes to help students prepare for the BECE examination. Content should not be used for commercial purposes without written permission.",
    },
    {
      title: "3. Subscription & Payments",
      body: "Premium subscriptions are billed monthly (GHS 15) or yearly (GHS 120) via Mobile Money (MTN MoMo, Telecel Cash, AirtelTigo). Payments are non-refundable except where required by law. Subscriptions auto-expire at the end of the billing period unless renewed.",
    },
    {
      title: "4. Free Trial",
      body: "New users may access a 7-day free trial of Premium features. Only one free trial is permitted per account. After the trial, continued access requires a paid subscription.",
    },
    {
      title: "5. User Conduct",
      body: "Users must not attempt to manipulate scores, exploit bugs, share accounts, reverse-engineer the app, or use the platform in any way that violates applicable Ghanaian laws.",
    },
    {
      title: "6. Intellectual Property",
      body: "All quiz content, study notes, design, and software in this application are protected by copyright. You may not reproduce, distribute, or create derivative works without written permission.",
    },
    {
      title: "7. Account Termination",
      body: "We reserve the right to suspend or terminate accounts that violate these terms, engage in fraudulent activity, or misuse the platform. Users may delete their account at any time from Settings.",
    },
    {
      title: "8. Disclaimer of Warranties",
      body: "BECE Challenge Ghana is provided 'as is'. While we strive for accuracy, we do not guarantee that content reflects exact BECE examination questions. Always refer to official WAEC resources for authoritative information.",
    },
    {
      title: "9. Limitation of Liability",
      body: "To the maximum extent permitted by law, BECE Challenge Ghana shall not be liable for any indirect, incidental, or consequential damages arising from use of the application.",
    },
    {
      title: "10. Modifications",
      body: "We reserve the right to modify these terms at any time. Continued use of the app after changes constitutes acceptance of the updated terms. Material changes will be notified in-app.",
    },
    {
      title: "11. Governing Law",
      body: "These terms are governed by the laws of the Republic of Ghana. Any disputes shall be resolved in the courts of Ghana.",
    },
    {
      title: "12. Contact",
      body: "For questions about these terms, contact us at legal@becechallenge.gh or through the Contact page in the app.",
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
        <View style={[styles.iconBox, { backgroundColor: "#1565C0" + "18" }]}>
          <Feather name="file-text" size={22} color="#1565C0" />
        </View>
        <View>
          <Text style={[styles.title, { color: colors.foreground }]}>Terms of Service</Text>
          <Text style={[styles.date, { color: colors.mutedForeground }]}>Last updated: July 2025</Text>
        </View>
      </View>

      <Text style={[styles.intro, { color: colors.mutedForeground }]}>
        Please read these Terms of Service carefully before using BECE Challenge Ghana. These terms govern your use of the app including premium subscriptions.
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
