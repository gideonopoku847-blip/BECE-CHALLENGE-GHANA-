import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { SubscriptionService, Subscription, PaymentRecord, PlanId, PaymentMethod } from "@/services/subscription-service";

interface SubscriptionContextType {
  subscription: Subscription | null;
  isPremium: boolean;
  paymentHistory: PaymentRecord[];
  isLoading: boolean;
  refreshSubscription: () => Promise<void>;
  startFreeTrial: () => Promise<{ success: boolean; error?: string }>;
  processPayment: (params: { planId: PlanId; method: PaymentMethod; phoneNumber: string; promoCode?: string }) => Promise<{ success: boolean; reference?: string; error?: string }>;
  cancelSubscription: () => Promise<void>;
}

const SubscriptionContext = createContext<SubscriptionContextType | null>(null);

export function SubscriptionProvider({ children }: { children: React.ReactNode }) {
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [paymentHistory, setPaymentHistory] = useState<PaymentRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const refreshSubscription = useCallback(async () => {
    const [sub, history] = await Promise.all([
      SubscriptionService.getSubscription(),
      SubscriptionService.getPaymentHistory(),
    ]);
    setSubscription(sub);
    setPaymentHistory(history);
  }, []);

  useEffect(() => {
    refreshSubscription().finally(() => setIsLoading(false));
  }, []);

  const startFreeTrial = useCallback(async () => {
    const result = await SubscriptionService.startFreeTrial();
    if (result.success) await refreshSubscription();
    return result;
  }, [refreshSubscription]);

  const processPayment = useCallback(async (params: { planId: PlanId; method: PaymentMethod; phoneNumber: string; promoCode?: string }) => {
    const result = await SubscriptionService.processPayment(params);
    if (result.success) await refreshSubscription();
    return result;
  }, [refreshSubscription]);

  const cancelSubscription = useCallback(async () => {
    await SubscriptionService.cancelSubscription();
    await refreshSubscription();
  }, [refreshSubscription]);

  const isPremium = subscription?.planId !== "free" && (subscription?.isActive ?? false);

  return (
    <SubscriptionContext.Provider value={{
      subscription,
      isPremium,
      paymentHistory,
      isLoading,
      refreshSubscription,
      startFreeTrial,
      processPayment,
      cancelSubscription,
    }}>
      {children}
    </SubscriptionContext.Provider>
  );
}

export function useSubscription() {
  const ctx = useContext(SubscriptionContext);
  if (!ctx) throw new Error("useSubscription must be used within SubscriptionProvider");
  return ctx;
}
