import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";

export default function WelcomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { loginAsGuest } = useAuth();

  const handleGuest = async () => {
    await loginAsGuest();
    router.replace("/(tabs)");
  };

  return (
    <ScrollView
      style={[styles.scroll, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.container,
        {
          paddingTop: insets.top + (Platform.OS === "web" ? 20 : 20),
          paddingBottom: insets.bottom + 24,
        },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header flag stripe */}
      <View style={styles.flagStripe}>
        <View style={[styles.stripe, { backgroundColor: colors.ghanaRed }]} />
        <View style={[styles.stripe, { backgroundColor: colors.ghanaGold }]} />
        <View style={[styles.stripe, { backgroundColor: colors.ghanaGreen }]} />
      </View>

      {/* Logo */}
      <View style={styles.logoSection}>
        <Image
          source={require("../../assets/images/icon.png")}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={[styles.appName, { color: colors.ghanaGreen }]}>BECE Challenge</Text>
        <Text style={[styles.subtitle, { color: colors.ghanaRed }]}>Ghana</Text>
        <Text style={[styles.tagline, { color: colors.mutedForeground }]}>
          Prepare, Practice & Pass your BECE
        </Text>
      </View>

      {/* Features */}
      <View style={styles.features}>
        {[
          { icon: "book", label: "4 Core Subjects", color: colors.ghanaGreen },
          { icon: "award", label: "Earn Achievements", color: colors.ghanaGold },
          { icon: "zap", label: "Daily Challenges", color: colors.ghanaRed },
          { icon: "bar-chart-2", label: "Track Progress", color: "#1565C0" },
        ].map((f) => (
          <View key={f.label} style={[styles.feature, { backgroundColor: f.color + "15", borderColor: f.color + "30" }]}>
            <Feather name={f.icon as any} size={20} color={f.color} />
            <Text style={[styles.featureText, { color: colors.foreground }]}>{f.label}</Text>
          </View>
        ))}
      </View>

      {/* CTA Buttons */}
      <View style={styles.buttons}>
        <TouchableOpacity
          style={[styles.btnPrimary, { backgroundColor: colors.ghanaGreen }]}
          onPress={() => router.push("/(auth)/register")}
          activeOpacity={0.85}
        >
          <Feather name="user-plus" size={18} color="#fff" />
          <Text style={styles.btnPrimaryText}>Create Account</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btnSecondary, { borderColor: colors.ghanaGreen }]}
          onPress={() => router.push("/(auth)/login")}
          activeOpacity={0.85}
        >
          <Feather name="log-in" size={18} color={colors.ghanaGreen} />
          <Text style={[styles.btnSecondaryText, { color: colors.ghanaGreen }]}>Sign In</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.guestBtn} onPress={handleGuest} activeOpacity={0.7}>
          <Text style={[styles.guestText, { color: colors.mutedForeground }]}>
            Continue as Guest
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={[styles.footer, { color: colors.mutedForeground }]}>
        Designed for JHS Students in Ghana
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { alignItems: "center", paddingHorizontal: 24 },
  flagStripe: { flexDirection: "row", width: "100%", height: 6, borderRadius: 3, overflow: "hidden", marginBottom: 32 },
  stripe: { flex: 1 },
  logoSection: { alignItems: "center", marginBottom: 32 },
  logo: { width: 100, height: 100, borderRadius: 22, marginBottom: 16 },
  appName: { fontSize: 36, fontFamily: "Inter_700Bold", letterSpacing: -1 },
  subtitle: { fontSize: 22, fontFamily: "Inter_700Bold", marginTop: -4, letterSpacing: 2 },
  tagline: { fontSize: 14, fontFamily: "Inter_400Regular", marginTop: 10, textAlign: "center" },
  features: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 36, width: "100%", justifyContent: "center" },
  feature: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  featureText: { fontSize: 13, fontFamily: "Inter_500Medium" },
  buttons: { width: "100%", gap: 12, marginBottom: 24 },
  btnPrimary: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    height: 52,
    borderRadius: 14,
  },
  btnPrimaryText: { fontSize: 16, fontFamily: "Inter_600SemiBold", color: "#fff" },
  btnSecondary: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    height: 52,
    borderRadius: 14,
    borderWidth: 2,
  },
  btnSecondaryText: { fontSize: 16, fontFamily: "Inter_600SemiBold" },
  guestBtn: { alignItems: "center", paddingVertical: 8 },
  guestText: { fontSize: 14, fontFamily: "Inter_400Regular", textDecorationLine: "underline" },
  footer: { fontSize: 12, fontFamily: "Inter_400Regular" },
});
