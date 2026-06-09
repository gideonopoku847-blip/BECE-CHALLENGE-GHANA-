import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";

export default function PrivacyScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  return (
    <ScrollView style={[styles.scroll, { backgroundColor: colors.background }]} contentContainerStyle={[styles.container, { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 20), paddingBottom: insets.bottom + 32 }]}>
      <TouchableOpacity style={styles.back} onPress={() => router.back()}>
        <Feather name="arrow-left" size={22} color={colors.foreground} />
      </TouchableOpacity>
      <Text style={[styles.title, { color: colors.foreground }]}>Privacy Policy</Text>
      <Text style={[styles.date, { color: colors.mutedForeground }]}>Last updated: June 2026</Text>
      {[
        { title: "Data Collection", body: "BECE Challenge Ghana stores your profile data, quiz scores, and achievement information locally on your device. We do not transmit personal data to external servers." },
        { title: "Data Storage", body: "All your data is stored securely on your device using AsyncStorage. Your quiz progress, coins, and achievements are never shared with third parties." },
        { title: "User Accounts", body: "Account information (name, email) is stored only on your device. We recommend using a strong password. Guest mode does not require any personal information." },
        { title: "Advertising", body: "The app may display advertisements to support free access. Ad providers may collect anonymized data in accordance with their own privacy policies." },
        { title: "Children's Privacy", body: "This app is designed for students aged 13 and above. We do not knowingly collect personal information from children under 13." },
        { title: "Contact", body: "If you have questions about this privacy policy, please contact us through the Support page." },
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
