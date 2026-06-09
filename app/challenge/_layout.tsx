import { Stack } from "expo-router";

export default function ChallengeLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="play" />
      <Stack.Screen name="handoff" />
      <Stack.Screen name="results" />
    </Stack>
  );
}
