import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AIService, TutorMessage } from "@/services/ai-service";
import { useColors } from "@/hooks/useColors";

const QUICK_QUESTIONS = [
  "What is BECE?",
  "How do I improve my Mathematics?",
  "Give me English study tips",
  "What are my weak subjects?",
  "How do I prepare for Section B?",
  "Tell me about past questions",
];

export default function AITutorScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [messages, setMessages] = useState<TutorMessage[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    const history = await AIService.getChatHistory();
    if (history.length === 0) {
      const welcome: TutorMessage = {
        id: "welcome",
        role: "tutor",
        text: "Hello! I am your BECE AI Tutor 🎓\n\nI can help you with subject explanations, study tips, exam strategies, and understanding your progress.\n\nWhat would you like to know today?",
        timestamp: Date.now(),
      };
      setMessages([welcome]);
    } else {
      setMessages(history);
    }
  };

  const sendMessage = async (text: string) => {
    if (!text.trim() || isTyping) return;
    const userMsg: TutorMessage = {
      id: Date.now().toString(),
      role: "user",
      text: text.trim(),
      timestamp: Date.now(),
    };
    const updated = [...messages, userMsg];
    setMessages(updated);
    setInput("");
    setIsTyping(true);
    await AIService.saveChatMessage(userMsg);
    scrollRef.current?.scrollToEnd({ animated: true });

    try {
      const response = await AIService.getTutorResponse(text);
      const tutorMsg: TutorMessage = {
        id: (Date.now() + 1).toString(),
        role: "tutor",
        text: response,
        timestamp: Date.now(),
      };
      const withTutor = [...updated, tutorMsg];
      setMessages(withTutor);
      await AIService.saveChatMessage(tutorMsg);
      setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
    } catch {
      const errMsg: TutorMessage = {
        id: (Date.now() + 1).toString(),
        role: "tutor",
        text: "Sorry, I could not process your question. Please try again.",
        timestamp: Date.now(),
      };
      setMessages((m) => [...m, errMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleClear = async () => {
    await AIService.clearChat();
    setMessages([
      {
        id: "welcome2",
        role: "tutor",
        text: "Chat cleared! How can I help you today?",
        timestamp: Date.now(),
      },
    ]);
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={0}
    >
      {/* Header */}
      <View
        style={[
          styles.header,
          {
            backgroundColor: colors.card,
            borderBottomColor: colors.border,
            paddingTop: insets.top + (Platform.OS === "web" ? 67 : 12),
          },
        ]}
      >
        <TouchableOpacity onPress={() => router.back()} accessibilityLabel="Go back">
          <Feather name="arrow-left" size={22} color={colors.foreground} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <View style={[styles.avatarDot, { backgroundColor: colors.ghanaGreen }]}>
            <Feather name="cpu" size={16} color="#fff" />
          </View>
          <View>
            <Text style={[styles.headerTitle, { color: colors.foreground }]}>AI Tutor</Text>
            <Text style={[styles.headerSub, { color: colors.ghanaGreen }]}>● Online</Text>
          </View>
        </View>
        <TouchableOpacity onPress={handleClear} accessibilityLabel="Clear chat">
          <Feather name="trash-2" size={18} color={colors.mutedForeground} />
        </TouchableOpacity>
      </View>

      {/* Messages */}
      <ScrollView
        ref={scrollRef}
        style={styles.messages}
        contentContainerStyle={styles.messagesContent}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
      >
        {messages.map((msg) => (
          <View
            key={msg.id}
            style={[
              styles.bubble,
              msg.role === "user"
                ? [styles.userBubble, { backgroundColor: colors.ghanaGreen }]
                : [styles.tutorBubble, { backgroundColor: colors.card, borderColor: colors.border }],
            ]}
          >
            {msg.role === "tutor" && (
              <View style={[styles.tutorAvatar, { backgroundColor: colors.ghanaGreen + "20" }]}>
                <Feather name="cpu" size={12} color={colors.ghanaGreen} />
              </View>
            )}
            <Text
              style={[
                styles.bubbleText,
                { color: msg.role === "user" ? "#fff" : colors.foreground },
              ]}
            >
              {msg.text}
            </Text>
          </View>
        ))}

        {isTyping && (
          <View style={[styles.tutorBubble, styles.bubble, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.tutorAvatar, { backgroundColor: colors.ghanaGreen + "20" }]}>
              <Feather name="cpu" size={12} color={colors.ghanaGreen} />
            </View>
            <ActivityIndicator size="small" color={colors.ghanaGreen} />
            <Text style={[styles.typingText, { color: colors.mutedForeground }]}>Tutor is typing…</Text>
          </View>
        )}

        {/* Quick questions */}
        {messages.length <= 1 && (
          <View style={styles.quickSection}>
            <Text style={[styles.quickTitle, { color: colors.mutedForeground }]}>Quick questions</Text>
            <View style={styles.quickGrid}>
              {QUICK_QUESTIONS.map((q) => (
                <TouchableOpacity
                  key={q}
                  style={[styles.quickChip, { backgroundColor: colors.card, borderColor: colors.border }]}
                  onPress={() => sendMessage(q)}
                  activeOpacity={0.7}
                >
                  <Text style={[styles.quickChipText, { color: colors.foreground }]}>{q}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
      </ScrollView>

      {/* Input */}
      <View
        style={[
          styles.inputBar,
          {
            backgroundColor: colors.card,
            borderTopColor: colors.border,
            paddingBottom: insets.bottom + (Platform.OS === "web" ? 10 : 8),
          },
        ]}
      >
        <TextInput
          style={[
            styles.textInput,
            { backgroundColor: colors.muted, borderColor: colors.border, color: colors.foreground },
          ]}
          value={input}
          onChangeText={setInput}
          placeholder="Ask anything about BECE…"
          placeholderTextColor={colors.mutedForeground}
          multiline
          maxLength={500}
          returnKeyType="send"
          onSubmitEditing={() => sendMessage(input)}
          blurOnSubmit
        />
        <TouchableOpacity
          style={[
            styles.sendBtn,
            { backgroundColor: input.trim() ? colors.ghanaGreen : colors.muted },
          ]}
          onPress={() => sendMessage(input)}
          disabled={!input.trim() || isTyping}
          activeOpacity={0.8}
          accessibilityLabel="Send message"
        >
          <Feather name="send" size={18} color={input.trim() ? "#fff" : colors.mutedForeground} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  headerCenter: { flexDirection: "row", alignItems: "center", gap: 10 },
  avatarDot: { width: 36, height: 36, borderRadius: 18, alignItems: "center", justifyContent: "center" },
  headerTitle: { fontSize: 16, fontFamily: "Inter_600SemiBold" },
  headerSub: { fontSize: 11, fontFamily: "Inter_400Regular" },
  messages: { flex: 1 },
  messagesContent: { padding: 16, gap: 10, paddingBottom: 24 },
  bubble: { maxWidth: "85%", borderRadius: 16, padding: 12, flexDirection: "row", alignItems: "flex-start", gap: 8 },
  userBubble: { alignSelf: "flex-end", borderBottomRightRadius: 4 },
  tutorBubble: { alignSelf: "flex-start", borderBottomLeftRadius: 4, borderWidth: 1 },
  tutorAvatar: { width: 22, height: 22, borderRadius: 11, alignItems: "center", justifyContent: "center", marginTop: 1 },
  bubbleText: { fontSize: 14, fontFamily: "Inter_400Regular", lineHeight: 21, flex: 1 },
  typingText: { fontSize: 13, fontFamily: "Inter_400Regular", fontStyle: "italic" },
  quickSection: { marginTop: 16, gap: 10 },
  quickTitle: { fontSize: 12, fontFamily: "Inter_500Medium", textAlign: "center" },
  quickGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8, justifyContent: "center" },
  quickChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  quickChipText: { fontSize: 12, fontFamily: "Inter_500Medium" },
  inputBar: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 10,
    padding: 12,
    paddingHorizontal: 16,
    borderTopWidth: 1,
  },
  textInput: {
    flex: 1,
    borderRadius: 22,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    maxHeight: 100,
    minHeight: 44,
  },
  sendBtn: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" },
});
