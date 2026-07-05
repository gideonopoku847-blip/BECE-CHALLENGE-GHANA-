import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Alert, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";

export default function ContactScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  const handleSend = async () => {
    if (!subject.trim() || !message.trim()) {
      Alert.alert("Missing Fields", "Please fill in both the subject and message.");
      return;
    }
    setSending(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSending(false);
    setSubject("");
    setMessage("");
    Alert.alert("Message Sent!", "Thank you for reaching out. We will get back to you within 24–48 hours.");
  };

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

      <Text style={[styles.title, { color: colors.foreground }]}>Contact Support</Text>
      <Text style={[styles.sub, { color: colors.mutedForeground }]}>We'd love to hear from you</Text>

      <View style={styles.contactCards}>
        {[
          { icon: "mail", label: "Email Us", value: "support@becechallenge.gh", color: colors.ghanaGreen },
          { icon: "globe", label: "Website", value: "www.becechallenge.gh", color: "#1565C0" },
          { icon: "message-circle", label: "WhatsApp", value: "+233 XX XXX XXXX", color: "#25D366" },
        ].map((c) => (
          <View key={c.label} style={[styles.contactCard, { backgroundColor: c.color + "12", borderColor: c.color + "30" }]}>
            <Feather name={c.icon as any} size={20} color={c.color} />
            <View>
              <Text style={[styles.contactLabel, { color: colors.mutedForeground }]}>{c.label}</Text>
              <Text style={[styles.contactValue, { color: c.color }]}>{c.value}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={[styles.hoursCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Feather name="clock" size={16} color={colors.ghanaGold} />
        <View>
          <Text style={[styles.hoursTitle, { color: colors.foreground }]}>Support Hours</Text>
          <Text style={[styles.hoursText, { color: colors.mutedForeground }]}>
            Monday – Friday: 8:00 AM – 6:00 PM (GMT){"\n"}
            Weekends: 10:00 AM – 2:00 PM (GMT)
          </Text>
        </View>
      </View>

      <View style={[styles.form, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.formTitle, { color: colors.foreground }]}>Send a Message</Text>

        <View style={styles.field}>
          <Text style={[styles.fieldLabel, { color: colors.foreground }]}>Subject</Text>
          <TextInput
            style={[styles.input, { backgroundColor: colors.muted, borderColor: colors.border, color: colors.foreground }]}
            value={subject}
            onChangeText={setSubject}
            placeholder="e.g. Question about a quiz result"
            placeholderTextColor={colors.mutedForeground}
          />
        </View>

        <View style={styles.field}>
          <Text style={[styles.fieldLabel, { color: colors.foreground }]}>Message</Text>
          <TextInput
            style={[styles.textarea, { backgroundColor: colors.muted, borderColor: colors.border, color: colors.foreground }]}
            value={message}
            onChangeText={setMessage}
            placeholder="Describe your issue or suggestion in detail..."
            placeholderTextColor={colors.mutedForeground}
            multiline
            numberOfLines={5}
            textAlignVertical="top"
          />
        </View>

        <TouchableOpacity
          style={[styles.sendBtn, { backgroundColor: sending ? colors.mutedForeground : colors.ghanaGreen }]}
          onPress={handleSend}
          disabled={sending}
          activeOpacity={0.85}
        >
          <Feather name="send" size={16} color="#fff" />
          <Text style={styles.sendBtnText}>{sending ? "Sending…" : "Send Message"}</Text>
        </TouchableOpacity>
      </View>

      <View style={[styles.faqCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.faqTitle, { color: colors.foreground }]}>Frequently Asked Questions</Text>
        {[
          { q: "How do I cancel my subscription?", a: "Go to Subscription → Payment History and tap Cancel Subscription." },
          { q: "Can I use the app offline?", a: "Yes! Quizzes, study notes, and study plans work offline." },
          { q: "Is the content aligned with WAEC standards?", a: "Yes. All content is based on the BECE syllabus and past questions." },
        ].map((faq, i, arr) => (
          <View
            key={faq.q}
            style={[styles.faqRow, i < arr.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border }]}
          >
            <Text style={[styles.faqQ, { color: colors.foreground }]}>{faq.q}</Text>
            <Text style={[styles.faqA, { color: colors.mutedForeground }]}>{faq.a}</Text>
          </View>
        ))}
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
  contactCards: { gap: 8, marginBottom: 12 },
  contactCard: { flexDirection: "row", alignItems: "center", gap: 14, padding: 14, borderRadius: 14, borderWidth: 1 },
  contactLabel: { fontSize: 11, fontFamily: "Inter_400Regular" },
  contactValue: { fontSize: 14, fontFamily: "Inter_600SemiBold", marginTop: 2 },
  hoursCard: { flexDirection: "row", alignItems: "flex-start", gap: 12, padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 16 },
  hoursTitle: { fontSize: 13, fontFamily: "Inter_600SemiBold", marginBottom: 4 },
  hoursText: { fontSize: 12, fontFamily: "Inter_400Regular", lineHeight: 20 },
  form: { borderRadius: 14, borderWidth: 1, padding: 16, gap: 14, marginBottom: 12 },
  formTitle: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  field: { gap: 6 },
  fieldLabel: { fontSize: 13, fontFamily: "Inter_500Medium" },
  input: { borderRadius: 10, borderWidth: 1, paddingHorizontal: 12, height: 44, fontSize: 14, fontFamily: "Inter_400Regular" },
  textarea: { borderRadius: 10, borderWidth: 1, padding: 12, minHeight: 110, fontSize: 14, fontFamily: "Inter_400Regular" },
  sendBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, height: 50, borderRadius: 12 },
  sendBtnText: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: "#fff" },
  faqCard: { borderRadius: 14, borderWidth: 1, padding: 16, gap: 0 },
  faqTitle: { fontSize: 14, fontFamily: "Inter_600SemiBold", marginBottom: 12 },
  faqRow: { paddingVertical: 12, gap: 4 },
  faqQ: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  faqA: { fontSize: 12, fontFamily: "Inter_400Regular", lineHeight: 18 },
});
