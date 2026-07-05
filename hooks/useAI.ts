import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { AIService, StudyGoal, StudyPlanDay, WeakTopic } from "@/services/ai-service";

export function useAI() {
  const { user } = useAuth();
  const [goal, setGoal] = useState<StudyGoal | null>(null);
  const [weakTopics, setWeakTopics] = useState<WeakTopic[]>([]);
  const [studyPlan, setStudyPlan] = useState<StudyPlanDay[]>([]);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const [g, p] = await Promise.all([
        AIService.getDailyGoal(),
        AIService.getStudyPlanCached(user.subjectStats, user.streak),
      ]);
      setGoal(g);
      setStudyPlan(p);
      setWeakTopics(AIService.getWeakTopics(user.subjectStats));
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const updateGoalProgress = useCallback(async (questionsAnswered: number) => {
    await AIService.updateDailyGoalProgress(questionsAnswered);
    const updated = await AIService.getDailyGoal();
    setGoal(updated);
  }, []);

  const weeklyReport = user
    ? AIService.getWeeklyReport(user.subjectStats, user.streak, user.totalScore, user.coins)
    : null;

  const monthlyReport = user
    ? AIService.getMonthlyReport(user.subjectStats, user.streak, user.totalScore, user.coins, user.joinedAt)
    : null;

  const quizRecommendations = user
    ? AIService.getQuizRecommendations(user.subjectStats)
    : [];

  const revisionSuggestions = user
    ? AIService.getSmartRevisionSuggestions(user.subjectStats)
    : [];

  return {
    goal,
    weakTopics,
    studyPlan,
    weeklyReport,
    monthlyReport,
    quizRecommendations,
    revisionSuggestions,
    loading,
    refresh,
    updateGoalProgress,
  };
}
