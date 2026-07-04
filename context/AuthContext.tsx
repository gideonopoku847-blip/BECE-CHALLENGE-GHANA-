import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { auth, db } from "@/firebase/config";
import { doc, getDoc, setDoc } from "firebase/firestore";
import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User as FirebaseUser,
} from "firebase/auth";

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  earned: boolean;
  earnedAt?: string;
  requirement: number;
  type: "score" | "coins" | "streak" | "accuracy";
}

export interface SubjectStat {
  subject: string;
  totalAnswered: number;
  correct: number;
  coins: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  isGuest: boolean;
  isAdmin?: boolean;
  totalScore: number;
  coins: number;
  streak: number;
  lastPlayedDate?: string;
  accuracy: number;
  level: number;
  xp: number;
  subjectStats: SubjectStat[];
  achievements: Achievement[];
  joinedAt: string;
  avatarColor: string;
  dailyChallengeCompletedDates: string[];
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  loginAsGuest: () => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ success: boolean; error?: string }>;
  updateUser: (updates: Partial<User>) => Promise<void>;
  addCoins: (amount: number) => Promise<void>;
  addScore: (score: number, subject: string, correct: number, total: number) => Promise<void>;
  updateStatsAfterQuiz: (params: {
    coins: number;
    score: number;
    subject: string;
    correct: number;
    total: number;
    isDailyChallenge: boolean;
    accuracy: number;
  }) => Promise<void>;
  markDailyChallengeComplete: (date: string) => Promise<void>;
  checkAndUpdateStreak: () => Promise<void>;
}

const STORAGE_KEYS = {
  CURRENT_USER: "@bece_current_user",
  USERS_DB: "@bece_users_db",
};

const ACHIEVEMENTS_TEMPLATE: Achievement[] = [
  { id: "bronze_scholar", title: "Bronze Scholar", description: "Earn 500 coins", icon: "award", earned: false, requirement: 500, type: "coins" },
  { id: "silver_scholar", title: "Silver Scholar", description: "Earn 2000 coins", icon: "award", earned: false, requirement: 2000, type: "coins" },
  { id: "gold_scholar", title: "Gold Scholar", description: "Earn 5000 coins", icon: "award", earned: false, requirement: 5000, type: "coins" },
  { id: "bece_champion", title: "BECE Champion", description: "Earn 15000 coins", icon: "star", earned: false, requirement: 15000, type: "coins" },
  { id: "first_perfect", title: "Perfect Score", description: "Get 100% accuracy in a quiz", icon: "target", earned: false, requirement: 100, type: "accuracy" },
  { id: "streak_3", title: "On Fire", description: "Maintain a 3-day streak", icon: "zap", earned: false, requirement: 3, type: "streak" },
  { id: "streak_7", title: "Week Warrior", description: "Maintain a 7-day streak", icon: "zap", earned: false, requirement: 7, type: "streak" },
  { id: "streak_14", title: "Fortnight Fighter", description: "Maintain a 14-day streak", icon: "zap", earned: false, requirement: 14, type: "streak" },
  { id: "streak_30", title: "Month Master", description: "Maintain a 30-day streak", icon: "zap", earned: false, requirement: 30, type: "streak" },
  { id: "high_scorer", title: "High Scorer", description: "Reach a total score of 1000", icon: "trending-up", earned: false, requirement: 1000, type: "score" },
  { id: "elite_scorer", title: "Elite Scholar", description: "Reach a total score of 5000", icon: "trending-up", earned: false, requirement: 5000, type: "score" },
];

