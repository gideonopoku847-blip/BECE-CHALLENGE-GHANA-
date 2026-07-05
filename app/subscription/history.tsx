import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useSubscription } from "@/context/SubscriptionContext";
import { useColors } from "@/hooks/useColors";
import { PaymentRecord } from "@/services/subscription-service";

function statusColor(status: PaymentRecord["status"], colors: ReturnType<typeof useColors>) {
  if (status === "success") return colors.correct;
  if (status === "failed") return colors.ghanaRed;
  if (status === "pending") return colors.ghanaGold;
  return colors.mutedForeground;
}

function statusIcon(status: PaymentRecord["status"]): string {
  if (status === "success") return "check-circle";
  if (status === "failed") return "x-circle";
  if (status === "pending") return "clock";
  return "minus-circle";
}

export default function PaymentHistoryScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { paymentHistory, subscription } = useSubscription();

  return (
    <ScrollView
      style={[styles.scroll, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.container,
        { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 20), paddingBottom: insets.bottom + 32 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <TouchableOpacity style={styles.back} onPress={() => router.back()}>
        <Feather name="arrow-left" size={22} color={colors.foreground} />
      </TouchableOpacity>
      <Text style={[styles.title, { color: colors.foreground }]}>Payment History</Text>

      {/* Current Status */}
      {subscription && (
        <View style={[styles.statusCard, { backgroundColor: subscription.planId !== "free" ? colors.ghanaGreen + "15" : colors.muted, borderColor: subscription.planId !== "free" ? colors.ghanaGreen + "40" : colors.border }]}>
          <Feather
            name={subscription.planId !== "free" ? "star" : "user"}
            size={20}
            color={subscription.planId !== "free" ? colors.ghanaGreen : colors.mutedForeground}
          />
          <View style={{ flex: 1 }}>
            <Text style={[styles.statusPlan, { color: colors.foreground }]}>
              {subscription.planId === "free" ? "Free Plan" : subscription.planId === "monthly" ? "Premium Monthly" : "Premium Yearly"}
            </Text>
            <Text style={[styles.statusExpiry, { color: colors.mutedForeground }]}>
              {subscription.expiresAt
                ? `Expires: ${new Date(subscription.expiresAt).toLocaleDateString("en-GH", { day: "numeric", month: "long", year: "numeric" })}`
                : "No expiry date"}
            </Text>
          </View>
          {subscription.planId === "free" && (
            <TouchableOpacity
              style={[styles.upgradeBtn, { backgroundColor: colors.ghanaGreen }]}
              onPress={() => router.push("/subscription")}
            >
              <Text style={styles.upgradeBtnText}>Upgrade</Text>
            </TouchableOpacity>
          )}
        </View>
      )}

      {paymentHistory.length === 0 ? (
        <View style={styles.empty}>
          <Feather name="file-text" size={40} color={colors.mutedForeground} />
          <Text style={[styles.emptyTitle, { color: colors.foreground }]}>No payment records</Text>
          <Text style={[styles.emptySub, { color: colors.mutedForeground }]}>
            Your payment history will appear here after your first subscription.
          </Text>
        </View>
      ) : (
        <>
          <Text style={[styles.sectionLabel, { color: colors.foreground }]}>Transactions</Text>
          {paymentHistory.map((rec) => (
            <View
              key={rec.id}
              style={[styles.recCard, { backgroundColor: colors.card, borderColor: colors.border }]}
            >
              <View style={[styles.recIcon, { backgroundColor: statusColor(rec.status, colors) + "20" }]}>
                <Feather name={statusIcon(rec.status) as any} size={18} color={statusColor(rec.status, colors)} />
              </View>
              <View style={styles.recInfo}>
                <Text style={[styles.recPlan, { color: colors.foreground }]}>{rec.planName}</Text>
                <Text style={[styles.recMethod, { color: colors.mutedForeground }]}>{rec.methodName}</Text>
                <Text style={[styles.recDate, { color: colors.mutedForeground }]}>
                  {new Date(rec.date).toLocaleDateString("en-GH", { day: "numeric", month: "long", year: "numeric" })}
                </Text>
                {rec.reference && (
                  <Text style={[styles.recRef, { color: colors.mutedForeground }]}>Ref: {rec.reference}</Text>
                )}
                {rec.promoCode && (
                  <View style={[styles.promoBadge, { backgroundColor: colors.ghanaGold + "20" }]}>
                    <Feather name="tag" size={11} color={colors.ghanaGold} />
                    <Text style={[styles.promoBadgeText, { color: colors.ghanaGold }]}>{rec.promoCode}</Text>
                  </View>
                )}
              </View>
              <View style={styles.recRight}>
                <Text style={[styles.recAmount, { color: colors.foreground }]}>
                  GHS {rec.amount}
                </Text>
                <View style={[styles.recStatus, { backgroundColor: statusColor(rec.status, colors) + "20" }]}>
                  <Text style={[styles.recStatusText, { color: statusColor(rec.status, colors) }]}>
                    {rec.status.charAt(0).toUpperCase() + rec.status.slice(1)}
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 20 },
  back: { marginBottom: 16 },
  title: { fontSize: 22, fontFamily: "Inter_700Bold", marginBottom: 16 },
  statusCard: { flexDirection: "row", alignItems: "center", gap: 12, padding: 16, borderRadius: 14, borderWidth: 1, marginBottom: 20 },
  statusPlan: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  statusExpiry: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 2 },
  upgradeBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10 },
  upgradeBtnText: { fontSize: 13, fontFamily: "Inter_600SemiBold", color: "#fff" },
  empty: { alignItems: "center", gap: 10, paddingVertical: 60 },
  emptyTitle: { fontSize: 16, fontFamily: "Inter_600SemiBold", marginTop: 8 },
  emptySub: { fontSize: 13, fontFamily: "Inter_400Regular", textAlign: "center", lineHeight: 20 },
  sectionLabel: { fontSize: 14, fontFamily: "Inter_600SemiBold", marginBottom: 10 },
  recCard: { flexDirection: "row", alignItems: "flex-start", gap: 12, padding: 14, borderRadius: 12, borderWidth: 1, marginBottom: 10 },
  recIcon: { width: 40, height: 40, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  recInfo: { flex: 1, gap: 3 },
  recPlan: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  recMethod: { fontSize: 12, fontFamily: "Inter_400Regular" },
  recDate: { fontSize: 12, fontFamily: "Inter_400Regular" },
  recRef: { fontSize: 11, fontFamily: "Inter_400Regular" },
  promoBadge: { flexDirection: "row", alignItems: "center", gap: 4, alignSelf: "flex-start", paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8, marginTop: 4 },
  promoBadgeText: { fontSize: 11, fontFamily: "Inter_600SemiBold" },
  recRight: { alignItems: "flex-end", gap: 6 },
  recAmount: { fontSize: 15, fontFamily: "Inter_700Bold" },
  recStatus: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  recStatusText: { fontSize: 11, fontFamily: "Inter_600SemiBold" },
});
