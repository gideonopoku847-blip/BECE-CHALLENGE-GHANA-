import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { Image, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";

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
      <TouchableOpacity style={styles.back} onPress={() => router.back()}>
        <Feather name="arrow-left" size={22} color={colors.foreground} />
      </TouchableOpacity>
      <View style={styles.logoBox}>
        <Image source={require("../assets/images/icon.png")} style={styles.logo} resizeMode="contain" />
        <Text style={[styles.appName, { color: colors.ghanaGreen }]}>BECE Challenge Ghana</Text>
        <Text style={[styles.version, { color: colors.mutedForeground }]}>Version 1.0.0</Text>
      </View>
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>About the App</Text>
        <Text style={[styles.body, { color: colors.mutedForeground }]}>
          BECE Challenge Ghana is an educational quiz application designed to help Junior High School students in Ghana prepare effectively for the Basic Education Certificate Examination (BECE).{"\n\n"}
          With over 200 carefully curated questions across four core subjects — Mathematics, English Language, Integrated Science, and Social Studies — students can practice at their own pace or challenge themselves with timed quizzes.
        </Text>
      </View>
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Features</Text>
        {["Multiple choice quiz with 4 options per question", "Easy, Medium, and Hard difficulty levels", "Daily Challenge with new questions every day", "Coins and achievement rewards system", "Track your progress by subject", "Practice mode without timer", "Admin panel for adding questions"].map((f) => (
          <View key={f} style={styles.featureRow}>
            <Feather name="check-circle" size={14} color={colors.ghanaGreen} />
            <Text style={[styles.featureText, { color: colors.mutedForeground }]}>{f}</Text>
          </View>
        ))}
      </View>
      <TouchableOpacity style={styles.back2} onPress={() => router.push("/contact")} activeOpacity={0.7}>
        <Feather name="message-square" size={16} color={colors.primary} />
        <Text style={[styles.contactLink, { color: colors.primary }]}>Contact Support</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 20 },
  back: { marginBottom: 16 },
  logoBox: { alignItems: "center", marginBottom: 24, gap: 8 },
  logo: { width: 80, height: 80, borderRadius: 18 },
  appName: { fontSize: 20, fontFamily: "Inter_700Bold" },
  version: { fontSize: 13, fontFamily: "Inter_400Regular" },
  card: { borderRadius: 14, borderWidth: 1, padding: 16, marginBottom: 12, gap: 12 },
  sectionTitle: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  body: { fontSize: 14, fontFamily: "Inter_400Regular", lineHeight: 22 },
  featureRow: { flexDirection: "row", alignItems: "flex-start", gap: 8 },
  featureText: { fontSize: 13, fontFamily: "Inter_400Regular", flex: 1, lineHeight: 20 },
  back2: { flexDirection: "row", alignItems: "center", gap: 8, justifyContent: "center", paddingVertical: 12 },
  contactLink: { fontSize: 14, fontFamily: "Inter_500Medium" },
});
