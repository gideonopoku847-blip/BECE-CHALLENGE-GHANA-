import { Redirect } from "expo-router";

import { useAuth } from "@/context/AuthContext";

export default function Root() {
  const { user, isLoading } = useAuth();
  if (isLoading) return null;
  if (!user) return <Redirect href="/(auth)/welcome" />;
  return <Redirect href="/(tabs)" />;
}