const AVATAR_COLORS = ["#006B3F", "#CE1126", "#1565C0", "#E65100", "#6A1B9A", "#00838F"];

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const userRef = useRef<User | null>(null);

  useEffect(() => {
    userRef.current = user;
  }, [user]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      async (firebaseUser: FirebaseUser | null) => {
        try {
          if (firebaseUser) {
            const stored = await AsyncStorage.getItem(STORAGE_KEYS.CURRENT_USER);
            if (stored) {
              const parsed: User = JSON.parse(stored);
              if (parsed.id === firebaseUser.uid) {
                setUser(parsed);
              } else {
                await loadUserFromFirestore(firebaseUser);
              }
            } else {
              await loadUserFromFirestore(firebaseUser);
            }
          } else {
            const stored = await AsyncStorage.getItem(STORAGE_KEYS.CURRENT_USER);
            if (stored) {
              const parsed: User = JSON.parse(stored);
              if (parsed.isGuest) {
                setUser(parsed);
              } else {
                setUser(null);
              }
            } else {
              setUser(null);
            }
          }
        } catch (error) {
          console.error("Auth state change error:", error);
          setUser(null);
        } finally {
          setIsLoading(false);
        }
      }
    );
    return unsubscribe;
  }, []);

  const loadUserFromFirestore = async (firebaseUser: FirebaseUser) => {
    try {
      const snap = await getDoc(doc(db, "users", firebaseUser.uid));
      if (snap.exists()) {
        const data = snap.data();
        const u: User = {
          id: firebaseUser.uid,
          name: data.name ?? firebaseUser.displayName ?? "Student",
          email: data.email ?? firebaseUser.email ?? "",
          isGuest: false,
          isAdmin: (data.email ?? firebaseUser.email ?? "") === "admin@bece.gh",
          totalScore: data.totalScore ?? 0,
          coins: data.coins ?? 0,
          streak: data.streak ?? 0,
          lastPlayedDate: data.lastPlayedDate,
          accuracy: data.accuracy ?? 0,
          level: data.level ?? 1,
          xp: data.xp ?? 0,
          subjectStats: data.subjectStats ?? [],
          achievements: data.achievements ?? ACHIEVEMENTS_TEMPLATE,
          joinedAt: data.joinedAt ?? new Date().toISOString(),
          avatarColor: data.avatarColor ?? AVATAR_COLORS[0],
          dailyChallengeCompletedDates: data.dailyChallengeCompletedDates ?? [],
        };
        await AsyncStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(u));
        setUser(u);
      } else {
        const u: User = {
          id: firebaseUser.uid,
          name: firebaseUser.displayName ?? "Student",
          email: firebaseUser.email ?? "",
          isGuest: false,
          isAdmin: (firebaseUser.email ?? "") === "admin@bece.gh",
          totalScore: 0,
          coins: 0,
          streak: 0,
          accuracy: 0,
          level: 1,
          xp: 0,
          subjectStats: [],
          achievements: ACHIEVEMENTS_TEMPLATE,
          joinedAt: new Date().toISOString(),
          avatarColor: AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)],
          dailyChallengeCompletedDates: [],
        };
        await saveUser(u);
      }
    } catch (e) {
      console.error("Error loading user from Firestore:", e);
    }
  };

  const saveUser = async (u: User) => {
    await AsyncStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(u));
    setUser(u);
    userRef.current = u;

    if (!u.isGuest) {
      try {
        await setDoc(
          doc(db, "users", u.id),
          {
            id: u.id,
            name: u.name,
            email: u.email,
            totalScore: u.totalScore,
            coins: u.coins,
            streak: u.streak,
            lastPlayedDate: u.lastPlayedDate ?? null,
            accuracy: u.accuracy,
            level: u.level,
            xp: u.xp,
            avatarColor: u.avatarColor,
            subjectStats: u.subjectStats,
            achievements: u.achievements,
            dailyChallengeCompletedDates: u.dailyChallengeCompletedDates,
            updatedAt: Date.now(),
          },
          { merge: true }
        );
      } catch (e) {
        console.error("Firestore save error:", e);
      }
    }
  };

  const login = useCallback(async (email: string, password: string) => {
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      return { success: true };
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : "Login failed.";
      return { success: false, error: msg };
    }
  }, []);

  const register = useCallback(async (name: string, email: string, password: string) => {
    try {
      const credential = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      const newUser: User = {
        id: credential.user.uid,
        name,
        email: email.toLowerCase(),
        isGuest: false,
        isAdmin: email.toLowerCase() === "admin@bece.gh",
        totalScore: 0,
        coins: 0,
        streak: 0,
        accuracy: 0,
        level: 1,
        xp: 0,
        subjectStats: [],
        achievements: ACHIEVEMENTS_TEMPLATE,
        joinedAt: new Date().toISOString(),
        avatarColor: AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)],
        dailyChallengeCompletedDates: [],
      };

      await saveUser(newUser);
      return { success: true };
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : "Registration failed.";
      return { success: false, error: msg };
    }
  }, []);

  const loginAsGuest = useCallback(async () => {
    const guestUser: User = {
      id: "guest_" + Date.now().toString(),
      name: "Guest Player",
      email: "",
      isGuest: true,
      totalScore: 0,
      coins: 0,
      streak: 0,
      accuracy: 0,
      level: 1,
      xp: 0,
      subjectStats: [],
      achievements: ACHIEVEMENTS_TEMPLATE,
      joinedAt: new Date().toISOString(),
      avatarColor: AVATAR_COLORS[0],
      dailyChallengeCompletedDates: [],
    };
    await AsyncStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(guestUser));
    setUser(guestUser);
  }, []);

  const logout = useCallback(async () => {
    try {
      await signOut(auth);
      await AsyncStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
      setUser(null);
    } catch (error) {
      console.error("Logout error:", error);
    }
  }, []);

  const resetPassword = useCallback(async (email: string) => {
    try {
      await sendPasswordResetEmail(auth, email.trim());
      return { success: true };
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : "Failed to send reset email.";
      return { success: false, error: msg };
    }
  }, []);

  const updateUser = useCallback(async (updates: Partial<User>) => {
    const current = userRef.current;
    if (!current) return;
    const updated = { ...current, ...updates };
    await saveUser(updated);
  }, []);

  const addCoins = useCallback(async (amount: number) => {
    const current = userRef.current;
    if (!current) return;
    const newCoins = current.coins + amount;
    const newXp = current.xp + Math.floor(amount / 2);
    const newLevel = Math.floor(newXp / 500) + 1;

    const updatedAchievements = current.achievements.map((a) => {
      if (!a.earned && a.type === "coins" && newCoins >= a.requirement) {
        return { ...a, earned: true, earnedAt: new Date().toISOString() };
      }
      return a;
    });

    const updated = { ...current, coins: newCoins, xp: newXp, level: newLevel, achievements: updatedAchievements };
    await saveUser(updated);
  }, []);

  const addScore = useCallback(async (score: number, subject: string, correct: number, total: number) => {
    const current = userRef.current;
    if (!current) return;
    const newTotalScore = current.totalScore + score;
    const sessionAccuracy = total > 0 ? (correct / total) * 100 : 0;

    const existingStat = current.subjectStats.find((s) => s.subject === subject);
    let newSubjectStats: SubjectStat[];
    if (existingStat) {
      newSubjectStats = current.subjectStats.map((s) =>
        s.subject === subject
          ? { ...s, totalAnswered: s.totalAnswered + total, correct: s.correct + correct, coins: s.coins + score }
          : s
      );
    } else {
      newSubjectStats = [...current.subjectStats, { subject, totalAnswered: total, correct, coins: score }];
    }

    const totalAnswered = newSubjectStats.reduce((acc, s) => acc + s.totalAnswered, 0);
    const totalCorrect = newSubjectStats.reduce((acc, s) => acc + s.correct, 0);
    const newAccuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

    const updatedAchievements = current.achievements.map((a) => {
      if (!a.earned) {
        if (a.type === "score" && newTotalScore >= a.requirement) return { ...a, earned: true, earnedAt: new Date().toISOString() };
        if (a.type === "accuracy" && sessionAccuracy >= a.requirement) return { ...a, earned: true, earnedAt: new Date().toISOString() };
      }
      return a;
    });

    const updated = { ...current, totalScore: newTotalScore, accuracy: newAccuracy, subjectStats: newSubjectStats, achievements: updatedAchievements };
    await saveUser(updated);
  }, []);

  const updateStatsAfterQuiz = useCallback(async (params: {
    coins: number;
    score: number;
    subject: string;
    correct: number;
    total: number;
    isDailyChallenge: boolean;
    accuracy: number;
  }) => {
    const current = userRef.current;
    if (!current) return;

    const { coins, score, subject, correct, total, isDailyChallenge, accuracy } = params;

    const newCoins = current.coins + coins;
    const newXp = current.xp + Math.floor(coins / 2);
    const newLevel = Math.floor(newXp / 500) + 1;
    const newTotalScore = current.totalScore + score;

    const existingStat = current.subjectStats.find((s) => s.subject === subject);
    let newSubjectStats: SubjectStat[];
    if (existingStat) {
      newSubjectStats = current.subjectStats.map((s) =>
        s.subject === subject
          ? { ...s, totalAnswered: s.totalAnswered + total, correct: s.correct + correct, coins: s.coins + score }
          : s
      );
    } else {
      newSubjectStats = [...current.subjectStats, { subject, totalAnswered: total, correct, coins: score }];
    }

    const totalAnswered = newSubjectStats.reduce((acc, s) => acc + s.totalAnswered, 0);
    const totalCorrect = newSubjectStats.reduce((acc, s) => acc + s.correct, 0);
    const newAccuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    const last = current.lastPlayedDate;
    let newStreak = current.streak;
    if (last !== today) {
      newStreak = last === yesterday ? current.streak + 1 : 1;
    }

    const todayStr = new Date().toDateString();
    const dailyDates = isDailyChallenge && !current.dailyChallengeCompletedDates.includes(todayStr)
      ? [...current.dailyChallengeCompletedDates, todayStr]
      : current.dailyChallengeCompletedDates;

    const updatedAchievements = current.achievements.map((a) => {
      if (!a.earned) {
        if (a.type === "coins" && newCoins >= a.requirement) return { ...a, earned: true, earnedAt: new Date().toISOString() };
        if (a.type === "score" && newTotalScore >= a.requirement) return { ...a, earned: true, earnedAt: new Date().toISOString() };
        if (a.type === "accuracy" && accuracy >= a.requirement) return { ...a, earned: true, earnedAt: new Date().toISOString() };
        if (a.type === "streak" && newStreak >= a.requirement) return { ...a, earned: true, earnedAt: new Date().toISOString() };
      }
      return a;
    });

    const updated: User = {
      ...current,
      coins: newCoins,
      xp: newXp,
      level: newLevel,
      totalScore: newTotalScore,
      accuracy: newAccuracy,
      subjectStats: newSubjectStats,
      streak: newStreak,
      lastPlayedDate: today,
      achievements: updatedAchievements,
      dailyChallengeCompletedDates: dailyDates,
    };

    await saveUser(updated);
  }, []);

  const markDailyChallengeComplete = useCallback(async (date: string) => {
    const current = userRef.current;
    if (!current) return;
    if (current.dailyChallengeCompletedDates.includes(date)) return;
    const updated = {
      ...current,
      dailyChallengeCompletedDates: [...current.dailyChallengeCompletedDates, date],
    };
    await saveUser(updated);
  }, []);

  const checkAndUpdateStreak = useCallback(async () => {
    const current = userRef.current;
    if (!current) return;
    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    const last = current.lastPlayedDate;

    if (last === today) return;

    let newStreak = current.streak;
    if (last === yesterday) {
      newStreak = current.streak + 1;
    } else {
      newStreak = 1;
    }

    const updatedAchievements = current.achievements.map((a) => {
      if (!a.earned && a.type === "streak" && newStreak >= a.requirement) {
        return { ...a, earned: true, earnedAt: new Date().toISOString() };
      }
      return a;
    });

    const updated = { ...current, streak: newStreak, lastPlayedDate: today, achievements: updatedAchievements };
    await saveUser(updated);
  }, []);

  return (
    <AuthContext.Provider value={{
      user, isLoading, login, register, loginAsGuest, logout, resetPassword,
      updateUser, addCoins, addScore, updateStatsAfterQuiz, markDailyChallengeComplete, checkAndUpdateStreak,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
