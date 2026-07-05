import AsyncStorage from "@react-native-async-storage/async-storage";

export type PlanId = "free" | "monthly" | "yearly";
export type PaymentMethod = "mtn_momo" | "telecel_cash" | "airteltigo" | "promo";
export type PaymentStatus = "pending" | "success" | "failed" | "cancelled";

export interface SubscriptionPlan {
  id: PlanId;
  name: string;
  price: number;
  currency: string;
  interval: string;
  features: string[];
  popular?: boolean;
  savings?: string;
}

export interface PaymentRecord {
  id: string;
  planId: PlanId;
  planName: string;
  amount: number;
  currency: string;
  method: PaymentMethod;
  methodName: string;
  status: PaymentStatus;
  reference: string;
  date: string;
  expiresAt?: string;
  promoCode?: string;
}

export interface Subscription {
  planId: PlanId;
  expiresAt: string | null;
  isActive: boolean;
  startedAt: string;
  autoRenew: boolean;
  trialUsed: boolean;
  trialEndsAt?: string;
}

const STORAGE_KEY_SUB = "@bece_subscription";
const STORAGE_KEY_PAYMENTS = "@bece_payment_history";
const STORAGE_KEY_PROMO = "@bece_promo_used";

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: "free",
    name: "Free",
    price: 0,
    currency: "GHS",
    interval: "forever",
    features: [
      "50 MCQ questions per subject",
      "Basic quiz modes",
      "Daily challenge",
      "Leaderboard access",
      "Basic analytics",
    ],
  },
  {
    id: "monthly",
    name: "Premium Monthly",
    price: 15,
    currency: "GHS",
    interval: "month",
    popular: true,
    features: [
      "All 200+ MCQ questions",
      "Full Section B question bank",
      "All study notes (premium topics)",
      "Full mock exam suite",
      "AI Tutor & explanations",
      "Personalized study plan",
      "Weekly & monthly reports",
      "Downloadable PDF reports",
      "No ads",
      "Priority support",
    ],
  },
  {
    id: "yearly",
    name: "Premium Yearly",
    price: 120,
    currency: "GHS",
    interval: "year",
    savings: "Save GHS 60",
    features: [
      "Everything in Monthly",
      "2 months free",
      "Offline access to all content",
      "Past questions 2018–2023",
      "Parent/guardian progress report",
      "Exam timetable & reminders",
      "Certificate of completion",
    ],
  },
];

export const PAYMENT_METHODS: { id: PaymentMethod; name: string; icon: string; color: string }[] = [
  { id: "mtn_momo", name: "MTN Mobile Money", icon: "smartphone", color: "#FFC107" },
  { id: "telecel_cash", name: "Telecel Cash", icon: "credit-card", color: "#E53935" },
  { id: "airteltigo", name: "AirtelTigo Money", icon: "credit-card", color: "#E65100" },
];

const VALID_PROMO_CODES: Record<string, { discount: number; type: "percent" | "fixed"; description: string }> = {
  "BECE2025": { discount: 50, type: "percent", description: "50% off your first month" },
  "STUDENT10": { discount: 10, type: "percent", description: "10% student discount" },
  "FREETRIAL": { discount: 100, type: "percent", description: "7-day free trial" },
  "GHANA30": { discount: 30, type: "percent", description: "30% Ghana Independence discount" },
};

function generateReference(): string {
  return "BCG-" + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 6).toUpperCase();
}

function addDays(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString();
}

