import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";

export default function TermsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  return (
    <ScrollView style={[styles.scroll, { backgroundColor: colors.background }]} contentContainerStyle={[styles.container, { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 20), paddingBottom: insets.bottom + 32 }]}>
      <TouchableOpacity style={styles.back} onPress={() => router.back()}>
        <Feather name="arrow-left" size={22} color={colors.foreground} />
      </TouchableOpacity>
      <Text style={[styles.title, { color: colors.foreground }]}>Terms of Use</Text>
      <Text style={[styles.date, { color: colors.mutedForeground }]}>Last updated: June 2026</Text>
      {[
        { title: "Acceptance of Terms", body: "By using BECE Challenge Ghana, you agree to these terms of use. If you do not agree, please do not use the application." },
        { title: "Educational Purpose", body: "This app is intended solely for educational purposes to help students prepare for the BECE examination. Content should not be used for commercial purposes." },
        { title: "User Conduct", body: "Users are expected to use the app honestly and not attempt to manipulate scores, exploit bugs, or share accounts with others." },
        { title: "Intellectual Property", body: "All quiz content, design, and software in this application are protected by copyright. You may not reproduce or distribute app content without permission." },
        { title: "Disclaimer", body: "While we strive for accuracy, BECE Challenge Ghana does not guarantee that quiz content reflects exact BECE examination questions. Always refer to official WAEC resources." },
        { title: "Modifications", body: "We reserve the right to modify these terms at any time. Continued use of the app after changes constitutes acceptance of the updated terms." },
      ].map((s) => (
        <View key={s.title} style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>{s.title}</Text>
          <Text style={[styles.body, { color: colors.mutedForeground }]}>{s.body}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 20 },
  back: { marginBottom: 16 },
  title: { fontSize: 24, fontFamily: "Inter_700Bold", marginBottom: 4 },
  date: { fontSize: 13, fontFamily: "Inter_400Regular", marginBottom: 20 },
  section: { borderRadius: 14, borderWidth: 1, padding: 16, marginBottom: 10, gap: 8 },
  sectionTitle: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  body: { fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 21 },
});
