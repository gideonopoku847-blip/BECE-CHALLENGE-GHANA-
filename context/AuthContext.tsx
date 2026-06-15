import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { auth, db } from "@/firebase/config";
import { doc, setDoc } from "firebase/firestore";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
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
  updateUser: (updates: Partial<User>) => Promise<void>;
  addCoins: (amount: number) => Promise<void>;
  addScore: (score: number, subject: string, correct: number, total: number) => Promise<void>;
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
  { id: "high_scorer", title: "High Scorer", description: "Reach a total score of 1000", icon: "trending-up", earned: false, requirement: 1000, type: "score" },
];

const AVATAR_COLORS = ["#006B3F", "#CE1126", "#1565C0", "#E65100", "#6A1B9A", "#00838F"];

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
  const unsubscribe = onAuthStateChanged(
    auth,
    async (firebaseUser: any) => {
      try {
        if (firebaseUser) {
          const stored = await AsyncStorage.getItem(
            STORAGE_KEYS.CURRENT_USER
          );

          if (stored) {
            setUser(JSON.parse(stored));
          }
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    }
  );

  return unsubscribe;
}, []);
  const loadStoredUser = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEYS.CURRENT_USER);
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch (e) {
      // ignore
    } finally {
      setIsLoading(false);
    }
  };

  const saveUser = async (u: User) => {
  await AsyncStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(u));
  setUser(u);

  if (!u.isGuest) {
    const dbStr = await AsyncStorage.getItem(STORAGE_KEYS.USERS_DB);

    const dbLocal: Record<string, { password: string; user: User }> =
      dbStr ? JSON.parse(dbStr) : {};

    if (dbLocal[u.email]) {
      dbLocal[u.email].user = u;

      await AsyncStorage.setItem(
        STORAGE_KEYS.USERS_DB,
        JSON.stringify(dbLocal)
      );
    }

    await setDoc(
      doc(db, "users", u.id),
      {
        id: u.id,
        name: u.name,
        email: u.email,
        totalScore: u.totalScore,
        coins: u.coins,
        streak: u.streak,
        accuracy: u.accuracy,
        level: u.level,
        xp: u.xp,
        avatarColor: u.avatarColor,
        updatedAt: Date.now(),
      },
      { merge: true }
    );
  }
};
  const login = useCallback(async (email: string, password: string) => {
  try {
    await signInWithEmailAndPassword(auth, email.trim(), password);

    return { success: true };
  } catch (error: any) {
    return {
      success: false,
      error: error?.message || "Login failed.",
    };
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
      avatarColor:
        AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)],
      dailyChallengeCompletedDates: [],
    };

    await saveUser(newUser);

    return { success: true };
  } catch (error: any) {
    return {
      success: false,
      error: error?.message || "Registration failed.",
    };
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
  const updateUser = useCallback(async (updates: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    await saveUser(updated);
  }, [user]);

  const addCoins = useCallback(async (amount: number) => {
    if (!user) return;
    const newCoins = user.coins + amount;
    const newXp = user.xp + Math.floor(amount / 2);
    const newLevel = Math.floor(newXp / 500) + 1;

    const updatedAchievements = user.achievements.map((a) => {
      if (!a.earned && a.type === "coins" && newCoins >= a.requirement) {
        return { ...a, earned: true, earnedAt: new Date().toISOString() };
      }
      return a;
    });

    const updated = { ...user, coins: newCoins, xp: newXp, level: newLevel, achievements: updatedAchievements };
    await saveUser(updated);
  }, [user]);

  const addScore = useCallback(async (score: number, subject: string, correct: number, total: number) => {
    if (!user) return;
    const newTotalScore = user.totalScore + score;
    const sessionAccuracy = total > 0 ? (correct / total) * 100 : 0;

    const existingStat = user.subjectStats.find((s) => s.subject === subject);
    let newSubjectStats: SubjectStat[];
    if (existingStat) {
      newSubjectStats = user.subjectStats.map((s) =>
        s.subject === subject
          ? { ...s, totalAnswered: s.totalAnswered + total, correct: s.correct + correct, coins: s.coins + score }
          : s
      );
    } else {
      newSubjectStats = [...user.subjectStats, { subject, totalAnswered: total, correct, coins: score }];
    }

    const totalAnswered = newSubjectStats.reduce((acc, s) => acc + s.totalAnswered, 0);
    const totalCorrect = newSubjectStats.reduce((acc, s) => acc + s.correct, 0);
    const newAccuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

    const updatedAchievements = user.achievements.map((a) => {
      if (!a.earned) {
        if (a.type === "score" && newTotalScore >= a.requirement) return { ...a, earned: true, earnedAt: new Date().toISOString() };
        if (a.type === "accuracy" && sessionAccuracy >= a.requirement) return { ...a, earned: true, earnedAt: new Date().toISOString() };
      }
      return a;
    });

    const updated = { ...user, totalScore: newTotalScore, accuracy: newAccuracy, subjectStats: newSubjectStats, achievements: updatedAchievements };
    await saveUser(updated);
  }, [user]);

  const markDailyChallengeComplete = useCallback(async (date: string) => {
    if (!user) return;
    if (user.dailyChallengeCompletedDates.includes(date)) return;
    const updated = {
      ...user,
      dailyChallengeCompletedDates: [...user.dailyChallengeCompletedDates, date],
    };
    await saveUser(updated);
  }, [user]);

  const checkAndUpdateStreak = useCallback(async () => {
    if (!user) return;
    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    const last = user.lastPlayedDate;

    let newStreak = user.streak;
    if (last === today) return;
    if (last === yesterday) {
      newStreak = user.streak + 1;
    } else if (last !== today) {
      newStreak = 1;
    }

    const updatedAchievements = user.achievements.map((a) => {
      if (!a.earned && a.type === "streak" && newStreak >= a.requirement) {
        return { ...a, earned: true, earnedAt: new Date().toISOString() };
      }
      return a;
    });

    const updated = { ...user, streak: newStreak, lastPlayedDate: today, achievements: updatedAchievements };
    await saveUser(updated);
  }, [user]);

  return (
    <AuthContext.Provider value={{
      user, isLoading, login, register, loginAsGuest, logout,
      updateUser, addCoins, addScore, markDailyChallengeComplete, checkAndUpdateStreak,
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