export const SubscriptionService = {
  async getSubscription(): Promise<Subscription> {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY_SUB);
      if (stored) {
        const sub: Subscription = JSON.parse(stored);
        if (sub.expiresAt && new Date(sub.expiresAt) < new Date()) {
          sub.isActive = sub.planId !== "free" ? false : true;
          sub.planId = "free";
          await AsyncStorage.setItem(STORAGE_KEY_SUB, JSON.stringify(sub));
        }
        return sub;
      }
    } catch {}
    return {
      planId: "free",
      expiresAt: null,
      isActive: true,
      startedAt: new Date().toISOString(),
      autoRenew: false,
      trialUsed: false,
    };
  },

  async isPremium(): Promise<boolean> {
    const sub = await SubscriptionService.getSubscription();
    return sub.planId !== "free" && sub.isActive;
  },

  async startFreeTrial(): Promise<{ success: boolean; error?: string }> {
    const sub = await SubscriptionService.getSubscription();
    if (sub.trialUsed) return { success: false, error: "Free trial already used." };
    const updated: Subscription = {
      ...sub,
      planId: "monthly",
      isActive: true,
      trialUsed: true,
      trialEndsAt: addDays(7),
      expiresAt: addDays(7),
      startedAt: new Date().toISOString(),
    };
    await AsyncStorage.setItem(STORAGE_KEY_SUB, JSON.stringify(updated));
    const rec: PaymentRecord = {
      id: Date.now().toString(),
      planId: "monthly",
      planName: "Free Trial (7 days)",
      amount: 0,
      currency: "GHS",
      method: "promo",
      methodName: "Free Trial",
      status: "success",
      reference: generateReference(),
      date: new Date().toISOString(),
      expiresAt: addDays(7),
    };
    await SubscriptionService.addPaymentRecord(rec);
    return { success: true };
  },

  validatePromoCode(code: string): { valid: boolean; discount: number; type: "percent" | "fixed"; description: string } | null {
    const promo = VALID_PROMO_CODES[code.toUpperCase().trim()];
    if (!promo) return null;
    return { valid: true, ...promo };
  },

  async processPayment(params: {
    planId: PlanId;
    method: PaymentMethod;
    phoneNumber: string;
    promoCode?: string;
  }): Promise<{ success: boolean; reference?: string; error?: string }> {
    const plan = SUBSCRIPTION_PLANS.find((p) => p.id === params.planId);
    if (!plan || plan.id === "free") return { success: false, error: "Invalid plan." };

    let finalAmount = plan.price;
    if (params.promoCode) {
      const promo = SubscriptionService.validatePromoCode(params.promoCode);
      if (promo) {
        if (promo.type === "percent") finalAmount = Math.round(plan.price * (1 - promo.discount / 100));
        else finalAmount = Math.max(0, plan.price - promo.discount);
      }
    }

    if (!/^0[0-9]{9}$/.test(params.phoneNumber)) {
      return { success: false, error: "Invalid phone number. Use format: 0XXXXXXXXX" };
    }

    await new Promise((r) => setTimeout(r, 2000));
    const success = Math.random() > 0.05;
    const reference = generateReference();

    if (success) {
      const daysToAdd = params.planId === "yearly" ? 365 : 30;
      const sub: Subscription = {
        planId: params.planId,
        expiresAt: addDays(daysToAdd),
        isActive: true,
        startedAt: new Date().toISOString(),
        autoRenew: false,
        trialUsed: true,
      };
      await AsyncStorage.setItem(STORAGE_KEY_SUB, JSON.stringify(sub));

      const methodInfo = PAYMENT_METHODS.find((m) => m.id === params.method);
      const rec: PaymentRecord = {
        id: Date.now().toString(),
        planId: params.planId,
        planName: plan.name,
        amount: finalAmount,
        currency: "GHS",
        method: params.method,
        methodName: methodInfo?.name ?? params.method,
        status: "success",
        reference,
        date: new Date().toISOString(),
        expiresAt: addDays(daysToAdd),
        promoCode: params.promoCode,
      };
      await SubscriptionService.addPaymentRecord(rec);
    }

    return success ? { success: true, reference } : { success: false, error: "Payment failed. Please try again." };
  },

  async cancelSubscription(): Promise<void> {
    const sub = await SubscriptionService.getSubscription();
    sub.autoRenew = false;
    await AsyncStorage.setItem(STORAGE_KEY_SUB, JSON.stringify(sub));
  },

  async getPaymentHistory(): Promise<PaymentRecord[]> {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY_PAYMENTS);
      return stored ? JSON.parse(stored) : [];
    } catch { return []; }
  },

  async addPaymentRecord(rec: PaymentRecord): Promise<void> {
    const history = await SubscriptionService.getPaymentHistory();
    const updated = [rec, ...history].slice(0, 50);
    await AsyncStorage.setItem(STORAGE_KEY_PAYMENTS, JSON.stringify(updated));
  },

  getPlanById(id: PlanId): SubscriptionPlan {
    return SUBSCRIPTION_PLANS.find((p) => p.id === id) ?? SUBSCRIPTION_PLANS[0];
  },
};
