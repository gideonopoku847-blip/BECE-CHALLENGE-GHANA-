import React, { createContext, useCallback, useContext, useState } from "react";

import { Difficulty, Question, Subject } from "@/constants/questions";

export interface PlayerResult {
  name: string;
  answers: { questionId: string; selectedIndex: number; correct: boolean; timeTaken: number }[];
  score: number;
  correct: number;
  accuracy: number;
  coins: number;
  totalTime: number;
  startTime: number;
}

export type ChallengePhase = "idle" | "player1" | "handoff" | "player2" | "results";

export interface ChallengeSession {
  subject: Subject;
  difficulty: Difficulty;
  questions: Question[];
  player1: PlayerResult;
  player2: Partial<PlayerResult>;
  phase: ChallengePhase;
}

interface ChallengeContextType {
  challenge: ChallengeSession | null;
  startChallenge: (params: {
    subject: Subject;
    difficulty: Difficulty;
    questions: Question[];
    player1Name: string;
    player2Name: string;
  }) => void;
  answerQuestion: (selectedIndex: number, timeTaken: number) => void;
  completePlayer1: () => void;
  startPlayer2: () => void;
  completePlayer2: () => void;
  resetChallenge: () => void;
  getCurrentPlayerName: () => string;
  getCurrentPlayerAnswerCount: () => number;
}

const ChallengeContext = createContext<ChallengeContextType | null>(null);

export function ChallengeProvider({ children }: { children: React.ReactNode }) {
  const [challenge, setChallenge] = useState<ChallengeSession | null>(null);

  const startChallenge = useCallback((params: {
    subject: Subject;
    difficulty: Difficulty;
    questions: Question[];
    player1Name: string;
    player2Name: string;
  }) => {
    setChallenge({
      subject: params.subject,
      difficulty: params.difficulty,
      questions: params.questions,
      player1: {
        name: params.player1Name,
        answers: [],
        score: 0,
        correct: 0,
        accuracy: 0,
        coins: 0,
        totalTime: 0,
        startTime: Date.now(),
      },
      player2: { name: params.player2Name, answers: [], startTime: Date.now() },
      phase: "player1",
    });
  }, []);

  const answerQuestion = useCallback((selectedIndex: number, timeTaken: number) => {
    setChallenge((prev) => {
      if (!prev) return prev;
      const isP1 = prev.phase === "player1";
      const answers = isP1 ? prev.player1.answers : (prev.player2.answers ?? []);
      const questionIndex = answers.length;
      const question = prev.questions[questionIndex];
      if (!question) return prev;

      const newAnswer = {
        questionId: question.id,
        selectedIndex,
        correct: selectedIndex === question.correctIndex,
        timeTaken,
      };
      const newAnswers = [...answers, newAnswer];

      if (isP1) {
        return { ...prev, player1: { ...prev.player1, answers: newAnswers } };
      } else {
        return { ...prev, player2: { ...prev.player2, answers: newAnswers } };
      }
    });
  }, []);

  const completePlayer1 = useCallback(() => {
    setChallenge((prev) => {
      if (!prev) return prev;
      const { answers } = prev.player1;
      const correct = answers.filter((a) => a.correct).length;
      const total = prev.questions.length;
      const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
      const coins = correct * 10 + (accuracy === 100 ? 50 : accuracy >= 80 ? 25 : 0);
      const totalTime = Math.round((Date.now() - prev.player1.startTime) / 1000);
      return {
        ...prev,
        player1: { ...prev.player1, correct, score: correct * 10, accuracy, coins, totalTime },
        phase: "handoff",
      };
    });
  }, []);

  const startPlayer2 = useCallback(() => {
    setChallenge((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        player2: { ...prev.player2, answers: [], startTime: Date.now() },
        phase: "player2",
      };
    });
  }, []);

  const completePlayer2 = useCallback(() => {
    setChallenge((prev) => {
      if (!prev) return prev;
      const answers = prev.player2.answers ?? [];
      const correct = answers.filter((a) => a.correct).length;
      const total = prev.questions.length;
      const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
      const coins = correct * 10 + (accuracy === 100 ? 50 : accuracy >= 80 ? 25 : 0);
      const totalTime = Math.round((Date.now() - (prev.player2.startTime ?? Date.now())) / 1000);
      return {
        ...prev,
        player2: { ...prev.player2, correct, score: correct * 10, accuracy, coins, totalTime } as PlayerResult,
        phase: "results",
      };
    });
  }, []);

  const resetChallenge = useCallback(() => {
    setChallenge(null);
  }, []);

  const getCurrentPlayerName = useCallback(() => {
    if (!challenge) return "";
    return challenge.phase === "player1" ? challenge.player1.name : (challenge.player2.name ?? "Player 2");
  }, [challenge]);

  const getCurrentPlayerAnswerCount = useCallback(() => {
    if (!challenge) return 0;
    return challenge.phase === "player1"
      ? challenge.player1.answers.length
      : (challenge.player2.answers?.length ?? 0);
  }, [challenge]);

  return (
    <ChallengeContext.Provider value={{
      challenge, startChallenge, answerQuestion, completePlayer1,
      startPlayer2, completePlayer2, resetChallenge,
      getCurrentPlayerName, getCurrentPlayerAnswerCount,
    }}>
      {children}
    </ChallengeContext.Provider>
  );
}

export function useChallenge() {
  const ctx = useContext(ChallengeContext);
  if (!ctx) throw new Error("useChallenge must be used within ChallengeProvider");
  return ctx;
}
