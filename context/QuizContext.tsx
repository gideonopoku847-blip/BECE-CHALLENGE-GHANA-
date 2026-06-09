import React, { createContext, useCallback, useContext, useRef, useState } from "react";

import { Difficulty, Question, Subject } from "@/constants/questions";

export interface QuizAnswer {
  questionId: string;
  selectedIndex: number;
  correct: boolean;
  timeTaken: number;
}

export interface QuizSession {
  subject: Subject;
  difficulty: Difficulty;
  questions: Question[];
  answers: QuizAnswer[];
  currentIndex: number;
  startTime: number;
  isPractice: boolean;
  isDailyChallenge: boolean;
}

interface QuizContextType {
  session: QuizSession | null;
  startQuiz: (params: {
    subject: Subject;
    difficulty: Difficulty;
    questions: Question[];
    isPractice?: boolean;
    isDailyChallenge?: boolean;
  }) => void;
  answerQuestion: (selectedIndex: number, timeTaken: number) => void;
  endQuiz: () => void;
  getResults: () => {
    score: number;
    correct: number;
    total: number;
    accuracy: number;
    coins: number;
    timeTaken: number;
  } | null;
}

const QuizContext = createContext<QuizContextType | null>(null);

export function QuizProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<QuizSession | null>(null);
  const startTimeRef = useRef<number>(Date.now());

  const startQuiz = useCallback((params: {
    subject: Subject;
    difficulty: Difficulty;
    questions: Question[];
    isPractice?: boolean;
    isDailyChallenge?: boolean;
  }) => {
    startTimeRef.current = Date.now();
    setSession({
      subject: params.subject,
      difficulty: params.difficulty,
      questions: params.questions,
      answers: [],
      currentIndex: 0,
      startTime: Date.now(),
      isPractice: params.isPractice ?? false,
      isDailyChallenge: params.isDailyChallenge ?? false,
    });
  }, []);

  const answerQuestion = useCallback((selectedIndex: number, timeTaken: number) => {
    setSession((prev) => {
      if (!prev) return prev;
      const question = prev.questions[prev.currentIndex];
      if (!question) return prev;

      const answer: QuizAnswer = {
        questionId: question.id,
        selectedIndex,
        correct: selectedIndex === question.correctIndex,
        timeTaken,
      };

      return {
        ...prev,
        answers: [...prev.answers, answer],
        currentIndex: prev.currentIndex + 1,
      };
    });
  }, []);

  const endQuiz = useCallback(() => {
    setSession(null);
  }, []);

  const getResults = useCallback(() => {
    if (!session) return null;
    const correct = session.answers.filter((a) => a.correct).length;
    const total = session.questions.length;
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
    const baseCoins = correct * 10;
    const bonusCoins = accuracy === 100 ? 50 : accuracy >= 80 ? 25 : accuracy >= 60 ? 10 : 0;
    const coins = baseCoins + bonusCoins;
    const timeTaken = Math.round((Date.now() - session.startTime) / 1000);

    return { score: correct * 10, correct, total, accuracy, coins, timeTaken };
  }, [session]);

  return (
    <QuizContext.Provider value={{ session, startQuiz, answerQuestion, endQuiz, getResults }}>
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  const ctx = useContext(QuizContext);
  if (!ctx) throw new Error("useQuiz must be used within QuizProvider");
  return ctx;
}
