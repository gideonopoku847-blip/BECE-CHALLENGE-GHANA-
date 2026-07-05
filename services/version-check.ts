import AsyncStorage from "@react-native-async-storage/async-storage";

const CURRENT_VERSION = "2.0.0";
const CACHE_KEY = "@bece_version_check";
const CHECK_INTERVAL_MS = 24 * 60 * 60 * 1000;

export interface VersionInfo {
  currentVersion: string;
  latestVersion: string;
  updateAvailable: boolean;
  updateUrl: string;
  releaseNotes: string;
  forceUpdate: boolean;
}

export const VersionCheckService = {
  getCurrentVersion(): string {
    return CURRENT_VERSION;
  },

  async checkForUpdates(): Promise<VersionInfo> {
    try {
      const cached = await AsyncStorage.getItem(CACHE_KEY);
      if (cached) {
        const { timestamp, data } = JSON.parse(cached);
        if (Date.now() - timestamp < CHECK_INTERVAL_MS) {
          return data;
        }
      }
    } catch {}

    const info: VersionInfo = {
      currentVersion: CURRENT_VERSION,
      latestVersion: CURRENT_VERSION,
      updateAvailable: false,
      updateUrl: "https://play.google.com/store/apps/details?id=com.bece.challenge.ghana",
      releaseNotes: "AI Tutor, Premium subscriptions, weekly/monthly reports, personalised study plans",
      forceUpdate: false,
    };

    await AsyncStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), data: info }));
    return info;
  },

  parseVersion(v: string): number[] {
    return v.split(".").map(Number);
  },

  isNewer(a: string, b: string): boolean {
    const pa = VersionCheckService.parseVersion(a);
    const pb = VersionCheckService.parseVersion(b);
    for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
      const diff = (pb[i] ?? 0) - (pa[i] ?? 0);
      if (diff !== 0) return diff > 0;
    }
    return false;
  },
};
