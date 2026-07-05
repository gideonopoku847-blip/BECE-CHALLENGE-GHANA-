import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from "@expo-google-fonts/inter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import React, { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { KeyboardProvider } from "react-native-keyboard-controller";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { ErrorBoundary } from "@/components/ErrorBoundary";
import { AuthProvider } from "@/context/AuthContext";
import { ChallengeProvider } from "@/context/ChallengeContext";
import { MockExamProvider } from "@/context/MockExamContext";
import { QuizProvider } from "@/context/QuizContext";
import { SectionBProvider } from "@/context/SectionBContext";
import { SubscriptionProvider } from "@/context/SubscriptionContext";
import { ThemeProvider } from "@/context/ThemeContext";

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

function RootLayoutNav() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="quiz" />
      <Stack.Screen name="practice" />
      <Stack.Screen name="daily-challenge" />
      <Stack.Screen name="admin" />
      <Stack.Screen name="challenge" />
      <Stack.Screen name="section-b" />
      <Stack.Screen name="past-questions" />
      <Stack.Screen name="study-notes" />
      <Stack.Screen name="mock-exam" />
      <Stack.Screen name="ai-tutor" />
      <Stack.Screen name="subscription" />
      <Stack.Screen name="study-plan" />
      <Stack.Screen name="reports" />
      <Stack.Screen name="about" options={{ presentation: "modal" }} />
      <Stack.Screen name="privacy" options={{ presentation: "modal" }} />
      <Stack.Screen name="terms" options={{ presentation: "modal" }} />
      <Stack.Screen name="contact" options={{ presentation: "modal" }} />
    </Stack>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) return null;

  return (
    <SafeAreaProvider>
      <ErrorBoundary>
        <QueryClientProvider client={queryClient}>
          <ThemeProvider>
            <AuthProvider>
              <SubscriptionProvider>
                <QuizProvider>
                  <SectionBProvider>
                    <MockExamProvider>
                      <ChallengeProvider>
                        <GestureHandlerRootView style={{ flex: 1 }}>
                          <KeyboardProvider>
                            <RootLayoutNav />
                          </KeyboardProvider>
                        </GestureHandlerRootView>
                      </ChallengeProvider>
                    </MockExamProvider>
                  </SectionBProvider>
                </QuizProvider>
              </SubscriptionProvider>
            </AuthProvider>
          </ThemeProvider>
        </QueryClientProvider>
      </ErrorBoundary>
    </SafeAreaProvider>
  );
}
