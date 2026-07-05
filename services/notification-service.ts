import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY_REMINDERS = "@bece_reminders";

export interface ReminderSettings {
  enabled: boolean;
  hour: number;
  minute: number;
  days: number[];
  message: string;
}

export const NotificationService = {
  async getSettings(): Promise<ReminderSettings> {
    try {
      const stored = await AsyncStorage.getItem(KEY_REMINDERS);
      if (stored) return JSON.parse(stored);
    } catch {}
    return {
      enabled: false,
      hour: 18,
      minute: 0,
      days: [1, 2, 3, 4, 5],
      message: "Time to study! Your BECE is coming. Keep your streak alive! 🎓",
    };
  },

  async saveSettings(settings: ReminderSettings): Promise<void> {
    await AsyncStorage.setItem(KEY_REMINDERS, JSON.stringify(settings));
  },

  getTimeLabel(hour: number, minute: number): string {
    const ampm = hour >= 12 ? "PM" : "AM";
    const h = hour % 12 || 12;
    const m = minute.toString().padStart(2, "0");
    return `${h}:${m} ${ampm}`;
  },

  getDayLabel(days: number[]): string {
    const names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    if (days.length === 7) return "Every day";
    if (JSON.stringify(days) === JSON.stringify([1, 2, 3, 4, 5])) return "Weekdays";
    if (JSON.stringify(days) === JSON.stringify([0, 6])) return "Weekends";
    return days.map((d) => names[d]).join(", ");
  },
};
