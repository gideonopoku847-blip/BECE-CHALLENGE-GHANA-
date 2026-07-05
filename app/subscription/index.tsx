import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useSubscription } from "@/context/SubscriptionContext";
import {
  PAYMENT_METHODS,
  SUBSCRIPTION_PLANS,
  SubscriptionService,
  PaymentMethod,
  PlanId,
} from "@/services/subscription-service";
import { useColors } from "@/hooks/useColors";

type Step = "plans" | "payment" | "processing" | "success";

export default function SubscriptionScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { subscription, isPremium, startFreeTrial, processPayment } = useSubscription();
  const [step, setStep] = useState<Step>("plans");
  const [selectedPlan, setSelectedPlan] = useState<PlanId>("monthly");
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>("mtn_momo");
  const [phone, setPhone] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState<{ discount: number; description: string } | null>(null);
  const [promoError, setPromoError] = useState("");
  const [processing, setProcessing] = useState(false);
  const [successRef, setSuccessRef] = useState("");

  const plan = SUBSCRIPTION_PLANS.find((p) => p.id === selectedPlan) ?? SUBSCRIPTION_PLANS[1];
  const finalPrice = promoApplied
    ? Math.round(plan.price * (1 - promoApplied.discount / 100))
    : plan.price;

  const applyPromo = () => {
    setPromoError("");
    const result = SubscriptionService.validatePromoCode(promoCode);
    if (!result) {
      setPromoError("Invalid promo code. Try BECE2025 or STUDENT10.");
      return;
    }
    setPromoApplied(result);
  };

  const handleFreeTrial = async () => {
    if (subscription?.trialUsed) {
      Alert.alert("Trial Used", "You have already used your free trial.");
      return;
    }
    const result = await startFreeTrial();
    if (result.success) {
      setSuccessRef("FREE-TRIAL");
      setStep("success");
    } else {
      Alert.alert("Error", result.error ?? "Could not start trial.");
    }
  };

  const handlePay = async () => {
    if (!phone.trim()) {
      Alert.alert("Missing Info", "Please enter your mobile money number.");
      return;
    }
    setProcessing(true);
    setStep("processing");
    const result = await processPayment({
      planId: selectedPlan,
      method: selectedMethod,
      phoneNumber: phone.trim(),
      promoCode: promoApplied ? promoCode : undefined,
    });
    setProcessing(false);
    if (result.success) {
      setSuccessRef(result.reference ?? "SUCCESS");
      setStep("success");
    } else {
      setStep("payment");
      Alert.alert("Payment Failed", result.error ?? "Please try again.");
    }
  };

  if (step === "success") {
    return (
      <View style={[styles.successContainer, { backgroundColor: colors.background, paddingTop: insets.top + 60 }]}>
        <View style={[styles.successIcon, { backgroundColor: colors.ghanaGreen + "20" }]}>
          <Feather name="check-circle" size={60} color={colors.ghanaGreen} />
        </View>
        <Text style={[styles.successTitle, { color: colors.foreground }]}>
          {successRef === "FREE-TRIAL" ? "Free Trial Started!" : "Payment Successful!"}
        </Text>
        <Text style={[styles.successSub, { color: colors.mutedForeground }]}>
          {successRef === "FREE-TRIAL"
            ? "Your 7-day free trial of Premium is now active. Enjoy all premium features!"
            : `Your ${plan.name} is now active. Welcome to Premium!\nReference: ${successRef}`}
        </Text>
        <TouchableOpacity
          style={[styles.doneBtn, { backgroundColor: colors.ghanaGreen }]}
          onPress={() => router.replace("/(tabs)")}
          activeOpacity={0.85}
        >
          <Text style={styles.doneBtnText}>Start Learning</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.historyLink}
          onPress={() => router.push("/subscription/history")}
        >
          <Text style={[styles.historyLinkText, { color: colors.mutedForeground }]}>View Payment History</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (step === "processing") {
    return (
      <View style={[styles.successContainer, { backgroundColor: colors.background, paddingTop: insets.top + 60 }]}>
        <ActivityIndicator size="large" color={colors.ghanaGreen} />
        <Text style={[styles.successTitle, { color: colors.foreground, marginTop: 20 }]}>Processing Payment…</Text>
        <Text style={[styles.successSub, { color: colors.mutedForeground }]}>
          Please wait while we confirm your payment. Do not close the app.
        </Text>
      </View>
    );
  }

  if (step === "payment") {
    return (
      <ScrollView
        style={[styles.scroll, { backgroundColor: colors.background }]}
        contentContainerStyle={[
          styles.container,
          { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 20), paddingBottom: insets.bottom + 40 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity style={styles.back} onPress={() => setStep("plans")}>
          <Feather name="arrow-left" size={22} color={colors.foreground} />
        </TouchableOpacity>
        <Text style={[styles.pageTitle, { color: colors.foreground }]}>Complete Payment</Text>

        {/* Plan Summary */}
        <View style={[styles.summaryCard, { backgroundColor: colors.ghanaGreen + "15", borderColor: colors.ghanaGreen + "40" }]}>
          <Feather name="star" size={18} color={colors.ghanaGreen} />
          <View style={{ flex: 1 }}>
            <Text style={[styles.summaryPlan, { color: colors.foreground }]}>{plan.name}</Text>
            <Text style={[styles.summaryPrice, { color: colors.ghanaGreen }]}>
              GHS {finalPrice} / {plan.interval}
              {promoApplied && (
                <Text style={[styles.originalPrice, { color: colors.mutedForeground }]}> (was GHS {plan.price})</Text>
              )}
            </Text>
          </View>
        </View>

        {/* Promo Code */}
        {!promoApplied ? (
          <View style={styles.promoRow}>
            <TextInput
              style={[styles.promoInput, { backgroundColor: colors.muted, borderColor: promoError ? colors.ghanaRed : colors.border, color: colors.foreground }]}
              value={promoCode}
              onChangeText={(t) => { setPromoCode(t); setPromoError(""); }}
              placeholder="Promo code (optional)"
              placeholderTextColor={colors.mutedForeground}
              autoCapitalize="characters"
            />
            <TouchableOpacity
              style={[styles.promoBtn, { backgroundColor: colors.ghanaGold }]}
              onPress={applyPromo}
              activeOpacity={0.8}
            >
              <Text style={styles.promoBtnText}>Apply</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={[styles.promoApplied, { backgroundColor: colors.ghanaGreen + "15", borderColor: colors.ghanaGreen + "40" }]}>
            <Feather name="tag" size={14} color={colors.ghanaGreen} />
            <Text style={[styles.promoAppliedText, { color: colors.ghanaGreen }]}>
              {promoApplied.description} applied!
            </Text>
            <TouchableOpacity onPress={() => setPromoApplied(null)}>
              <Feather name="x" size={14} color={colors.mutedForeground} />
            </TouchableOpacity>
          </View>
        )}
        {promoError ? <Text style={[styles.promoError, { color: colors.ghanaRed }]}>{promoError}</Text> : null}

        {/* Payment Method */}
        <Text style={[styles.sectionLabel, { color: colors.foreground }]}>Select Payment Method</Text>
        {PAYMENT_METHODS.map((m) => (
          <TouchableOpacity
            key={m.id}
            style={[
              styles.methodCard,
              { backgroundColor: colors.card, borderColor: selectedMethod === m.id ? m.color : colors.border },
              selectedMethod === m.id && { borderWidth: 2 },
            ]}
            onPress={() => setSelectedMethod(m.id)}
            activeOpacity={0.8}
          >
            <View style={[styles.methodDot, { backgroundColor: m.color + "20" }]}>
              <Feather name={m.icon as any} size={20} color={m.color} />
            </View>
            <Text style={[styles.methodName, { color: colors.foreground }]}>{m.name}</Text>
            {selectedMethod === m.id && <Feather name="check-circle" size={18} color={m.color} />}
          </TouchableOpacity>
        ))}

        {/* Phone Number */}
        <Text style={[styles.sectionLabel, { color: colors.foreground }]}>Mobile Money Number</Text>
        <TextInput
          style={[styles.phoneInput, { backgroundColor: colors.muted, borderColor: colors.border, color: colors.foreground }]}
          value={phone}
          onChangeText={setPhone}
          placeholder="0XX XXX XXXX"
          placeholderTextColor={colors.mutedForeground}
          keyboardType="phone-pad"
          maxLength={10}
        />
        <Text style={[styles.phoneHint, { color: colors.mutedForeground }]}>
          A payment prompt will be sent to this number.
        </Text>

        <TouchableOpacity
          style={[styles.payBtn, { backgroundColor: colors.ghanaGreen }]}
          onPress={handlePay}
          activeOpacity={0.85}
        >
          <Feather name="lock" size={16} color="#fff" />
          <Text style={styles.payBtnText}>Pay GHS {finalPrice} Securely</Text>
        </TouchableOpacity>
        <Text style={[styles.secureNote, { color: colors.mutedForeground }]}>
          🔒 Payments are encrypted and processed securely
        </Text>
      </ScrollView>
    );
  }

  return (
    <ScrollView
      style={[styles.scroll, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.container,
        { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 20), paddingBottom: insets.bottom + 40 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <TouchableOpacity style={styles.back} onPress={() => router.back()}>
        <Feather name="arrow-left" size={22} color={colors.foreground} />
      </TouchableOpacity>

      <View style={[styles.headerCard, { backgroundColor: colors.ghanaGreen }]}>
        <Feather name="star" size={28} color="#FCD116" />
        <View>
          <Text style={styles.headerTitle}>Go Premium</Text>
          <Text style={styles.headerSub}>Unlock your full potential for BECE</Text>
        </View>
      </View>

      {isPremium && subscription && (
        <View style={[styles.activeCard, { backgroundColor: colors.ghanaGreen + "15", borderColor: colors.ghanaGreen + "40" }]}>
          <Feather name="check-circle" size={18} color={colors.ghanaGreen} />
          <View style={{ flex: 1 }}>
            <Text style={[styles.activeTitle, { color: colors.ghanaGreen }]}>Premium Active</Text>
            <Text style={[styles.activeSub, { color: colors.mutedForeground }]}>
              Expires: {subscription.expiresAt ? new Date(subscription.expiresAt).toLocaleDateString() : "Never"}
            </Text>
          </View>
          <TouchableOpacity onPress={() => router.push("/subscription/history")}>
            <Text style={[styles.historyBtn, { color: colors.ghanaGreen }]}>History</Text>
          </TouchableOpacity>
        </View>
      )}

      {SUBSCRIPTION_PLANS.filter((p) => p.id !== "free").map((p) => (
        <TouchableOpacity
          key={p.id}
          style={[
            styles.planCard,
            { backgroundColor: colors.card, borderColor: selectedPlan === p.id ? colors.ghanaGreen : colors.border },
            selectedPlan === p.id && { borderWidth: 2 },
          ]}
          onPress={() => setSelectedPlan(p.id)}
          activeOpacity={0.85}
        >
          {p.popular && (
            <View style={[styles.popularBadge, { backgroundColor: colors.ghanaGold }]}>
              <Text style={styles.popularBadgeText}>MOST POPULAR</Text>
            </View>
          )}
          {p.savings && (
            <View style={[styles.savingsBadge, { backgroundColor: colors.ghanaGreen }]}>
              <Text style={styles.savingsBadgeText}>{p.savings}</Text>
            </View>
          )}
          <View style={styles.planHeader}>
            <Text style={[styles.planName, { color: colors.foreground }]}>{p.name}</Text>
            <View style={styles.planPriceRow}>
              <Text style={[styles.planPrice, { color: colors.ghanaGreen }]}>GHS {p.price}</Text>
              <Text style={[styles.planInterval, { color: colors.mutedForeground }]}>/{p.interval}</Text>
            </View>
          </View>
          <View style={styles.planFeatures}>
            {p.features.map((f) => (
              <View key={f} style={styles.featureRow}>
                <Feather name="check" size={13} color={colors.ghanaGreen} />
                <Text style={[styles.featureText, { color: colors.mutedForeground }]}>{f}</Text>
              </View>
            ))}
          </View>
          {selectedPlan === p.id && (
            <View style={[styles.selectedCheck, { backgroundColor: colors.ghanaGreen }]}>
              <Feather name="check" size={14} color="#fff" />
            </View>
          )}
        </TouchableOpacity>
      ))}

      {!subscription?.trialUsed && (
        <TouchableOpacity
          style={[styles.trialBtn, { borderColor: colors.ghanaGold, backgroundColor: colors.ghanaGold + "15" }]}
          onPress={handleFreeTrial}
          activeOpacity={0.85}
        >
          <Feather name="gift" size={18} color={colors.ghanaGold} />
          <Text style={[styles.trialBtnText, { color: colors.ghanaGold }]}>
            Start 7-Day Free Trial
          </Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity
        style={[styles.continueBtn, { backgroundColor: colors.ghanaGreen }]}
        onPress={() => setStep("payment")}
        activeOpacity={0.85}
      >
        <Text style={styles.continueBtnText}>Continue to Payment</Text>
        <Feather name="arrow-right" size={18} color="#fff" />
      </TouchableOpacity>

      <Text style={[styles.disclaimer, { color: colors.mutedForeground }]}>
        Cancel anytime. No hidden fees. Payments processed via MTN MoMo, Telecel Cash, or AirtelTigo Money.
      </Text>

      <TouchableOpacity
        style={styles.historyLink}
        onPress={() => router.push("/subscription/history")}
      >
        <Text style={[styles.historyLinkText, { color: colors.mutedForeground }]}>View Payment History</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 20 },
  back: { marginBottom: 16 },
  headerCard: { flexDirection: "row", alignItems: "center", gap: 14, padding: 20, borderRadius: 16, marginBottom: 20 },
  headerTitle: { fontSize: 20, fontFamily: "Inter_700Bold", color: "#fff" },
  headerSub: { fontSize: 12, fontFamily: "Inter_400Regular", color: "rgba(255,255,255,0.8)", marginTop: 2 },
  activeCard: { flexDirection: "row", alignItems: "center", gap: 10, padding: 14, borderRadius: 12, borderWidth: 1, marginBottom: 16 },
  activeTitle: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  activeSub: { fontSize: 12, fontFamily: "Inter_400Regular" },
  historyBtn: { fontSize: 13, fontFamily: "Inter_500Medium" },
  planCard: { borderRadius: 16, borderWidth: 1, padding: 16, marginBottom: 12, position: "relative" },
  popularBadge: { position: "absolute", top: -1, right: 16, paddingHorizontal: 10, paddingVertical: 4, borderBottomLeftRadius: 8, borderBottomRightRadius: 8 },
  popularBadgeText: { fontSize: 10, fontFamily: "Inter_700Bold", color: "#000" },
  savingsBadge: { position: "absolute", top: -1, left: 16, paddingHorizontal: 10, paddingVertical: 4, borderBottomLeftRadius: 8, borderBottomRightRadius: 8 },
  savingsBadgeText: { fontSize: 10, fontFamily: "Inter_700Bold", color: "#fff" },
  planHeader: { marginBottom: 12, marginTop: 8 },
  planName: { fontSize: 16, fontFamily: "Inter_600SemiBold", marginBottom: 4 },
  planPriceRow: { flexDirection: "row", alignItems: "baseline", gap: 2 },
  planPrice: { fontSize: 28, fontFamily: "Inter_700Bold" },
  planInterval: { fontSize: 13, fontFamily: "Inter_400Regular" },
  planFeatures: { gap: 6 },
  featureRow: { flexDirection: "row", alignItems: "flex-start", gap: 8 },
  featureText: { fontSize: 13, fontFamily: "Inter_400Regular", flex: 1 },
  selectedCheck: { position: "absolute", top: 12, right: 12, width: 24, height: 24, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  trialBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, height: 52, borderRadius: 14, borderWidth: 1.5, marginBottom: 10 },
  trialBtnText: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  continueBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, height: 54, borderRadius: 14, marginBottom: 12 },
  continueBtnText: { fontSize: 16, fontFamily: "Inter_600SemiBold", color: "#fff" },
  disclaimer: { fontSize: 12, fontFamily: "Inter_400Regular", textAlign: "center", marginBottom: 8 },
  historyLink: { alignItems: "center", paddingVertical: 10 },
  historyLinkText: { fontSize: 13, fontFamily: "Inter_400Regular" },
  pageTitle: { fontSize: 20, fontFamily: "Inter_700Bold", marginBottom: 16 },
  summaryCard: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14, borderRadius: 12, borderWidth: 1, marginBottom: 16 },
  summaryPlan: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  summaryPrice: { fontSize: 16, fontFamily: "Inter_700Bold" },
  originalPrice: { fontSize: 12 },
  promoRow: { flexDirection: "row", gap: 8, marginBottom: 4 },
  promoInput: { flex: 1, height: 44, borderRadius: 10, borderWidth: 1, paddingHorizontal: 12, fontSize: 14, fontFamily: "Inter_400Regular" },
  promoBtn: { height: 44, paddingHorizontal: 16, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  promoBtnText: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: "#000" },
  promoApplied: { flexDirection: "row", alignItems: "center", gap: 8, padding: 10, borderRadius: 10, borderWidth: 1, marginBottom: 4 },
  promoAppliedText: { fontSize: 13, fontFamily: "Inter_500Medium", flex: 1 },
  promoError: { fontSize: 12, fontFamily: "Inter_400Regular", marginBottom: 12 },
  sectionLabel: { fontSize: 14, fontFamily: "Inter_600SemiBold", marginBottom: 8, marginTop: 8 },
  methodCard: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14, borderRadius: 12, borderWidth: 1, marginBottom: 8 },
  methodDot: { width: 42, height: 42, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  methodName: { flex: 1, fontSize: 14, fontFamily: "Inter_500Medium" },
  phoneInput: { height: 50, borderRadius: 12, borderWidth: 1, paddingHorizontal: 16, fontSize: 16, fontFamily: "Inter_400Regular", marginBottom: 6 },
  phoneHint: { fontSize: 12, fontFamily: "Inter_400Regular", marginBottom: 20 },
  payBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, height: 54, borderRadius: 14, marginBottom: 10 },
  payBtnText: { fontSize: 16, fontFamily: "Inter_600SemiBold", color: "#fff" },
  secureNote: { fontSize: 12, fontFamily: "Inter_400Regular", textAlign: "center", marginBottom: 20 },
  successContainer: { flex: 1, alignItems: "center", paddingHorizontal: 32, gap: 16 },
  successIcon: { width: 110, height: 110, borderRadius: 55, alignItems: "center", justifyContent: "center", marginBottom: 8 },
  successTitle: { fontSize: 24, fontFamily: "Inter_700Bold", textAlign: "center" },
  successSub: { fontSize: 14, fontFamily: "Inter_400Regular", textAlign: "center", lineHeight: 22 },
  doneBtn: { width: "100%", height: 54, borderRadius: 14, alignItems: "center", justifyContent: "center", marginTop: 16 },
  doneBtnText: { fontSize: 16, fontFamily: "Inter_600SemiBold", color: "#fff" },
});
