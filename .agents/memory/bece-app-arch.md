---
name: BECE App Architecture
description: Key decisions and patterns for the BECE Challenge Ghana app that aren't derivable from code alone.
---

## Firebase
- Project: `bece-challenge-ghana-app` — credentials in `firebase/config.ts`
- Admin email: `admin@bece.gh` (field `isAdmin: true` on Firestore user doc)
- Leaderboard: queries `users` collection ordered by `totalScore desc, limit 50`

## Race Condition Fix
- `updateStatsAfterQuiz` in AuthContext is ONE atomic Firestore read+write that updates coins, score, xp, level, streak, dailyChallengeCompletedDates, subjectStats, and achievements together. Never call separate addCoins/addScore/checkStreak.
- `userRef` pattern (useRef that mirrors state) used in AuthContext to avoid stale closures in useCallback functions.

## Subject Type
- `Subject` type includes `"mixed"` for daily-challenge stat tracking only.
- `SUBJECTS` array does NOT include "mixed" — only the 4 real subjects for display/filter.

## AsyncStorage Settings Keys
- `@bece_sound_effects`, `@bece_bg_music`, `@bece_daily_reminders`, `@bece_achievement_alerts`, `@bece_theme`

## Question Data Bugs Fixed
- m35: correctIndex was 2 ("1") but answer is -1 (index 0). Fixed.
- m48: correctIndex was 2 ("11") but f(2) = 9 (index 1). Fixed.

**Why:** These caused wrong-answer marking which would undermine user trust.

## UI Patterns
- All screens use `useColors()` (wired to ThemeContext, NOT `useColorScheme`)
- `GestureHandlerRootView` needs `style={{ flex: 1 }}` in `_layout.tsx` or layout breaks on native
- Admin panel fetches real user count from Firestore via `getCountFromServer`

## Leaderboard Player Type
- `Player.isMe` is `boolean` (required, not optional). Firestore-fetched records get `isMe: false`; the current user entry gets `isMe: true`.
