import { Stack } from "expo-router";

export default function QuizLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="subject-select" />
      <Stack.Screen name="difficulty-select" />
      <Stack.Screen name="play" />
      <Stack.Screen name="results" />
      <Stack.Screen name="review" />
    </Stack>
  );
}
