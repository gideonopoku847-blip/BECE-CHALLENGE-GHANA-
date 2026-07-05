import { router } from "expo-router";
import { Alert } from "react-native";
import { useSubscription } from "@/context/SubscriptionContext";

export function usePremiumGate() {
  const { isPremium } = useSubscription();

  const requirePremium = (featureName: string, onAllowed?: () => void): boolean => {
    if (isPremium) {
      onAllowed?.();
      return true;
    }
    Alert.alert(
      "Premium Feature",
      `${featureName} is a Premium feature. Upgrade to access unlimited content, AI tutoring, detailed reports, and more.`,
      [
        { text: "Not Now", style: "cancel" },
        { text: "View Plans", onPress: () => router.push("/subscription") },
      ]
    );
    return false;
  };

  return { isPremium, requirePremium };
}
