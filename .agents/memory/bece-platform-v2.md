---
name: BECE Platform v2 Features
description: Key decisions, constraints, and gotchas from the v2 AI/Premium build
---

# AI Tutor
- Rule-based NLP only — no external API. Uses `matchTutorQuery()` in `services/ai-service.ts`.
- `getAIExplanation(questionText, correctAnswer, subject)` returns `{ explanation, tip, relatedConcept }`.
- `useAI()` hook in `hooks/useAI.ts` wraps all AI service calls.

# Subscription / Mobile Money
- Simulated payment with 5 % random failure rate, generates reference codes.
- Valid promo codes: BECE2025 (50%), STUDENT10 (10%), FREETRIAL (100%), GHANA30 (30%).
- `SubscriptionContext` must wrap `QuizProvider` in `app/_layout.tsx`.
- Payment history lives at `/subscription/history`.

# ThemeContext
- Added `toggleTheme()` in ThemeContext v2 — earlier version only had `setThemeMode`.
- `useTheme()` now returns `{ themeMode, isDark, setThemeMode, toggleTheme }`.

# Feather Icon Constraints
- `"lightbulb"` is NOT a valid Feather icon name — use `"info"` or `"zap"` instead.
- Always check `@expo/vector-icons` Feather set before using a new icon name.

# Stats / Auth
- `updateStatsAfterQuiz` is the ONE atomic stats function — never call separate addCoins/addScore/checkStreak.
- `userRef` pattern in AuthContext prevents stale closure bugs in callbacks.

# Subjects
- Only 4 real subjects: mathematics, english, science, social_studies.

**Why:** These constraints took multiple attempts or caused TS errors to discover.
**How to apply:** Check this file at the start of any new BECE session before adding icons, payment logic, or AI features.
