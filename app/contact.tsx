import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";

export default function ContactScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  return (
    <ScrollView style={[styles.scroll, { backgroundColor: colors.background }]} contentContainerStyle={[styles.container, { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 20), paddingBottom: insets.bottom + 32 }]}>
      <TouchableOpacity style={styles.back} onPress={() => router.back()}>
        <Feather name="arrow-left" size={22} color={colors.foreground} />
      </TouchableOpacity>
      <Text style={[styles.title, { color: colors.foreground }]}>Contact Support</Text>
      <Text style={[styles.sub, { color: colors.mutedForeground }]}>We'd love to hear from you</Text>

      <View style={styles.contactCards}>
        {[
          { icon: "mail", label: "Email Us", value: "support@becechallenge.gh", color: colors.ghanaGreen },
          { icon: "globe", label: "Website", value: "www.becechallenge.gh", color: "#1565C0" },
        ].map((c) => (
          <View key={c.label} style={[styles.contactCard, { backgroundColor: c.color + "15", borderColor: c.color + "30" }]}>
            <Feather name={c.icon as any} size={22} color={c.color} />
            <View>
              <Text style={[styles.contactLabel, { color: colors.mutedForeground }]}>{c.label}</Text>
              <Text style={[styles.contactValue, { color: c.color }]}>{c.value}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={[styles.form, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.formTitle, { color: colors.foreground }]}>Send a Message</Text>
        <View style={[styles.inputWrap, { backgroundColor: colors.muted, borderColor: colors.border }]}>
          <TextInput style={[styles.input, { color: colors.foreground }]} placeholder="Subject" placeholderTextColor={colors.mutedForeground} />
        </View>
        <View style={[styles.textareaWrap, { backgroundColor: colors.muted, borderColor: colors.border }]}>
          <TextInput style={[styles.textarea, { color: colors.foreground }]} placeholder="Describe your issue or suggestion..." placeholderTextColor={colors.mutedForeground} multiline numberOfLines={5} textAlignVertical="top" />
        </View>
        <TouchableOpacity style={[styles.sendBtn, { backgroundColor: colors.ghanaGreen }]} activeOpacity={0.85}>
          <Feather name="send" size={16} color="#fff" />
          <Text style={styles.sendBtnText}>Send Message</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 20 },
  back: { marginBottom: 16 },
  title: { fontSize: 24, fontFamily: "Inter_700Bold", marginBottom: 4 },
  sub: { fontSize: 14, fontFamily: "Inter_400Regular", marginBottom: 20 },
  contactCards: { gap: 10, marginBottom: 20 },
  contactCard: { flexDirection: "row", alignItems: "center", gap: 14, padding: 16, borderRadius: 14, borderWidth: 1 },
  contactLabel: { fontSize: 12, fontFamily: "Inter_400Regular" },
  contactValue: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  form: { borderRadius: 14, borderWidth: 1, padding: 16, gap: 12 },
  formTitle: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  inputWrap: { borderRadius: 10, borderWidth: 1, paddingHorizontal: 12, height: 44, justifyContent: "center" },
  input: { fontSize: 14, fontFamily: "Inter_400Regular" },
  textareaWrap: { borderRadius: 10, borderWidth: 1, padding: 12, minHeight: 100 },
  textarea: { fontSize: 14, fontFamily: "Inter_400Regular", flex: 1 },
  sendBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, height: 48, borderRadius: 12 },
  sendBtnText: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: "#fff" },
});
