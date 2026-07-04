import AsyncStorage from "@react-native-async-storage/async-storage";

const CACHE_PREFIX = "@bece_cache_";
const DEFAULT_TTL_MS = 24 * 60 * 60 * 1000;

interface CacheEntry<T> {
  data: T;
  expiresAt: number;
  cachedAt: number;
}

export const offlineCache = {
  async set<T>(key: string, data: T, ttlMs: number = DEFAULT_TTL_MS): Promise<void> {
    try {
      const entry: CacheEntry<T> = {
        data,
        expiresAt: Date.now() + ttlMs,
        cachedAt: Date.now(),
      };
      await AsyncStorage.setItem(CACHE_PREFIX + key, JSON.stringify(entry));
    } catch (e) {
      console.warn(`[Cache] Failed to set ${key}:`, e);
    }
  },

  async get<T>(key: string): Promise<T | null> {
    try {
      const raw = await AsyncStorage.getItem(CACHE_PREFIX + key);
      if (!raw) return null;
      const entry: CacheEntry<T> = JSON.parse(raw);
      if (Date.now() > entry.expiresAt) {
        await AsyncStorage.removeItem(CACHE_PREFIX + key);
        return null;
      }
      return entry.data;
    } catch (e) {
      console.warn(`[Cache] Failed to get ${key}:`, e);
      return null;
    }
  },

  async getWithMeta<T>(key: string): Promise<{ data: T; cachedAt: number } | null> {
    try {
      const raw = await AsyncStorage.getItem(CACHE_PREFIX + key);
      if (!raw) return null;
      const entry: CacheEntry<T> = JSON.parse(raw);
      if (Date.now() > entry.expiresAt) {
        await AsyncStorage.removeItem(CACHE_PREFIX + key);
        return null;
      }
      return { data: entry.data, cachedAt: entry.cachedAt };
    } catch {
      return null;
    }
  },

  async remove(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(CACHE_PREFIX + key);
    } catch (e) {
      console.warn(`[Cache] Failed to remove ${key}:`, e);
    }
  },

  async clear(): Promise<void> {
    try {
      const allKeys = await AsyncStorage.getAllKeys();
      const cacheKeys = allKeys.filter((k) => k.startsWith(CACHE_PREFIX));
      if (cacheKeys.length > 0) {
        await AsyncStorage.multiRemove(cacheKeys);
      }
    } catch (e) {
      console.warn("[Cache] Failed to clear:", e);
    }
  },

  async has(key: string): Promise<boolean> {
    try {
      const raw = await AsyncStorage.getItem(CACHE_PREFIX + key);
      if (!raw) return false;
      const entry: CacheEntry<unknown> = JSON.parse(raw);
      if (Date.now() > entry.expiresAt) {
        await AsyncStorage.removeItem(CACHE_PREFIX + key);
        return false;
      }
      return true;
    } catch {
      return false;
    }
  },

  async getCacheSize(): Promise<number> {
    try {
      const allKeys = await AsyncStorage.getAllKeys();
      const cacheKeys = allKeys.filter((k) => k.startsWith(CACHE_PREFIX));
      return cacheKeys.length;
    } catch {
      return 0;
    }
  },

  async getOrFetch<T>(
    key: string,
    fetcher: () => Promise<T>,
    ttlMs: number = DEFAULT_TTL_MS
  ): Promise<T> {
    const cached = await offlineCache.get<T>(key);
    if (cached !== null) return cached;
    const fresh = await fetcher();
    await offlineCache.set(key, fresh, ttlMs);
    return fresh;
  },
};

export const CACHE_KEYS = {
  LEADERBOARD: "leaderboard",
  USER_NOTES: (userId: string) => `user_notes_${userId}`,
  SECTION_B_SUBMISSIONS: (userId: string) => `sb_submissions_${userId}`,
  MOCK_EXAM_RESULTS: (userId: string) => `mock_results_${userId}`,
  DAILY_CHALLENGE_POOL: "daily_challenge_pool",
};
